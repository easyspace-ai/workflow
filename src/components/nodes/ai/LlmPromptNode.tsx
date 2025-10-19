import React from 'react';
import { MessageSquare } from 'lucide-react';
import { BaseNode } from '../BaseNode';
import { NodeData, NodeComponentProps } from '@/types/node';

export const LlmPromptNode: React.FC<NodeComponentProps> = (props) => {
  const defaultData: NodeData = {
    id: props.data.id,
    label: 'LLM Prompt',
    description: '使用 Ollama 本地大语言模型生成文本，支持 DeepSeek、Llama、Qwen 等模型',
    type: 'llm_prompt' as any,
    category: 'ai' as any,
    icon: <MessageSquare className="h-4 w-4" />,
    badge: 'AI',
    config: [
      { 
        label: 'Provider', 
        value: 'Ollama', 
        type: 'select',
        options: [
          { label: 'Ollama', value: 'Ollama' },
          { label: 'OpenAI', value: 'OpenAI' },
          { label: 'Anthropic', value: 'Anthropic' },
          { label: 'Google', value: 'Google' }
        ],
        description: '选择AI服务提供商'
      },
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
          { label: 'Qwen 2.5 (14B)', value: 'qwen2.5:14b' }
        ],
        description: '选择AI模型'
      },
      { 
        label: 'Ollama URL', 
        value: 'http://localhost:11434', 
        type: 'text',
        description: 'Ollama服务地址'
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
        value: '你是一个有用的AI助手，请根据用户的问题提供准确、有帮助的回答。', 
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
      }
    ],
    nodeConfig: {
      provider: 'Ollama',
      model: 'deepseek-v3.1:671b-cloud',
      ollamaUrl: 'http://localhost:11434',
      temperature: 0.7,
      maxTokens: 4096,
      topP: 0.9,
      topK: 40,
      repeatPenalty: 1.1,
      systemPrompt: '你是一个有用的AI助手，请根据用户的问题提供准确、有帮助的回答。',
      stream: true,
      timeout: 30000,
      retries: 3
    }
  };

  const nodeData = { ...defaultData, ...props.data };

  return <BaseNode {...props} data={nodeData} />;
};
