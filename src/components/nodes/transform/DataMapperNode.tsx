import React from 'react';
import { ArrowRightLeft } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const DataMapperNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Data Mapper',
    description: '映射和转换数据结构',
    type: 'data_mapper' as any,
    category: 'transform' as any,
    icon: <ArrowRightLeft className="h-4 w-4" />,
    badge: 'Transform',
    config: [
      { label: 'Mapping Rules:', value: '3 rules', type: 'text' },
      { label: 'Source:', value: 'payload.user', type: 'text' },
      { label: 'Target:', value: 'user_profile', type: 'text' }
    ],
    inputs: [
      {
        id: 'source_data',
        label: 'source_data',
        description: '源数据',
        type: 'input',
        dataType: 'object',
        required: true
      }
    ],
    outputs: [
      {
        id: 'mapped_data',
        label: 'mapped_data',
        description: '映射后的数据',
        type: 'output',
        dataType: 'object'
      },
      {
        id: 'mapping_log',
        label: 'mapping_log',
        description: '映射日志',
        type: 'output',
        dataType: 'array'
      }
    ],
    nodeConfig: {
      mappingRules: [
        { source: 'payload.user.name', target: 'user_profile.full_name' },
        { source: 'payload.user.email', target: 'user_profile.email_address' },
        { source: 'payload.user.age', target: 'user_profile.age' }
      ],
      sourcePath: 'payload.user',
      targetPath: 'user_profile',
      strictMode: true,
      allowNullValues: false,
      transformFunctions: []
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
