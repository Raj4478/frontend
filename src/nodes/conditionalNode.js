// nodes/conditionalNode.js

import { BaseNode } from './baseNode';
import { nodeConfigs } from './nodeConfigs';

export const ConditionalNode = (props) => {
  return <BaseNode {...props} config={nodeConfigs.conditional} />;
};