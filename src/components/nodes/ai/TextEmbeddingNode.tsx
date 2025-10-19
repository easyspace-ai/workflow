import React from 'react';
import { FileText } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const TextEmbeddingNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Text Embedding',
    description: '将文本转换为向量嵌入',
    type: 'text_embedding' as any,
    category: 'ai' as any,
    icon: <FileText className="h-4 w-4" />,
    badge: 'AI',
    config: [
      { label: 'Model:', value: 'text-embedding-ada-002', type: 'select' },
      { label: 'Dimensions:', value: '1536', type: 'number' },
      { label: 'Batch Size:', value: '1', type: 'number' }
    ],
    inputs: [
      {
        id: 'text',
        label: 'text',
        description: '要嵌入的文本',
        type: 'input',
        dataType: 'string',
        required: true
      }
    ],
    outputs: [
      {
        id: 'embedding',
        label: 'embedding',
        description: '文本向量嵌入',
        type: 'output',
        dataType: 'array'
      },
      {
        id: 'dimensions',
        label: 'dimensions',
        description: '向量维度',
        type: 'output',
        dataType: 'number'
      },
      {
        id: 'model_used',
        label: 'model_used',
        description: '使用的模型',
        type: 'output',
        dataType: 'string'
      }
    ],
    nodeConfig: {
      model: 'text-embedding-ada-002',
      dimensions: 1536,
      batchSize: 1,
      normalize: true,
      truncate: true,
      maxTokens: 8192
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
