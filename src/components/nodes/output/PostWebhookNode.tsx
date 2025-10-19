import React from 'react';
import { Send } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const PostWebhookNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Post Webhook',
    description: '向外部服务发送HTTP POST请求',
    type: 'post_webhook' as any,
    category: 'output' as any,
    icon: <Send className="h-4 w-4" />,
    badge: 'Output',
    config: [
      { label: 'URL:', value: 'https://api.example.com/webhook', type: 'text' },
      { label: 'Method:', value: 'POST', type: 'select' },
      { label: 'Timeout:', value: '30s', type: 'text' }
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
        id: 'response',
        label: 'response',
        description: 'HTTP响应',
        type: 'output',
        dataType: 'object'
      },
      {
        id: 'status_code',
        label: 'status_code',
        description: 'HTTP状态码',
        type: 'output',
        dataType: 'number'
      },
      {
        id: 'success',
        label: 'success',
        description: '请求是否成功',
        type: 'output',
        dataType: 'boolean'
      }
    ],
    nodeConfig: {
      url: 'https://api.example.com/webhook',
      method: 'POST',
      timeout: 30000,
      retries: 3,
      headers: {
        'Content-Type': 'application/json'
      },
      authentication: {
        type: 'bearer',
        token: ''
      }
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
