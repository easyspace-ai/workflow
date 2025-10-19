import React from 'react';
import { Calculator } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const MathExpressionNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Math Expression',
    description: '执行数学表达式计算',
    type: 'math_expression' as any,
    category: 'transform' as any,
    icon: <Calculator className="h-4 w-4" />,
    badge: 'Transform',
    config: [
      { label: 'Expression:', value: 'a + b * 2', type: 'text' },
      { label: 'Variables:', value: 'a, b', type: 'text' },
      { label: 'Precision:', value: '2', type: 'number' }
    ],
    inputs: [
      {
        id: 'variables',
        label: 'variables',
        description: '数学表达式中的变量',
        type: 'input',
        dataType: 'object',
        required: true
      }
    ],
    outputs: [
      {
        id: 'result',
        label: 'result',
        description: '计算结果',
        type: 'output',
        dataType: 'number'
      },
      {
        id: 'expression',
        label: 'expression',
        description: '执行的表达式',
        type: 'output',
        dataType: 'string'
      }
    ],
    nodeConfig: {
      expression: 'a + b * 2',
      variables: ['a', 'b'],
      precision: 2,
      allowFunctions: true,
      safeMode: true,
      maxComplexity: 100
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
