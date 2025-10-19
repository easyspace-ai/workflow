import React from 'react';
import { Database } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const DatabaseQueryNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Database Query',
    description: '执行数据库查询操作',
    type: 'database_query' as any,
    category: 'input' as any,
    icon: <Database className="h-4 w-4" />,
    badge: 'Input',
    config: [
      { label: 'Database:', value: 'PostgreSQL', type: 'select' },
      { label: 'Query Type:', value: 'SELECT', type: 'select' },
      { label: 'Table:', value: 'users', type: 'text' }
    ],
    inputs: [
      {
        id: 'trigger',
        label: 'trigger',
        description: '触发数据库查询的信号',
        type: 'input',
        dataType: 'signal'
      },
      {
        id: 'query_params',
        label: 'query_params',
        description: '查询参数',
        type: 'input',
        dataType: 'object'
      }
    ],
    outputs: [
      {
        id: 'query_result',
        label: 'query_result',
        description: '查询结果数据',
        type: 'output',
        dataType: 'array'
      },
      {
        id: 'row_count',
        label: 'row_count',
        description: '返回的行数',
        type: 'output',
        dataType: 'number'
      },
      {
        id: 'execution_time',
        label: 'execution_time',
        description: '查询执行时间（毫秒）',
        type: 'output',
        dataType: 'number'
      }
    ],
    nodeConfig: {
      database: 'postgresql',
      connectionString: '',
      query: 'SELECT * FROM users WHERE id = $1',
      queryType: 'select',
      timeout: 30000,
      maxRows: 1000,
      useConnectionPool: true
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
