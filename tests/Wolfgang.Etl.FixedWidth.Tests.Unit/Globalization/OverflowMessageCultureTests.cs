using System;
using Wolfgang.Etl.FixedWidth.Binary;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit.Globalization;

/// <summary>
/// The overflow messages of the binary codecs quote the offending value in the invariant
/// culture, whatever the thread's culture is (#955).
/// </summary>
public sealed class OverflowMessageCultureTests
{
    [Fact]
    public void A_packed_decimal_digit_overflow_message_quotes_the_value_with_an_invariant_decimal_point()
    {
        // de-DE writes 12345.67 as "12345,67".
        using var _ = new CultureSwapper("de-DE");

        var ex = Assert.Throws<OverflowException>(() => PackedDecimal.Encode(12345.67m, 2, new byte[2]));

        Assert.StartsWith("Value '12345.67' needs 7 digits", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void A_binary_integer_overflow_message_quotes_the_value_with_an_invariant_minus_sign()
    {
        // sv-SE writes the negative sign as U+2212 where the platform's culture data says so.
        using var _ = new CultureSwapper("sv-SE");

        var ex = Assert.Throws<OverflowException>(() => BinaryInteger.Encode(-70000L, signed: true, new byte[2]));

        Assert.StartsWith("Value -70000 does not fit", ex.Message, StringComparison.Ordinal);
    }
}
