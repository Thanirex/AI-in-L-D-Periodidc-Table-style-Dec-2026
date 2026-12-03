export type CategoryName =
  | 'Agentic Workflows'
  | 'Voice & Roleplay'
  | 'Coaching & Skills'
  | 'Assessment & QA'
  | 'GenAI Video & Animation'
  | 'GenAI Visuals & Audio';

export type AITypeName =
  | 'Agentic AI'
  | 'Voice Agent'
  | 'Adaptive AI'
  | 'GenAI Video/Animation'
  | 'GenAI Visuals/Audio';

export interface DeploymentCase {
  number: number;
  symbol: string;
  company: string;
  title: string;
  category: CategoryName;
  ai_type: AITypeName;
  use_case: string;
  impact_metric: string;
  source_url: string;
}
