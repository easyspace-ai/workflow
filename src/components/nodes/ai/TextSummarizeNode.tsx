import React from 'react';
import { FileText } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const TextSummarizeNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Text Summarize',
    description: '自动总结文本内容',
    type: 'text_summarize' as any,
    category: 'ai' as any,
    icon: <FileText className="h-4 w-4" />,
    badge: 'AI',
    config: [
      { label: 'Summary Length:', value: 'Medium', type: 'select' },
      { label: 'Language:', value: 'Chinese', type: 'select' },
      { label: 'Style:', value: 'Bullet Points', type: 'select' }
    ],
    inputs: [
      {
        id: 'text',
        label: 'text',
        description: '要总结的文本',
        type: 'input',
        dataType: 'string',
        required: true
      }
    ],
    outputs: [
      {
        id: 'summary',
        label: 'summary',
        description: '生成的摘要',
        type: 'output',
        dataType: 'string'
      },
      {
        id: 'key_points',
        label: 'key_points',
        description: '关键要点',
        type: 'output',
        dataType: 'array'
      },
      {
        id: 'word_count',
        label: 'word_count',
        description: '原文字数',
        type: 'output',
        dataType: 'number'
      }
    ],
    nodeConfig: {
      summaryLength: 'medium',
      language: 'chinese',
      style: 'bullet_points',
      maxLength: 200,
      includeKeywords: true,
      preserveStructure: false
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
