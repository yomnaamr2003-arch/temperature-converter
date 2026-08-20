# Temperature Converter

Converts between Celsius, Fahrenheit, and Kelvin live, with validation for invalid input.

## Files

- `index.html` — markup and structure
- `style.css` — styling, including a background that shifts color with temperature
- `script.js` — conversion functions, input handling, and validation

Keep all three files in the same folder and open `index.html` in a browser.

## How it works

Celsius is used internally as the common base. When you type in any field:

1. The raw text is parsed and validated.
2. The typed value is converted to Celsius.
3. Celsius is converted out to the other two units and written back to their inputs.

This means only four small conversion functions are needed (`celsiusToFahrenheit`, `fahrenheitToCelsius`, `celsiusToKelvin`, `kelvinToCelsius`) instead of writing a separate formula for every possible pair.

## Validation

- Non-numeric characters are rejected with an inline error message.
- Values below absolute zero (−273.15°C / −459.67°F / 0 K) are rejected, since they aren't physically possible.
- An empty field doesn't throw an error — it just clears the other two until you type again.

## Interview questions — quick answers

**Why are functions useful for conversion formulas?**
They avoid repeating the same formula in multiple places, make each conversion easy to test and reason about on its own, and reduce the chance of a typo in one spot causing a bug elsewhere. Using Celsius as a shared base also means only 4 functions are needed instead of 6 (one for every unit pair).

**What is an input event?**
It's a DOM event that fires every time the value of an input field changes — including every keystroke, not just when the field loses focus or a form is submitted. That's what makes the "live" conversion possible: each keystroke triggers `syncFrom()` immediately.

**How would you validate numeric input?**
Check that the string matches a numeric pattern (digits, an optional leading minus, an optional decimal point) before parsing it, then confirm `parseFloat()` didn't return `NaN`. Beyond format, it also helps to validate the value is within a sensible real-world range — here, that means rejecting anything below absolute zero — rather than only checking "is this a number."
