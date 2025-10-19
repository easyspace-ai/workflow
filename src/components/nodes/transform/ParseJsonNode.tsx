import React from 'react';
import { Braces } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const ParseJsonNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Parse JSON',
    description: '解析JSON字符串为对象',
    type: 'parse_json' as any,
    category: 'transform' as any,
    icon: <Braces className="h-4 w-4" />,
    badge: 'Transform',
    config: [
      { label: 'JSON Field:', value: 'payload.json_string', type: 'text' },
      { label: 'Validation:', value: 'Strict', type: 'select' },
      { label: 'Error Handling:', value: 'Throw', type: 'select' }
    ],
    inputs: [
      {
        id: 'json_string',
        label: 'json_string',
        description: '要解析的JSON字符串',
        type: 'input',
        dataType: 'string',
        required: true
      }
    ],
    outputs: [
      {
        id: 'parsed_object',
        label: 'parsed_object',
        description: '解析后的对象',
        type: 'output',
        dataType: 'object'
      },
      {
        id: 'parse_error',
        label: 'parse_error',
        description: '解析错误信息',
        type: 'output',
        dataType: 'string'
      }
    ],
    nodeConfig: {
      jsonField: 'payload.json_string',
      validation: 'strict',
      errorHandling: 'throw',
      allowComments: false,
      allowTrailingCommas: false,
      maxDepth: 100
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
