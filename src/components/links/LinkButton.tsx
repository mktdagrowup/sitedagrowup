import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface LinkButtonProps {
  href?: string;
  onClick?: () => void;
  icon?: LucideIcon;
  emoji?: string;
  children: React.ReactNode;
  variant?: "green" | "red" | "blue" | "outline" | "whatsapp" | "baby" | "kids" | "grade";
  className?: string;
  external?: boolean;
  delay?: number;
}

export function LinkButton({
  href,
  onClick,
  icon: Icon,
  emoji,
  children,
  variant = "outline",
  className,
  external = true,
  delay = 0,
}: LinkButtonProps) {
  const content = (
    <>
      {emoji && <span className="text-xl">{emoji}</span>}
      {Icon && <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />}
      <span className="min-w-0 flex-1 text-center text-balance break-words">{children}</span>
    </>
  );

  const classes = cn("tree-btn", `tree-btn-${variant}`, "animate-slide-up", className);

  const style = { animationDelay: `${delay}ms` };

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={classes}
        style={style}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes} style={style}>
      {content}
    </button>
  );
}
