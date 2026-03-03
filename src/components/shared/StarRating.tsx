import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  count?: number;
  size?: 'sm' | 'md';
}

export function StarRating({ rating, count, size = 'sm' }: StarRatingProps) {
  const starSize = size === 'sm' ? 12 : 16;
  
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map(i => (
          <Star
            key={i}
            size={starSize}
            className={i <= Math.floor(rating) ? 'fill-[#FF9644] text-[#FF9644]' : 'text-[#F0E4C8]'}
          />
        ))}
      </div>
      <span className={`text-[#A07850] ${size === 'sm' ? 'text-xs' : 'text-sm'}`}>
        {rating.toFixed(1)}
        {count !== undefined && <span className="ml-1">({count.toLocaleString()})</span>}
      </span>
    </div>
  );
}
