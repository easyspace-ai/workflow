import React from 'react';
import { Globe } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const HttpRequestNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'HTTP Request',
    description: '发送HTTP请求到外部API或服务',
    type: 'http_request' as any,
    category: 'input' as any,
    icon: <Globe className="h-4 w-4" />,
    badge: 'Input',
    config: [
      { label: 'Method:', value: 'GET', type: 'select' },
      { label: 'URL:', value: 'https://api.example.com', type: 'text' },
      { label: 'Timeout:', value: '30s', type: 'text' }
    ],
    inputs: [
      {
        id: 'trigger',
        label: 'trigger',
        description: '触发HTTP请求的信号',
        type: 'input',
        dataType: 'signal'
      },
      {
        id: 'url',
        label: 'url',
        description: '请求的URL地址',
        type: 'input',
        dataType: 'string',
        required: true
      },
      {
        id: 'headers',
        label: 'headers',
        description: '请求头信息',
        type: 'input',
        dataType: 'object'
      },
      {
        id: 'body',
        label: 'body',
        description: '请求体数据',
        type: 'input',
        dataType: 'object'
      }
    ],
    outputs: [
      {
        id: 'response',
        label: 'response',
        description: 'HTTP响应数据',
        type: 'output',
        dataType: 'object'
      },
      {
        id: 'status',
        label: 'status',
        description: 'HTTP状态码',
        type: 'output',
        dataType: 'number'
      },
      {
        id: 'headers',
        label: 'response_headers',
        description: '响应头信息',
        type: 'output',
        dataType: 'object'
      }
    ],
    nodeConfig: {
      method: 'GET',
      url: 'https://api.example.com',
      timeout: 30000,
      retries: 3,
      followRedirects: true,
      verifySSL: true
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
