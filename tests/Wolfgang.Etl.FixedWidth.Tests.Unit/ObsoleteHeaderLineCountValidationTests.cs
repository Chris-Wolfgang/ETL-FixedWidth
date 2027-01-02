using System;
using System.IO;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// The obsolete <c>HeaderLineCount</c> setters reject a negative value, like the options records
/// that supersede them (#956).
/// </summary>
#pragma warning disable CS0618 // Type or member is obsolete — the obsolete setters are the subject
public sealed class ObsoleteHeaderLineCountValidationTests
{
    [Fact]
    public void The_extractor_HeaderLineCount_setter_rejects_a_negative_value()
    {
        using var extractor = new FixedWidthExtractor<PersonRecord>(new StringReader(string.Empty));

        var ex = Assert.Throws<ArgumentOutOfRangeException>(() => extractor.HeaderLineCount = -1);

        Assert.StartsWith("HeaderLineCount cannot be negative.", ex.Message, StringComparison.Ordinal);
        Assert.Equal(0, extractor.HeaderLineCount);
    }



    [Fact]
    public void The_extractor_HeaderLineCount_setter_still_accepts_zero_and_positive_values()
    {
        using var extractor = new FixedWidthExtractor<PersonRecord>(new StringReader(string.Empty));

        extractor.HeaderLineCount = 2;
        Assert.Equal(2, extractor.HeaderLineCount);

        extractor.HeaderLineCount = 0;
        Assert.Equal(0, extractor.HeaderLineCount);
    }



    [Fact]
    public void The_multi_record_extractor_HeaderLineCount_init_rejects_a_negative_value()
    {
        var ex = Assert.Throws<ArgumentOutOfRangeException>
        (
            () => new FixedWidthMultiRecordExtractor(new StringReader(string.Empty)) { HeaderLineCount = -1 }
        );

        Assert.StartsWith("HeaderLineCount cannot be negative.", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void The_data_reader_HeaderLineCount_init_rejects_a_negative_value()
    {
        var ex = Assert.Throws<ArgumentOutOfRangeException>
        (
            () => new FixedWidthDataReader<PersonRecord>(new StringReader(string.Empty)) { HeaderLineCount = -1 }
        );

        Assert.StartsWith("HeaderLineCount cannot be negative.", ex.Message, StringComparison.Ordinal);
    }
}
#pragma warning restore CS0618
