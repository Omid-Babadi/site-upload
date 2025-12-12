// app/(home)/_components/nodes/types.ts
export type PromptNodeData = {
  content: string;
  tooltip?: string;
};

export type TextModelNodeData = {
  model: string;
  temperature: number;
  maxTokens: number;
  tooltip?: string;
  // add any other fields you use in TextModelNode
};

export type ConditionalNodeData = {
  condition: string;
  tooltip?: string;
};