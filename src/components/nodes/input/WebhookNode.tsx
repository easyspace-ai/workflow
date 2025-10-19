import React from 'react';
import { Webhook } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const WebhookNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Webhook',
    description: '接收外部HTTP请求，处理传入的数据',
    type: 'webhook' as any,
    category: 'input' as any,
    icon: <Webhook className="h-4 w-4" />,
    badge: 'Input',
    config: [
      { 
        label: 'Methods', 
        value: 'POST', 
        type: 'select',
        options: [
          { label: 'GET', value: 'GET' },
          { label: 'POST', value: 'POST' },
          { label: 'PUT', value: 'PUT' },
          { label: 'DELETE', value: 'DELETE' }
        ],
        description: 'HTTP请求方法'
      },
      { 
        label: 'Endpoint', 
        value: '/api/webhook', 
        type: 'text',
        description: 'Webhook端点路径'
      },
      { 
        label: 'Authentication', 
        value: 'Optional', 
        type: 'select',
        options: [
          { label: 'None', value: 'None' },
          { label: 'Optional', value: 'Optional' },
          { label: 'Required', value: 'Required' }
        ],
        description: '认证要求'
      },
      { 
        label: 'Timeout', 
        value: 30000, 
        type: 'number',
        description: '请求超时时间（毫秒）'
      },
      { 
        label: 'Rate Limit', 
        value: 100, 
        type: 'number',
        description: '每分钟请求限制'
      }
    ],
    inputs: [
      {
        id: 'trigger',
        label: 'trigger',
        description: '触发webhook的信号',
        type: 'input',
        dataType: 'signal'
      }
    ],
    outputs: [
      {
        id: 'payload',
        label: 'payload',
        description: 'HTTP请求的JSON数据',
        type: 'output',
        dataType: 'object'
      },
      {
        id: 'headers',
        label: 'headers',
        description: 'HTTP请求头信息',
        type: 'output',
        dataType: 'object'
      },
      {
        id: 'query',
        label: 'query',
        description: 'URL查询参数',
        type: 'output',
        dataType: 'object'
      }
    ],
    nodeConfig: {
      methods: ['POST', 'GET', 'PUT', 'DELETE'],
      endpoint: '/api/webhook',
      authentication: 'none',
      timeout: 30000,
      rateLimit: 100
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
