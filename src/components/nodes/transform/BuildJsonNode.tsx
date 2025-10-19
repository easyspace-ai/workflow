import React from 'react';
import { Braces } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const BuildJsonNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Build JSON',
    description: '构建JSON对象',
    type: 'build_json' as any,
    category: 'transform' as any,
    icon: <Braces className="h-4 w-4" />,
    badge: 'Transform',
    config: [
      { label: 'Template:', value: '{"name": "{name}", "age": {age}}', type: 'textarea' },
      { label: 'Variables:', value: 'name, age', type: 'text' },
      { label: 'Validation:', value: 'Schema', type: 'select' }
    ],
    inputs: [
      {
        id: 'variables',
        label: 'variables',
        description: '构建JSON的变量',
        type: 'input',
        dataType: 'object',
        required: true
      }
    ],
    outputs: [
      {
        id: 'json_object',
        label: 'json_object',
        description: '构建的JSON对象',
        type: 'output',
        dataType: 'object'
      },
      {
        id: 'json_string',
        label: 'json_string',
        description: 'JSON字符串',
        type: 'output',
        dataType: 'string'
      }
    ],
    nodeConfig: {
      template: '{"name": "{name}", "age": {age}}',
      variables: ['name', 'age'],
      validation: 'schema',
      prettyPrint: true,
      includeNullValues: false,
      escapeHtml: true
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
