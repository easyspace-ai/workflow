import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Upload, Settings, ChevronDown, ChevronRight,
  Plus, Filter, MoreVertical, Search, Home, Layers, Grid3x3, Bell,
  HelpCircle, User, ChevronUp, Workflow, Database
} from "lucide-react";
import { cn } from "@/lib/utils";
import { nodeRegistry, getNodesByCategory } from './nodes';
import { NodeCategory, NodeType } from '@/types/node';

interface NodeCategoryInfo {
  title: string;
  category: NodeCategory;
  nodes: any[];
}

interface NodeLibraryProps {
  onNodeAdd?: (nodeType: NodeType, position: { x: number; y: number }) => void;
}

export const NodeLibrary = ({ onNodeAdd }: NodeLibraryProps) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(["Input", "Logic", "AI / Prompt", "Transform", "Output"])
  );

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  // 处理节点拖拽开始
  const handleDragStart = (e: React.DragEvent, nodeType: NodeType) => {
    e.dataTransfer.setData('application/reactflow', nodeType);
    e.dataTransfer.effectAllowed = 'move';
  };

  // 处理节点点击添加
  const handleNodeClick = (nodeType: NodeType) => {
    if (onNodeAdd) {
      // 默认位置在画布中心
      onNodeAdd(nodeType, { x: 400, y: 300 });
    }
  };

  const categories: NodeCategoryInfo[] = [
    {
      title: "Input",
      category: NodeCategory.INPUT,
      nodes: getNodesByCategory(NodeCategory.INPUT)
    },
    {
      title: "Logic",
      category: NodeCategory.LOGIC,
      nodes: getNodesByCategory(NodeCategory.LOGIC)
    },
    {
      title: "AI / Prompt",
      category: NodeCategory.AI,
      nodes: getNodesByCategory(NodeCategory.AI)
    },
    {
      title: "Transform",
      category: NodeCategory.TRANSFORM,
      nodes: getNodesByCategory(NodeCategory.TRANSFORM)
    },
    {
      title: "Output",
      category: NodeCategory.OUTPUT,
      nodes: getNodesByCategory(NodeCategory.OUTPUT)
    },
  ];

  return (
    <div className="flex h-full">
      {/* 最左侧导航栏 - 精细化比例 */}
      <div className="w-12 bg-white border-r border-gray-200 flex flex-col items-center py-3">
        {/* 顶部Logo */}
        <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center mb-4">
          <div className="w-3 h-3 bg-white rounded-full flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
          </div>
        </div>
        
        {/* 导航图标 */}
        <div className="flex flex-col gap-3 flex-1">
          <button className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-gray-100 transition-colors duration-200">
            <Search className="w-3.5 h-3.5 text-gray-600" />
          </button>
          <button className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-gray-100 transition-colors duration-200">
            <Home className="w-3.5 h-3.5 text-gray-600" />
          </button>
          <button className="w-7 h-7 rounded-md flex items-center justify-center bg-orange-100 text-orange-600 transition-colors duration-200">
            <Layers className="w-3.5 h-3.5" />
          </button>
          <button className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-gray-100 transition-colors duration-200">
            <Grid3x3 className="w-3.5 h-3.5 text-gray-600" />
          </button>
          <button className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-gray-100 transition-colors duration-200">
            <Workflow className="w-3.5 h-3.5 text-gray-600" />
          </button>
          <button className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-gray-100 transition-colors duration-200">
            <Database className="w-3.5 h-3.5 text-gray-600" />
          </button>
          <button className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-gray-100 transition-colors duration-200">
            <Bell className="w-3.5 h-3.5 text-gray-600" />
          </button>
        </div>

        {/* 底部图标 */}
        <div className="flex flex-col gap-3 items-center">
          <button className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-gray-100 transition-colors duration-200">
            <HelpCircle className="w-3.5 h-3.5 text-gray-600" />
          </button>
          <button className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-gray-100 transition-colors duration-200">
            <Settings className="w-3.5 h-3.5 text-gray-600" />
          </button>
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
            <User className="w-3.5 h-3.5 text-white" />
          </div>
        </div>
      </div>

      {/* 节点库主内容区域 */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col h-full">
        {/* 头部区域 - 超精细化比例 */}
        <div className="p-3 border-b border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-gray-900">Node Library</h2>
            <button className="p-1 hover:bg-gray-100 rounded transition-colors duration-200">
              <MoreVertical className="w-3 h-3 text-gray-500" />
            </button>
          </div>
          
          {/* 搜索栏 - 超精细化 */}
          <div className="relative mb-2">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 w-3 h-3 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search node or action..."
              className="w-full pl-7 pr-2 py-1.5 border border-gray-200 rounded text-xs focus:ring-1 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
            />
            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-0.5 hover:bg-gray-100 rounded transition-colors duration-200">
              <Filter className="w-3 h-3 text-gray-400" />
            </button>
          </div>
          
          {/* 操作按钮 - 超精细化 */}
          <div className="flex gap-1.5">
            <button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white px-2 py-1.5 rounded text-xs font-medium transition-all duration-200 flex items-center justify-center gap-1">
              <Plus className="w-3 h-3" />
              Create Node
            </button>
            <button className="px-2 py-1.5 border border-gray-200 hover:bg-gray-50 rounded text-xs font-medium transition-all duration-200 flex items-center gap-1">
              <Upload className="w-3 h-3" />
              Import
            </button>
          </div>
        </div>
        
        {/* 节点分类 - 超精细化布局 */}
        <div className="flex-1 overflow-y-auto p-3">
          {categories.map((category) => (
            <div key={category.title} className="mb-3">
              <button 
                onClick={() => toggleSection(category.title)}
                className="flex items-center justify-between w-full mb-1.5 group"
              >
                <span className="text-xs font-medium text-gray-700 group-hover:text-gray-900 transition-colors duration-200">
                  {category.title}
                </span>
                <ChevronUp className={cn(
                  "w-3 h-3 text-gray-400 group-hover:text-gray-600 transition-all duration-200",
                  !expandedSections.has(category.title) && "rotate-180"
                )} />
              </button>
              
              {/* 2列网格布局 - 防止文字换行 */}
              {expandedSections.has(category.title) && (
                <div className="grid grid-cols-2 gap-1.5">
                  {category.nodes.map((node, index) => (
                    <button
                      key={`${node.label}-${index}`}
                      draggable
                      onDragStart={(e) => handleDragStart(e, node.type)}
                      onClick={() => handleNodeClick(node.type)}
                      className="p-1.5 rounded border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all duration-200 flex items-center gap-1.5 text-left group min-w-0 cursor-grab active:cursor-grabbing"
                      title={`拖拽或点击添加 ${node.label} 节点`}
                    >
                      <div className={cn(
                        "w-5 h-5 rounded flex items-center justify-center flex-shrink-0 transition-all duration-200",
                        node.bgColor,
                        "group-hover:scale-105"
                      )}>
                        {node.icon}
                      </div>
                      <span className="text-xs font-medium text-gray-700 group-hover:text-gray-900 transition-colors duration-200 truncate whitespace-nowrap">
                        {node.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
