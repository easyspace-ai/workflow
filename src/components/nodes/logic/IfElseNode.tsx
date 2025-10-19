import React from 'react';
import { GitBranch } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const IfElseNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'If/Else',
    description: '根据条件判断执行不同的分支',
    type: 'if_else' as any,
    category: 'logic' as any,
    icon: <GitBranch className="h-4 w-4" />,
    badge: 'Logic',
    config: [
      { label: 'Condition:', value: 'payload.email != null', type: 'text' },
      { label: 'Operator:', value: '!=', type: 'select' },
      { label: 'Value:', value: 'null', type: 'text' }
    ],
    inputs: [
      {
        id: 'data',
        label: 'data',
        description: '要判断的数据',
        type: 'input',
        dataType: 'any',
        required: true
      }
    ],
    outputs: [
      {
        id: 'true',
        label: 'true',
        description: '条件为真时的输出',
        type: 'output',
        dataType: 'any'
      },
      {
        id: 'false',
        label: 'false',
        description: '条件为假时的输出',
        type: 'output',
        dataType: 'any'
      }
    ],
    nodeConfig: {
      condition: 'payload.email != null',
      operator: '!=',
      value: 'null',
      dataType: 'string',
      caseSensitive: false,
      allowMultipleConditions: false
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
