import React from 'react';
import { Hash } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const SetVariableNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Set Variable',
    description: '设置或更新变量的值',
    type: 'set_variable' as any,
    category: 'transform' as any,
    icon: <Hash className="h-4 w-4" />,
    badge: 'Transform',
    config: [
      { label: 'Variable Name:', value: 'user_id', type: 'text' },
      { label: 'Value Source:', value: 'Expression', type: 'select' },
      { label: 'Value:', value: 'payload.token.substring(0, 8)', type: 'text' }
    ],
    inputs: [
      {
        id: 'data',
        label: 'data',
        description: '输入数据',
        type: 'input',
        dataType: 'any',
        required: true
      }
    ],
    outputs: [
      {
        id: 'data',
        label: 'data',
        description: '包含新变量的数据',
        type: 'output',
        dataType: 'any'
      },
      {
        id: 'variable',
        label: 'variable',
        description: '设置的变量值',
        type: 'output',
        dataType: 'any'
      }
    ],
    nodeConfig: {
      variableName: 'user_id',
      valueSource: 'expression',
      value: 'payload.token.substring(0, 8)',
      dataType: 'string',
      scope: 'workflow',
      overwrite: true
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
