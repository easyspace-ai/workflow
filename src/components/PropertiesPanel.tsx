import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WorkflowRunner } from "./WorkflowRunner";
import { DataFlowTest } from "./DataFlowTest";
import { MoreVertical, Copy, Trash2, TestTube, Settings } from "lucide-react";

interface PropertiesPanelProps {
  nodes?: any[];
  edges?: any[];
  onNodeUpdate?: (nodeId: string, data: any) => void;
}

export const PropertiesPanel = ({ nodes = [], edges = [], onNodeUpdate }: PropertiesPanelProps) => {
  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col h-full overflow-y-auto">
      {/* 头部区域 */}
      <div className="p-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-gray-900">Flow</h2>
          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-md font-medium">
            Active
          </span>
        </div>
      </div>

      <Tabs defaultValue="properties" className="flex-1 flex flex-col">
        <TabsList className="grid w-full grid-cols-3 m-4 mb-0">
          <TabsTrigger value="properties" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            属性
          </TabsTrigger>
          <TabsTrigger value="test" className="flex items-center gap-2">
            <TestTube className="h-4 w-4" />
            测试
          </TabsTrigger>
          <TabsTrigger value="dataflow" className="flex items-center gap-2">
            <TestTube className="h-4 w-4" />
            数据流
          </TabsTrigger>
        </TabsList>

        <TabsContent value="properties" className="flex-1 overflow-y-auto">
          <div className="p-4 space-y-6">
        {/* Info 部分 */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm text-gray-900">Info</h3>
            <button className="p-1 hover:bg-gray-100 rounded transition-colors duration-200">
              <MoreVertical className="h-4 w-4 text-gray-500" />
            </button>
          </div>
          
          <div className="space-y-4">
            <div>
              <Label className="text-xs text-gray-500 font-medium">Name</Label>
              <Input 
                defaultValue="Webhook Validation Flow"
                className="mt-1 text-sm border-gray-200 focus:border-orange-500 focus:ring-orange-500"
              />
            </div>
            
            <div>
              <Label className="text-xs text-gray-500 font-medium">Description</Label>
              <textarea 
                placeholder="Add a short description..." 
                className="mt-1 w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-orange-500 focus:ring-orange-500 resize-none"
                rows={3}
              />
            </div>
          </div>
        </div>

        <Separator className="bg-gray-200" />

        {/* Properties 部分 */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm text-gray-900">Properties</h3>
            <button className="p-1 hover:bg-gray-100 rounded transition-colors duration-200">
              <MoreVertical className="h-4 w-4 text-gray-500" />
            </button>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Type</span>
              <span className="text-gray-900 font-medium">Workflow</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Status</span>
              <span className="text-gray-900 font-medium">Enabled</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Created</span>
              <span className="text-gray-900 font-medium">April 24, 2024</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Updated</span>
              <span className="text-gray-900 font-medium">May 12, 2025</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Version</span>
              <span className="text-gray-900 font-medium">v1.2.0</span>
            </div>
          </div>
        </div>

        <Separator className="bg-gray-200" />

        {/* Runtime Settings 部分 */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm text-gray-900">Runtime Settings</h3>
            <button className="p-1 hover:bg-gray-100 rounded transition-colors duration-200">
              <MoreVertical className="h-4 w-4 text-gray-500" />
            </button>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Auto-run on trigger</span>
              <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-md font-medium">
                [ On ]
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Timeout (ms)</span>
              <span className="text-gray-900 font-medium">3000</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Retry attempts</span>
              <span className="text-gray-900 font-medium">2</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Stop on error</span>
              <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-md font-medium">
                [ On ]
              </span>
            </div>
          </div>
        </div>

        <Separator className="bg-gray-200" />

        {/* Variables 部分 */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm text-gray-900">Variables</h3>
            <button className="p-1 hover:bg-gray-100 rounded transition-colors duration-200">
              <MoreVertical className="h-4 w-4 text-gray-500" />
            </button>
          </div>
          
          <div className="space-y-2">
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">user_id</span>
                <span className="text-gray-900 font-mono">"usr_17832"</span>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">response_time</span>
                <span className="text-gray-900 font-mono">148ms</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-gray-200" />

        {/* 操作按钮 */}
        <div className="space-y-3">
          <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium transition-all duration-200 shadow-sm hover:shadow-md">
            Save Change
          </Button>
          <Button 
            variant="outline" 
            className="w-full justify-start text-gray-700 hover:text-gray-900 border-gray-200 hover:border-gray-300 transition-all duration-200"
          >
            <Copy className="h-4 w-4 mr-2" />
            Duplicate Flow
            <Trash2 className="h-4 w-4 ml-auto text-red-500" />
          </Button>
        </div>
          </div>
        </TabsContent>

        <TabsContent value="test" className="flex-1 overflow-y-auto">
          <div className="p-4">
            <WorkflowRunner
              nodes={nodes}
              edges={edges}
              onNodeUpdate={onNodeUpdate}
            />
          </div>
        </TabsContent>

        <TabsContent value="dataflow" className="flex-1 overflow-y-auto">
          <div className="p-4">
            <DataFlowTest
              onTestDataFlow={() => {
                // 这里可以添加数据流测试逻辑
                console.log('Testing data flow...');
              }}
              isRunning={false}
              dataFlow={{
                startNode: nodes.find(n => n.type === 'start'),
                ollamaNode: nodes.find(n => n.type === 'ollama'),
                outputNode: nodes.find(n => n.type === 'test_output')
              }}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
