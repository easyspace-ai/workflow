import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const ChatCompletionNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Chat Completion',
    description: '进行对话式AI交互',
    type: 'chat_completion' as any,
    category: 'ai' as any,
    icon: <MessageCircle className="h-4 w-4" />,
    badge: 'AI',
    config: [
      { label: 'Model:', value: 'gpt-4', type: 'select' },
      { label: 'Conversation:', value: 'Multi-turn', type: 'select' },
      { label: 'Memory:', value: 'Enabled', type: 'select' }
    ],
    inputs: [
      {
        id: 'message',
        label: 'message',
        description: '用户消息',
        type: 'input',
        dataType: 'string',
        required: true
      },
      {
        id: 'conversation_history',
        label: 'conversation_history',
        description: '对话历史',
        type: 'input',
        dataType: 'array'
      }
    ],
    outputs: [
      {
        id: 'reply',
        label: 'reply',
        description: 'AI回复',
        type: 'output',
        dataType: 'string'
      },
      {
        id: 'updated_history',
        label: 'updated_history',
        description: '更新后的对话历史',
        type: 'output',
        dataType: 'array'
      },
      {
        id: 'intent',
        label: 'intent',
        description: '识别的用户意图',
        type: 'output',
        dataType: 'string'
      }
    ],
    nodeConfig: {
      model: 'gpt-4',
      conversationType: 'multi-turn',
      memory: true,
      maxHistory: 10,
      systemRole: 'assistant',
      responseFormat: 'text',
      streaming: false
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
