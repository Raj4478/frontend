// nodes/nodeConfigs.js
// Configuration for all node types

import { 
  Download, 
  Upload, 
  Cpu, 
  FileText, 
  Database, 
  GitBranch, 
  FolderOpen, 
  Globe, 
  Code,
  Zap,
  Users
} from 'lucide-react';
import { Position } from 'reactflow';

export const nodeConfigs = {
  customInput: {
    label: 'Input',
    icon: Download,
    category: 'Input/Output',
    color: '#10B981',
    description: 'Define pipeline inputs',
    width: 220,
    fields: [
      { 
        name: 'inputName', 
        label: 'Name', 
        type: 'text', 
        default: 'input_',
        placeholder: 'Enter input name'
      },
      { 
        name: 'inputType', 
        label: 'Type', 
        type: 'select', 
        options: ['Text', 'File', 'Number', 'Boolean'], 
        default: 'Text' 
      }
    ],
    handles: [
      { type: 'source', position: Position.Right, id: 'value' }
    ]
  },

  hubspot: {
    label: 'HubSpot',
    icon: Users,
    category: 'Integration',
    color: '#FF7A59', // HubSpot brand color
    description: 'Integrate with HubSpot CRM',
    width: 260,
    fields: [
      { 
        name: 'action', 
        label: 'Action', 
        type: 'select', 
        options: ['Get Contact', 'Create Contact', 'Update Contact', 'Get Deal', 'Create Deal'], 
        default: 'Get Contact' 
      },
      { 
        name: 'apiKey', 
        label: 'API Key', 
        type: 'text', 
        default: '',
        placeholder: 'Enter HubSpot API key'
      },
      { 
        name: 'contactId', 
        label: 'Contact ID', 
        type: 'text', 
        default: '',
        placeholder: 'Optional: specific contact'
      }
    ],
    handles: [
      { type: 'target', position: Position.Left, id: 'trigger', label: 'Trigger' },
      { type: 'target', position: Position.Left, id: 'data', label: 'Data', top: 66 },
      { type: 'source', position: Position.Right, id: 'result', label: 'Result' }
    ]
  },
 

  customOutput: {
    label: 'Output',
    icon: Upload,
    category: 'Input/Output',
    color: '#EF4444',
    description: 'Define pipeline outputs',
    width: 220,
    fields: [
      { 
        name: 'outputName', 
        label: 'Name', 
        type: 'text', 
        default: 'output_',
        placeholder: 'Enter output name'
      },
      { 
        name: 'outputType', 
        label: 'Type', 
        type: 'select', 
        options: ['Text', 'File', 'Image', 'JSON'], 
        default: 'Text' 
      }
    ],
    handles: [
      { type: 'target', position: Position.Left, id: 'value' }
    ]
  },

  llm: {
    label: 'LLM',
    icon: Cpu,
    category: 'AI Models',
    color: '#6366F1',
    description: 'Large Language Model processing',
    width: 240,
    fields: [
      { 
        name: 'model', 
        label: 'Model', 
        type: 'select', 
        options: ['GPT-4', 'GPT-3.5-Turbo', 'Claude-3', 'Llama-2'], 
        default: 'GPT-4' 
      },
      { 
        name: 'temperature', 
        label: 'Temperature', 
        type: 'number', 
        default: 0.7, 
        min: 0, 
        max: 2, 
        step: 0.1 
      }
    ],
    handles: [
      { type: 'target', position: Position.Left, id: 'system', label: 'System', top: 33 },
      { type: 'target', position: Position.Left, id: 'prompt', label: 'Prompt', top: 66 },
      { type: 'source', position: Position.Right, id: 'response' }
    ]
  },

  text: {
    label: 'Text',
    icon: FileText,
    category: 'Data',
    color: '#8B5CF6',
    description: 'Text input with variable support',
    width: 260,
    fields: [
      { 
        name: 'text', 
        label: 'Text Content', 
        type: 'textarea', 
        default: '{{input}}',
        placeholder: 'Enter text with {{variables}}'
      }
    ],
    handles: [
      { type: 'source', position: Position.Right, id: 'output' }
    ],
    dynamicHandles: true // Enable dynamic handle creation
  },

  knowledgeBase: {
    label: 'Knowledge Base',
    icon: Database,
    category: 'Data',
    color: '#F59E0B',
    description: 'Search and retrieve from knowledge base',
    width: 240,
    fields: [
      { 
        name: 'source', 
        label: 'Source', 
        type: 'select', 
        options: ['Documents', 'Database', 'Vector Store', 'API'], 
        default: 'Documents' 
      },
      { 
        name: 'query', 
        label: 'Query', 
        type: 'text', 
        default: '',
        placeholder: 'Search query'
      }
    ],
    handles: [
      { type: 'target', position: Position.Left, id: 'query', label: 'Query' },
      { type: 'source', position: Position.Right, id: 'results', label: 'Results' }
    ]
  },

  conditional: {
    label: 'Conditional',
    icon: GitBranch,
    category: 'Logic',
    color: '#EC4899',
    description: 'Branch logic based on conditions',
    width: 240,
    fields: [
      { 
        name: 'condition', 
        label: 'Condition', 
        type: 'text', 
        default: 'value > 0',
        placeholder: 'Enter condition'
      },
      { 
        name: 'operator', 
        label: 'Operator', 
        type: 'select', 
        options: ['>', '<', '==', '!=', '>=', '<=', 'contains'], 
        default: '>' 
      }
    ],
    handles: [
      { type: 'target', position: Position.Left, id: 'input' },
      { type: 'source', position: Position.Right, id: 'true', label: 'True', top: 40 },
      { type: 'source', position: Position.Right, id: 'false', label: 'False', top: 60 }
    ]
  },

  fileLoader: {
    label: 'File Loader',
    icon: FolderOpen,
    category: 'Data',
    color: '#14B8A6',
    description: 'Load and process files',
    width: 220,
    fields: [
      { 
        name: 'fileType', 
        label: 'File Type', 
        type: 'select', 
        options: ['PDF', 'CSV', 'JSON', 'TXT', 'DOCX'], 
        default: 'PDF' 
      },
      { 
        name: 'encoding', 
        label: 'Encoding', 
        type: 'select', 
        options: ['UTF-8', 'ASCII', 'ISO-8859-1'], 
        default: 'UTF-8' 
      }
    ],
    handles: [
      { type: 'target', position: Position.Left, id: 'file', label: 'File' },
      { type: 'source', position: Position.Right, id: 'content', label: 'Content' }
    ]
  },

  api: {
    label: 'API Request',
    icon: Globe,
    category: 'Integration',
    color: '#06B6D4',
    description: 'Make HTTP API requests',
    width: 260,
    fields: [
      { 
        name: 'url', 
        label: 'URL', 
        type: 'text', 
        default: 'https://api.example.com',
        placeholder: 'https://...'
      },
      { 
        name: 'method', 
        label: 'Method', 
        type: 'select', 
        options: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'], 
        default: 'GET' 
      }
    ],
    handles: [
      { type: 'target', position: Position.Left, id: 'params', label: 'Params' },
      { type: 'target', position: Position.Left, id: 'body', label: 'Body', top: 66 },
      { type: 'source', position: Position.Right, id: 'response', label: 'Response' }
    ]
  },

  transform: {
    label: 'Transform',
    icon: Code,
    category: 'Processing',
    color: '#A855F7',
    description: 'Transform and process data',
    width: 260,
    fields: [
      { 
        name: 'operation', 
        label: 'Operation', 
        type: 'select', 
        options: ['Map', 'Filter', 'Reduce', 'Sort', 'Custom'], 
        default: 'Map' 
      },
      { 
        name: 'code', 
        label: 'Function', 
        type: 'textarea', 
        default: 'x => x',
        placeholder: 'Enter JavaScript function'
      }
    ],
    handles: [
      { type: 'target', position: Position.Left, id: 'input' },
      { type: 'source', position: Position.Right, id: 'output' }
    ]
  },

  aggregator: {
    label: 'Aggregator',
    icon: Zap,
    category: 'Processing',
    color: '#F97316',
    description: 'Combine multiple inputs',
    width: 220,
    fields: [
      { 
        name: 'method', 
        label: 'Method', 
        type: 'select', 
        options: ['Concat', 'Merge', 'Join', 'Combine'], 
        default: 'Concat' 
      }
    ],
    handles: [
      { type: 'target', position: Position.Left, id: 'input1', label: 'Input 1', top: 30 },
      { type: 'target', position: Position.Left, id: 'input2', label: 'Input 2', top: 50 },
      { type: 'target', position: Position.Left, id: 'input3', label: 'Input 3', top: 70 },
      { type: 'source', position: Position.Right, id: 'output' }
    ]
  }
};