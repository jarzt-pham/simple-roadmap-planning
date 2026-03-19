import { getWeeks, getTodayPosition, TIMELINE_WIDTH, ROW_HEIGHT } from '../utils/dateUtils';

export function TimelineGrid({ height }: { height: number }) {
  const weeks = getWeeks();
  const todayPos = getTodayPosition();
  const numRows = Math.ceil(height / ROW_HEIGHT);

  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      {/* Horizontal Row lines */}
      {Array.from({ length: numRows }).map((_, i) => (
        <div
          key={`row-${i}`}
          className="absolute left-0 right-0 border-b border-gray-100"
          style={{ top: (i + 1) * ROW_HEIGHT, height: 1 }}
        />
      ))}

      {/* Vertical Week lines */}
      {weeks.map((week, i) => (
        <div
          key={`col-${i}`}
          className="absolute top-0 bottom-0 border-l border-gray-100"
          style={{ left: week.left }}
        />
      ))}

      {/* Today line */}
      {todayPos >= 0 && (
        <div
          className="absolute top-0 bottom-0 border-l-2 border-red-500 z-10"
          style={{ left: todayPos }}
        >
          <div className="absolute top-1 -translate-x-1/2 bg-red-500 text-white text-[10px] px-1 rounded">
            Today
          </div>
        </div>
      )}
    </div>
  );
}
