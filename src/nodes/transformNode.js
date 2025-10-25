// nodes/transformNode.js

import { BaseNode } from './baseNode';
import { nodeConfigs } from './nodeConfigs';

export const TransformNode = (props) => {
  return <BaseNode {...props} config={nodeConfigs.transform} />;
};