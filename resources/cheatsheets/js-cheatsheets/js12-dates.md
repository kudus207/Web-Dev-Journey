# JavaScript Date Cheatsheet

## 1. What Is the Date Object?

The JavaScript `Date` object allows you to work with dates and times.

You can use it to:
- Get the current date and time.
- Create specific dates.
- Extract the year, month, day, hours, and minutes.
- Change date and time values.
- Format dates for display.
- Compare dates.
- Calculate time differences.

To create a date:

```javascript
const date = new Date();

console.log(date);
```

This creates a Date object containing the current date and time.

---

## 2. Creating Date Objects

There are several ways to create a Date object.

### Current date and time

```javascript
const date = new Date();
```

Returns the current date and time.

### Using a date string

```javascript
const date = new Date("2027-01-02");
```

Creates a date from a date string.

### Using year, month, and day

```javascript
const date = new Date(2027, 0, 2);
```

**Important:** Months are zero-indexed.

| Month | Number |
|---|---:|
| January | 0 |
| February | 1 |
| March | 2 |
| April | 3 |
| May | 4 |
| June | 5 |
| July | 6 |
| August | 7 |
| September | 8 |
| October | 9 |
| November | 10 |
| December | 11 |

So `new Date(2027, 0, 2)` means January 2, 2027.

### Including hours, minutes, and seconds

```javascript
const date = new Date(2027, 0, 2, 14, 30, 45);
```

The arguments are:

```javascript
new Date(year, month, day, hours, minutes, seconds, milliseconds);
```

You can omit arguments from the end when you don't need them.

---

## 3. Getting Date Values

JavaScript provides getter methods for extracting information from a Date object.

| Method | Returns |
|---|---|
| `getFullYear()` | Four-digit year |
| `getMonth()` | Month (0–11) |
| `getDate()` | Day of the month (1–31) |
| `getDay()` | Day of the week (0–6) |
| `getHours()` | Hours (0–23) |
| `getMinutes()` | Minutes (0–59) |
| `getSeconds()` | Seconds (0–59) |
| `getMilliseconds()` | Milliseconds (0–999) |
| `getTime()` | Timestamp in milliseconds |

Example:

```javascript
const date = new Date();

const year = date.getFullYear();
const month = date.getMonth();
const day = date.getDate();
const weekday = date.getDay();

console.log(year);
console.log(month);
console.log(day);
console.log(weekday);
```

**Remember the difference:**

- `getDate()` returns the day of the month.
- `getDay()` returns the day of the week.

For `getDay()`:

| Day | Number |
|---|---:|
| Sunday | 0 |
| Monday | 1 |
| Tuesday | 2 |
| Wednesday | 3 |
| Thursday | 4 |
| Friday | 5 |
| Saturday | 6 |

---

## 4. Setting Date Values

Setter methods allow you to modify an existing Date object.

| Method | Purpose |
|---|---|
| `setFullYear()` | Changes the year |
| `setMonth()` | Changes the month |
| `setDate()` | Changes the day of the month |
| `setHours()` | Changes the hours |
| `setMinutes()` | Changes the minutes |
| `setSeconds()` | Changes the seconds |
| `setMilliseconds()` | Changes the milliseconds |
| `setTime()` | Sets the timestamp |

Example:

```javascript
const date = new Date();

date.setFullYear(2030);
date.setMonth(5);
date.setDate(15);

console.log(date);
```

This changes the date to June 15, 2030, while retaining the other time components.

**Important:** Months in `setMonth()` are also zero-indexed.

---

## 5. Formatting Dates

JavaScript provides different methods for converting Date objects into strings.

### `toString()`

Converts the date into a readable string using the local time zone.

```javascript
const date = new Date();

console.log(date.toString());
```

### `toDateString()`

Returns only the date portion in a readable format.

```javascript
console.log(date.toDateString());
```

Example output:

```text
Sat Jan 02 2027
```

### `toTimeString()`

Returns the time portion.

```javascript
console.log(date.toTimeString());
```

### `toISOString()`

Converts the date into an ISO 8601 string in UTC.

```javascript
console.log(date.toISOString());
```

Example output:

```text
2027-01-02T13:40:00.000Z
```

The `Z` indicates UTC time.

### `toLocaleDateString()`

Formats a date according to a specified locale.

```javascript
const date = new Date();

console.log(date.toLocaleDateString("en-US"));
```

Example output:

```text
1/2/2027
```

For a British-style date:

```javascript
console.log(date.toLocaleDateString("en-GB"));
```

Example output:

```text
02/01/2027
```

### `toLocaleTimeString()`

Formats the time according to a locale.

```javascript
console.log(date.toLocaleTimeString("en-US"));
```

### `toLocaleString()`

Formats both date and time.

```javascript
console.log(date.toLocaleString("en-US"));
```

### Custom formatting with options

You can control how the date is displayed using an options object.

```javascript
const date = new Date();

const options = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};

console.log(date.toLocaleDateString("en-US", options));
```

Example output:

```text
Saturday, January 2, 2027
```

Common formatting options:

| Option | Values |
|---|---|
| `weekday` | `"long"`, `"short"`, `"narrow"` |
| `year` | `"numeric"`, `"2-digit"` |
| `month` | `"long"`, `"short"`, `"narrow"`, `"numeric"`, `"2-digit"` |
| `day` | `"numeric"`, `"2-digit"` |
| `hour` | `"numeric"`, `"2-digit"` |
| `minute` | `"numeric"`, `"2-digit"` |
| `second` | `"numeric"`, `"2-digit"` |
| `hour12` | `true`, `false` |
| `timeZone` | A time zone such as `"Africa/Lagos"` |

---

## 6. Understanding Timestamps

A timestamp represents the number of milliseconds that have passed since January 1, 1970, at midnight UTC.

This starting point is called the Unix epoch.

### `getTime()`

Returns the timestamp of a Date object.

```javascript
const date = new Date();

console.log(date.getTime());
```

### `Date.now()`

Returns the current timestamp without needing to create a Date object first.

```javascript
console.log(Date.now());
```

### `new Date(timestamp)`

You can create a Date object from a timestamp.

```javascript
const timestamp = Date.now();

const date = new Date(timestamp);

console.log(date);
```

**Difference:**

- `Date.now()` gets the current timestamp.
- `getTime()` gets the timestamp of an existing Date object.

Both return milliseconds.

---

## 7. Comparing Dates

You can compare Date objects using comparison operators.

```javascript
const date1 = new Date("2027-01-02");
const date2 = new Date("2027-01-10");

console.log(date1 < date2);
```

Output:

```text
true
```

Other comparison operators include:

```javascript
date1 > date2;
date1 < date2;
date1 >= date2;
date1 <= date2;
```

To check whether two dates represent the same exact moment:

```javascript
console.log(date1.getTime() === date2.getTime());
```

**Important:** Comparing Date objects with `===` checks whether they are the same object, not whether they represent the same date and time.

---

## 8. Calculating the Difference Between Dates

Because timestamps are measured in milliseconds, you can subtract one date from another.

```javascript
const date1 = new Date("2027-01-02");
const date2 = new Date("2027-01-10");

const difference = date2.getTime() - date1.getTime();

console.log(difference);
```

To convert milliseconds into seconds:

```javascript
const seconds = difference / 1000;
```

To convert milliseconds into minutes:

```javascript
const minutes = difference / (1000 * 60);
```

To convert milliseconds into hours:

```javascript
const hours = difference / (1000 * 60 * 60);
```

To convert milliseconds into days:

```javascript
const days = difference / (1000 * 60 * 60 * 24);
```

### Time conversion reference

| Unit | Milliseconds |
|---|---:|
| 1 second | 1,000 |
| 1 minute | 60,000 |
| 1 hour | 3,600,000 |
| 1 day | 86,400,000 |

**Note:** Dividing by milliseconds per day gives elapsed 24-hour periods. Calendar-day differences can require additional handling around daylight saving time and time zones.

---

## 9. UTC and Local Time

JavaScript dates can be read using local-time methods or UTC methods.

### Local-time methods

These use the computer's local time zone.

```javascript
date.getFullYear();
date.getMonth();
date.getDate();
date.getHours();
```

### UTC methods

These use Coordinated Universal Time.

```javascript
date.getUTCFullYear();
date.getUTCMonth();
date.getUTCDate();
date.getUTCHours();
date.getUTCMinutes();
```

### Important distinction

| Local | UTC |
|---|---|
| `getFullYear()` | `getUTCFullYear()` |
| `getMonth()` | `getUTCMonth()` |
| `getDate()` | `getUTCDate()` |
| `getHours()` | `getUTCHours()` |
| `getMinutes()` | `getUTCMinutes()` |
| `getSeconds()` | `getUTCSeconds()` |

Use local methods when working with the user's local date and time. Use UTC methods when you need a consistent global time reference.

---

## 10. Date Constructor and Static Methods

The `Date` object also provides useful static methods.

| Method | Purpose |
|---|---|
| `Date.now()` | Gets the current timestamp. |
| `Date.parse()` | Parses a date string and returns a timestamp. |
| `Date.UTC()` | Returns a timestamp from UTC date components. |

### `Date.parse()`

```javascript
const timestamp = Date.parse("2027-01-02");

console.log(timestamp);
```

It returns milliseconds since the Unix epoch, or `NaN` if the string cannot be parsed.

### `Date.UTC()`

```javascript
const timestamp = Date.UTC(2027, 0, 2);

console.log(timestamp);
```

Creates a timestamp using UTC components.

Remember that the month is zero-indexed here too.

---

## 11. Invalid Dates

JavaScript can create an invalid Date object when it receives an unparseable date value.

```javascript
const date = new Date("not a date");

console.log(date);
```

You can check whether a date is valid using `Number.isNaN()` and `getTime()`.

```javascript
if (Number.isNaN(date.getTime())) {
  console.log("Invalid date.");
}
```

For valid dates, `getTime()` returns a number. For invalid dates, it returns `NaN`.

---

## 12. Common Date Mistakes

| Mistake | Correct understanding |
|---|---|
| Assuming January is month `1`. | January is `0` in the Date constructor and `getMonth()`. |
| Using `getDay()` to get the day of the month. | Use `getDate()`. |
| Confusing `Date.now()` with `new Date()`. | `Date.now()` returns a number; `new Date()` returns a Date object. |
| Assuming timestamps are in seconds. | JavaScript timestamps use milliseconds. |
| Comparing Date objects with `===`. | Compare their timestamps using `getTime()`. |
| Assuming `toISOString()` uses local time. | It always formats in UTC. |
| Assuming `setMonth(12)` is invalid. | JavaScript normalizes overflowing date components into the following year. |
| Assuming `getMonth()` returns the month name. | It returns a number from 0 to 11. |

---

## 13. Quick Reference Table

| Task | Code |
|---|---|
| Current date and time | `new Date()` |
| Current timestamp | `Date.now()` |
| Get year | `date.getFullYear()` |
| Get month | `date.getMonth()` |
| Get day of month | `date.getDate()` |
| Get day of week | `date.getDay()` |
| Get hours | `date.getHours()` |
| Get minutes | `date.getMinutes()` |
| Get seconds | `date.getSeconds()` |
| Get timestamp | `date.getTime()` |
| Set year | `date.setFullYear(2030)` |
| Set month | `date.setMonth(5)` |
| Set day | `date.setDate(15)` |
| Convert to readable string | `date.toString()` |
| Convert to date-only string | `date.toDateString()` |
| Convert to ISO string | `date.toISOString()` |
| Format local date | `date.toLocaleDateString()` |
| Format local time | `date.toLocaleTimeString()` |
| Format date and time | `date.toLocaleString()` |
| Get UTC year | `date.getUTCFullYear()` |
| Compare timestamps | `date1.getTime() === date2.getTime()` |
| Check invalid date | `Number.isNaN(date.getTime())` |

---

## 14. Final Mental Model

Think of the JavaScript Date object in four main parts:

1. **Create:** `new Date()` gives you a Date object.
2. **Get:** Getter methods retrieve individual date and time components.
3. **Set:** Setter methods change date and time components.
4. **Format:** Formatting methods convert dates into readable strings.

Remember these particularly well:

- `getMonth()` is zero-indexed.
- `getDate()` is the day of the month.
- `getDay()` is the day of the week.
- `Date.now()` returns milliseconds.
- `toISOString()` formats in UTC.
- `toLocaleDateString()` formats according to a locale.

**The most important idea:** A Date object represents a specific moment in time. JavaScript gives you different methods to read that moment, change it, compare it, and display it.