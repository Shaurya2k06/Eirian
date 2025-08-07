import { cn } from "@/lib/utils"

interface IconProps {
  name: string
  className?: string
  size?: "sm" | "md" | "lg"
}

export function Icon({ name, className = "", size = "md" }: IconProps) {
  const sizes = {
    sm: "text-sm",
    md: "text-base", 
    lg: "text-lg"
  }

  const icons: Record<string, string> = {
    // Navigation
    home: "◈",
    document: "◐", 
    users: "◇",
    archive: "◉",
    consent: "◎",
    settings: "◌",
    menu: "≡",
    close: "×",
    logout: "→",
    back: "←",
    
    // Actions
    plus: "+",
    minus: "−",
    edit: "◈",
    delete: "×",
    save: "◉",
    upload: "↑",
    download: "↓",
    
    // Status
    check: "✓",
    error: "!",
    warning: "⚠",
    info: "◉",
    
    // UI
    expand: "▲",
    collapse: "▼",
    next: "→",
    prev: "←",
    external: "↗"
  }

  return (
    <span className={cn(
      "inline-flex items-center justify-center font-normal select-none",
      sizes[size],
      className
    )}>
      {icons[name] || "◈"}
    </span>
  )
}

export default Icon
