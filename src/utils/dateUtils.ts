import {
  addMonths,
  differenceInDays,
  eachMonthOfInterval,
  eachWeekOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns';

export const DAY_WIDTH = 20;
export const ROW_HEIGHT = 40;

export const TIMELINE_START = startOfWeek(subMonths(new Date(), 1), { weekStartsOn: 1 });
export const TIMELINE_END = endOfWeek(addMonths(new Date(), 6), { weekStartsOn: 1 });

export const TOTAL_DAYS = differenceInDays(TIMELINE_END, TIMELINE_START) + 1;
export const TIMELINE_WIDTH = TOTAL_DAYS * DAY_WIDTH;

export const getMonths = () => {
  const months = eachMonthOfInterval({ start: TIMELINE_START, end: TIMELINE_END });
  return months.map((month) => {
    const start = startOfMonth(month) < TIMELINE_START ? TIMELINE_START : startOfMonth(month);
    const end = endOfMonth(month) > TIMELINE_END ? TIMELINE_END : endOfMonth(month);
    const days = differenceInDays(end, start) + 1;
    const offsetDays = differenceInDays(start, TIMELINE_START);

    return {
      date: month,
      label: format(month, 'MMM yyyy'),
      width: days * DAY_WIDTH,
      left: offsetDays * DAY_WIDTH,
    };
  });
};

export const getWeeks = () => {
  const weeks = eachWeekOfInterval({ start: TIMELINE_START, end: TIMELINE_END }, { weekStartsOn: 1 });
  return weeks.map((week, index) => {
    const start = week;
    const end = endOfWeek(week, { weekStartsOn: 1 });
    const offsetDays = differenceInDays(start, TIMELINE_START);

    // Determine week number within the month
    // A simple way is to just count weeks per month, or just label them W1, W2, etc.
    const monthStart = startOfMonth(start);
    const weekIndexInMonth = Math.floor(differenceInDays(start, monthStart) / 7) + 1;

    return {
      date: week,
      label: `Week ${weekIndexInMonth}`,
      startLabel: format(start, 'MMM d'),
      endLabel: format(end, 'MMM d'),
      width: 7 * DAY_WIDTH,
      left: offsetDays * DAY_WIDTH,
    };
  });
};

export const getTodayPosition = () => {
  const today = new Date();
  if (today < TIMELINE_START || today > TIMELINE_END) return -1;
  return differenceInDays(today, TIMELINE_START) * DAY_WIDTH;
};

export const dateToPosition = (date: Date) => {
  return differenceInDays(date, TIMELINE_START) * DAY_WIDTH;
};

export const positionToDate = (position: number) => {
  const days = Math.round(position / DAY_WIDTH);
  const date = new Date(TIMELINE_START);
  date.setDate(date.getDate() + days);
  return date;
};
