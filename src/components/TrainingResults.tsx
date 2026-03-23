import React, { useState, useCallback } from 'react';
import { Checkbox } from '@fluentui/react/lib/Checkbox';
import { TrainingItem } from '../types';

interface TrainingResultsProps {
  items: TrainingItem[];
  selectedItems: TrainingItem[];
  onToggleItem: (item: TrainingItem) => void;
}

const ITEMS_PER_PAGE = 10;

export const TrainingResults: React.FC<TrainingResultsProps> = ({
  items,
  selectedItems,
  onToggleItem,
}) => {
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const visibleItems = items.slice(0, visibleCount);
  const hasMore = visibleCount < items.length;

  const isSelected = useCallback(
    (id: string) => selectedItems.some((s) => s.id === id),
    [selectedItems]
  );

  const handleLoadMore = useCallback(() => {
    setVisibleCount((c) => c + ITEMS_PER_PAGE);
  }, []);

  return (
    <div className="training-results">
      <div className="results-header">
        <span className="results-count">
          Showing {Math.min(visibleCount, items.length)} of {items.length} results
          {selectedItems.length > 0 && ` · ${selectedItems.length} selected`}
        </span>
      </div>

      {visibleItems.map((item) => (
        <TrainingCard
          key={item.id}
          item={item}
          checked={isSelected(item.id)}
          onToggle={onToggleItem}
        />
      ))}

      {hasMore && (
        <button
          className="load-more-btn"
          onClick={handleLoadMore}
          id="load-more-button"
        >
          Load More ({items.length - visibleCount} remaining)
        </button>
      )}
    </div>
  );
};

/* ---- Training Card sub-component ---- */

interface TrainingCardProps {
  item: TrainingItem;
  checked: boolean;
  onToggle: (item: TrainingItem) => void;
}

const TrainingCard: React.FC<TrainingCardProps> = ({ item, checked, onToggle }) => {
  const handleClick = useCallback(() => onToggle(item), [item, onToggle]);

  return (
    <div
      className={`training-card ${checked ? 'checked' : ''}`}
      onClick={handleClick}
      id={`training-card-${item.id}`}
    >
      <Checkbox
        checked={checked}
        onChange={handleClick}
        className="training-checkbox"
      />
      <div className="training-card-content">
        <div className="training-card-title">{item.title}</div>
        <div className="training-card-desc">{item.description}</div>
        <div className="training-card-meta">
          <span className="meta-tag category">{item.category}</span>
          <span className="meta-tag level">{item.level}</span>
          <span className="meta-tag">{item.duration}</span>
          <span className="meta-tag">{item.format}</span>
          <span className="meta-tag">{item.provider}</span>
        </div>
      </div>
    </div>
  );
};
