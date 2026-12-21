using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Text.RegularExpressions;
using Wolfgang.Etl.FixedWidth;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Guards XML-doc <c>&lt;example&gt;</c> blocks against API rot (#151). Every
/// member referenced through a known public type or a known receiver variable
/// (<c>loader</c>, <c>extractor</c>, <c>ctx</c>) in an example must still exist on
/// the current public surface — so an example that outlives a renamed or removed
/// member fails this test instead of misleading readers.
/// </summary>
/// <remarks>
/// This is a symbol-existence check, not a full compile. The example blocks are
/// deliberately terse fragments with free variables (a full <c>csc</c> gate would
/// need per-snippet harnesses and a heavy analyzer dependency across every target
/// framework). The high-value drift — a doc referencing an API member that no
/// longer exists — is caught here by reflection, on every TFM, with no extra
/// dependency. Member access through an unmapped receiver (e.g. a local whose type
/// the check cannot infer) is intentionally out of scope.
/// </remarks>
public class DocExampleApiReferenceTests
{
    // Receiver variable name -> the type whose members it exposes in the examples.
    // Open generics are fine: member names are identical across type arguments.
    private static readonly IReadOnlyDictionary<string, Type> ReceiverTypes = new Dictionary<string, Type>(StringComparer.Ordinal)
    {
        ["loader"] = typeof(FixedWidthLoader<>),
        ["extractor"] = typeof(FixedWidthExtractor<>),
        ["ctx"] = typeof(FieldContext),
        ["context"] = typeof(FieldContext),
    };



    // <TypeOrReceiver>.<Member> — Member is a C# identifier; a following '(' or not
    // does not matter (we only assert the name exists in any member kind).
    private static readonly Regex MemberAccess = new
    (
        @"(?<recv>[A-Za-z_][A-Za-z0-9_]*)\.(?<member>[A-Za-z_][A-Za-z0-9_]*)",
        RegexOptions.Compiled
    );



    private static readonly HashSet<string> IgnoredMembers = new(StringComparer.Ordinal)
    {
        // BCL members that appear in examples on non-library receivers/values.
        "ToUpperInvariant", "All", "StartsWith", "IsNullOrWhiteSpace", "OpenRead", "CompletedTask",
    };



    private static IEnumerable<(string File, Type Owner, string Member)> ExampleReferences()
    {
        var publicTypes = typeof(FixedWidthLoader<>).Assembly
            .GetExportedTypes()
            .GroupBy(t => StripArity(t.Name), StringComparer.Ordinal)
            .ToDictionary(g => g.Key, g => g.First(), StringComparer.Ordinal);

        foreach (var file in EnumerateSourceFiles(AppContext.BaseDirectory))
        {
            var source = File.ReadAllText(file);
            foreach (var code in ExtractExampleCode(source))
            {
                foreach (var m in MemberAccess.Matches(code).Cast<Match>())
                {
                    var recv = m.Groups["recv"].Value;
                    var member = m.Groups["member"].Value;
                    if (IgnoredMembers.Contains(member))
                    {
                        continue;
                    }

                    if (publicTypes.TryGetValue(recv, out var typeOwner))
                    {
                        yield return (Path.GetFileName(file), typeOwner, member);
                    }
                    else if (ReceiverTypes.TryGetValue(recv, out var recvOwner))
                    {
                        yield return (Path.GetFileName(file), recvOwner, member);
                    }
                }
            }
        }
    }



    [Fact]
    public void Every_example_member_reference_exists_on_current_api()
    {
        const BindingFlags flags = BindingFlags.Public | BindingFlags.Instance | BindingFlags.Static | BindingFlags.FlattenHierarchy;

        var references = ExampleReferences().ToList();

        // Guards against extraction silently matching nothing (which would make the
        // assertion vacuously pass and hide real rot).
        Assert.NotEmpty(references);

        // Format inside the one projection that runs for every reference: a separate
        // Select after the Where would only execute when something had rotted.
        var rotted = references
            .Select(r => r.Owner.GetMember(r.Member, flags).Length == 0 ? $"{r.File}: '{r.Owner.Name}.{r.Member}'" : null)
            .OfType<string>()
            .Distinct()
            .ToList();

        Assert.True
        (
            rotted.Count == 0,
            "Doc <example> blocks reference API members that no longer exist:" +
            Environment.NewLine + string.Join(Environment.NewLine, rotted)
        );
    }



    private static string StripArity(string typeName)
    {
        var tick = typeName.IndexOf('`');
        return tick < 0 ? typeName : typeName.Substring(0, tick);
    }



    private static IEnumerable<string> ExtractExampleCode(string source)
    {
        // Match each <example>...</example>, then the <code>...</code> inside it,
        // strip the leading '///' doc-comment markers, and XML-decode entities.
        foreach (var ex in Regex.Matches(source, "<example>(.*?)</example>", RegexOptions.Singleline).Cast<Match>())
        {
            foreach (var code in Regex.Matches(ex.Groups[1].Value, "<code>(.*?)</code>", RegexOptions.Singleline).Cast<Match>())
            {
                var lines = code.Groups[1].Value
                    .Replace("\r\n", "\n")
                    .Split('\n')
                    .Select(l => Regex.Replace(l, @"^\s*///\s?", string.Empty));

                var text = string.Join("\n", lines)
                    .Replace("&lt;", "<")
                    .Replace("&gt;", ">")
                    .Replace("&amp;", "&")
                    .Replace("&quot;", "\"");

                yield return text;
            }
        }
    }



    private static string FindRepositoryRoot(string startDirectory)
    {
        // [CallerFilePath] is unreliable in CI (deterministic /_/ paths), so walk up
        // from the test's base directory to the repo root.
        var dir = new DirectoryInfo(startDirectory);
        while (dir != null)
        {
            if (Directory.Exists(Path.Combine(dir.FullName, "src", "Wolfgang.Etl.FixedWidth")))
            {
                return dir.FullName;
            }

            dir = dir.Parent;
        }

        throw new DirectoryNotFoundException("Could not locate src/Wolfgang.Etl.FixedWidth from the test base directory.");
    }



    private static IEnumerable<string> EnumerateSourceFiles(string startDirectory)
    {
        var srcDir = Path.Combine(FindRepositoryRoot(startDirectory), "src", "Wolfgang.Etl.FixedWidth");

        return Directory.EnumerateFiles(srcDir, "*.cs", SearchOption.AllDirectories)
            .Where(f => !f.Contains($"{Path.DirectorySeparatorChar}obj{Path.DirectorySeparatorChar}")
                     && !f.Contains($"{Path.DirectorySeparatorChar}bin{Path.DirectorySeparatorChar}"))
            .ToList();
    }



    // new FixedWidthExtractor<T>(...) { Prop = ... } / new FixedWidthLoader<T>(...) { Prop = ... }
    private static readonly Regex StageObjectInitializer = new
    (
        @"new\s+(?<type>FixedWidthExtractor|FixedWidthLoader)<[^>]+>\s*\([^;{]*?\)\s*\{(?<body>[^}]*)\}",
        RegexOptions.Compiled
    );



    // Each `Name =` member of an initializer body (the first one, or one after a comma); `==` is not a member.
    private static readonly Regex InitializerMember = new
    (
        @"(?:^|,)\s*(?<prop>[A-Za-z_][A-Za-z0-9_]*)\s*=(?!=)",
        RegexOptions.Compiled
    );



    private static IEnumerable<string> ObsoleteSetterInitializers(string text)
    {
        // An indexed loop (rather than .Cast<Match>() / .OfType<Match>() or a typed foreach) compiles without
        // warnings on every target framework: MatchCollection is only IEnumerable<Match> on modern TFMs
        // (InspectCode, which analyses one, reports either LINQ call as redundant), and on older ones a
        // typed foreach converts a possibly-null object to Match (CS8600).
        var matches = StageObjectInitializer.Matches(text);
        for (var i = 0; i < matches.Count; i++)
        {
            var m = matches[i];
            var type = string.Equals(m.Groups["type"].Value, "FixedWidthExtractor", StringComparison.Ordinal)
                ? typeof(FixedWidthExtractor<>)
                : typeof(FixedWidthLoader<>);
            var members = InitializerMember.Matches(m.Groups["body"].Value);
            for (var j = 0; j < members.Count; j++)
            {
                var property = members[j].Groups["prop"].Value;

                if (type.GetProperty(property)?.SetMethod?.GetCustomAttribute<ObsoleteAttribute>() != null
                    || type.GetProperty(property)?.GetCustomAttribute<ObsoleteAttribute>() != null)
                {
                    yield return $"{StripArity(type.Name)}.{property}";
                }
            }
        }
    }



    [Fact]
    public void ObsoleteSetterInitializers_when_a_snippet_sets_a_deprecated_setter_reports_it()
    {
        var offenders = ObsoleteSetterInitializers("using var extractor = new FixedWidthExtractor<Record>(stream) { TrackByteOffset = true };");

        Assert.Equal(new[] { "FixedWidthExtractor.TrackByteOffset" }, offenders.ToArray());
    }



    [Fact]
    public void ObsoleteSetterInitializers_when_the_deprecated_setter_is_not_the_first_member_still_reports_it()
    {
        var offenders = ObsoleteSetterInitializers("using var extractor = new FixedWidthExtractor<Record>(stream) { MaximumItemCount = 10, TrackByteOffset = true };");

        // Contains, not Equal: on some target frameworks the inherited MaximumItemCount setter is itself
        // [Obsolete], so the first member may be reported too.
        Assert.Contains("FixedWidthExtractor.TrackByteOffset", offenders);
    }



    [Fact]
    public void Documentation_snippets_do_not_configure_a_stage_through_obsolete_setters()
    {
        var root = FindRepositoryRoot(AppContext.BaseDirectory);
        var markdown = new[] { Path.Combine(root, "README.md") }
            .Concat(Directory.EnumerateFiles(Path.Combine(root, "docfx_project", "docs"), "*.md", SearchOption.AllDirectories))
            .Select(f => (File: Path.GetFileName(f), Text: File.ReadAllText(f)));
        var xmlExamples = EnumerateSourceFiles(AppContext.BaseDirectory)
            .Select(f => (File: Path.GetFileName(f), Text: string.Join("\n", ExtractExampleCode(File.ReadAllText(f)))));

        var offenders = markdown
            .Concat(xmlExamples)
            .SelectMany(d => ObsoleteSetterInitializers(d.Text).Select(o => $"{d.File}: {o}"))
            .ToList();

        Assert.True
        (
            offenders.Count == 0,
            "Snippets configure an extractor/loader through an [Obsolete] setter; pass an options record instead:" +
            Environment.NewLine + string.Join(Environment.NewLine, offenders)
        );
    }



    [Fact]
    public void EnumerateSourceFiles_when_no_ancestor_holds_the_src_project_throws_DirectoryNotFoundException()
    {
        // A directory at the file-system root has no ancestor containing
        // src/Wolfgang.Etl.FixedWidth, so the walk runs off the top.
        var root = Path.GetPathRoot(Path.GetTempPath())!;

        Assert.Throws<DirectoryNotFoundException>(() => EnumerateSourceFiles(root).ToList());
    }
}
