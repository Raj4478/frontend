// outputNode.js

import { BaseNode } from './baseNode';
import { nodeConfigs } from './nodeConfigs';

export const OutputNode = (props) => {
  return <BaseNode {...props} config={nodeConfigs.customOutput} />;
};