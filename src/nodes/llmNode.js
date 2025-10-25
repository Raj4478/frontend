// llmNode.js

import { BaseNode } from './baseNode';
import { nodeConfigs } from './nodeConfigs';

export const LLMNode = (props) => {
  return <BaseNode {...props} config={nodeConfigs.llm} />;
};