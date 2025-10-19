import React from 'react';
import { GitMerge } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const MergeNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Merge',
    description: '合并多个输入流的数据',
    type: 'merge' as any,
    category: 'logic' as any,
    icon: <GitMerge className="h-4 w-4" />,
    badge: 'Logic',
    config: [
      { label: 'Merge Strategy:', value: 'Combine', type: 'select' },
      { label: 'Wait For:', value: 'All', type: 'select' },
      { label: 'Timeout:', value: '30s', type: 'text' }
    ],
    inputs: [
      {
        id: 'input1',
        label: 'input1',
        description: '第一个输入流',
        type: 'input',
        dataType: 'any',
        required: true
      },
      {
        id: 'input2',
        label: 'input2',
        description: '第二个输入流',
        type: 'input',
        dataType: 'any',
        required: true
      },
      {
        id: 'input3',
        label: 'input3',
        description: '第三个输入流（可选）',
        type: 'input',
        dataType: 'any',
        required: false
      }
    ],
    outputs: [
      {
        id: 'merged',
        label: 'merged',
        description: '合并后的数据',
        type: 'output',
        dataType: 'object'
      },
      {
        id: 'count',
        label: 'count',
        description: '合并的数据项数量',
        type: 'output',
        dataType: 'number'
      }
    ],
    nodeConfig: {
      mergeStrategy: 'combine',
      waitFor: 'all',
      timeout: 30000,
      preserveOrder: true,
      deduplicate: false,
      maxInputs: 5
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
