// nodes/knowledgeBaseNode.js

import { BaseNode } from './baseNode';
import { nodeConfigs } from './nodeConfigs';

export const KnowledgeBaseNode = (props) => {
  return <BaseNode {...props} config={nodeConfigs.knowledgeBase} />;
};