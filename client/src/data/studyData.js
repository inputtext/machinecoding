import {
  BookOpen,
  Brain,
  Calculator,
  Code2,
  Database,
  Search,
  Sparkles,
  TrendingUp,
  UsersRound,
} from "lucide-react";

export const quickActions = [
  {
    title: "Find materials",
    description: "Notes, guides and shared resources.",
    icon: Search,
    color: "tile-yellow",
    href: "#features",
  },
  {
    title: "My progress",
    description: "See the little wins add up.",
    icon: TrendingUp,
    color: "tile-lilac",
    href: "#progress",
  },
  {
    title: "Study rooms",
    description: "Learn alongside your people.",
    icon: UsersRound,
    color: "tile-peach",
    href: "#workspace",
  },
  {
    title: "Ask Study AI",
    description: "Get answers grounded in your notes.",
    icon: Sparkles,
    color: "tile-dark",
    href: "#ai-preview",
  },
];

export const members = [
  { name: "Aarav", initials: "AR", tone: "avatar-lilac" },
  { name: "Sana", initials: "SN", tone: "avatar-mint" },
  { name: "Kabir", initials: "KB", tone: "avatar-peach" },
  { name: "Mira", initials: "MR", tone: "avatar-blue" },
  { name: "Riya", initials: "RY", tone: "avatar-pink" },
  { name: "Dev", initials: "DV", tone: "avatar-yellow" },
];

export const studyTopics = [
  {
    id: "algorithms",
    name: "Algorithms",
    icon: Code2,
    x: 24,
    y: 55,
    color: "topic-lilac",
    description: "Break problems into smaller steps and practise patterns together.",
    progress: 72,
    detail: "Binary search · Trees · Graphs",
  },
  {
    id: "mathematics",
    name: "Mathematics",
    icon: Calculator,
    x: 49,
    y: 59,
    color: "topic-peach",
    description: "Build strong foundations with shared examples and short practice sets.",
    progress: 48,
    detail: "Discrete maths · Probability",
  },
  {
    id: "databases",
    name: "Databases",
    icon: Database,
    x: 74,
    y: 54,
    color: "topic-yellow",
    description: "Connect database concepts with queries, schemas and real examples.",
    progress: 61,
    detail: "SQL · Normalisation · Indexes",
  },
  {
    id: "systems",
    name: "Operating systems",
    icon: BookOpen,
    x: 34,
    y: 86,
    color: "topic-mint",
    description: "Understand processes, memory and scheduling at your own pace.",
    progress: 35,
    detail: "Processes · Threads · Memory",
  },
  {
    id: "ai",
    name: "AI & ML",
    icon: Brain,
    x: 65,
    y: 86,
    color: "topic-pink",
    description: "Explore machine learning concepts with your study group.",
    progress: 27,
    detail: "Python · Models · Evaluation",
  },
];

export const sharedMaterials = [
  { title: "DSA quick notes", meta: "PDF · 12 pages", tone: "file-purple" },
  { title: "DBMS revision", meta: "PDF · 8 pages", tone: "file-yellow" },
  { title: "OS study guide", meta: "PDF · 16 pages", tone: "file-mint" },
];