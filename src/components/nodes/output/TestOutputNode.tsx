import React from 'react';
import { Monitor } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const TestOutputNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Test Output',
    description: '测试输出节点，用于显示工作流的执行结果',
    type: 'test_output' as any,
    category: 'output' as any,
    icon: <Monitor className="h-4 w-4" />,
    badge: 'Output',
    // 添加结果显示区域
    result: props.data.result || null,
    config: [
      { 
        label: 'Auto Scroll', 
        value: true, 
        type: 'boolean',
        description: '是否自动滚动到最新内容'
      },
      { 
        label: 'Max Lines', 
        value: 100, 
        type: 'number',
        description: '最大显示行数'
      },
      { 
        label: 'Show Timestamp', 
        value: true, 
        type: 'boolean',
        description: '是否显示时间戳'
      }
    ],
    inputs: [
      {
        id: 'data',
        label: 'data',
        description: '要显示的数据',
        type: 'input',
        dataType: 'any',
        required: true
      },
      {
        id: 'metadata',
        label: 'metadata',
        description: '元数据信息',
        type: 'input',
        dataType: 'object'
      }
    ],
    outputs: [],
    nodeConfig: {
      autoScroll: true,
      maxLines: 100,
      showTimestamp: true,
      outputFormat: 'text'
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
