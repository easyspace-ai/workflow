import React from 'react';
import { BarChart3 } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const AnalysisNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Analysis',
    description: '使用AI进行数据分析和洞察',
    type: 'analysis' as any,
    category: 'ai' as any,
    icon: <BarChart3 className="h-4 w-4" />,
    badge: 'AI',
    config: [
      { label: 'Analysis Type:', value: 'Sentiment', type: 'select' },
      { label: 'Model:', value: 'gpt-4', type: 'select' },
      { label: 'Output Format:', value: 'JSON', type: 'select' }
    ],
    inputs: [
      {
        id: 'data',
        label: 'data',
        description: '要分析的数据',
        type: 'input',
        dataType: 'any',
        required: true
      }
    ],
    outputs: [
      {
        id: 'analysis_result',
        label: 'analysis_result',
        description: '分析结果',
        type: 'output',
        dataType: 'object'
      },
      {
        id: 'confidence_score',
        label: 'confidence_score',
        description: '置信度分数',
        type: 'output',
        dataType: 'number'
      },
      {
        id: 'insights',
        label: 'insights',
        description: '关键洞察',
        type: 'output',
        dataType: 'array'
      }
    ],
    nodeConfig: {
      analysisType: 'sentiment',
      model: 'gpt-4',
      outputFormat: 'json',
      includeConfidence: true,
      maxInsights: 5,
      language: 'chinese'
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
