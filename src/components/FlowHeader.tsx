import { Button } from "@/components/ui/button";
import { ChevronDown, Play, HelpCircle, Settings as SettingsIcon, User, Download, Upload } from "lucide-react";

interface FlowHeaderProps {
  onExportWorkflow?: () => void;
  onImportWorkflow?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const FlowHeader = ({ onExportWorkflow, onImportWorkflow }: FlowHeaderProps) => {
  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      {/* 左侧：流程名称 */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <h1 className="text-lg font-semibold text-gray-900">Webhook Validation Flow</h1>
          <ChevronDown className="h-4 w-4 text-gray-500" />
        </div>
        <span className="text-sm text-gray-500">Overview workflow</span>
      </div>

      {/* 右侧：操作按钮 + 用户头像 */}
      <div className="flex items-center gap-3">
        {/* 导出工作流按钮 */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-8 w-8 hover:bg-gray-100"
          onClick={onExportWorkflow}
          title="导出工作流"
        >
          <Download className="h-4 w-4 text-gray-600" />
        </Button>
        
        {/* 导入工作流按钮 */}
        <div className="relative">
          <input
            type="file"
            accept=".json"
            onChange={onImportWorkflow}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            title="导入工作流"
          />
          <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-gray-100">
            <Upload className="h-4 w-4 text-gray-600" />
          </Button>
        </div>
        
        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-gray-100">
          <Play className="h-4 w-4 text-gray-600" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-gray-100">
          <HelpCircle className="h-4 w-4 text-gray-600" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-gray-100">
          <SettingsIcon className="h-4 w-4 text-gray-600" />
        </Button>
        {/* 用户头像 - 精确复刻效果图 */}
        <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
          <User className="h-4 w-4 text-white" />
        </div>
      </div>
    </div>
  );
};
