using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Exceptions;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Binary and PackedDecimal fields mapped to enum properties (#949): the loader always wrote them,
/// and the extractor must read them back.
/// </summary>
public sealed class BinaryEnumFieldTests
{
    public enum Status
    {
        Unknown = 0,
        Active = 1,
        Closed = 2,
    }



    public enum Grade : byte
    {
        Low = 1,
        High = 200,
    }



    public sealed class Row
    {
        [FixedWidthBinaryField(0, 2, BinaryFieldType.Binary)]
        public Status Binary { get; set; }

        [FixedWidthBinaryField(1, 2, BinaryFieldType.PackedDecimal)]
        public Status Packed { get; set; }

        [FixedWidthBinaryField(2, 2, BinaryFieldType.Binary)]
        public Status? NullableBinary { get; set; }

        [FixedWidthBinaryField(3, 2, BinaryFieldType.PackedDecimal)]
        public Grade? NullablePacked { get; set; }
    }



    public sealed class ByteEnumRow
    {
        [FixedWidthBinaryField(0, 2, BinaryFieldType.Binary)]
        public Grade Grade { get; set; }
    }



    public sealed class ScaledEnumRow
    {
        [FixedWidthBinaryField(0, 2, BinaryFieldType.PackedDecimal, Scale = 1)]
        public Status Status { get; set; }
    }



#pragma warning disable CS1998 // synchronous sample sequence — no await needed
    private static async IAsyncEnumerable<T> ToAsync<T>(IEnumerable<T> items)
    {
        foreach (var item in items)
        {
            yield return item;
        }
    }
#pragma warning restore CS1998



    [Fact]
    public async Task Enum_properties_on_Binary_and_PackedDecimal_fields_round_trip()
    {
        var rows = new[]
        {
            new Row { Binary = Status.Active, Packed = Status.Closed, NullableBinary = Status.Closed, NullablePacked = Grade.High },
            new Row { Binary = Status.Unknown, Packed = Status.Active, NullableBinary = Status.Unknown, NullablePacked = Grade.Low },
        };

        using var stream = new MemoryStream();
        using (var loader = new FixedWidthBinaryLoader<Row>(stream, options: null))
        {
            await loader.LoadAsync(ToAsync(rows), CancellationToken.None);
        }

        using var extractor = new FixedWidthBinaryExtractor<Row>(new MemoryStream(stream.ToArray()), options: null);
        var read = await extractor
            .ExtractAsync(CancellationToken.None)
            .ToListAsync();

        Assert.Equal(2, read.Count);
        Assert.Equal(Status.Active, read[0].Binary);
        Assert.Equal(Status.Closed, read[0].Packed);
        Assert.Equal(Status.Closed, read[0].NullableBinary);
        Assert.Equal(Grade.High, read[0].NullablePacked);
        Assert.Equal(Status.Unknown, read[1].Binary);
        Assert.Equal(Status.Active, read[1].Packed);
        Assert.Equal(Status.Unknown, read[1].NullableBinary);
        Assert.Equal(Grade.Low, read[1].NullablePacked);
    }



    [Fact]
    public async Task A_number_outside_the_enums_underlying_type_is_a_conversion_failure()
    {
        // Record 1 is 1 (Grade.Low). Record 2 is 0x012C = 300, which does not fit the byte that backs Grade.
        using var extractor = new FixedWidthBinaryExtractor<ByteEnumRow>(new MemoryStream(new byte[] { 0x00, 0x01, 0x01, 0x2C }), options: null);
        await using var records = extractor
            .ExtractAsync(CancellationToken.None)
            .GetAsyncEnumerator();

        Assert.True(await records.MoveNextAsync());
        Assert.Equal(Grade.Low, records.Current.Grade);

        var ex = await Assert.ThrowsAsync<FieldConversionException>(async () => await records.MoveNextAsync());

        Assert.IsType<OverflowException>(ex.InnerException);
    }



    [Fact]
    public async Task A_fractional_packed_value_is_not_rounded_into_an_enum()
    {
        // Scale = 1. Record 1 is 0x01, 0x0C = +10, so 1.0 (Status.Active). Record 2 is 0x01, 0x5C = +15, so 1.5.
        using var extractor = new FixedWidthBinaryExtractor<ScaledEnumRow>(new MemoryStream(new byte[] { 0x01, 0x0C, 0x01, 0x5C }), options: null);
        await using var records = extractor
            .ExtractAsync(CancellationToken.None)
            .GetAsyncEnumerator();

        Assert.True(await records.MoveNextAsync());
        Assert.Equal(Status.Active, records.Current.Status);

        var ex = await Assert.ThrowsAsync<FieldConversionException>(async () => await records.MoveNextAsync());

        Assert.IsType<OverflowException>(ex.InnerException);
    }
}
