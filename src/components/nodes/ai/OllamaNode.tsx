import React from 'react';
import { MessageSquare } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const OllamaNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'Ollama AI',
    description: '使用 Ollama 本地部署的大语言模型，支持 DeepSeek、Llama、Qwen 等开源模型',
    type: 'ollama' as any,
    category: 'ai' as any,
    icon: <MessageSquare className="h-4 w-4" />,
    badge: 'AI',
    config: [
      { 
        label: 'Model', 
        value: 'deepseek-v3.1:671b-cloud', 
        type: 'select',
        options: [
          { label: 'DeepSeek V3.1 (671B Cloud)', value: 'deepseek-v3.1:671b-cloud' },
          { label: 'DeepSeek V3.1 (671B)', value: 'deepseek-v3.1:671b' },
          { label: 'DeepSeek V3.1 (32B)', value: 'deepseek-v3.1:32b' },
          { label: 'DeepSeek V3.1 (7B)', value: 'deepseek-v3.1:7b' },
          { label: 'Llama 3.1 (70B)', value: 'llama3.1:70b' },
          { label: 'Llama 3.1 (8B)', value: 'llama3.1:8b' },
          { label: 'Qwen 2.5 (72B)', value: 'qwen2.5:72b' },
          { label: 'Qwen 2.5 (14B)', value: 'qwen2.5:14b' },
          { label: 'Gemma 2 (27B)', value: 'gemma2:27b' },
          { label: 'CodeLlama (34B)', value: 'codellama:34b' }
        ],
        description: '选择 Ollama 模型'
      },
      { 
        label: 'Ollama URL', 
        value: 'http://localhost:11434', 
        type: 'text',
        description: 'Ollama 服务地址'
      },
      { 
        label: 'Temperature', 
        value: 0.7, 
        type: 'number',
        description: '控制输出的随机性 (0-2)'
      },
      { 
        label: 'Max Tokens', 
        value: 4096, 
        type: 'number',
        description: '最大生成token数量'
      },
      { 
        label: 'System Prompt', 
        value: '你是一个专业的翻译助手。请将用户输入的英文文本翻译成中文。要求翻译准确、自然、流畅。只返回翻译结果，不要添加任何解释或其他内容。', 
        type: 'textarea',
        description: '系统提示词，定义AI的角色和行为'
      },
      { 
        label: 'Stream Response', 
        value: true, 
        type: 'boolean',
        description: '是否流式返回响应'
      },
      { 
        label: 'Top P', 
        value: 0.9, 
        type: 'number',
        description: '核采样参数 (0-1)'
      },
      { 
        label: 'Top K', 
        value: 40, 
        type: 'number',
        description: 'Top-K采样参数'
      },
      { 
        label: 'Repeat Penalty', 
        value: 1.1, 
        type: 'number',
        description: '重复惩罚系数'
      },
      { 
        label: 'Timeout', 
        value: 30000, 
        type: 'number',
        description: '请求超时时间（毫秒）'
      },
      { 
        label: 'Retries', 
        value: 3, 
        type: 'number',
        description: '重试次数'
      }
    ],
    inputs: [
      {
        id: 'prompt',
        label: 'prompt',
        description: '输入提示词',
        type: 'input',
        dataType: 'string',
        required: true
      },
      {
        id: 'context',
        label: 'context',
        description: '上下文信息',
        type: 'input',
        dataType: 'object'
      }
    ],
    outputs: [
      {
        id: 'response',
        label: 'response',
        description: 'AI生成的响应',
        type: 'output',
        dataType: 'string'
      },
      {
        id: 'usage',
        label: 'usage',
        description: 'Token使用情况',
        type: 'output',
        dataType: 'object'
      },
      {
        id: 'model',
        label: 'model',
        description: '使用的模型',
        type: 'output',
        dataType: 'string'
      },
      {
        id: 'stream_data',
        label: 'stream_data',
        description: '流式数据（如果启用）',
        type: 'output',
        dataType: 'array'
      }
    ],
    nodeConfig: {
      model: 'deepseek-v3.1:671b-cloud',
      ollamaUrl: 'http://localhost:11434',
      temperature: 0.7,
      maxTokens: 4096,
      topP: 0.9,
      topK: 40,
      repeatPenalty: 1.1,
      systemPrompt: '你是一个专业的翻译助手。请将用户输入的英文文本翻译成中文。要求翻译准确、自然、流畅。只返回翻译结果，不要添加任何解释或其他内容。',
      stream: true,
      timeout: 30000,
      retries: 3,
      format: 'json',
      keepAlive: '5m'
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
