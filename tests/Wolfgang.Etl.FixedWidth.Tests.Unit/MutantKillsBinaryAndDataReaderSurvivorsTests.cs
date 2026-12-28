using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Extensions.Logging;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Exceptions;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Kills the binary-codec, binary-loader and data-reader mutants that survived the Stryker run in
/// #920: the null-text fallbacks of <c>BinaryFieldDescriptor</c>, the defensive guards of
/// <see cref="FixedWidthBinaryLoader{TRecord}"/> and <see cref="FixedWidthDataReader{TRecord}"/>, the
/// release of the data reader's internal <see cref="StreamReader"/>, and the bounds and messages of
/// <see cref="FixedWidthDataReaderOptions"/>.
/// </summary>
public sealed class MutantKillsBinaryAndDataReaderSurvivorsTests
{
    // A value whose text form is null: IFormattable.ToString(null, provider), which is what
    // Convert.ToString calls, returns null; a real format makes it throw FormatException.
    [ExcludeFromCodeCoverage] // test double: an IFormattable whose default text is null
    public sealed class NullTextValue : IFormattable
    {
        public string ToString(string? format, IFormatProvider? formatProvider)
            => format is null
                ? null!
                : throw new FormatException("NullTextValue has no formatted form.");
    }



    [ExcludeFromCodeCoverage] // test POCO
    public sealed class UnformattedNullText
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.Text)]
        public NullTextValue Value { get; set; } = new();
    }



    [ExcludeFromCodeCoverage] // test POCO
    public sealed class FormattedNullText
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.Text, Format = "X")]
        public NullTextValue Value { get; set; } = new();
    }



    [ExcludeFromCodeCoverage] // test POCO
    private sealed record Row
    {
        [FixedWidthField(0, 3)]
        public string Code { get; set; } = string.Empty;
    }



#pragma warning disable CS1998 // synchronous sample sequence: no await needed
    private static async IAsyncEnumerable<T> ToAsync<T>(params T[] items)
    {
        foreach (var item in items)
        {
            yield return item;
        }
    }
#pragma warning restore CS1998



    [Fact]
    public async Task A_text_value_whose_text_form_is_null_is_written_as_spaces()
    {
        using var ms = new MemoryStream();
        using (var loader = new FixedWidthBinaryLoader<UnformattedNullText>(ms, options: null))
        {
            await loader.LoadAsync(ToAsync(new UnformattedNullText()), CancellationToken.None);
        }

        Assert.Equal
        (
            "    ",
            Encoding.ASCII.GetString(ms.ToArray())
        );
    }



    [Fact]
    public async Task An_encode_error_for_a_value_whose_text_form_is_null_reports_an_empty_raw_value()
    {
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<FormattedNullText>(ms, options: null);

        var ex = await Assert.ThrowsAsync<FieldConversionException>
        (
            () => loader.LoadAsync(ToAsync(new FormattedNullText()), CancellationToken.None)
        );

        Assert.StartsWith
        (
            "Record 1: could not encode value '' of property 'Value'",
            ex.Message,
            StringComparison.Ordinal
        );
    }



    [Fact]
    public async Task The_binary_loader_worker_rejects_a_null_sequence_naming_items()
    {
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<UnformattedNullText>(ms, options: null);

        // LoaderBase.LoadAsync rejects null before the worker runs, so the worker's own guard is
        // reached only by invoking the protected override directly.
        var worker = typeof(FixedWidthBinaryLoader<UnformattedNullText>).GetMethod
        (
            "LoadWorkerAsync",
            BindingFlags.Instance | BindingFlags.NonPublic
        )!;

        var ex = await Assert.ThrowsAsync<ArgumentNullException>
        (
            () => (Task)worker.Invoke(loader, new object?[] { null, CancellationToken.None })!
        );

        Assert.Equal("items", ex.ParamName);
    }



    [Fact]
    public void The_data_reader_core_constructor_rejects_having_neither_a_reader_nor_a_stream()
    {
        // Every public constructor null-checks its own source, so the shared private constructor's
        // invariant guard is reached only by invoking it directly.
        var core = typeof(FixedWidthDataReader<Row>).GetConstructor
        (
            BindingFlags.Instance | BindingFlags.NonPublic,
            binder: null,
            new[]
            {
                typeof(TextReader),
                typeof(Stream),
                typeof(FixedWidthDataReaderOptions),
                typeof(ILogger<FixedWidthDataReader<Row>>),
            },
            modifiers: null
        )!;

        var ex = Assert.Throws<TargetInvocationException>
        (
            () => core.Invoke(new object?[] { null, null, null, null })
        );

        var inner = Assert.IsType<InvalidOperationException>(ex.InnerException);
        Assert.Equal
        (
            "Exactly one of reader or stream must be supplied.",
            inner.Message
        );
    }



#if NET8_0_OR_GREATER
    // .NET Framework's StreamReader ignores Dispose when it was created with leaveOpen:true, so the
    // release of the internal reader is only observable on modern .NET.
    [Fact]
    public void Closing_a_stream_backed_data_reader_disposes_its_internal_stream_reader()
    {
        using var ms = new MemoryStream(Encoding.UTF8.GetBytes("ABC\nDEF\n"));
        using var sut = new FixedWidthDataReader<Row>(ms, options: null);
        Assert.True(sut.Read());

        sut.Close();

        var internalReader = (TextReader)typeof(FixedWidthDataReader<Row>)
            .GetField("_reader", BindingFlags.Instance | BindingFlags.NonPublic)!
            .GetValue(sut)!;

        Assert.Throws<ObjectDisposedException>(() => internalReader.Peek());
        Assert.True(ms.CanRead);
    }
#endif



    [Fact]
    public void A_header_line_count_of_zero_is_accepted()
    {
        var options = new FixedWidthDataReaderOptions { HeaderLineCount = 0 };

        Assert.Equal(0, options.HeaderLineCount);
    }



    [Fact]
    public void A_negative_header_line_count_says_it_cannot_be_negative()
    {
        var ex = Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthDataReaderOptions { HeaderLineCount = -1 });

        Assert.StartsWith
        (
            "HeaderLineCount cannot be negative.",
            ex.Message,
            StringComparison.Ordinal
        );
    }



    [Fact]
    public void A_negative_skip_item_count_says_it_cannot_be_negative()
    {
        var ex = Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthDataReaderOptions { SkipItemCount = -1 });

        Assert.StartsWith
        (
            "SkipItemCount cannot be negative.",
            ex.Message,
            StringComparison.Ordinal
        );
    }



    [Fact]
    public void A_maximum_item_count_of_one_is_accepted()
    {
        var options = new FixedWidthDataReaderOptions { MaximumItemCount = 1 };

        Assert.Equal(1, options.MaximumItemCount);
    }



    [Fact]
    public void A_maximum_item_count_of_zero_says_it_must_be_at_least_one()
    {
        var ex = Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthDataReaderOptions { MaximumItemCount = 0 });

        Assert.StartsWith
        (
            "MaximumItemCount must be at least 1.",
            ex.Message,
            StringComparison.Ordinal
        );
    }
}
