import React from 'react';
import { FileUp } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const FileUploadNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'File Upload',
    description: '处理用户上传的文件',
    type: 'file_upload' as any,
    category: 'input' as any,
    icon: <FileUp className="h-4 w-4" />,
    badge: 'Input',
    config: [
      { label: 'File Types:', value: 'jpg, png, pdf, doc', type: 'text' },
      { label: 'Max Size:', value: '10MB', type: 'text' },
      { label: 'Storage:', value: 'Local', type: 'select' }
    ],
    inputs: [
      {
        id: 'trigger',
        label: 'trigger',
        description: '触发文件上传的信号',
        type: 'input',
        dataType: 'signal'
      }
    ],
    outputs: [
      {
        id: 'file_info',
        label: 'file_info',
        description: '上传文件的基本信息',
        type: 'output',
        dataType: 'object'
      },
      {
        id: 'file_content',
        label: 'file_content',
        description: '文件内容（文本文件）',
        type: 'output',
        dataType: 'string'
      },
      {
        id: 'file_url',
        label: 'file_url',
        description: '文件访问URL',
        type: 'output',
        dataType: 'string'
      },
      {
        id: 'upload_status',
        label: 'upload_status',
        description: '上传状态信息',
        type: 'output',
        dataType: 'object'
      }
    ],
    nodeConfig: {
      allowedTypes: ['image/jpeg', 'image/png', 'application/pdf', 'text/plain'],
      maxSize: 10485760, // 10MB
      storage: 'local',
      compression: false,
      virusScan: true,
      duplicateCheck: true
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
