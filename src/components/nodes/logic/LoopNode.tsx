import React from 'react';
import { Repeat } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const LoopNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Loop/For Each',
    description: '遍历数组或对象，对每个元素执行操作',
    type: 'loop' as any,
    category: 'logic' as any,
    icon: <Repeat className="h-4 w-4" />,
    badge: 'Logic',
    config: [
      { label: 'Loop Type:', value: 'For Each', type: 'select' },
      { label: 'Array Field:', value: 'payload.items', type: 'text' },
      { label: 'Max Iterations:', value: '100', type: 'number' }
    ],
    inputs: [
      {
        id: 'data',
        label: 'data',
        description: '要遍历的数据',
        type: 'input',
        dataType: 'array',
        required: true
      }
    ],
    outputs: [
      {
        id: 'item',
        label: 'item',
        description: '当前循环项',
        type: 'output',
        dataType: 'any'
      },
      {
        id: 'index',
        label: 'index',
        description: '当前索引',
        type: 'output',
        dataType: 'number'
      },
      {
        id: 'completed',
        label: 'completed',
        description: '循环完成后的结果',
        type: 'output',
        dataType: 'array'
      }
    ],
    nodeConfig: {
      loopType: 'forEach',
      arrayField: 'payload.items',
      maxIterations: 100,
      breakOnError: true,
      parallel: false,
      batchSize: 1
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
