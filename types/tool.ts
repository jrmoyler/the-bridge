/**
 * Tool type definition for The Bridge app
 */
export interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  isPremium: boolean;
  type: 'core' | 'google' | 'gpt' | 'claude';
  url: string;
  icon?: string;
  logo?: string; // URL to tool's logo image or emoji fallback
}

export type ToolCategory = 
  | 'Image Generation'
  | 'Writing'
  | 'Code'
  | 'Video'
  | 'Audio'
  | 'Research'
  | 'Productivity'
  | 'Design'
  | 'Data Analysis'
  | 'Marketing'
  | 'Education'
  | 'Other';

export type ToolType = 'core' | 'google' | 'gpt' | 'claude';

export type FilterType = 'all' | 'core' | 'premium' | 'favorites';
