

import { BaseNode } from './baseNode';
import { nodeConfigs } from './nodeConfigs';

export const HubSpotNode = (props) => {
  return <BaseNode {...props} config={nodeConfigs.hubspot} />;
};