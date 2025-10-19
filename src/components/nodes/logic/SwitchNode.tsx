import React from 'react';
import { Workflow } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const SwitchNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Switch',
    description: '根据输入值匹配不同的分支',
    type: 'switch' as any,
    category: 'logic' as any,
    icon: <Workflow className="h-4 w-4" />,
    badge: 'Logic',
    config: [
      { label: 'Switch Field:', value: 'payload.status', type: 'text' },
      { label: 'Cases:', value: 'pending, approved, rejected', type: 'text' },
      { label: 'Default:', value: 'unknown', type: 'text' }
    ],
    inputs: [
      {
        id: 'data',
        label: 'data',
        description: '要匹配的数据',
        type: 'input',
        dataType: 'any',
        required: true
      }
    ],
    outputs: [
      {
        id: 'pending',
        label: 'pending',
        description: '状态为pending时的输出',
        type: 'output',
        dataType: 'any'
      },
      {
        id: 'approved',
        label: 'approved',
        description: '状态为approved时的输出',
        type: 'output',
        dataType: 'any'
      },
      {
        id: 'rejected',
        label: 'rejected',
        description: '状态为rejected时的输出',
        type: 'output',
        dataType: 'any'
      },
      {
        id: 'default',
        label: 'default',
        description: '默认情况的输出',
        type: 'output',
        dataType: 'any'
      }
    ],
    nodeConfig: {
      switchField: 'payload.status',
      cases: [
        { value: 'pending', label: 'Pending' },
        { value: 'approved', label: 'Approved' },
        { value: 'rejected', label: 'Rejected' }
      ],
      defaultCase: 'unknown',
      caseSensitive: true,
      allowPartialMatch: false
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
