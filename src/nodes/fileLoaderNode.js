// nodes/fileLoaderNode.js

import { BaseNode } from './baseNode';
import { nodeConfigs } from './nodeConfigs';

export const FileLoaderNode = (props) => {
  return <BaseNode {...props} config={nodeConfigs.fileLoader} />;
};