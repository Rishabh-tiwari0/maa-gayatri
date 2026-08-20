import {
  Heart,
  Bone,
  Brain,
  Stethoscope,
  HeartPulse,
  Baby,
  Ear,
  Sparkles,
  Siren,
  Droplet,
  Activity,
  Droplets,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Heart,
  Bone,
  Brain,
  Stethoscope,
  HeartPulse,
  Baby,
  Ear,
  Sparkles,
  Siren,
  Droplet,
  Activity,
  Droplets,
};

export function SpecialityIcon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Activity;
  return <Icon className={className} />;
}
