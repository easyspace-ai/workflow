// 导出所有节点组件
export { BaseNode } from './BaseNode';

// 输入类节点
export * from './input';

// 逻辑类节点
export * from './logic';

// 转换类节点
export * from './transform';

// 输出类节点
export * from './output';

// AI类节点
export * from './ai';

// 节点注册表
import { NodeRegistration, NodeType, NodeCategory } from '@/types/node';
import React from 'react';
import { 
  Play, FileText, Globe, Webhook, FileUp, Database,
  GitBranch, Workflow, Repeat, GitMerge, Split,
  MessageSquare, MessageCircle, Mic, Image as ImageIcon, BarChart3,
  Hash, Type, Braces, Calculator, Calendar as CalendarIcon, ArrowRightLeft,
  Mail, Send, Database as DatabaseIcon, Monitor
} from 'lucide-react';

// 导入所有节点组件
import { StartNode } from './input/StartNode';
import { WebhookNode } from './input/WebhookNode';
import { HttpRequestNode } from './input/HttpRequestNode';
import { FormInputNode } from './input/FormInputNode';
import { FileUploadNode } from './input/FileUploadNode';
import { DatabaseQueryNode } from './input/DatabaseQueryNode';

import { IfElseNode } from './logic/IfElseNode';
import { SwitchNode } from './logic/SwitchNode';
import { LoopNode } from './logic/LoopNode';
import { MergeNode } from './logic/MergeNode';
import { SplitNode } from './logic/SplitNode';

import { SetVariableNode } from './transform/SetVariableNode';
import { FormatTextNode } from './transform/FormatTextNode';
import { ParseJsonNode } from './transform/ParseJsonNode';
import { BuildJsonNode } from './transform/BuildJsonNode';
import { MathExpressionNode } from './transform/MathExpressionNode';
import { DateFormatterNode } from './transform/DateFormatterNode';
import { DataMapperNode } from './transform/DataMapperNode';

import { SendEmailNode } from './output/SendEmailNode';
import { PostWebhookNode } from './output/PostWebhookNode';
import { DatabaseInsertNode } from './output/DatabaseInsertNode';
import { SlackNode } from './output/SlackNode';
import { TestOutputNode } from './output/TestOutputNode';

import { LlmPromptNode } from './ai/LlmPromptNode';
import { OllamaNode } from './ai/OllamaNode';
import { ChatCompletionNode } from './ai/ChatCompletionNode';
import { TextSummarizeNode } from './ai/TextSummarizeNode';
import { TextEmbeddingNode } from './ai/TextEmbeddingNode';
import { AudioNode } from './ai/AudioNode';
import { ImageNode } from './ai/ImageNode';
import { AnalysisNode } from './ai/AnalysisNode';

// 节点注册表
export const nodeRegistry: Record<string, NodeRegistration> = {
  // 输入类节点
  [NodeType.START]: {
    type: NodeType.START,
    category: NodeCategory.INPUT,
    component: StartNode,
    defaultData: {
      label: 'Start',
      description: '工作流的入口点，触发整个流程的执行',
      type: NodeType.START,
      category: NodeCategory.INPUT,
      badge: 'Input',
      config: [
        { 
          label: 'Test Input', 
          value: 'NotebookLM just ended manual AI paper reading.', 
          type: 'textarea',
          description: '输入测试数据，将传递给下一个节点'
        },
        { 
          label: 'Auto Run', 
          value: false, 
          type: 'boolean',
          description: '是否自动运行工作流'
        }
      ],
      nodeConfig: {
        testInput: 'NotebookLM just ended manual AI paper reading.',
        autoRun: false,
        triggerType: 'manual'
      }
    },
    icon: <Play className="h-4 w-4" />,
    label: 'Start',
    description: '工作流的入口点',
    color: 'text-white',
    bgColor: 'bg-green-500',
    borderColor: 'border-green-200'
  },

  [NodeType.WEBHOOK]: {
    type: NodeType.WEBHOOK,
    category: NodeCategory.INPUT,
    component: WebhookNode,
    defaultData: {
      label: 'Webhook',
      description: '接收外部HTTP请求，处理传入的数据',
      type: NodeType.WEBHOOK,
      category: NodeCategory.INPUT,
      badge: 'Input'
    },
    icon: <Webhook className="h-4 w-4" />,
    label: 'Webhook',
    description: '接收外部HTTP请求',
    color: 'text-white',
    bgColor: 'bg-green-500',
    borderColor: 'border-green-200'
  },

  [NodeType.HTTP_REQUEST]: {
    type: NodeType.HTTP_REQUEST,
    category: NodeCategory.INPUT,
    component: HttpRequestNode,
    defaultData: {
      label: 'HTTP Request',
      description: '发送HTTP请求到外部API或服务',
      type: NodeType.HTTP_REQUEST,
      category: NodeCategory.INPUT,
      badge: 'Input'
    },
    icon: <Globe className="h-4 w-4" />,
    label: 'HTTP Request',
    description: '发送HTTP请求',
    color: 'text-white',
    bgColor: 'bg-green-500',
    borderColor: 'border-green-200'
  },

  [NodeType.FORM_INPUT]: {
    type: NodeType.FORM_INPUT,
    category: NodeCategory.INPUT,
    component: FormInputNode,
    defaultData: {
      label: 'Form Input',
      description: '收集用户通过表单输入的数据',
      type: NodeType.FORM_INPUT,
      category: NodeCategory.INPUT,
      badge: 'Input'
    },
    icon: <FileText className="h-4 w-4" />,
    label: 'Form Input',
    description: '收集表单数据',
    color: 'text-white',
    bgColor: 'bg-green-500',
    borderColor: 'border-green-200'
  },

  [NodeType.FILE_UPLOAD]: {
    type: NodeType.FILE_UPLOAD,
    category: NodeCategory.INPUT,
    component: FileUploadNode,
    defaultData: {
      label: 'File Upload',
      description: '处理用户上传的文件',
      type: NodeType.FILE_UPLOAD,
      category: NodeCategory.INPUT,
      badge: 'Input'
    },
    icon: <FileUp className="h-4 w-4" />,
    label: 'File Upload',
    description: '处理文件上传',
    color: 'text-white',
    bgColor: 'bg-green-500',
    borderColor: 'border-green-200'
  },

  [NodeType.DATABASE_QUERY]: {
    type: NodeType.DATABASE_QUERY,
    category: NodeCategory.INPUT,
    component: DatabaseQueryNode,
    defaultData: {
      label: 'Database Query',
      description: '执行数据库查询操作',
      type: NodeType.DATABASE_QUERY,
      category: NodeCategory.INPUT,
      badge: 'Input'
    },
    icon: <Database className="h-4 w-4" />,
    label: 'Database Query',
    description: '执行数据库查询',
    color: 'text-white',
    bgColor: 'bg-green-500',
    borderColor: 'border-green-200'
  },

  // 逻辑类节点
  [NodeType.IF_ELSE]: {
    type: NodeType.IF_ELSE,
    category: NodeCategory.LOGIC,
    component: IfElseNode,
    defaultData: {
      label: 'If/Else',
      description: '根据条件判断执行不同的分支',
      type: NodeType.IF_ELSE,
      category: NodeCategory.LOGIC,
      badge: 'Logic'
    },
    icon: <GitBranch className="h-4 w-4" />,
    label: 'If/Else',
    description: '条件判断',
    color: 'text-white',
    bgColor: 'bg-blue-500',
    borderColor: 'border-blue-200'
  },

  [NodeType.SWITCH]: {
    type: NodeType.SWITCH,
    category: NodeCategory.LOGIC,
    component: SwitchNode,
    defaultData: {
      label: 'Switch',
      description: '根据输入值匹配不同的分支',
      type: NodeType.SWITCH,
      category: NodeCategory.LOGIC,
      badge: 'Logic'
    },
    icon: <Workflow className="h-4 w-4" />,
    label: 'Switch',
    description: '多分支选择',
    color: 'text-white',
    bgColor: 'bg-blue-500',
    borderColor: 'border-blue-200'
  },

  [NodeType.LOOP]: {
    type: NodeType.LOOP,
    category: NodeCategory.LOGIC,
    component: LoopNode,
    defaultData: {
      label: 'Loop/For Each',
      description: '遍历数组或对象，对每个元素执行操作',
      type: NodeType.LOOP,
      category: NodeCategory.LOGIC,
      badge: 'Logic'
    },
    icon: <Repeat className="h-4 w-4" />,
    label: 'Loop/For Each',
    description: '循环遍历',
    color: 'text-white',
    bgColor: 'bg-blue-500',
    borderColor: 'border-blue-200'
  },

  [NodeType.MERGE]: {
    type: NodeType.MERGE,
    category: NodeCategory.LOGIC,
    component: MergeNode,
    defaultData: {
      label: 'Merge',
      description: '合并多个输入流的数据',
      type: NodeType.MERGE,
      category: NodeCategory.LOGIC,
      badge: 'Logic'
    },
    icon: <GitMerge className="h-4 w-4" />,
    label: 'Merge',
    description: '合并数据流',
    color: 'text-white',
    bgColor: 'bg-blue-500',
    borderColor: 'border-blue-200'
  },

  [NodeType.SPLIT]: {
    type: NodeType.SPLIT,
    category: NodeCategory.LOGIC,
    component: SplitNode,
    defaultData: {
      label: 'Split',
      description: '将数据分割成多个输出流',
      type: NodeType.SPLIT,
      category: NodeCategory.LOGIC,
      badge: 'Logic'
    },
    icon: <Split className="h-4 w-4" />,
    label: 'Split',
    description: '分割数据流',
    color: 'text-white',
    bgColor: 'bg-blue-500',
    borderColor: 'border-blue-200'
  },

  // 转换类节点
  [NodeType.SET_VARIABLE]: {
    type: NodeType.SET_VARIABLE,
    category: NodeCategory.TRANSFORM,
    component: SetVariableNode,
    defaultData: {
      label: 'Set Variable',
      description: '设置或更新变量的值',
      type: NodeType.SET_VARIABLE,
      category: NodeCategory.TRANSFORM,
      badge: 'Transform'
    },
    icon: <Hash className="h-4 w-4" />,
    label: 'Set Variable',
    description: '设置变量',
    color: 'text-white',
    bgColor: 'bg-orange-500',
    borderColor: 'border-orange-200'
  },

  [NodeType.FORMAT_TEXT]: {
    type: NodeType.FORMAT_TEXT,
    category: NodeCategory.TRANSFORM,
    component: FormatTextNode,
    defaultData: {
      label: 'Format Text',
      description: '格式化文本内容',
      type: NodeType.FORMAT_TEXT,
      category: NodeCategory.TRANSFORM,
      badge: 'Transform'
    },
    icon: <Type className="h-4 w-4" />,
    label: 'Format Text',
    description: '格式化文本',
    color: 'text-white',
    bgColor: 'bg-orange-500',
    borderColor: 'border-orange-200'
  },

  [NodeType.PARSE_JSON]: {
    type: NodeType.PARSE_JSON,
    category: NodeCategory.TRANSFORM,
    component: ParseJsonNode,
    defaultData: {
      label: 'Parse JSON',
      description: '解析JSON字符串为对象',
      type: NodeType.PARSE_JSON,
      category: NodeCategory.TRANSFORM,
      badge: 'Transform'
    },
    icon: <Braces className="h-4 w-4" />,
    label: 'Parse JSON',
    description: '解析JSON',
    color: 'text-white',
    bgColor: 'bg-orange-500',
    borderColor: 'border-orange-200'
  },

  [NodeType.BUILD_JSON]: {
    type: NodeType.BUILD_JSON,
    category: NodeCategory.TRANSFORM,
    component: BuildJsonNode,
    defaultData: {
      label: 'Build JSON',
      description: '构建JSON对象',
      type: NodeType.BUILD_JSON,
      category: NodeCategory.TRANSFORM,
      badge: 'Transform'
    },
    icon: <Braces className="h-4 w-4" />,
    label: 'Build JSON',
    description: '构建JSON',
    color: 'text-white',
    bgColor: 'bg-orange-500',
    borderColor: 'border-orange-200'
  },

  [NodeType.MATH_EXPRESSION]: {
    type: NodeType.MATH_EXPRESSION,
    category: NodeCategory.TRANSFORM,
    component: MathExpressionNode,
    defaultData: {
      label: 'Math Expression',
      description: '执行数学表达式计算',
      type: NodeType.MATH_EXPRESSION,
      category: NodeCategory.TRANSFORM,
      badge: 'Transform'
    },
    icon: <Calculator className="h-4 w-4" />,
    label: 'Math Expression',
    description: '数学计算',
    color: 'text-white',
    bgColor: 'bg-orange-500',
    borderColor: 'border-orange-200'
  },

  [NodeType.DATE_FORMATTER]: {
    type: NodeType.DATE_FORMATTER,
    category: NodeCategory.TRANSFORM,
    component: DateFormatterNode,
    defaultData: {
      label: 'Date Formatter',
      description: '格式化日期和时间',
      type: NodeType.DATE_FORMATTER,
      category: NodeCategory.TRANSFORM,
      badge: 'Transform'
    },
    icon: <CalendarIcon className="h-4 w-4" />,
    label: 'Date Formatter',
    description: '日期格式化',
    color: 'text-white',
    bgColor: 'bg-orange-500',
    borderColor: 'border-orange-200'
  },

  [NodeType.DATA_MAPPER]: {
    type: NodeType.DATA_MAPPER,
    category: NodeCategory.TRANSFORM,
    component: DataMapperNode,
    defaultData: {
      label: 'Data Mapper',
      description: '映射和转换数据结构',
      type: NodeType.DATA_MAPPER,
      category: NodeCategory.TRANSFORM,
      badge: 'Transform'
    },
    icon: <ArrowRightLeft className="h-4 w-4" />,
    label: 'Data Mapper',
    description: '数据映射',
    color: 'text-white',
    bgColor: 'bg-orange-500',
    borderColor: 'border-orange-200'
  },

  // 输出类节点
  [NodeType.SEND_EMAIL]: {
    type: NodeType.SEND_EMAIL,
    category: NodeCategory.OUTPUT,
    component: SendEmailNode,
    defaultData: {
      label: 'Send Email',
      description: '发送电子邮件',
      type: NodeType.SEND_EMAIL,
      category: NodeCategory.OUTPUT,
      badge: 'Output'
    },
    icon: <Mail className="h-4 w-4" />,
    label: 'Send Email',
    description: '发送邮件',
    color: 'text-white',
    bgColor: 'bg-red-500',
    borderColor: 'border-red-200'
  },

  [NodeType.POST_WEBHOOK]: {
    type: NodeType.POST_WEBHOOK,
    category: NodeCategory.OUTPUT,
    component: PostWebhookNode,
    defaultData: {
      label: 'Post Webhook',
      description: '向外部服务发送HTTP POST请求',
      type: NodeType.POST_WEBHOOK,
      category: NodeCategory.OUTPUT,
      badge: 'Output'
    },
    icon: <Send className="h-4 w-4" />,
    label: 'Post Webhook',
    description: '发送Webhook',
    color: 'text-white',
    bgColor: 'bg-red-500',
    borderColor: 'border-red-200'
  },

  [NodeType.DATABASE_INSERT]: {
    type: NodeType.DATABASE_INSERT,
    category: NodeCategory.OUTPUT,
    component: DatabaseInsertNode,
    defaultData: {
      label: 'Database Insert',
      description: '向数据库插入数据',
      type: NodeType.DATABASE_INSERT,
      category: NodeCategory.OUTPUT,
      badge: 'Output'
    },
    icon: <DatabaseIcon className="h-4 w-4" />,
    label: 'Database Insert',
    description: '数据库插入',
    color: 'text-white',
    bgColor: 'bg-red-500',
    borderColor: 'border-red-200'
  },

  [NodeType.SLACK]: {
    type: NodeType.SLACK,
    category: NodeCategory.OUTPUT,
    component: SlackNode,
    defaultData: {
      label: 'Slack',
      description: '发送Slack消息',
      type: NodeType.SLACK,
      category: NodeCategory.OUTPUT,
      badge: 'Output'
    },
    icon: <MessageCircle className="h-4 w-4" />,
    label: 'Slack',
    description: '发送Slack消息',
    color: 'text-white',
    bgColor: 'bg-red-500',
    borderColor: 'border-red-200'
  },

  [NodeType.TEST_OUTPUT]: {
    type: NodeType.TEST_OUTPUT,
    category: NodeCategory.OUTPUT,
    component: TestOutputNode,
    defaultData: {
      label: 'Test Output',
      description: '测试输出节点，用于显示工作流的执行结果',
      type: NodeType.TEST_OUTPUT,
      category: NodeCategory.OUTPUT,
      badge: 'Output'
    },
    icon: <Monitor className="h-4 w-4" />,
    label: 'Test Output',
    description: '测试输出',
    color: 'text-white',
    bgColor: 'bg-green-500',
    borderColor: 'border-green-200'
  },

  // AI类节点
  [NodeType.LLM_PROMPT]: {
    type: NodeType.LLM_PROMPT,
    category: NodeCategory.AI,
    component: LlmPromptNode,
    defaultData: {
      label: 'LLM Prompt',
      description: '使用大语言模型生成文本',
      type: NodeType.LLM_PROMPT,
      category: NodeCategory.AI,
      badge: 'AI'
    },
    icon: <MessageSquare className="h-4 w-4" />,
    label: 'LLM Prompt',
    description: '大语言模型',
    color: 'text-white',
    bgColor: 'bg-purple-500',
    borderColor: 'border-purple-200'
  },

  [NodeType.OLLAMA]: {
    type: NodeType.OLLAMA,
    category: NodeCategory.AI,
    component: OllamaNode,
    defaultData: {
      label: 'Ollama AI',
      description: '使用 Ollama 本地部署的大语言模型',
      type: NodeType.OLLAMA,
      category: NodeCategory.AI,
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
          label: 'System Prompt', 
          value: '你是一个专业的翻译助手。请将用户输入的英文文本翻译成中文。要求翻译准确、自然、流畅。只返回翻译结果，不要添加任何解释或其他内容。', 
          type: 'textarea',
          description: '系统提示词，定义AI的角色和行为'
        }
      ],
      nodeConfig: {
        model: 'deepseek-v3.1:671b-cloud',
        systemPrompt: '你是一个专业的翻译助手。请将用户输入的英文文本翻译成中文。要求翻译准确、自然、流畅。只返回翻译结果，不要添加任何解释或其他内容。',
        temperature: 0.7,
        maxTokens: 4096,
        stream: true
      }
    },
    icon: <MessageSquare className="h-4 w-4" />,
    label: 'Ollama AI',
    description: 'Ollama本地模型',
    color: 'text-white',
    bgColor: 'bg-purple-500',
    borderColor: 'border-purple-200'
  },

  [NodeType.CHAT_COMPLETION]: {
    type: NodeType.CHAT_COMPLETION,
    category: NodeCategory.AI,
    component: ChatCompletionNode,
    defaultData: {
      label: 'Chat Completion',
      description: '进行对话式AI交互',
      type: NodeType.CHAT_COMPLETION,
      category: NodeCategory.AI,
      badge: 'AI'
    },
    icon: <MessageCircle className="h-4 w-4" />,
    label: 'Chat Completion',
    description: '对话完成',
    color: 'text-white',
    bgColor: 'bg-purple-500',
    borderColor: 'border-purple-200'
  },

  [NodeType.TEXT_SUMMARIZE]: {
    type: NodeType.TEXT_SUMMARIZE,
    category: NodeCategory.AI,
    component: TextSummarizeNode,
    defaultData: {
      label: 'Text Summarize',
      description: '自动总结文本内容',
      type: NodeType.TEXT_SUMMARIZE,
      category: NodeCategory.AI,
      badge: 'AI'
    },
    icon: <FileText className="h-4 w-4" />,
    label: 'Text Summarize',
    description: '文本总结',
    color: 'text-white',
    bgColor: 'bg-purple-500',
    borderColor: 'border-purple-200'
  },

  [NodeType.TEXT_EMBEDDING]: {
    type: NodeType.TEXT_EMBEDDING,
    category: NodeCategory.AI,
    component: TextEmbeddingNode,
    defaultData: {
      label: 'Text Embedding',
      description: '将文本转换为向量嵌入',
      type: NodeType.TEXT_EMBEDDING,
      category: NodeCategory.AI,
      badge: 'AI'
    },
    icon: <FileText className="h-4 w-4" />,
    label: 'Text Embedding',
    description: '文本嵌入',
    color: 'text-white',
    bgColor: 'bg-purple-500',
    borderColor: 'border-purple-200'
  },

  [NodeType.AUDIO]: {
    type: NodeType.AUDIO,
    category: NodeCategory.AI,
    component: AudioNode,
    defaultData: {
      label: 'Audio',
      description: '处理音频文件，包括语音识别和生成',
      type: NodeType.AUDIO,
      category: NodeCategory.AI,
      badge: 'AI'
    },
    icon: <Mic className="h-4 w-4" />,
    label: 'Audio',
    description: '音频处理',
    color: 'text-white',
    bgColor: 'bg-purple-500',
    borderColor: 'border-purple-200'
  },

  [NodeType.IMAGE]: {
    type: NodeType.IMAGE,
    category: NodeCategory.AI,
    component: ImageNode,
    defaultData: {
      label: 'Image',
      description: '处理图像文件，包括分析和生成',
      type: NodeType.IMAGE,
      category: NodeCategory.AI,
      badge: 'AI'
    },
    icon: <ImageIcon className="h-4 w-4" />,
    label: 'Image',
    description: '图像处理',
    color: 'text-white',
    bgColor: 'bg-purple-500',
    borderColor: 'border-purple-200'
  },

  [NodeType.ANALYSIS]: {
    type: NodeType.ANALYSIS,
    category: NodeCategory.AI,
    component: AnalysisNode,
    defaultData: {
      label: 'Analysis',
      description: '使用AI进行数据分析和洞察',
      type: NodeType.ANALYSIS,
      category: NodeCategory.AI,
      badge: 'AI'
    },
    icon: <BarChart3 className="h-4 w-4" />,
    label: 'Analysis',
    description: '数据分析',
    color: 'text-white',
    bgColor: 'bg-purple-500',
    borderColor: 'border-purple-200'
  }
};

// 根据分类获取节点
export const getNodesByCategory = (category: NodeCategory): NodeRegistration[] => {
  return Object.values(nodeRegistry).filter(node => node.category === category);
};

// 根据类型获取节点
export const getNodeByType = (type: NodeType): NodeRegistration | undefined => {
  return nodeRegistry[type];
};

// 获取所有节点类型
export const getAllNodeTypes = (): NodeType[] => {
  return Object.keys(nodeRegistry) as NodeType[];
};
