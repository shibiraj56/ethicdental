import {
  Brush,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Syringe,
  type LucideIcon,
} from "lucide-react";

export type Treatment = {
  title: string;
  description: string;
  eyebrow: string;
  image: string;
  icon: LucideIcon;
};
export const treatments: Treatment[] = [
  {
    title: "Dental Implants",
    eyebrow: "Restore with confidence",
    description:
      "Natural-looking, long-term solutions designed around your comfort and wellbeing.",
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=85",
    icon: Sparkles,
  },
  {
    title: "Root Canal Treatment",
    eyebrow: "Relief, gently delivered",
    description:
      "Careful treatment that helps protect your tooth while keeping your visit comfortable.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=85",
    icon: Syringe,
  },
  {
    title: "Teeth Whitening",
    eyebrow: "A brighter expression",
    description:
      "A carefully planned refresh for a naturally radiant, confident smile.",
    image:
      "https://images.unsplash.com/photo-1606265752439-1f18756aa9f7?auto=format&fit=crop&w=900&q=85",
    icon: Sparkles,
  },
  {
    title: "Braces & Aligners",
    eyebrow: "Your smile, aligned",
    description:
      "Thoughtful orthodontic care for a comfortable journey and a result you can own.",
    image:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=85",
    icon: ShieldCheck,
  },
  {
    title: "Dental Cleaning",
    eyebrow: "A fresh start",
    description:
      "Professional cleaning that supports your everyday oral-care routine.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=85",
    icon: Brush,
  },
  {
    title: "Tooth Extraction",
    eyebrow: "Care when needed",
    description:
      "Clear guidance and considerate care when removing a tooth is recommended.",
    image:
      "https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=900&q=85",
    icon: HeartHandshake,
  },
];
export const trustPoints: { icon: LucideIcon; title: string; text: string }[] =
  [
    {
      icon: Sparkles,
      title: "Modern Care",
      text: "Contemporary techniques and a calm, considered clinic experience.",
    },
    {
      icon: ShieldCheck,
      title: "Experienced Team",
      text: "Clear guidance and treatment plans built around your needs.",
    },
    {
      icon: HeartHandshake,
      title: "Gentle Treatment",
      text: "A people-first approach from your first conversation to follow-up.",
    },
  ];
