import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const SlackNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Slack',
    description: '发送Slack消息',
    type: 'slack' as any,
    category: 'output' as any,
    icon: <MessageCircle className="h-4 w-4" />,
    badge: 'Output',
    config: [
      { label: 'Channel:', value: '#general', type: 'text' },
      { label: 'Message Type:', value: 'Text', type: 'select' },
      { label: 'Bot Token:', value: 'xoxb-...', type: 'text' }
    ],
    inputs: [
      {
        id: 'message',
        label: 'message',
        description: '要发送的消息',
        type: 'input',
        dataType: 'string',
        required: true
      }
    ],
    outputs: [
      {
        id: 'message_sent',
        label: 'message_sent',
        description: '消息发送状态',
        type: 'output',
        dataType: 'boolean'
      },
      {
        id: 'message_ts',
        label: 'message_ts',
        description: '消息时间戳',
        type: 'output',
        dataType: 'string'
      },
      {
        id: 'channel_id',
        label: 'channel_id',
        description: '频道ID',
        type: 'output',
        dataType: 'string'
      }
    ],
    nodeConfig: {
      channel: '#general',
      messageType: 'text',
      botToken: 'xoxb-...',
      username: 'Workflow Bot',
      iconEmoji: ':robot_face:',
      threadReply: false,
      unfurlLinks: true,
      unfurlMedia: true
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
