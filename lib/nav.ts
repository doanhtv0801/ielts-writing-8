import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  BookOpen,
  Map,
  PenLine,
  FileText,
  BarChart2,
  Timer,
  AlertCircle,
  SpellCheck2,
  Library,
  FlaskConical,
  LineChart,
  History,
  User,
  Settings,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

export const NAV_SECTIONS: NavSection[] = [
  {
    label: "",
    items: [{ label: "Dashboard", href: "/dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Learn",
    items: [
      { label: "Missions", href: "/missions", icon: BookOpen },
      { label: "Learning Path", href: "/missions?view=path", icon: Map },
    ],
  },
  {
    label: "Practice",
    items: [
      { label: "Writing Practice", href: "/practice", icon: PenLine },
      { label: "Task 1", href: "/practice/task1", icon: FileText },
      { label: "Task 2", href: "/practice/task2", icon: BarChart2 },
      { label: "Exam Simulator", href: "/exam", icon: Timer },
    ],
  },
  {
    label: "Improve",
    items: [
      { label: "Error Bank", href: "/errors", icon: AlertCircle },
      { label: "Grammar", href: "/grammar", icon: SpellCheck2 },
      { label: "Vocabulary", href: "/vocabulary", icon: Library },
      { label: "Essay Lab", href: "/essay-lab", icon: FlaskConical },
    ],
  },
  {
    label: "Progress",
    items: [
      { label: "Analytics", href: "/analytics", icon: LineChart },
      { label: "Writing History", href: "/history", icon: History },
    ],
  },
  {
    label: "Account",
    items: [
      { label: "Profile", href: "/profile", icon: User },
      { label: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

export const ALL_NAV_ITEMS: NavItem[] = NAV_SECTIONS.flatMap((s) => s.items);
