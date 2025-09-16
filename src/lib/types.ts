import { LucideIcon } from "lucide-react";

export interface Highlight {
  title: string;
  icon: LucideIcon;
  color: string;
}

export interface PlannerProps {
  id: string;
  title: string;
  images: string[]; // we will assign eventImages
  features: string[];
  highlights: Highlight[];
  phone: string;
}