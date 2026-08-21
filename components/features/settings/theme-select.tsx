"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Laptop, Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Laptop },
] as const;

export function ThemeSelect() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    // Intentional one-time mount flag — see theme-toggle.tsx for the same
    // documented next-themes hydration-safe pattern.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return (
    <div className="flex gap-2">
      {OPTIONS.map((option) => (
        <Button
          key={option.value}
          type="button"
          variant={mounted && theme === option.value ? "default" : "outline"}
          size="sm"
          onClick={() => setTheme(option.value)}
          className={cn("gap-1.5")}
        >
          <option.icon className="size-3.5" />
          {option.label}
        </Button>
      ))}
    </div>
  );
}
