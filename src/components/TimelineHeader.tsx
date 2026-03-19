import { getMonths, getWeeks } from '../utils/dateUtils';

export function TimelineHeader() {
  const months = getMonths();
  const weeks = getWeeks();

  return (
    <div className="sticky top-0 z-20 bg-white border-b border-gray-200 shadow-sm">
      {/* Months Row */}
      <div className="flex h-10 border-b border-gray-200 relative">
        {months.map((month, i) => (
          <div
            key={i}
            className="absolute top-0 bottom-0 flex items-center justify-center font-semibold text-gray-700 border-r border-gray-200 text-sm"
            style={{ left: month.left, width: month.width }}
          >
            {month.label}
          </div>
        ))}
      </div>

      {/* Weeks Row */}
      <div className="flex h-10 relative">
        {weeks.map((week, i) => (
          <div
            key={i}
            className="absolute top-0 bottom-0 flex items-center justify-center text-xs text-gray-600 border-r border-gray-200 group cursor-default"
            style={{ left: week.left, width: week.width }}
          >
            {week.label}
            {/* Tooltip */}
            <div className="absolute hidden group-hover:block bottom-full mb-1 bg-gray-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap z-30">
              {week.startLabel} - {week.endLabel}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
