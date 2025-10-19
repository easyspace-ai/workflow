import React, { useState, useCallback, useEffect } from 'react';
import { Handle, Position, NodeProps, useHandleConnections, useNodesData } from 'reactflow';
import { cn } from '@/lib/utils';
import { NodeData, NodeComponentProps } from '@/types/node';
import { Badge } from '@/components/ui/badge';
import { NodeConfigForm } from './NodeConfigForm';
import { 
  CheckCircle, 
  XCircle, 
  Loader2, 
  AlertCircle,
  Play,
  Pause,
  Square,
  Eye,
  EyeOff
} from 'lucide-react';

// 状态图标映射
const getStatusIcon = (status?: string) => {
  switch (status) {
    case 'running':
      return <Loader2 className="h-3 w-3 animate-spin text-blue-500" />;
    case 'success':
      return <CheckCircle className="h-3 w-3 text-green-500" />;
    case 'error':
      return <XCircle className="h-3 w-3 text-red-500" />;
    case 'warning':
      return <AlertCircle className="h-3 w-3 text-yellow-500" />;
    case 'paused':
      return <Pause className="h-3 w-3 text-gray-500" />;
    case 'stopped':
      return <Square className="h-3 w-3 text-gray-500" />;
    default:
      return <Play className="h-3 w-3 text-gray-400" />;
  }
};

// 数据预览组件
const DataPreview = ({ data, title }: { data: any; title: string }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  if (!data) return null;

  const formatData = (data: any) => {
    if (typeof data === 'string') {
      return data.length > 100 ? data.substring(0, 100) + '...' : data;
    }
    return JSON.stringify(data, null, 2);
  };

  return (
    <div className="mt-2 p-2 bg-gray-50 rounded border">
      <div 
        className="flex items-center justify-between cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <span className="text-xs font-medium text-gray-600">{title}</span>
        {isExpanded ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
      </div>
      {isExpanded && (
        <div className="mt-1 text-xs text-gray-700 font-mono bg-white p-2 rounded border max-h-32 overflow-y-auto">
          <pre>{formatData(data)}</pre>
        </div>
      )}
    </div>
  );
};

export const EnhancedBaseNode: React.FC<NodeProps<NodeData>> = ({ 
  id, 
  data, 
  selected, 
  type 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [nodeConfig, setNodeConfig] = useState(data.config || []);
  const [showDataPreview, setShowDataPreview] = useState(false);

  // 使用 React Flow v12 的新 hooks 来获取连接和数据
  const connections = useHandleConnections({
    handleType: 'target',
    handleId: 'data',
  });

  const sourceNodeData = useNodesData(connections?.[0]?.source);

  // 处理配置更改
  const handleConfigChange = useCallback((newConfig: any[]) => {
    setNodeConfig(newConfig);
    
    // 将配置数组转换为 nodeConfig 对象
    const nodeConfigObj = newConfig.reduce((acc: any, item: any) => {
      const key = item.label.toLowerCase().replace(/\s+/g, '');
      acc[key] = item.value;
      return acc;
    }, {});
    
    // 通知父组件配置已更改
    if (data.id) {
      // 这里需要调用父组件的更新方法
      // 暂时先更新本地状态，后续会通过其他方式同步
    }
  }, [data.id]);

  // 获取状态
  const status = data.status || 'idle';
  const hasError = status === 'error';
  const isRunning = status === 'running';

  return (
    <div
      className={cn(
        "relative bg-white border-2 rounded-lg shadow-lg min-w-[280px] max-w-[320px]",
        selected && "border-blue-500",
        hasError && "border-red-500",
        isRunning && "border-blue-400"
      )}
    >
      {/* 节点头部 */}
      <div className="flex items-center justify-between p-3 border-b">
        <div className="flex items-center gap-2">
          {data.icon && (
            <div className="flex-shrink-0">
              {data.icon}
            </div>
          )}
          <div>
            <h3 className="font-semibold text-sm text-gray-900">
              {data.label}
            </h3>
            <Badge variant="secondary" className="text-xs">
              {data.badge}
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {getStatusIcon(status)}
          <button
            onClick={() => setShowDataPreview(!showDataPreview)}
            className="p-1 hover:bg-gray-100 rounded"
            title="切换数据预览"
          >
            {showDataPreview ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
          </button>
        </div>
      </div>

      {/* 节点描述 */}
      {data.description && (
        <div className="px-3 py-2 text-xs text-gray-600 border-b">
          {data.description}
        </div>
      )}

      {/* 配置表单 */}
      {isEditing && (
        <div className="p-3 border-b">
          <NodeConfigForm
            config={nodeConfig}
            onChange={handleConfigChange}
          />
        </div>
      )}

      {/* 数据预览 */}
      {showDataPreview && (
        <div className="p-3 border-b">
          {sourceNodeData && (
            <DataPreview 
              data={sourceNodeData.data} 
              title="输入数据" 
            />
          )}
          {data.result && (
            <DataPreview 
              data={data.result} 
              title="输出结果" 
            />
          )}
        </div>
      )}

      {/* 结果显示区域 */}
      {data.result && (
        <div className="p-3 border-b bg-gray-50">
          <div className="text-xs font-medium text-gray-600 mb-1">执行结果:</div>
          <div className="text-xs text-gray-700 max-h-20 overflow-y-auto">
            {typeof data.result === 'string' ? (
              <div className="whitespace-pre-wrap">{data.result}</div>
            ) : (
              <pre className="text-xs">{JSON.stringify(data.result, null, 2)}</pre>
            )}
          </div>
        </div>
      )}

      {/* 输入输出端口 */}
      <div className="p-3">
        {/* 输入端口 */}
        {data.inputs && data.inputs.length > 0 && (
          <div className="mb-2">
            <div className="text-xs font-medium text-gray-600 mb-1">输入:</div>
            {data.inputs.map((input, index) => (
              <div key={index} className="flex items-center gap-2 text-xs text-gray-500">
                <Handle
                  type="target"
                  position={Position.Left}
                  id={input.name}
                  className="w-2 h-2 bg-blue-500"
                />
                <span>{input.name}</span>
                <span className="text-gray-400">({input.type})</span>
              </div>
            ))}
          </div>
        )}

        {/* 输出端口 */}
        {data.outputs && data.outputs.length > 0 && (
          <div>
            <div className="text-xs font-medium text-gray-600 mb-1">输出:</div>
            {data.outputs.map((output, index) => (
              <div key={index} className="flex items-center gap-2 text-xs text-gray-500">
                <Handle
                  type="source"
                  position={Position.Right}
                  id={output.name}
                  className="w-2 h-2 bg-green-500"
                />
                <span>{output.name}</span>
                <span className="text-gray-400">({output.type})</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 操作按钮 */}
      <div className="flex justify-end gap-1 p-2 border-t bg-gray-50">
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
        >
          {isEditing ? '保存' : '配置'}
        </button>
      </div>
    </div>
  );
};
