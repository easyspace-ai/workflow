import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';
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
  Square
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
    default:
      return null;
  }
};

// 获取节点头部颜色
const getNodeHeaderColor = (category: string) => {
  switch (category) {
    case 'input':
      return 'bg-green-500';
    case 'logic':
      return 'bg-blue-500';
    case 'ai':
      return 'bg-purple-500';
    case 'transform':
      return 'bg-orange-500';
    case 'output':
      return 'bg-red-500';
    default:
      return 'bg-gray-500';
  }
};

// 获取徽章颜色
const getBadgeColor = (badge: string) => {
  switch (badge) {
    case 'Input':
      return 'bg-green-100 text-green-700 border-green-200';
    case 'Logic':
      return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'AI':
      return 'bg-purple-100 text-purple-700 border-purple-200';
    case 'Transform':
      return 'bg-orange-100 text-orange-700 border-orange-200';
    case 'Output':
      return 'bg-red-100 text-red-700 border-red-200';
    default:
      return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

export const BaseNode: React.FC<NodeComponentProps> = ({ 
  data, 
  selected = false,
  isConnectable = true 
}) => {
  const {
    label,
    description,
    category,
    badge,
    config,
    inputs = [],
    outputs = [],
    status,
    error,
    icon
  } = data;

  const [isEditing, setIsEditing] = useState(false);
  const [nodeConfig, setNodeConfig] = useState(config || []);

  const handleConfigChange = (newConfig: any[]) => {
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
  };

  return (
    <div className={cn(
      "bg-white border rounded-lg shadow-sm min-w-[280px] max-w-[350px] overflow-hidden transition-all duration-200",
      selected ? "border-orange-500 shadow-md" : "border-gray-200",
      status === 'error' && "border-red-300"
    )}>
      {/* 节点头部 */}
      <div className={cn(
        "px-4 py-2 text-white text-sm font-medium flex items-center justify-between",
        getNodeHeaderColor(category)
      )}>
        <div className="flex items-center gap-2">
          {icon && <div className="flex-shrink-0">{icon}</div>}
          <span className="truncate">{label}</span>
        </div>
        <div className="flex items-center gap-1">
          {getStatusIcon(status)}
          {badge && (
            <Badge 
              variant="secondary" 
              className={cn("text-xs px-1.5 py-0.5", getBadgeColor(badge))}
            >
              {badge}
            </Badge>
          )}
        </div>
      </div>
      
      <div className="p-4">
        {/* 描述 */}
        {description && (
          <p className="text-xs text-gray-600 mb-3 line-clamp-2">{description}</p>
        )}

        {/* 错误信息 */}
        {status === 'error' && error && (
          <div className="mb-3 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-700">
            <div className="flex items-center gap-1">
              <AlertCircle className="h-3 w-3 flex-shrink-0" />
              <span className="truncate">{error}</span>
            </div>
          </div>
        )}

        {/* 配置信息 */}
        {nodeConfig && nodeConfig.length > 0 && (
          <div className="mb-4">
            <NodeConfigForm
              config={nodeConfig}
              onConfigChange={handleConfigChange}
              isEditing={isEditing}
              onToggleEdit={() => setIsEditing(!isEditing)}
            />
          </div>
        )}

        {/* 结果显示区域 */}
        {data.result && (
          <div className="mb-4">
            <h4 className="text-xs font-medium text-gray-700 mb-2">执行结果</h4>
            <div className="bg-gray-50 rounded p-3 max-h-32 overflow-y-auto">
              <pre className="text-xs text-gray-800 whitespace-pre-wrap">
                {typeof data.result === 'string' 
                  ? data.result 
                  : JSON.stringify(data.result, null, 2)
                }
              </pre>
            </div>
          </div>
        )}
        

        {/* 输入端口 */}
        {inputs.length > 0 && (
          <div className="mb-4">
            <p className="text-xs font-medium text-gray-700 mb-2">Input</p>
            <div className="space-y-1">
              {inputs.map((input, index) => (
                <div key={index} className="text-xs text-gray-600 font-mono bg-gray-50 px-2 py-1 rounded">
                  <div className="flex items-center justify-between">
                    <span className="truncate">{input.label}</span>
                    {input.required && (
                      <span className="text-red-500 ml-1">*</span>
                    )}
                  </div>
                  {input.description && (
                    <p className="text-gray-500 mt-0.5 text-xs">{input.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 输出端口 */}
        {outputs.length > 0 && (
          <div>
            <p className="text-xs font-medium text-gray-700 mb-2">Output</p>
            <div className="space-y-1">
              {outputs.map((output, index) => (
                <div key={index} className="bg-gray-50 px-2 py-1 rounded">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-mono text-gray-800 truncate">{output.label}</p>
                    {output.dataType && (
                      <span className="text-xs text-gray-500 ml-1">{output.dataType}</span>
                    )}
                  </div>
                  {output.description && (
                    <p className="text-xs text-gray-500 mt-0.5">{output.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 输入连接点 */}
      {inputs.length > 0 && (
        <Handle 
          type="target" 
          position={Position.Top} 
          className="!bg-orange-500 !w-3 !h-3 !border-2 !border-white !rounded-full"
          style={{ top: -6 }}
          isConnectable={isConnectable}
        />
      )}
      
      {/* 输出连接点 */}
      {outputs.length > 0 && (
        <Handle 
          type="source" 
          position={Position.Bottom} 
          className="!bg-orange-500 !w-3 !h-3 !border-2 !border-white !rounded-full"
          style={{ bottom: -6 }}
          isConnectable={isConnectable}
        />
      )}

      {/* 多端口支持 - 为复杂节点预留 */}
      {inputs.length > 1 && inputs.map((input, index) => (
        <Handle
          key={`input-${input.id}`}
          type="target"
          position={Position.Left}
          id={input.id}
          className="!bg-blue-500 !w-2 !h-2 !border-2 !border-white !rounded-full"
          style={{ 
            top: 60 + (index * 20),
            left: -4
          }}
          isConnectable={isConnectable}
        />
      ))}

      {outputs.length > 1 && outputs.map((output, index) => (
        <Handle
          key={`output-${output.id}`}
          type="source"
          position={Position.Right}
          id={output.id}
          className="!bg-green-500 !w-2 !h-2 !border-2 !border-white !rounded-full"
          style={{ 
            top: 60 + (index * 20),
            right: -4
          }}
          isConnectable={isConnectable}
        />
      ))}
    </div>
  );
};
