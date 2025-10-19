import React from 'react';
import { Play } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const StartNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Start',
    description: '工作流的入口点，可以输入测试数据并触发整个流程的执行',
    type: 'start' as any,
    category: 'input' as any,
    icon: <Play className="h-4 w-4" />,
    badge: 'Input',
    config: [
      { 
        label: 'Test Input', 
        value: 'Hello, I am a software engineer working on AI projects. I love building innovative solutions that help people solve complex problems.', 
        type: 'textarea',
        description: '输入测试数据，将传递给下一个节点'
      },
      { 
        label: 'Auto Run', 
        value: false, 
        type: 'boolean',
        description: '是否自动运行工作流'
      }
    ],
    outputs: [
      {
        id: 'data',
        label: 'data',
        description: '输出的测试数据',
        type: 'output',
        dataType: 'string'
      },
      {
        id: 'start_time',
        label: 'start_time',
        description: '工作流开始执行的时间戳',
        type: 'output',
        dataType: 'timestamp'
      },
      {
        id: 'workflow_id',
        label: 'workflow_id',
        description: '当前工作流的唯一标识符',
        type: 'output',
        dataType: 'string'
      }
    ],
    nodeConfig: {
      testInput: 'Hello, I am a software engineer working on AI projects. I love building innovative solutions that help people solve complex problems.',
      autoRun: false,
      triggerType: 'manual'
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
