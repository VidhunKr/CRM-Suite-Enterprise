'use client';

import React from 'react';
import { SavedFilter } from '@/types/filter';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGripVertical, faTrashCan, faBookmark, faStar } from '@fortawesome/free-solid-svg-icons';

function SortableFilterItem({ filter, isSelected, onSelect, onDelete }: {
  filter: SavedFilter; isSelected: boolean; onSelect: () => void; onDelete: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: filter.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 };

  return (
    <div ref={setNodeRef} style={style}
      className={`group flex items-center justify-between p-2.5 rounded-lg border transition-all ${
        isSelected ? 'bg-blue-50 border-blue-200 text-blue-800' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
      }`}>
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <button {...attributes} {...listeners}
          className="p-1 text-gray-300 hover:text-gray-500 cursor-grab active:cursor-grabbing rounded"
          onClick={e => e.stopPropagation()}>
          <FontAwesomeIcon icon={faGripVertical} className="w-3.5 h-3.5" />
        </button>
        <button onClick={onSelect} className="flex items-center gap-2 flex-1 min-w-0 text-left">
          <FontAwesomeIcon icon={filter.isTemplate ? faStar : faBookmark}
            className={`w-3.5 h-3.5 shrink-0 ${filter.isTemplate ? 'text-amber-500' : 'text-blue-400'}`} />
          <span className="text-xs font-semibold truncate">{filter.name}</span>
          {filter.isTemplate && (
            <span className="px-1.5 py-0.5 text-[10px] uppercase font-bold text-amber-700 bg-amber-50 rounded border border-amber-200">
              Preset
            </span>
          )}
        </button>
      </div>
      {!filter.isTemplate && (
        <button onClick={e => { e.stopPropagation(); onDelete(); }}
          className="opacity-0 group-hover:opacity-100 p-1 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded transition-all">
          <FontAwesomeIcon icon={faTrashCan} className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}

interface SavedFiltersListProps {
  filters: SavedFilter[];
  activeFilterId?: string;
  onSelectFilter: (filter: SavedFilter) => void;
  onDeleteFilter: (id: string) => void;
  onReorderFilters: (filters: SavedFilter[]) => void;
}

export function SavedFiltersList({ filters, activeFilterId, onSelectFilter, onDeleteFilter, onReorderFilters }: SavedFiltersListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIdx = filters.findIndex(f => f.id === active.id);
      const newIdx = filters.findIndex(f => f.id === over.id);
      const updated = [...filters];
      const [moved] = updated.splice(oldIdx, 1);
      updated.splice(newIdx, 0, moved);
      onReorderFilters(updated);
    }
  };

  if (!filters.length) return <p className="text-xs text-gray-400 text-center py-2">No saved filters</p>;

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={filters.map(f => f.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-1.5">
          {filters.map(f => (
            <SortableFilterItem key={f.id} filter={f} isSelected={activeFilterId === f.id}
              onSelect={() => onSelectFilter(f)} onDelete={() => onDeleteFilter(f.id)} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
