import React from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const DateFormatterNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Date Formatter',
    description: '格式化日期和时间',
    type: 'date_formatter' as any,
    category: 'transform' as any,
    icon: <CalendarIcon className="h-4 w-4" />,
    badge: 'Transform',
    config: [
      { label: 'Input Format:', value: 'ISO 8601', type: 'select' },
      { label: 'Output Format:', value: 'YYYY-MM-DD', type: 'text' },
      { label: 'Timezone:', value: 'UTC', type: 'select' }
    ],
    inputs: [
      {
        id: 'date',
        label: 'date',
        description: '要格式化的日期',
        type: 'input',
        dataType: 'string',
        required: true
      }
    ],
    outputs: [
      {
        id: 'formatted_date',
        label: 'formatted_date',
        description: '格式化后的日期',
        type: 'output',
        dataType: 'string'
      },
      {
        id: 'timestamp',
        label: 'timestamp',
        description: '时间戳',
        type: 'output',
        dataType: 'number'
      },
      {
        id: 'date_parts',
        label: 'date_parts',
        description: '日期的各个部分',
        type: 'output',
        dataType: 'object'
      }
    ],
    nodeConfig: {
      inputFormat: 'iso8601',
      outputFormat: 'YYYY-MM-DD',
      timezone: 'UTC',
      locale: 'en-US',
      relative: false,
      includeTime: true
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
