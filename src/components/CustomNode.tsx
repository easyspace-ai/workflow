import { Handle, Position } from 'reactflow';
import { cn } from '@/lib/utils';
import { Play, Webhook, GitBranch, Settings } from 'lucide-react';

interface NodeData {
  label: string;
  description?: string;
  type: 'start' | 'webhook' | 'logic' | 'transform';
  badge?: string;
  config?: { label: string; value: string }[];
  inputs?: { id: string; label: string }[];
  outputs?: { id: string; label: string; description?: string }[];
}

const getNodeIcon = (type: string) => {
  switch (type) {
    case 'start':
      return <Play className="h-4 w-4" />;
    case 'webhook':
      return <Webhook className="h-4 w-4" />;
    case 'logic':
      return <GitBranch className="h-4 w-4" />;
    case 'transform':
      return <Settings className="h-4 w-4" />;
    default:
      return <Play className="h-4 w-4" />;
  }
};

const getNodeHeaderColor = (type: string) => {
  switch (type) {
    case 'start':
    case 'webhook':
      return 'bg-green-500';
    case 'logic':
      return 'bg-blue-500';
    case 'transform':
      return 'bg-orange-500';
    default:
      return 'bg-gray-500';
  }
};

const getBadgeColor = (badge: string) => {
  switch (badge) {
    case 'Input':
      return 'bg-green-100 text-green-700';
    case 'Logic':
      return 'bg-blue-100 text-blue-700';
    case 'Transform':
      return 'bg-orange-100 text-orange-700';
    case 'Output':
      return 'bg-red-100 text-red-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
};

export const CustomNode = ({ data }: { data: NodeData }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm min-w-[280px] max-w-[350px] overflow-hidden">
      {/* 节点头部 - 精确复刻效果图 */}
      <div className={cn("px-4 py-2 text-white text-sm font-medium", getNodeHeaderColor(data.type))}>
        {data.label}
      </div>
      
      <div className="p-4">
        {/* 描述 */}
        {data.description && (
          <p className="text-xs text-gray-600 mb-3">{data.description}</p>
        )}

        {/* 配置信息 */}
        {data.config && (
          <div className="space-y-2 mb-4">
            {data.config.map((item, index) => (
              <div key={index} className="text-xs">
                <span className="text-gray-500 font-medium">{item.label}</span>
                <p className="text-gray-800 font-mono mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>
        )}

        {/* 输入端口 */}
        {data.inputs && (
          <div className="mb-4">
            <p className="text-xs font-medium text-gray-700 mb-2">Input</p>
            {data.inputs.map((input, index) => (
              <div key={index} className="text-xs text-gray-600 font-mono bg-gray-50 px-2 py-1 rounded mb-1">
                {input.label}
              </div>
            ))}
          </div>
        )}

        {/* 输出端口 */}
        {data.outputs && (
          <div>
            <p className="text-xs font-medium text-gray-700 mb-2">Output</p>
            <div className="space-y-1">
              {data.outputs.map((output, index) => (
                <div key={index} className="bg-gray-50 px-2 py-1 rounded">
                  <p className="text-xs font-mono text-gray-800">{output.label}</p>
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
      <Handle 
        type="target" 
        position={Position.Top} 
        className="!bg-orange-500 !w-3 !h-3 !border-2 !border-white !rounded-full"
        style={{ top: -6 }}
      />
      
      {/* 输出连接点 */}
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="!bg-orange-500 !w-3 !h-3 !border-2 !border-white !rounded-full"
        style={{ bottom: -6 }}
      />
    </div>
  );
};
