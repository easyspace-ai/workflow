import { ReactNode } from 'react';

// 节点类型枚举
export enum NodeType {
  // 输入类节点
  START = 'start',
  FORM_INPUT = 'form_input',
  HTTP_REQUEST = 'http_request',
  WEBHOOK = 'webhook',
  FILE_UPLOAD = 'file_upload',
  DATABASE_QUERY = 'database_query',
  
  // 逻辑类节点
  IF_ELSE = 'if_else',
  SWITCH = 'switch',
  LOOP = 'loop',
  MERGE = 'merge',
  SPLIT = 'split',
  
  // AI类节点
  LLM_PROMPT = 'llm_prompt',
  OLLAMA = 'ollama',
  CHAT_COMPLETION = 'chat_completion',
  TEXT_SUMMARIZE = 'text_summarize',
  TEXT_EMBEDDING = 'text_embedding',
  AUDIO = 'audio',
  IMAGE = 'image',
  ANALYSIS = 'analysis',
  
  // 转换类节点
  SET_VARIABLE = 'set_variable',
  FORMAT_TEXT = 'format_text',
  PARSE_JSON = 'parse_json',
  BUILD_JSON = 'build_json',
  MATH_EXPRESSION = 'math_expression',
  DATE_FORMATTER = 'date_formatter',
  DATA_MAPPER = 'data_mapper',
  
  // 输出类节点
  SEND_EMAIL = 'send_email',
  POST_WEBHOOK = 'post_webhook',
  DATABASE_INSERT = 'database_insert',
  SLACK = 'slack',
  TEST_OUTPUT = 'test_output',
}

// 节点分类
export enum NodeCategory {
  INPUT = 'input',
  LOGIC = 'logic',
  AI = 'ai',
  TRANSFORM = 'transform',
  OUTPUT = 'output',
}

// 连接点类型
export interface NodePort {
  id: string;
  label: string;
  description?: string;
  type: 'input' | 'output';
  dataType?: string;
  required?: boolean;
}

// 节点配置项
export interface NodeConfig {
  label: string;
  value: string | number | boolean;
  type: 'text' | 'number' | 'boolean' | 'select' | 'textarea';
  options?: { label: string; value: string }[];
  description?: string;
}

// 节点数据接口
export interface NodeData {
  id: string;
  label: string;
  description?: string;
  type: NodeType;
  category: NodeCategory;
  icon?: ReactNode;
  badge?: string;
  config?: NodeConfig[];
  inputs?: NodePort[];
  outputs?: NodePort[];
  // 节点特定配置
  nodeConfig?: Record<string, any>;
  // 执行状态
  status?: 'idle' | 'running' | 'success' | 'error';
  error?: string;
  // 执行结果
  result?: any;
}

// 节点组件属性
export interface NodeComponentProps {
  data: NodeData;
  selected?: boolean;
  isConnectable?: boolean;
}

// 节点注册信息
export interface NodeRegistration {
  type: NodeType;
  category: NodeCategory;
  component: React.ComponentType<NodeComponentProps>;
  defaultData: Partial<NodeData>;
  icon: ReactNode;
  label: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

// 节点执行上下文
export interface NodeExecutionContext {
  inputs: Record<string, any>;
  variables: Record<string, any>;
  previousResults: Record<string, any>;
}

// 节点执行结果
export interface NodeExecutionResult {
  success: boolean;
  outputs?: Record<string, any>;
  error?: string;
  logs?: string[];
}
