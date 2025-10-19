import React from 'react';
import { Type } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const FormatTextNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Format Text',
    description: '格式化文本内容',
    type: 'format_text' as any,
    category: 'transform' as any,
    icon: <Type className="h-4 w-4" />,
    badge: 'Transform',
    config: [
      { label: 'Text Field:', value: 'payload.message', type: 'text' },
      { label: 'Format:', value: 'Uppercase', type: 'select' },
      { label: 'Template:', value: 'Hello {name}!', type: 'text' }
    ],
    inputs: [
      {
        id: 'text',
        label: 'text',
        description: '要格式化的文本',
        type: 'input',
        dataType: 'string',
        required: true
      },
      {
        id: 'variables',
        label: 'variables',
        description: '模板变量',
        type: 'input',
        dataType: 'object'
      }
    ],
    outputs: [
      {
        id: 'formatted_text',
        label: 'formatted_text',
        description: '格式化后的文本',
        type: 'output',
        dataType: 'string'
      },
      {
        id: 'original_text',
        label: 'original_text',
        description: '原始文本',
        type: 'output',
        dataType: 'string'
      }
    ],
    nodeConfig: {
      textField: 'payload.message',
      format: 'uppercase',
      template: 'Hello {name}!',
      variables: {},
      trim: true,
      removeExtraSpaces: true
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
