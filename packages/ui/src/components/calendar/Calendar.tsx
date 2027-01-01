
import {
  forwardRef,
  useEffect,
  useMemo,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
} from "react";

import "./Calendar.css";

export type CalendarSize = "sm" | "md" | "lg";
export type CalendarMode = "day" | "month" | "year";

export interface CalendarProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  mode?: CalendarMode;

  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;

  min?: string;
  max?: string;
  disabledDates?: string[];

  minMonth?: string;
  maxMonth?: string;
  disabledMonths?: string[];

  minYear?: number;
  maxYear?: number;
  disabledYears?: number[];

  yearRange?: number;

  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  showOutsideDays?: boolean;
  showTodayButton?: boolean;
  showNavigation?: boolean;

  size?: CalendarSize;
  locale?: string;
}

const WEEKDAY_KEYS = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
];

function parseDate(value?: string): Date | null {
  if (!value) return null;

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);

  const date = new Date(year, month, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

function parseMonth(value?: string): Date | null {
  if (!value || !/^\d{4}-\d{2}$/.test(value)) {
    return null;
  }

  const [year, month] = value.split("-").map(Number);

  if (month < 1 || month > 12) return null;

  return new Date(year, month - 1, 1);
}

function parseYear(value?: string): number | null {
  if (!value || !/^\d{4}$/.test(value)) {
    return null;
  }

  const year = Number(value);

  return Number.isInteger(year) ? year : null;
}

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatMonth(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");

  return `${year}-${month}`;
}

function normalizeDate(date: Date): Date {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );
}

function addDays(date: Date, amount: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

function isSameDay(first: Date, second: Date): boolean {
  return formatDate(first) === formatDate(second);
}

function getInitialView(value: string, mode: CalendarMode): Date {
  if (mode === "month") {
    return parseMonth(value) ?? new Date();
  }

  if (mode === "year") {
    const year = parseYear(value);
    return year ? new Date(year, 0, 1) : new Date();
  }

  return parseDate(value) ?? new Date();
}

function getYearRangeStart(year: number, range: number): number {
  return Math.floor(year / range) * range;
}

function changeYearPreservingDate(
  date: Date,
  year: number,
): Date {
  const month = date.getMonth();
  const day = date.getDate();

  const result = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0).getDate();

  result.setDate(Math.min(day, lastDay));

  return result;
}

export const Calendar = forwardRef<
  HTMLDivElement,
  CalendarProps
>(function Calendar(
  {
    mode = "day",
    value,
    defaultValue,
    onValueChange,
    min,
    max,
    disabledDates = [],
    minMonth,
    maxMonth,
    disabledMonths = [],
    minYear,
    maxYear,
    disabledYears = [],
    yearRange = 12,
    weekStartsOn = 0,
    showOutsideDays = true,
    showTodayButton = true,
    showNavigation = true,
    size = "md",
    locale = "en",
    className,
    ...props
  },
  ref,
) {
  const isControlled = value !== undefined;

  const [internalValue, setInternalValue] = useState(
    defaultValue ?? "",
  );

  const selectedValue = isControlled
    ? value ?? ""
    : internalValue;

  const selectedDate =
    mode === "day" ? parseDate(selectedValue) : null;

  const selectedMonth =
    mode === "month" ? parseMonth(selectedValue) : null;

  const selectedYear =
    mode === "year" ? parseYear(selectedValue) : null;

  const [viewDate, setViewDate] = useState(() =>
    getInitialView(selectedValue, mode),
  );

  // This controls which grid is currently visible.
  // In standalone month/year modes, the prop determines the grid.
  const [viewMode, setViewMode] = useState<CalendarMode>("day");

  const activeViewMode = mode === "day" ? viewMode : mode;

  const safeYearRange =
    Number.isInteger(yearRange) && yearRange > 0
      ? yearRange
      : 12;

  useEffect(() => {
    setViewDate(getInitialView(selectedValue, mode));
  }, [selectedValue, mode]);

  useEffect(() => {
    if (mode !== "day") {
      setViewMode("day");
    }
  }, [mode]);

  const today = normalizeDate(new Date());
  const todayDateValue = formatDate(today);
  const todayMonthValue = formatMonth(today);
  const todayYearValue = today.getFullYear();

  const disabledDateSet = useMemo(
    () => new Set(disabledDates),
    [disabledDates],
  );

  const disabledMonthSet = useMemo(
    () => new Set(disabledMonths),
    [disabledMonths],
  );

  const disabledYearSet = useMemo(
    () => new Set(disabledYears),
    [disabledYears],
  );

  const weekdays = useMemo(() => {
    return Array.from({ length: 7 }, (_, index) => {
      const dayIndex = (weekStartsOn + index) % 7;
      return WEEKDAY_KEYS[dayIndex];
    });
  }, [weekStartsOn]);

  const monthNames = useMemo(() => {
    try {
      const formatter = new Intl.DateTimeFormat(locale, {
        month: "long",
      });

      return Array.from({ length: 12 }, (_, index) =>
        formatter.format(new Date(2024, index, 1)),
      );
    } catch {
      return [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December",
      ];
    }
  }, [locale]);

  const monthOnlyLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
  }).format(viewDate);

  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(viewDate);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(
      viewDate.getFullYear(),
      viewDate.getMonth(),
      1,
    );

    const offset =
      (firstDay.getDay() - weekStartsOn + 7) % 7;

    const gridStart = addDays(firstDay, -offset);

    return Array.from({ length: 42 }, (_, index) =>
      addDays(gridStart, index),
    );
  }, [viewDate, weekStartsOn]);

  const yearRangeStart = getYearRangeStart(
    viewDate.getFullYear(),
    safeYearRange,
  );

  const visibleYears = useMemo(
    () =>
      Array.from(
        { length: safeYearRange },
        (_, index) => yearRangeStart + index,
      ),
    [yearRangeStart, safeYearRange],
  );

  const isDateDisabled = (date: Date): boolean => {
    const dateString = formatDate(date);

    return (
      (Boolean(min) && dateString < min!) ||
      (Boolean(max) && dateString > max!) ||
      disabledDateSet.has(dateString)
    );
  };

  const isMonthDisabled = (date: Date): boolean => {
    const monthValue = formatMonth(date);

    return (
      (Boolean(minMonth) && monthValue < minMonth!) ||
      (Boolean(maxMonth) && monthValue > maxMonth!) ||
      disabledMonthSet.has(monthValue)
    );
  };

  const isYearDisabled = (year: number): boolean => {
    return (
      (minYear !== undefined && year < minYear) ||
      (maxYear !== undefined && year > maxYear) ||
      disabledYearSet.has(year)
    );
  };

  const selectValue = (nextValue: string) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }

    onValueChange?.(nextValue);
  };

  const selectDate = (date: Date) => {
    if (isDateDisabled(date)) return;

    selectValue(formatDate(date));
  };

  const openMonthSelection = () => {
    if (mode === "day") {
      setViewMode("month");
    }
  };

  const openYearSelection = () => {
    if (mode === "day") {
      setViewMode("year");
    }
  };

  const selectMonth = (monthIndex: number) => {
    const date = new Date(
      viewDate.getFullYear(),
      monthIndex,
      1,
    );

    if (isMonthDisabled(date)) return;

    if (mode === "day") {
      // Change the displayed month without changing the selected date.
      setViewDate(date);
      setViewMode("day");
      return;
    }

    selectValue(formatMonth(date));
  };

  const selectYear = (year: number) => {
    if (isYearDisabled(year)) return;

    if (mode === "day") {
      // Preserve the viewed month and day where possible.
      setViewDate(
        changeYearPreservingDate(viewDate, year),
      );
      setViewMode("day");
      return;
    }

    selectValue(String(year));
  };

  const goToPrevious = () => {
    if (activeViewMode === "day") {
      setViewDate(
        new Date(
          viewDate.getFullYear(),
          viewDate.getMonth() - 1,
          1,
        ),
      );
      return;
    }

    if (activeViewMode === "month") {
      setViewDate(
        new Date(viewDate.getFullYear() - 1, 0, 1),
      );
      return;
    }

    setViewDate(
      new Date(
        viewDate.getFullYear() - safeYearRange,
        0,
        1,
      ),
    );
  };

  const goToNext = () => {
    if (activeViewMode === "day") {
      setViewDate(
        new Date(
          viewDate.getFullYear(),
          viewDate.getMonth() + 1,
          1,
        ),
      );
      return;
    }

    if (activeViewMode === "month") {
      setViewDate(
        new Date(viewDate.getFullYear() + 1, 0, 1),
      );
      return;
    }

    setViewDate(
      new Date(
        viewDate.getFullYear() + safeYearRange,
        0,
        1,
      ),
    );
  };

  const goToToday = () => {
    if (mode === "day") {
      setViewDate(today);
      setViewMode("day");

      if (!isDateDisabled(today)) {
        selectDate(today);
      }

      return;
    }

    if (mode === "month") {
      if (!isMonthDisabled(today)) {
        selectValue(todayMonthValue);
      }

      return;
    }

    if (!isYearDisabled(todayYearValue)) {
      selectValue(String(todayYearValue));
    }
  };

  const handleDateKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    date: Date,
  ) => {
    let nextDate: Date | null = null;

    switch (event.key) {
      case "ArrowLeft":
        nextDate = addDays(date, -1);
        break;

      case "ArrowRight":
        nextDate = addDays(date, 1);
        break;

      case "ArrowUp":
        nextDate = addDays(date, -7);
        break;

      case "ArrowDown":
        nextDate = addDays(date, 7);
        break;

      case "Home":
        nextDate = addDays(
          date,
          -((date.getDay() - weekStartsOn + 7) % 7),
        );
        break;

      case "End":
        nextDate = addDays(
          date,
          6 - ((date.getDay() - weekStartsOn + 7) % 7),
        );
        break;

      default:
        return;
    }

    event.preventDefault();

    if (isDateDisabled(nextDate)) return;

    setViewDate(
      new Date(
        nextDate.getFullYear(),
        nextDate.getMonth(),
        1,
      ),
    );

    selectDate(nextDate);
  };

  const headerLabel =
    activeViewMode === "year"
      ? `${yearRangeStart} – ${
          yearRangeStart + safeYearRange - 1
        }`
      : null;

  const classes = [
    "ds-calendar",
    `ds-calendar--${size}`,
    `ds-calendar--${mode}`,
    `ds-calendar--view-${activeViewMode}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={ref}
      className={classes}
      {...props}
    >
      <div className="ds-calendar__header">
        {showNavigation && (
          <button
            type="button"
            className="ds-calendar__nav"
            onClick={goToPrevious}
            aria-label={
              activeViewMode === "day"
                ? "Previous month"
                : activeViewMode === "month"
                  ? "Previous year"
                  : "Previous year range"
            }
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M12.5 4.5L7 10L12.5 15.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}

        <div
          className="ds-calendar__heading"
          aria-live="polite"
        >
          {mode === "day" && activeViewMode === "day" && (
            <>
              <button
                type="button"
                className="ds-calendar__header-select"
                onClick={openMonthSelection}
                aria-label="Choose month"
                aria-haspopup="true"
              >
                {monthOnlyLabel}
              </button>

              <button
                type="button"
                className="ds-calendar__header-select"
                onClick={openYearSelection}
                aria-label="Choose year"
                aria-haspopup="true"
              >
                {viewDate.getFullYear()}
              </button>
            </>
          )}

          {mode === "day" && activeViewMode === "month" && (
            <button
              type="button"
              className="ds-calendar__header-select"
              onClick={openYearSelection}
              aria-label="Choose year"
              aria-haspopup="true"
            >
              {viewDate.getFullYear()}
            </button>
          )}

          {headerLabel && (
            <h3 className="ds-calendar__month">
              {headerLabel}
            </h3>
          )}

          {mode !== "day" && activeViewMode === "month" && (
            <h3 className="ds-calendar__month">
              {viewDate.getFullYear()}
            </h3>
          )}
        </div>

        {showNavigation && (
          <button
            type="button"
            className="ds-calendar__nav"
            onClick={goToNext}
            aria-label={
              activeViewMode === "day"
                ? "Next month"
                : activeViewMode === "month"
                  ? "Next year"
                  : "Next year range"
            }
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M7.5 4.5L13 10L7.5 15.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>

      {activeViewMode === "day" && (
        <div
          className="ds-calendar__grid"
          role="grid"
          aria-label={monthLabel}
        >
          <div
            className="ds-calendar__weekdays"
            role="row"
          >
            {weekdays.map((day) => (
              <div
                key={day}
                className="ds-calendar__weekday"
                role="columnheader"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="ds-calendar__days">
            {calendarDays.map((date) => {
              const dateString = formatDate(date);
              const isCurrentMonth =
                date.getMonth() === viewDate.getMonth();

              const isSelected =
                selectedDate !== null &&
                isSameDay(date, selectedDate);

              const isToday = isSameDay(date, today);
              const isDisabled = isDateDisabled(date);

              if (!showOutsideDays && !isCurrentMonth) {
                return (
                  <div
                    key={dateString}
                    className="ds-calendar__empty-day"
                    role="gridcell"
                  />
                );
              }

              return (
                <div
                  key={dateString}
                  className="ds-calendar__cell"
                  role="gridcell"
                  aria-selected={isSelected}
                >
                  <button
                    type="button"
                    className={[
                      "ds-calendar__day",
                      isSelected &&
                        "ds-calendar__day--selected",
                      isToday &&
                        "ds-calendar__day--today",
                      !isCurrentMonth &&
                        "ds-calendar__day--outside",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    disabled={isDisabled}
                    aria-label={new Intl.DateTimeFormat(
                      locale,
                      { dateStyle: "full" },
                    ).format(date)}
                    aria-pressed={isSelected}
                    aria-current={
                      isToday ? "date" : undefined
                    }
                    onClick={() => selectDate(date)}
                    onKeyDown={(event) =>
                      handleDateKeyDown(event, date)
                    }
                  >
                    {date.getDate()}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeViewMode === "month" && (
        <div
          className="ds-calendar__months"
          role="group"
          aria-label={`Months in ${viewDate.getFullYear()}`}
        >
          {monthNames.map((monthName, index) => {
            const monthDate = new Date(
              viewDate.getFullYear(),
              index,
              1,
            );

            const monthValue = formatMonth(monthDate);

            const isSelected =
              mode === "month"
                ? selectedMonth !== null &&
                  formatMonth(selectedMonth) === monthValue
                : viewDate.getMonth() === index;

            const isToday =
              todayMonthValue === monthValue;

            return (
              <button
                key={monthValue}
                type="button"
                className={[
                  "ds-calendar__month-option",
                  isSelected &&
                    "ds-calendar__month-option--selected",
                  isToday &&
                    "ds-calendar__month-option--today",
                ]
                  .filter(Boolean)
                  .join(" ")}
                disabled={isMonthDisabled(monthDate)}
                aria-pressed={isSelected}
                onClick={() => selectMonth(index)}
              >
                {monthName}
              </button>
            );
          })}
        </div>
      )}

      {activeViewMode === "year" && (
        <div
          className="ds-calendar__years"
          role="group"
          aria-label="Select year"
        >
          {visibleYears.map((year) => {
            const isSelected =
              mode === "year"
                ? selectedYear === year
                : viewDate.getFullYear() === year;

            const isToday = todayYearValue === year;

            return (
              <button
                key={year}
                type="button"
                className={[
                  "ds-calendar__year-option",
                  isSelected &&
                    "ds-calendar__year-option--selected",
                  isToday &&
                    "ds-calendar__year-option--today",
                ]
                  .filter(Boolean)
                  .join(" ")}
                disabled={isYearDisabled(year)}
                aria-pressed={isSelected}
                onClick={() => selectYear(year)}
              >
                {year}
              </button>
            );
          })}
        </div>
      )}

      {showTodayButton && (
        <div className="ds-calendar__footer">
          <button
            type="button"
            className="ds-calendar__today"
            onClick={goToToday}
          >
            {mode === "day"
              ? "Today"
              : mode === "month"
                ? "Current month"
                : "Current year"}
          </button>
        </div>
      )}
    </div>
  );
});

Calendar.displayName = "Calendar";

export default Calendar;
