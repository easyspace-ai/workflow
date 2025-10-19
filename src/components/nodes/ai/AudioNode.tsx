import React from 'react';
import { Mic } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const AudioNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Audio',
    description: '处理音频文件，包括语音识别和生成',
    type: 'audio' as any,
    category: 'ai' as any,
    icon: <Mic className="h-4 w-4" />,
    badge: 'AI',
    config: [
      { label: 'Operation:', value: 'Speech to Text', type: 'select' },
      { label: 'Language:', value: 'Chinese', type: 'select' },
      { label: 'Model:', value: 'whisper-1', type: 'select' }
    ],
    inputs: [
      {
        id: 'audio_file',
        label: 'audio_file',
        description: '音频文件',
        type: 'input',
        dataType: 'file',
        required: true
      }
    ],
    outputs: [
      {
        id: 'transcript',
        label: 'transcript',
        description: '转录文本',
        type: 'output',
        dataType: 'string'
      },
      {
        id: 'confidence',
        label: 'confidence',
        description: '识别置信度',
        type: 'output',
        dataType: 'number'
      },
      {
        id: 'segments',
        label: 'segments',
        description: '音频分段信息',
        type: 'output',
        dataType: 'array'
      }
    ],
    nodeConfig: {
      operation: 'speech_to_text',
      language: 'chinese',
      model: 'whisper-1',
      responseFormat: 'json',
      temperature: 0,
      timestampGranularities: ['word']
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
