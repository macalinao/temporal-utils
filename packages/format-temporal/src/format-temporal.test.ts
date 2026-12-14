import { describe, expect, test } from "bun:test";
import { Intl, Temporal } from "temporal-polyfill/full";
import { formatTemporal } from "./format-temporal.js";

describe("formatTemporal", () => {
  test("should format Temporal.PlainYearMonth correctly", () => {
    const plainYearMonth = Temporal.PlainYearMonth.from("2023-05");
    const formatter = new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
    });
    const result = formatTemporal(plainYearMonth, formatter);
    expect(result).toBe("May 2023");
  });

  test("should format Temporal.PlainDateTime correctly", () => {
    const plainDateTime = Temporal.PlainDateTime.from("2023-05-15T13:45:30");
    const formatter = new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    });
    const result = formatTemporal(plainDateTime, formatter);
    expect(result).toBe("May 15, 2023 at 1:45:30 PM");
  });

  test("should format Temporal.PlainDate correctly", () => {
    const plainDate = Temporal.PlainDate.from("2023-05-15");
    const formatter = new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const result = formatTemporal(plainDate, formatter);
    expect(result).toBe("May 15, 2023");
  });

  test("should format Temporal.PlainTime correctly", () => {
    const plainTime = Temporal.PlainTime.from("13:45:30");
    const formatter = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    });
    const result = formatTemporal(plainTime, formatter);
    expect(result).toBe("1:45:30 PM");
  });

  test("should format Temporal.ZonedDateTime correctly", () => {
    const zonedDateTime = Temporal.ZonedDateTime.from(
      "2023-05-15T13:45:30+08:00[Asia/Manila]",
    );
    const formatter = new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
      timeZoneName: "longGeneric",
    });
    const result = formatTemporal(zonedDateTime, formatter);
    expect(result).toMatch(
      /^May 15, 2023 at 1:45:30 (PM|in the afternoon) Philippine Standard Time$/,
    );
  });

  test("should format Temporal.Instant correctly", () => {
    const instant = Temporal.Instant.fromEpochMilliseconds(1_714_857_930_000);
    const formatter = new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
    const result = formatTemporal(instant, formatter);
    expect(result).toBe("May 4, 2024");
  });

  test("should format Temporal.PlainMonthDay correctly", () => {
    const plainMonthDay = Temporal.PlainMonthDay.from({
      month: 5,
      day: 15,
    });
    const formatter = new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
    });
    const result = formatTemporal(plainMonthDay, formatter);
    expect(result).toBe("May 15");
  });

  test("should format a non-ISO Temporal.PlainYearMonth in its own calendar", () => {
    const hebrewYearMonth = Temporal.PlainDate.from("2023-05-15")
      .withCalendar("hebrew")
      .toPlainYearMonth();
    const formatter = new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
    });
    const result = formatTemporal(hebrewYearMonth, formatter);
    expect(result).toBe("Iyar 5783");
  });

  test("should format a leap-day Temporal.PlainMonthDay", () => {
    const leapDay = Temporal.PlainMonthDay.from({ month: 2, day: 29 });
    const formatter = new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
    });
    const result = formatTemporal(leapDay, formatter);
    expect(result).toBe("February 29");
  });
});
