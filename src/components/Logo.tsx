import { Cake } from "lucide-react";

export function Logo({
  className = "",
  size = "md",
  textSize,
  iconSize,
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  textSize?: string;
  iconSize?: string;
}) {
  const sizeClasses = {
    sm: {
      text: "text-2.5xl",
      icon: "h-5.5 w-5.5",
    },
    md: {
      text: "text-4xl",
      icon: "h-8 w-8",
    },
    lg: {
      text: "text-5xl",
      icon: "h-10 w-10",
    },
  };

  const currentSize = sizeClasses[size] || sizeClasses.md;
  const resolvedText = textSize || currentSize.text;
  const resolvedIcon = iconSize || currentSize.icon;

  return (
    <div className={`inline-flex items-center gap-0.5 ${className}`}>
      <span className={`font-display font-bold text-cream lowercase tracking-tight ${resolvedText}`}>c</span>
      <span className={`font-display font-bold text-cream lowercase tracking-tight ${resolvedText}`}>a</span>
      <span className={`font-display font-bold text-cream lowercase tracking-tight ${resolvedText}`}>k</span>
      <Cake className={`text-gold -mx-0.5 ${resolvedIcon}`} strokeWidth={2.2} />
      <Cake className={`text-gold -mx-0.5 ${resolvedIcon}`} strokeWidth={2.2} />
    </div>
  );
}

