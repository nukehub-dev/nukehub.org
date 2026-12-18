import { useCountUp } from "@lib/useCountUp";
import { getIcon } from "@lib/icons";

interface HeroStatCardProps {
  iconName: string;
  label: string;
  value: string;
  numericValue?: number;
}

function renderIcon(iconName: string) {
  const Icon = getIcon(iconName);
  if (!Icon) return null;
  return <Icon className="h-4 w-4 sm:h-5 sm:w-5" />;
}

export function HeroStatCard({
  iconName,
  label,
  value,
  numericValue,
}: HeroStatCardProps) {
  const suffix =
    numericValue !== undefined ? value.replace(String(numericValue), "") : "";
  const { displayValue, ref } = useCountUp(numericValue || 0, 1.5, suffix);
  const isNumeric = numericValue !== undefined;

  return (
    <div
      ref={ref}
      className="flex items-center justify-center gap-3 sm:justify-start"
    >
      <div className="hidden text-primary sm:block">{renderIcon(iconName)}</div>
      <div className="text-center sm:text-left">
        <div className="text-xl font-semibold tracking-tight sm:text-2xl">
          {isNumeric ? displayValue : value}
        </div>
        <div className="text-xs leading-tight text-muted-foreground sm:text-sm">
          {label}
        </div>
      </div>
    </div>
  );
}
