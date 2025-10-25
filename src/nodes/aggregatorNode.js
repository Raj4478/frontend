// nodes/aggregatorNode.js

import { BaseNode } from './baseNode';
import { nodeConfigs } from './nodeConfigs';

export const AggregatorNode = (props) => {
  return <BaseNode {...props} config={nodeConfigs.aggregator} />;
};