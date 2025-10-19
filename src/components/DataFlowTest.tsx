import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Eye, EyeOff } from 'lucide-react';

interface DataFlowTestProps {
  onTestDataFlow: () => void;
  isRunning: boolean;
  dataFlow: {
    startNode: any;
    ollamaNode: any;
    outputNode: any;
  };
}

export const DataFlowTest: React.FC<DataFlowTestProps> = ({
  onTestDataFlow,
  isRunning,
  dataFlow
}) => {
  const [showDataPreview, setShowDataPreview] = useState(false);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Play className="h-5 w-5" />
          数据流测试
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 测试按钮 */}
        <div className="flex gap-2">
          <Button 
            onClick={onTestDataFlow}
            disabled={isRunning}
            className="flex-1"
          >
            {isRunning ? '测试中...' : '测试数据流'}
          </Button>
          <Button
            variant="outline"
            onClick={() => setShowDataPreview(!showDataPreview)}
          >
            {showDataPreview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
        </div>

        {/* 数据流状态 */}
        <div className="space-y-3">
          <div className="text-sm font-medium">数据流状态:</div>
          
          {/* Start 节点 */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div className="flex items-center gap-2">
              <Badge variant="outline">Start</Badge>
              <span className="text-sm">开始节点</span>
            </div>
            <div className="flex items-center gap-2">
              {dataFlow.startNode?.status === 'completed' ? (
                <Badge variant="default" className="bg-green-500">完成</Badge>
              ) : dataFlow.startNode?.status === 'running' ? (
                <Badge variant="default" className="bg-blue-500">运行中</Badge>
              ) : (
                <Badge variant="secondary">等待</Badge>
              )}
            </div>
          </div>

          {/* 数据传递箭头 */}
          <div className="flex justify-center">
            <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-gray-400"></div>
          </div>

          {/* Ollama 节点 */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div className="flex items-center gap-2">
              <Badge variant="outline">Ollama</Badge>
              <span className="text-sm">AI 处理节点</span>
            </div>
            <div className="flex items-center gap-2">
              {dataFlow.ollamaNode?.status === 'completed' ? (
                <Badge variant="default" className="bg-green-500">完成</Badge>
              ) : dataFlow.ollamaNode?.status === 'running' ? (
                <Badge variant="default" className="bg-blue-500">运行中</Badge>
              ) : (
                <Badge variant="secondary">等待</Badge>
              )}
            </div>
          </div>

          {/* 数据传递箭头 */}
          <div className="flex justify-center">
            <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-gray-400"></div>
          </div>

          {/* 输出节点 */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div className="flex items-center gap-2">
              <Badge variant="outline">Output</Badge>
              <span className="text-sm">输出节点</span>
            </div>
            <div className="flex items-center gap-2">
              {dataFlow.outputNode?.status === 'completed' ? (
                <Badge variant="default" className="bg-green-500">完成</Badge>
              ) : dataFlow.outputNode?.status === 'running' ? (
                <Badge variant="default" className="bg-blue-500">运行中</Badge>
              ) : (
                <Badge variant="secondary">等待</Badge>
              )}
            </div>
          </div>
        </div>

        {/* 数据预览 */}
        {showDataPreview && (
          <div className="space-y-3">
            <div className="text-sm font-medium">数据预览:</div>
            
            {/* Start 节点数据 */}
            {dataFlow.startNode?.result && (
              <div className="p-3 bg-blue-50 rounded border">
                <div className="text-xs font-medium text-blue-700 mb-1">Start 节点输出:</div>
                <div className="text-xs text-blue-600 font-mono bg-white p-2 rounded border max-h-20 overflow-y-auto">
                  <pre>{JSON.stringify(dataFlow.startNode.result, null, 2)}</pre>
                </div>
              </div>
            )}

            {/* Ollama 节点数据 */}
            {dataFlow.ollamaNode?.result && (
              <div className="p-3 bg-purple-50 rounded border">
                <div className="text-xs font-medium text-purple-700 mb-1">Ollama 节点输出:</div>
                <div className="text-xs text-purple-600 font-mono bg-white p-2 rounded border max-h-20 overflow-y-auto">
                  <pre>{typeof dataFlow.ollamaNode.result === 'string' 
                    ? dataFlow.ollamaNode.result 
                    : JSON.stringify(dataFlow.ollamaNode.result, null, 2)
                  }</pre>
                </div>
              </div>
            )}

            {/* 输出节点数据 */}
            {dataFlow.outputNode?.result && (
              <div className="p-3 bg-green-50 rounded border">
                <div className="text-xs font-medium text-green-700 mb-1">输出节点结果:</div>
                <div className="text-xs text-green-600 font-mono bg-white p-2 rounded border max-h-20 overflow-y-auto">
                  <pre>{typeof dataFlow.outputNode.result === 'string' 
                    ? dataFlow.outputNode.result 
                    : JSON.stringify(dataFlow.outputNode.result, null, 2)
                  }</pre>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
