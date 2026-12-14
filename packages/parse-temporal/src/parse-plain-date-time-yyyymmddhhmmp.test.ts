import { describe, expect, test } from "bun:test";
import { Temporal } from "temporal-polyfill/full";
import { parsePlainDateTimeYYYYMMDDHHMMp } from "./parse-plain-date-time-yyyymmddhhmmp.js";

describe("parsePlainDateTimeYYYYMMDDHHMMp", () => {
  test("should parse a valid date-time string", () => {
    const dateTime = "2024/12/30 12:50 PM";
    expect(parsePlainDateTimeYYYYMMDDHHMMp(dateTime)).toEqual(
      Temporal.PlainDateTime.from({
        year: 2024,
        month: 12,
        day: 30,
        hour: 12,
        minute: 50,
        second: 0,
      }),
    );
  });

  test("should throw an error for an invalid date-time string", () => {
    const invalidDateTime = "invalid-date-time";
    expect(() => parsePlainDateTimeYYYYMMDDHHMMp(invalidDateTime)).toThrow();
  });

  test("should handle edge cases like leap years", () => {
    const leapYearDateTime = "2024/02/29 12:50 PM";
    expect(parsePlainDateTimeYYYYMMDDHHMMp(leapYearDateTime)).toEqual(
      Temporal.PlainDateTime.from({
        year: 2024,
        month: 2,
        day: 29,
        hour: 12,
        minute: 50,
        second: 0,
      }),
    );
  });

  test("should parse midnight as hour 0", () => {
    expect(parsePlainDateTimeYYYYMMDDHHMMp("2024/12/30 12:05 AM")).toEqual(
      Temporal.PlainDateTime.from({
        year: 2024,
        month: 12,
        day: 30,
        hour: 0,
        minute: 5,
        second: 0,
      }),
    );
  });

  test("should parse a morning time", () => {
    expect(parsePlainDateTimeYYYYMMDDHHMMp("2024/12/30 09:05 AM")).toEqual(
      Temporal.PlainDateTime.from({
        year: 2024,
        month: 12,
        day: 30,
        hour: 9,
        minute: 5,
        second: 0,
      }),
    );
  });
});
