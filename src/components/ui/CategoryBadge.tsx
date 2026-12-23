import { getCategoryById } from '@/content/categories.config';
import { cn } from '@/lib/format';

interface CategoryBadgeProps {
  categoryId: string;
  floating?: boolean;
  className?: string;
}

export function CategoryBadge({
  categoryId,
  floating = false,
  className,
}: CategoryBadgeProps) {
  const category = getCategoryById(categoryId);
  if (!category) return null;

  return (
    <span
      style={{
        backgroundColor: floating ? 'rgba(255, 250, 247, 0.94)' : category.badgeBg,
        color: category.badgeText,
      }}
      className={cn(
        'font-tag inline-flex items-center rounded-full px-3 py-1 text-[12px] font-semibold tracking-[0.01em] whitespace-nowrap',
        floating && 'shadow-[0_4px_14px_rgba(45,25,32,0.08)] backdrop-blur-sm',
        className,
      )}
    >
      {category.label}
    </span>
  );
}
