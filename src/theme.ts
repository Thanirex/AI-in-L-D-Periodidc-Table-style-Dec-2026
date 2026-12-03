import { AITypeName, CategoryName } from './types';

export interface CategoryStyle {
  label: CategoryName;
  shortLabel: string;
  tileBg: string;
  tileBorder: string;
  tileHover: string;
  headerRule: string;
  dot: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  metricBorder: string;
  metricBg: string;
}

export const CATEGORIES: CategoryName[] = [
  'Agentic Workflows',
  'Voice & Roleplay',
  'Coaching & Skills',
  'Assessment & QA',
  'GenAI Video & Animation',
  'GenAI Visuals & Audio',
];

export const AI_TYPES: AITypeName[] = [
  'Agentic AI',
  'Voice Agent',
  'Adaptive AI',
  'GenAI Video/Animation',
  'GenAI Visuals/Audio',
];

export const AI_TYPE_SHAPES: Record<AITypeName, string> = {
  'Agentic AI': '●',
  'Voice Agent': '▲',
  'Adaptive AI': '■',
  'GenAI Video/Animation': '◆',
  'GenAI Visuals/Audio': '★',
};

export const CATEGORY_STYLES: Record<CategoryName, CategoryStyle> = {
  'Agentic Workflows': {
    label: 'Agentic Workflows',
    shortLabel: 'Agentic',
    tileBg: 'bg-[#FCD34D]',
    tileBorder: 'border-[#EAB308]/50',
    tileHover: 'hover:bg-[#FBBF24] hover:border-neutral-950',
    headerRule: 'bg-[#D97706]',
    dot: 'bg-[#D97706]',
    badgeBg: 'bg-[#FEF3C7]',
    badgeText: 'text-[#92400E]',
    badgeBorder: 'border-[#F59E0B]/40',
    metricBorder: 'border-l-[#D97706]',
    metricBg: 'bg-[#FFFBEB]',
  },
  'Voice & Roleplay': {
    label: 'Voice & Roleplay',
    shortLabel: 'Voice',
    tileBg: 'bg-[#FDBA74]',
    tileBorder: 'border-[#EA580C]/35',
    tileHover: 'hover:bg-[#FB923C] hover:border-neutral-950',
    headerRule: 'bg-[#EA580C]',
    dot: 'bg-[#EA580C]',
    badgeBg: 'bg-[#FFEDD5]',
    badgeText: 'text-[#9A3412]',
    badgeBorder: 'border-[#F97316]/40',
    metricBorder: 'border-l-[#EA580C]',
    metricBg: 'bg-[#FFF7ED]',
  },
  'Coaching & Skills': {
    label: 'Coaching & Skills',
    shortLabel: 'Coaching',
    tileBg: 'bg-[#6EE7B7]',
    tileBorder: 'border-[#059669]/35',
    tileHover: 'hover:bg-[#34D399] hover:border-neutral-950',
    headerRule: 'bg-[#059669]',
    dot: 'bg-[#059669]',
    badgeBg: 'bg-[#D1FAE5]',
    badgeText: 'text-[#065F46]',
    badgeBorder: 'border-[#10B981]/40',
    metricBorder: 'border-l-[#059669]',
    metricBg: 'bg-[#ECFDF5]',
  },
  'Assessment & QA': {
    label: 'Assessment & QA',
    shortLabel: 'Assessment',
    tileBg: 'bg-[#93C5FD]',
    tileBorder: 'border-[#2563EB]/35',
    tileHover: 'hover:bg-[#60A5FA] hover:border-neutral-950',
    headerRule: 'bg-[#2563EB]',
    dot: 'bg-[#2563EB]',
    badgeBg: 'bg-[#DBEAFE]',
    badgeText: 'text-[#1E40AF]',
    badgeBorder: 'border-[#3B82F6]/40',
    metricBorder: 'border-l-[#2563EB]',
    metricBg: 'bg-[#EFF6FF]',
  },
  'GenAI Video & Animation': {
    label: 'GenAI Video & Animation',
    shortLabel: 'Video',
    tileBg: 'bg-[#FDA4AF]',
    tileBorder: 'border-[#E11D48]/35',
    tileHover: 'hover:bg-[#FB7185] hover:border-neutral-950',
    headerRule: 'bg-[#E11D48]',
    dot: 'bg-[#E11D48]',
    badgeBg: 'bg-[#FFE4E6]',
    badgeText: 'text-[#9F1239]',
    badgeBorder: 'border-[#F43F5E]/40',
    metricBorder: 'border-l-[#E11D48]',
    metricBg: 'bg-[#FFF1F2]',
  },
  'GenAI Visuals & Audio': {
    label: 'GenAI Visuals & Audio',
    shortLabel: 'Visuals',
    tileBg: 'bg-[#C4B5FD]',
    tileBorder: 'border-[#7C3AED]/35',
    tileHover: 'hover:bg-[#A78BFA] hover:border-neutral-950',
    headerRule: 'bg-[#7C3AED]',
    dot: 'bg-[#7C3AED]',
    badgeBg: 'bg-[#EDE9FE]',
    badgeText: 'text-[#5B21B6]',
    badgeBorder: 'border-[#8B5CF6]/40',
    metricBorder: 'border-l-[#7C3AED]',
    metricBg: 'bg-[#F5F3FF]',
  },
};
