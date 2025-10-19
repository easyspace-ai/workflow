import React from 'react';
import { Split } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const SplitNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Split',
    description: '将数据分割成多个输出流',
    type: 'split' as any,
    category: 'logic' as any,
    icon: <Split className="h-4 w-4" />,
    badge: 'Logic',
    config: [
      { label: 'Split Field:', value: 'payload.items', type: 'text' },
      { label: 'Split Type:', value: 'Array', type: 'select' },
      { label: 'Batch Size:', value: '1', type: 'number' }
    ],
    inputs: [
      {
        id: 'data',
        label: 'data',
        description: '要分割的数据',
        type: 'input',
        dataType: 'any',
        required: true
      }
    ],
    outputs: [
      {
        id: 'item1',
        label: 'item1',
        description: '分割后的第一项',
        type: 'output',
        dataType: 'any'
      },
      {
        id: 'item2',
        label: 'item2',
        description: '分割后的第二项',
        type: 'output',
        dataType: 'any'
      },
      {
        id: 'remaining',
        label: 'remaining',
        description: '剩余的数据',
        type: 'output',
        dataType: 'array'
      }
    ],
    nodeConfig: {
      splitField: 'payload.items',
      splitType: 'array',
      batchSize: 1,
      preserveOrder: true,
      maxOutputs: 10,
      allowEmpty: false
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
