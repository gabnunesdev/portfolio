import React from 'react';

interface TagListProps {
  items: string[];
  label?: string;
  className?: string;
}

export const TagList: React.FC<TagListProps> = ({ items, label, className = '' }) => (
  <ul className={`flex flex-wrap gap-2 ${className}`} aria-label={label}>
    {items.map((item) => (
      <li key={item} className="tag">
        {item}
      </li>
    ))}
  </ul>
);
