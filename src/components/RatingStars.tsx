import React from 'react';
import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  showText?: boolean;
  size?: 'sm' | 'md';
}

export const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  reviewCount,
  showText = true,
  size = 'sm',
}) => {
  const rounded = Math.round(rating);
  const iconClass = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  return (
    <div className="inline-flex items-center gap-1.5" aria-label={`Rated ${rating} out of 5`}>
      <div className="flex items-center gap-0.5 text-cyan-500 dark:text-cyan-400">
        {[1, 2, 3, 4, 5].map((index) => (
          <Star
            key={index}
            className={`${iconClass} ${
              index <= rounded
                ? 'fill-current'
                : 'text-slate-300 dark:text-slate-600'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>
      {showText && (
        <span className="text-xs font-medium text-slate-600 dark:text-slate-400 tabular-nums">
          {rating.toFixed(1)}
          {typeof reviewCount === 'number' ? ` (${reviewCount})` : ''}
        </span>
      )}
    </div>
  );
};
