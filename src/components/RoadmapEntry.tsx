import { Rnd } from 'react-rnd';
import { GripVertical } from 'lucide-react';
import { DAY_WIDTH, ROW_HEIGHT } from '../utils/dateUtils';

export interface EntryData {
  id: string;
  title: string;
  x: number;
  y: number;
  width: number;
}

interface RoadmapEntryProps {
  entry: EntryData;
  onUpdate: (id: string, data: Partial<EntryData>) => void;
  onDelete: (id: string) => void;
}

export function RoadmapEntry({ entry, onUpdate, onDelete }: RoadmapEntryProps) {
  return (
    <Rnd
      size={{ width: entry.width, height: ROW_HEIGHT - 8 }}
      position={{ x: entry.x, y: entry.y }}
      onDragStop={(e, d) => {
        // Snap vertically to rows with 4px margin
        const snappedY = Math.round(d.y / ROW_HEIGHT) * ROW_HEIGHT + 4;
        onUpdate(entry.id, { x: d.x, y: snappedY });
      }}
      onResizeStop={(e, direction, ref, delta, position) => {
        onUpdate(entry.id, {
          width: parseInt(ref.style.width, 10),
          x: position.x,
        });
      }}
      bounds="parent"
      dragAxis="both"
      enableResizing={{
        left: true,
        right: true,
        top: false,
        bottom: false,
        topLeft: false,
        topRight: false,
        bottomLeft: false,
        bottomRight: false,
      }}
      cancel=".cancel-drag"
      className="z-10 bg-indigo-500 text-white rounded shadow-sm flex items-center px-1 cursor-move overflow-hidden group"
      minWidth={DAY_WIDTH * 2} // Minimum 2 days width
      dragGrid={[DAY_WIDTH, 1]} // Snap to days horizontally, free vertically (snapped on stop)
      resizeGrid={[DAY_WIDTH, 1]}
      resizeHandleClasses={{
        left: 'w-2 h-full cursor-col-resize absolute left-0 top-0 opacity-0 group-hover:opacity-100 bg-indigo-600/50 hover:bg-indigo-600 transition-colors',
        right: 'w-2 h-full cursor-col-resize absolute right-0 top-0 opacity-0 group-hover:opacity-100 bg-indigo-600/50 hover:bg-indigo-600 transition-colors',
      }}
    >
      <div className="flex-shrink-0 text-indigo-300 mr-1 opacity-50 group-hover:opacity-100 transition-opacity">
        <GripVertical className="w-4 h-4" />
      </div>
      <input
        type="text"
        value={entry.title}
        onChange={(e) => onUpdate(entry.id, { title: e.target.value })}
        className="cancel-drag bg-transparent border-none outline-none text-sm font-medium w-full text-white placeholder-indigo-200"
        placeholder="Entry title..."
      />
      <button
        onClick={() => onDelete(entry.id)}
        className="cancel-drag ml-1 mr-1 opacity-0 group-hover:opacity-100 text-indigo-200 hover:text-white transition-opacity flex-shrink-0"
        title="Delete"
      >
        &times;
      </button>
    </Rnd>
  );
}
