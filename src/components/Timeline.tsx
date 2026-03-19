import { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { TimelineHeader } from './TimelineHeader';
import { TimelineGrid } from './TimelineGrid';
import { RoadmapEntry, EntryData } from './RoadmapEntry';
import { DAY_WIDTH, ROW_HEIGHT, TIMELINE_WIDTH, getTodayPosition } from '../utils/dateUtils';
import { Plus } from 'lucide-react';

export function Timeline() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [entries, setEntries] = useState<EntryData[]>([
    {
      id: uuidv4(),
      title: 'Project Kickoff',
      x: getTodayPosition() > 0 ? getTodayPosition() : 10 * DAY_WIDTH,
      y: 4,
      width: 7 * DAY_WIDTH,
    },
  ]);

  useEffect(() => {
    if (scrollRef.current) {
      const todayPos = getTodayPosition();
      if (todayPos > 0) {
        // Center today in the view
        scrollRef.current.scrollLeft = Math.max(0, todayPos - scrollRef.current.clientWidth / 2);
      }
    }
  }, []);

  const handleUpdate = (id: string, data: Partial<EntryData>) => {
    setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, ...data } : e)));
  };

  const handleDelete = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const handleAddEntry = () => {
    // Find an empty row or just add to the bottom
    const maxRow = entries.reduce((max, e) => Math.max(max, Math.floor(e.y / ROW_HEIGHT)), -1);
    const newY = (maxRow + 1) * ROW_HEIGHT + 4;

    setEntries((prev) => [
      ...prev,
      {
        id: uuidv4(),
        title: 'New Entry',
        x: getTodayPosition() > 0 ? getTodayPosition() : 10 * DAY_WIDTH,
        y: newY,
        width: 14 * DAY_WIDTH, // 2 weeks default
      },
    ]);
  };

  // Calculate total height needed based on entries
  const maxRow = entries.reduce((max, e) => Math.max(max, Math.floor(e.y / ROW_HEIGHT)), 0);
  const containerHeight = Math.max((maxRow + 5) * ROW_HEIGHT, 400); // At least 400px or 5 rows below max

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
        <h2 className="text-lg font-semibold text-gray-800">Roadmap</h2>
        <button
          onClick={handleAddEntry}
          className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Entry
        </button>
      </div>

      {/* Scrollable Timeline Area */}
      <div ref={scrollRef} className="flex-1 overflow-auto relative">
        <div style={{ width: TIMELINE_WIDTH, minHeight: '100%' }}>
          <TimelineHeader />
          
          <div className="relative" style={{ height: containerHeight }}>
            <TimelineGrid height={containerHeight} />
            
            {/* Entries Layer */}
            <div className="absolute inset-0 z-10">
              {entries.map((entry) => (
                <RoadmapEntry
                  key={entry.id}
                  entry={entry}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
