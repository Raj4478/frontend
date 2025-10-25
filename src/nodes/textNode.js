// textNode.js

import { BaseNode } from './baseNode';
import { nodeConfigs } from './nodeConfigs';

export const TextNode = (props) => {
  return <BaseNode {...props} config={nodeConfigs.text} />;
};