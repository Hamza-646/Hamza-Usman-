import React from "react";
import {
  Code2,
  Shield,
  Palette,
  Sparkles,
  Server,
  Workflow,
  Database,
  Layers,
  Cpu,
  GitBranch,
  Cloud,
  Terminal,
  Globe,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Calendar,
  Briefcase,
  GraduationCap,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Phone,
  MapPin,
  Sun,
  Moon,
  CheckCircle2,
  Download,
  Award,
  BookOpen,
  Send,
  HelpCircle,
  FileText,
  MousePointerClick
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  Code2,
  Shield,
  Palette,
  Sparkles,
  Server,
  Workflow,
  Database,
  Layers,
  Cpu,
  GitBranch,
  Cloud,
  Terminal,
  Globe,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Calendar,
  Briefcase,
  GraduationCap,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Phone,
  MapPin,
  Sun,
  Moon,
  CheckCircle2,
  Download,
  Award,
  BookOpen,
  Send,
  HelpCircle,
  FileText,
  MousePointerClick
};

interface IconRendererProps {
  name: string;
  className?: string;
  size?: number;
  fallback?: string;
}

export default function IconRenderer({ name, className = "", size = 20, fallback = "Code2" }: IconRendererProps) {
  // Resolve icon component from name
  const IconComponent = iconMap[name] || iconMap[fallback] || Code2;
  return <IconComponent className={className} size={size} />;
}
