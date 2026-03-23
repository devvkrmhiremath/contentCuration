import React, { useMemo } from 'react';
import { TrainingItem } from '../types';

interface SelectedItemsPanelProps {
  items: TrainingItem[];
  visible: boolean;
  onRemoveItem: (item: TrainingItem) => void;
  onClearAll: () => void;
  onClose: () => void;
  onPreview: () => void;
}

/** Group items by category */
function groupByCategory(items: TrainingItem[]): Map<string, TrainingItem[]> {
  const grouped = new Map<string, TrainingItem[]>();
  items.forEach((item) => {
    const existing = grouped.get(item.category) || [];
    existing.push(item);
    grouped.set(item.category, existing);
  });
  return grouped;
}

export const SelectedItemsPanel: React.FC<SelectedItemsPanelProps> = ({
  items,
  visible,
  onRemoveItem,
  onClearAll,
  onClose,
  onPreview,
}) => {
  const grouped = useMemo(() => groupByCategory(items), [items]);

  if (!visible) return null;

  return (
    <div className="selected-panel">
      <div className="selected-panel-header">
        <div className="selected-panel-title">
          Selected Trainings
          <span className="selected-panel-count">{items.length}</span>
        </div>
        <button className="selected-panel-close" onClick={onClose} title="Close panel">
          ✕
        </button>
      </div>

      <div className="selected-panel-body">
        {items.length === 0 ? (
          <div className="selected-panel-empty">
            No trainings selected yet. Search and select items to build your PDF report.
          </div>
        ) : (
          <>
            {Array.from(grouped.entries()).map(([category, categoryItems]) => (
              <div key={category} className="selected-panel-group">
                <div className="selected-panel-group-header">
                  <span className="selected-panel-category">{category}</span>
                  <span className="selected-panel-group-count">{categoryItems.length}</span>
                </div>
                {categoryItems.map((item) => (
                  <div key={item.id} className="selected-panel-item">
                    <div className="selected-panel-item-info">
                      <div className="selected-panel-item-title">{item.title}</div>
                      <div className="selected-panel-item-meta">
                        {item.duration} · {item.provider}
                      </div>
                    </div>
                    <button
                      className="selected-panel-remove"
                      onClick={() => onRemoveItem(item)}
                      title="Remove"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            ))}
          </>
        )}
      </div>

      {items.length > 0 && (
        <div className="selected-panel-footer">
          <button className="btn-secondary" onClick={onClearAll}>
            Clear All
          </button>
          <button className="btn-primary" onClick={onPreview}>
            📄 Preview PDF
          </button>
        </div>
      )}
    </div>
  );
};
