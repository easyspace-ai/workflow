import React from 'react';
import { FileText } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const FormInputNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Form Input',
    description: '收集用户通过表单输入的数据',
    type: 'form_input' as any,
    category: 'input' as any,
    icon: <FileText className="h-4 w-4" />,
    badge: 'Input',
    config: [
      { 
        label: 'Form Type', 
        value: 'Contact Form', 
        type: 'select',
        options: [
          { label: 'Contact Form', value: 'Contact Form' },
          { label: 'Registration Form', value: 'Registration Form' },
          { label: 'Feedback Form', value: 'Feedback Form' },
          { label: 'Survey Form', value: 'Survey Form' }
        ],
        description: '选择表单类型'
      },
      { 
        label: 'Fields', 
        value: 'name, email, message', 
        type: 'textarea',
        description: '定义表单字段，用逗号分隔'
      },
      { 
        label: 'Validation', 
        value: 'Required', 
        type: 'select',
        options: [
          { label: 'Required', value: 'Required' },
          { label: 'Optional', value: 'Optional' },
          { label: 'Custom', value: 'Custom' }
        ],
        description: '设置字段验证规则'
      },
      { 
        label: 'Auto Save', 
        value: false, 
        type: 'boolean',
        description: '是否自动保存用户输入'
      }
    ],
    inputs: [
      {
        id: 'trigger',
        label: 'trigger',
        description: '触发表单显示的信号',
        type: 'input',
        dataType: 'signal'
      }
    ],
    outputs: [
      {
        id: 'form_data',
        label: 'form_data',
        description: '用户提交的表单数据',
        type: 'output',
        dataType: 'object'
      },
      {
        id: 'user_info',
        label: 'user_info',
        description: '用户信息（如果已登录）',
        type: 'output',
        dataType: 'object'
      },
      {
        id: 'submission_time',
        label: 'submission_time',
        description: '表单提交时间',
        type: 'output',
        dataType: 'timestamp'
      }
    ],
    nodeConfig: {
      formType: 'contact',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'email', type: 'email', required: true },
        { name: 'message', type: 'textarea', required: true }
      ],
      validation: {
        required: true,
        emailFormat: true,
        minLength: 10
      },
      autoSave: false
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
