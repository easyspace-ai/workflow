import React from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const ImageNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Image',
    description: '处理图像文件，包括分析和生成',
    type: 'image' as any,
    category: 'ai' as any,
    icon: <ImageIcon className="h-4 w-4" />,
    badge: 'AI',
    config: [
      { label: 'Operation:', value: 'Image Analysis', type: 'select' },
      { label: 'Model:', value: 'gpt-4-vision', type: 'select' },
      { label: 'Detail:', value: 'High', type: 'select' }
    ],
    inputs: [
      {
        id: 'image_file',
        label: 'image_file',
        description: '图像文件',
        type: 'input',
        dataType: 'file',
        required: true
      },
      {
        id: 'prompt',
        label: 'prompt',
        description: '图像分析提示',
        type: 'input',
        dataType: 'string'
      }
    ],
    outputs: [
      {
        id: 'description',
        label: 'description',
        description: '图像描述',
        type: 'output',
        dataType: 'string'
      },
      {
        id: 'objects',
        label: 'objects',
        description: '检测到的对象',
        type: 'output',
        dataType: 'array'
      },
      {
        id: 'text_content',
        label: 'text_content',
        description: '图像中的文本内容',
        type: 'output',
        dataType: 'string'
      }
    ],
    nodeConfig: {
      operation: 'analysis',
      model: 'gpt-4-vision',
      detail: 'high',
      maxTokens: 1000,
      temperature: 0.7,
      includeText: true
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
