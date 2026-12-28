using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Exceptions;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Kills the binary-codec, binary-loader and data-reader mutants that survived the Stryker run in
/// #920: the null-text fallbacks of <c>BinaryFieldDescriptor</c> and the bounds and messages of
/// <see cref="FixedWidthDataReaderOptions"/>. Every test goes through the public API.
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
