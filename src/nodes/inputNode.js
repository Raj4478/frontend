// inputNode.js

import { BaseNode } from './baseNode';
import { nodeConfigs } from './nodeConfigs';

export const InputNode = (props) => {
  return <BaseNode {...props} config={nodeConfigs.customInput} />;
};