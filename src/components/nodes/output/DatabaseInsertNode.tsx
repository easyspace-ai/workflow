import React from 'react';
import { Database as DatabaseIcon } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const DatabaseInsertNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Database Insert',
    description: '向数据库插入数据',
    type: 'database_insert' as any,
    category: 'output' as any,
    icon: <DatabaseIcon className="h-4 w-4" />,
    badge: 'Output',
    config: [
      { label: 'Table:', value: 'users', type: 'text' },
      { label: 'Operation:', value: 'INSERT', type: 'select' },
      { label: 'Batch Size:', value: '1', type: 'number' }
    ],
    inputs: [
      {
        id: 'data',
        label: 'data',
        description: '要插入的数据',
        type: 'input',
        dataType: 'object',
        required: true
      }
    ],
    outputs: [
      {
        id: 'inserted_id',
        label: 'inserted_id',
        description: '插入记录的ID',
        type: 'output',
        dataType: 'string'
      },
      {
        id: 'affected_rows',
        label: 'affected_rows',
        description: '受影响的行数',
        type: 'output',
        dataType: 'number'
      },
      {
        id: 'insert_success',
        label: 'insert_success',
        description: '插入是否成功',
        type: 'output',
        dataType: 'boolean'
      }
    ],
    nodeConfig: {
      table: 'users',
      operation: 'insert',
      batchSize: 1,
      onConflict: 'error',
      returnInsertedId: true,
      validateData: true,
      useTransaction: true
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
