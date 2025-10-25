// nodes/apiNode.js

import { BaseNode } from './baseNode';
import { nodeConfigs } from './nodeConfigs';

export const APINode = (props) => {
  return <BaseNode {...props} config={nodeConfigs.api} />;
};