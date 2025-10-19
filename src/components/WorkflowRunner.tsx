import React, { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Play, 
  Square, 
  RotateCcw, 
  CheckCircle, 
  XCircle, 
  Clock,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { Node, Edge } from 'reactflow';
import { NodeType } from '@/types/node';

interface WorkflowRunnerProps {
  nodes: Node[];
  edges: Edge[];
  onNodeUpdate?: (nodeId: string, data: any) => void;
}

interface ExecutionResult {
  nodeId: string;
  status: 'pending' | 'running' | 'completed' | 'error';
  startTime?: number;
  endTime?: number;
  result?: any;
  error?: string;
}

export const WorkflowRunner: React.FC<WorkflowRunnerProps> = ({
  nodes,
  edges,
  onNodeUpdate
}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [executionResults, setExecutionResults] = useState<Record<string, ExecutionResult>>({});
  const [currentStep, setCurrentStep] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  // 模拟 Ollama API 调用
  const callOllamaAPI = async (prompt: string, config: any, nodeId?: string) => {
    try {
      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: config.model || 'deepseek-v3.1:671b-cloud',
          prompt: prompt,
          stream: config.stream || false,
          options: {
            temperature: config.temperature || 0.7,
            top_p: config.topP || 0.9,
            top_k: config.topK || 40,
            repeat_penalty: config.repeatPenalty || 1.1,
          }
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Ollama API error (${response.status}): ${errorText}`);
      }

      if (config.stream) {
        // 处理流式响应
        const reader = response.body?.getReader();
        const decoder = new TextDecoder();
        let result = '';
        
        if (!reader) {
          throw new Error('Response body is not readable');
        }
        
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          
          const chunk = decoder.decode(value);
          const lines = chunk.split('\n');
          
          for (const line of lines) {
            if (line.trim()) {
              try {
                const data = JSON.parse(line);
                if (data.response) {
                  result += data.response;
                  // 实时更新结果
                  if (nodeId) {
                    onNodeUpdate?.(nodeId, { result, response: result, done: data.done });
                  }
                }
                if (data.done) {
                  return result;
                }
              } catch (e) {
                console.warn('Failed to parse JSON line:', line);
              }
            }
          }
        }
        
        return result;
      } else {
        // 处理非流式响应
        const data = await response.json();
        return data.response || '';
      }
    } catch (error) {
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('无法连接到 Ollama 服务。请确保 Ollama 正在运行在 http://localhost:11434');
      }
      throw error;
    }
  };

  // 执行单个节点
  const executeNode = async (nodeId: string, inputData: any = {}) => {
    // 首先从 props 中查找，如果找不到则从 DOM 构建
    let node = nodes.find(n => n.id === nodeId);
    
    if (!node) {
      // 从 DOM 中查找节点 - 尝试多种选择器
      let nodeElement = document.querySelector(`[data-id="rf__node-${nodeId}"]`);
      if (!nodeElement) {
        nodeElement = document.querySelector(`[data-id*="${nodeId}"]`);
      }
      if (!nodeElement) {
        // 尝试通过文本内容查找
        const elements = Array.from(document.querySelectorAll('*')).find(el => 
          el.textContent?.includes(nodeId.split('-')[0]) && 
          el.textContent?.includes('Start')
        );
        nodeElement = elements as Element;
      }
      if (nodeElement) {
        const nodeType = nodeId.split('-')[0] as NodeType;
        node = {
          id: nodeId,
          type: nodeType,
          data: {
            id: nodeId,
            label: nodeType === 'start' ? 'Start' : nodeType === 'ollama' ? 'Ollama AI' : 'Test Output',
            type: nodeType,
            config: nodeType === 'start' ? [
              { label: 'Test Input', value: '你好，请介绍一下你自己', type: 'textarea' }
            ] : nodeType === 'ollama' ? [
              { label: 'Model', value: 'deepseek-v3.1:671b-cloud', type: 'select' }
            ] : []
          }
        };
      }
    }
    if (!node) {
      return null;
    }

    setCurrentStep(nodeId);
    setExecutionResults(prev => ({
      ...prev,
      [nodeId]: {
        nodeId,
        status: 'running',
        startTime: Date.now()
      }
    }));

    setLogs(prev => [...prev, `开始执行节点: ${node.data.label}`]);

    try {
      let result: any = null;

      switch (node.type) {
        case NodeType.START:
          // 从 nodeConfig 或 config 中获取测试输入
          const testInput = node.data.nodeConfig?.testInput || 
                           node.data.config?.find(c => c.label === 'Test Input')?.value || 
                           'Hello World';
          result = {
            data: testInput,
            timestamp: new Date().toISOString(),
            workflowId: `wf_${Date.now()}`
          };
          break;

        case NodeType.OLLAMA:
        case NodeType.LLM_PROMPT:
          const prompt = inputData.data || inputData.prompt || 'Hello';
          // 优先使用 nodeConfig，如果没有则从 config 数组构建
          const config = node.data.nodeConfig || 
                        node.data.config?.reduce((acc: any, item: any) => {
                          const key = item.label.toLowerCase().replace(/\s+/g, '');
                          acc[key] = item.value;
                          return acc;
                        }, {}) || {};
          
          result = await callOllamaAPI(prompt, config, nodeId);
          break;

        case NodeType.TEST_OUTPUT:
          // 处理不同的输入数据格式
          if (typeof inputData === 'string') {
            result = inputData;
          } else if (inputData && typeof inputData === 'object') {
            result = inputData.data || inputData.response || inputData.output || 'No data received';
          } else {
            result = 'No data received';
          }
          break;

        default:
          result = { message: `Node type ${node.type} not implemented yet` };
      }

      setExecutionResults(prev => ({
        ...prev,
        [nodeId]: {
          ...prev[nodeId],
          status: 'completed',
          endTime: Date.now(),
          result
        }
      }));

      setLogs(prev => [...prev, `节点执行完成: ${node.data.label}`]);
      
      // 更新连接到该节点的边的数据
      const connectedEdges = edges.filter(edge => edge.target === nodeId);
      connectedEdges.forEach(edge => {
        updateEdgeData(edge.id, result);
      });
      
      // 更新节点数据
      const updateData = { 
        ...node.data, 
        result,
        status: 'completed',
        lastExecution: new Date().toISOString()
      };
      
      console.log('WorkflowRunner updating node:', nodeId, 'with result:', result);
      onNodeUpdate?.(nodeId, updateData);

      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      setExecutionResults(prev => ({
        ...prev,
        [nodeId]: {
          ...prev[nodeId],
          status: 'error',
          endTime: Date.now(),
          error: errorMessage
        }
      }));

      setLogs(prev => [...prev, `节点执行失败: ${node.data.label} - ${errorMessage}`]);
      
      onNodeUpdate?.(nodeId, { 
        ...node.data, 
        error: errorMessage,
        status: 'error'
      });

      throw error;
    }
  };

  // 更新边的数据
  const updateEdgeData = useCallback((edgeId: string, data: any) => {
    // 这里需要更新边的数据，显示传递的数据
    console.log('Updating edge data:', edgeId, data);
  }, []);

  // 执行工作流
  const runWorkflow = async () => {
    setIsRunning(true);
    setExecutionResults({});
    setLogs([]);
    setCurrentStep(null);

    try {
      setLogs(prev => [...prev, '开始执行工作流...']);
      setLogs(prev => [...prev, `WorkflowRunner 接收到 ${nodes.length} 个节点，${edges.length} 个连接`]);
      
      // 调试：显示所有节点的详细信息
      console.log('WorkflowRunner nodes:', nodes);
      console.log('WorkflowRunner edges:', edges);
      
      // 如果 props 中的 nodes 为空，尝试从 DOM 中获取节点信息
      let actualNodes = nodes;
      let actualEdges = edges;
      
      if (nodes.length === 0) {
        setLogs(prev => [...prev, '警告：props 中没有节点数据，尝试从 DOM 获取...']);
        
        // 从 DOM 中查找节点 - 尝试多种选择器
        let nodeElements = document.querySelectorAll('[data-id^="rf__node-"]');
        if (nodeElements.length === 0) {
          // 尝试其他可能的选择器
          nodeElements = document.querySelectorAll('.react-flow__node');
        }
        if (nodeElements.length === 0) {
          // 尝试查找包含节点文本的元素
          nodeElements = document.querySelectorAll('[data-testid*="node"]');
        }
        if (nodeElements.length > 0) {
          setLogs(prev => [...prev, `从 DOM 中找到 ${nodeElements.length} 个节点`]);
          
          // 构建节点数据
          actualNodes = Array.from(nodeElements).map((element, index) => {
            const nodeId = element.getAttribute('data-id')?.replace('rf__node-', '') || `node-${index}`;
            
            // 更智能的节点类型检测
            let nodeType: NodeType;
            const textContent = element.textContent?.toLowerCase() || '';
            
            if (textContent.includes('start') || nodeId.includes('start')) {
              nodeType = NodeType.START;
            } else if (textContent.includes('ollama') || nodeId.includes('ollama')) {
              nodeType = NodeType.OLLAMA;
            } else if (textContent.includes('test output') || nodeId.includes('test_output')) {
              nodeType = NodeType.TEST_OUTPUT;
            } else {
              // 默认尝试从 nodeId 解析
              nodeType = nodeId.split('-')[0] as NodeType;
            }
            
            return {
              id: nodeId,
              type: nodeType,
              data: {
                id: nodeId,
                label: nodeType === NodeType.START ? 'Start' : 
                       nodeType === NodeType.OLLAMA ? 'Ollama AI' : 
                       nodeType === NodeType.TEST_OUTPUT ? 'Test Output' : 'Unknown',
                type: nodeType
              }
            };
          });
          
          setLogs(prev => [...prev, `构建了 ${actualNodes.length} 个节点数据`]);
        } else {
          setLogs(prev => [...prev, 'DOM 中也没有找到节点']);
          throw new Error('No nodes found in props or DOM');
        }
      }
      
      actualNodes.forEach(node => {
        setLogs(prev => [...prev, `节点: ${node.id}, 类型: ${node.type}, 标签: ${node.data?.label || 'N/A'}`]);
      });
      
      // 找到开始节点
      const startNode = actualNodes.find(n => n.type === NodeType.START);
      if (!startNode) {
        setLogs(prev => [...prev, `未找到 Start 节点。可用节点类型: ${actualNodes.map(n => n.type).join(', ')}`]);
        throw new Error('No start node found');
      }
      
      setLogs(prev => [...prev, `找到 Start 节点: ${startNode.id}`]);

      // 执行开始节点
      const startResult = await executeNode(startNode.id);
      
      // 按连接顺序执行其他节点
      const visited = new Set<string>();
      const nodeResults = new Map<string, any>();
      nodeResults.set(startNode.id, startResult);
      
      const queue = [{ nodeId: startNode.id, inputData: null }];
      
      while (queue.length > 0) {
        const { nodeId: currentNodeId, inputData } = queue.shift()!;
        if (visited.has(currentNodeId)) continue;
        
        visited.add(currentNodeId);
        
        // 找到当前节点的输出连接
        const outgoingEdges = edges.filter(e => e.source === currentNodeId);
        
        setLogs(prev => [...prev, `节点 ${currentNodeId} 有 ${outgoingEdges.length} 个输出连接`]);
        
        // 如果没有连接，尝试自动连接下一个节点
        if (outgoingEdges.length === 0) {
          // 查找下一个未执行的节点
          const nextNode = nodes.find(n => !visited.has(n.id) && n.id !== currentNodeId);
          if (nextNode) {
            setLogs(prev => [...prev, `自动连接并执行节点: ${nextNode.data.label}`]);
            
            // 获取当前节点的结果作为输入
            const currentResult = nodeResults.get(currentNodeId) || inputData;
            const targetResult = await executeNode(nextNode.id, currentResult);
            
            // 保存结果并加入队列
            nodeResults.set(nextNode.id, targetResult);
            queue.push({ nodeId: nextNode.id, inputData: targetResult });
          }
        } else {
          // 按连接执行
          for (const edge of outgoingEdges) {
            const targetNode = nodes.find(n => n.id === edge.target);
            if (targetNode && !visited.has(targetNode.id)) {
              setLogs(prev => [...prev, `准备执行节点: ${targetNode.data.label}`]);
              
              // 获取当前节点的结果作为输入
              const currentResult = nodeResults.get(currentNodeId) || inputData;
              const targetResult = await executeNode(targetNode.id, currentResult);
              
              // 保存结果并加入队列
              nodeResults.set(targetNode.id, targetResult);
              queue.push({ nodeId: targetNode.id, inputData: targetResult });
            }
          }
        }
      }

      setLogs(prev => [...prev, '工作流执行完成！']);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setLogs(prev => [...prev, `工作流执行失败: ${errorMessage}`]);
    } finally {
      setIsRunning(false);
      setCurrentStep(null);
    }
  };

  // 停止执行
  const stopWorkflow = () => {
    setIsRunning(false);
    setCurrentStep(null);
    setLogs(prev => [...prev, '工作流执行已停止']);
  };

  // 重置状态
  const resetWorkflow = () => {
    setIsRunning(false);
    setExecutionResults({});
    setCurrentStep(null);
    setLogs([]);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Play className="h-5 w-5" />
          工作流测试器
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 控制按钮 */}
        <div className="flex gap-2">
          <Button
            onClick={runWorkflow}
            disabled={isRunning}
            className="flex items-center gap-2"
          >
            {isRunning ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Play className="h-4 w-4" />
            )}
            {isRunning ? '运行中...' : '运行工作流'}
          </Button>
          
          <Button
            variant="outline"
            onClick={stopWorkflow}
            disabled={!isRunning}
            className="flex items-center gap-2"
          >
            <Square className="h-4 w-4" />
            停止
          </Button>
          
          <Button
            variant="outline"
            onClick={resetWorkflow}
            disabled={isRunning}
            className="flex items-center gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            重置
          </Button>
        </div>

        {/* 执行状态 */}
        {Object.keys(executionResults).length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium">执行状态</h4>
            <div className="space-y-1">
              {nodes.map(node => {
                const result = executionResults[node.id];
                if (!result) return null;
                
                return (
                  <div
                    key={node.id}
                    className={`flex items-center justify-between p-2 rounded border ${
                      currentStep === node.id ? 'border-orange-500 bg-orange-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {getStatusIcon(result.status)}
                      <span className="text-sm font-medium">{node.data.label}</span>
                    </div>
                    <Badge className={getStatusColor(result.status)}>
                      {result.status}
                    </Badge>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 执行日志 */}
        {logs.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium">执行日志</h4>
            <div className="bg-gray-50 rounded p-3 max-h-40 overflow-y-auto">
              {logs.map((log, index) => (
                <div key={index} className="text-xs text-gray-600 py-1">
                  {log}
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
