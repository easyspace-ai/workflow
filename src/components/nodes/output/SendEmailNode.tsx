import React from 'react';
import { Mail } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const SendEmailNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Send Email',
    description: '发送电子邮件',
    type: 'send_email' as any,
    category: 'output' as any,
    icon: <Mail className="h-4 w-4" />,
    badge: 'Output',
    config: [
      { label: 'To:', value: 'user@example.com', type: 'text' },
      { label: 'Subject:', value: 'Notification', type: 'text' },
      { label: 'Template:', value: 'Default', type: 'select' }
    ],
    inputs: [
      {
        id: 'data',
        label: 'data',
        description: '要发送的数据',
        type: 'input',
        dataType: 'any',
        required: true
      }
    ],
    outputs: [
      {
        id: 'email_sent',
        label: 'email_sent',
        description: '邮件发送状态',
        type: 'output',
        dataType: 'boolean'
      },
      {
        id: 'message_id',
        label: 'message_id',
        description: '邮件消息ID',
        type: 'output',
        dataType: 'string'
      },
      {
        id: 'delivery_status',
        label: 'delivery_status',
        description: '投递状态',
        type: 'output',
        dataType: 'object'
      }
    ],
    nodeConfig: {
      to: 'user@example.com',
      subject: 'Notification',
      template: 'default',
      from: 'noreply@example.com',
      replyTo: '',
      cc: [],
      bcc: [],
      attachments: [],
      priority: 'normal'
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
