import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Play, Upload, Webhook, Database, Workflow, GitBranch, 
  Repeat, GitMerge, Split, MessageSquare, Mic, Image as ImageIcon,
  BarChart3, Settings, FileText, Calendar, Map, Mail, Send, 
  Database as DatabaseIcon, MessageCircle, ChevronDown, ChevronRight,
  Plus, Filter, MoreVertical, Search, Home, Layers, Grid3x3, Bell,
  HelpCircle, User, ChevronUp, Globe, FileUp, Hash, Calculator,
  Braces, Type, Calendar as CalendarIcon, ArrowRightLeft
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NodeItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

interface NodeCategory {
  title: string;
  nodes: NodeItem[];
}

export const NodeLibrary = () => {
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

  const categories: NodeCategory[] = [
    {
      title: "Input",
      nodes: [
        { icon: Play, label: "Start", color: "text-white", bgColor: "bg-green-500", borderColor: "border-green-200" },
        { icon: FileText, label: "Form Input", color: "text-white", bgColor: "bg-green-500", borderColor: "border-green-200" },
        { icon: Globe, label: "HTTP Request", color: "text-white", bgColor: "bg-green-500", borderColor: "border-green-200" },
        { icon: Webhook, label: "Webhook", color: "text-white", bgColor: "bg-green-500", borderColor: "border-green-200" },
        { icon: FileUp, label: "File Upload", color: "text-white", bgColor: "bg-green-500", borderColor: "border-green-200" },
        { icon: Database, label: "Database Query", color: "text-white", bgColor: "bg-green-500", borderColor: "border-green-200" },
      ],
    },
    {
      title: "Logic",
      nodes: [
        { icon: GitBranch, label: "If/Else", color: "text-white", bgColor: "bg-blue-500", borderColor: "border-blue-200" },
        { icon: Workflow, label: "Switch", color: "text-white", bgColor: "bg-blue-500", borderColor: "border-blue-200" },
        { icon: Repeat, label: "Loop/For Each", color: "text-white", bgColor: "bg-blue-500", borderColor: "border-blue-200" },
        { icon: GitMerge, label: "Merge", color: "text-white", bgColor: "bg-blue-500", borderColor: "border-blue-200" },
        { icon: Split, label: "Split", color: "text-white", bgColor: "bg-blue-500", borderColor: "border-blue-200" },
      ],
    },
    {
      title: "AI / Prompt",
      nodes: [
        { icon: MessageSquare, label: "LLM Prompt", color: "text-white", bgColor: "bg-purple-500", borderColor: "border-purple-200" },
        { icon: MessageCircle, label: "Chat Completion", color: "text-white", bgColor: "bg-purple-500", borderColor: "border-purple-200" },
        { icon: FileText, label: "Text Summariz", color: "text-white", bgColor: "bg-purple-500", borderColor: "border-purple-200" },
        { icon: FileText, label: "Text Embedding", color: "text-white", bgColor: "bg-purple-500", borderColor: "border-purple-200" },
        { icon: Mic, label: "Audio", color: "text-white", bgColor: "bg-purple-500", borderColor: "border-purple-200" },
        { icon: ImageIcon, label: "Image", color: "text-white", bgColor: "bg-purple-500", borderColor: "border-purple-200" },
        { icon: BarChart3, label: "Analysis", color: "text-white", bgColor: "bg-purple-500", borderColor: "border-purple-200" },
      ],
    },
    {
      title: "Transform",
      nodes: [
        { icon: Hash, label: "Set Variable", color: "text-white", bgColor: "bg-orange-500", borderColor: "border-orange-200" },
        { icon: Type, label: "Format Text", color: "text-white", bgColor: "bg-orange-500", borderColor: "border-orange-200" },
        { icon: Braces, label: "Parse JSON", color: "text-white", bgColor: "bg-orange-500", borderColor: "border-orange-200" },
        { icon: Braces, label: "Build JSON", color: "text-white", bgColor: "bg-orange-500", borderColor: "border-orange-200" },
        { icon: Calculator, label: "Math Expression", color: "text-white", bgColor: "bg-orange-500", borderColor: "border-orange-200" },
        { icon: CalendarIcon, label: "Date Formatter", color: "text-white", bgColor: "bg-orange-500", borderColor: "border-orange-200" },
        { icon: ArrowRightLeft, label: "Data Mapper", color: "text-white", bgColor: "bg-orange-500", borderColor: "border-orange-200" },
      ],
    },
    {
      title: "Output",
      nodes: [
        { icon: Mail, label: "Send Email", color: "text-white", bgColor: "bg-red-500", borderColor: "border-red-200" },
        { icon: Send, label: "Post Webhook", color: "text-white", bgColor: "bg-red-500", borderColor: "border-red-200" },
        { icon: DatabaseIcon, label: "Database Insert", color: "text-white", bgColor: "bg-red-500", borderColor: "border-red-200" },
        { icon: MessageCircle, label: "Slack", color: "text-white", bgColor: "bg-red-500", borderColor: "border-red-200" },
      ],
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
                      className="p-1.5 rounded border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all duration-200 flex items-center gap-1.5 text-left group min-w-0"
                    >
                      <div className={cn(
                        "w-5 h-5 rounded flex items-center justify-center flex-shrink-0 transition-all duration-200",
                        node.bgColor,
                        "group-hover:scale-105"
                      )}>
                        <node.icon className="w-3 h-3 text-white" />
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
