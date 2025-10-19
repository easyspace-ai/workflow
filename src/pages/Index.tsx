import { useRef, useCallback, useState } from "react";
import { NodeLibrary } from "@/components/NodeLibrary";
import { WorkflowCanvas } from "@/components/WorkflowCanvas";
import { PropertiesPanel } from "@/components/PropertiesPanel";
import { FlowHeader } from "@/components/FlowHeader";
import { NodeType } from "@/types/node";
import { Download, Upload } from "lucide-react";

const Index = () => {
  const workflowCanvasRef = useRef<any>(null);
  const [nodes, setNodes] = useState<any[]>([]);
  const [edges, setEdges] = useState<any[]>([]);

  // 处理从节点库添加节点
  const handleNodeAdd = useCallback((nodeType: NodeType, position: { x: number; y: number }) => {
    if (workflowCanvasRef.current) {
      workflowCanvasRef.current.handleNodeAdd(nodeType, position);
    }
  }, []);

  // 处理节点变化
  const handleNodesChange = useCallback((newNodes: any[]) => {
    console.log('Index.tsx handleNodesChange called with:', newNodes.length, 'nodes');
    setNodes(newNodes);
  }, []);

  // 处理边变化
  const handleEdgesChange = useCallback((newEdges: any[]) => {
    console.log('Index.tsx handleEdgesChange called with:', newEdges.length, 'edges');
    setEdges(newEdges);
  }, []);

  // 处理节点更新
  const handleNodeUpdate = useCallback((nodeId: string, data: any) => {
    console.log('Index.tsx handleNodeUpdate called:', { nodeId, data });
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...data } }
          : node
      )
    );
  }, []);

  // 导出工作流
  const handleExportWorkflow = useCallback(() => {
    // 从 WorkflowCanvas 获取当前状态
    const currentState = workflowCanvasRef.current?.getCurrentState();
    const currentNodes = currentState?.nodes || nodes;
    const currentEdges = currentState?.edges || edges;
    
    const workflowData = {
      version: "1.0.0",
      name: "工作流",
      description: "导出的工作流",
      nodes: currentNodes,
      edges: currentEdges,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(workflowData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `workflow-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [nodes, edges]);

  // 导入工作流
  const handleImportWorkflow = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const workflowData = JSON.parse(content);
        
        if (workflowData.nodes && workflowData.edges) {
          setNodes(workflowData.nodes);
          setEdges(workflowData.edges);
          
          // 通知 WorkflowCanvas 更新
          if (workflowCanvasRef.current) {
            workflowCanvasRef.current.loadWorkflow(workflowData.nodes, workflowData.edges);
          }
        } else {
          alert('无效的工作流文件格式');
        }
      } catch (error) {
        console.error('导入工作流失败:', error);
        alert('导入工作流失败，请检查文件格式');
      }
    };
    reader.readAsText(file);
    
    // 清空 input 值，允许重复选择同一文件
    event.target.value = '';
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <FlowHeader 
        onExportWorkflow={handleExportWorkflow}
        onImportWorkflow={handleImportWorkflow}
      />
      <div className="flex flex-1 overflow-hidden">
        <NodeLibrary onNodeAdd={handleNodeAdd} />
        <WorkflowCanvas 
          ref={workflowCanvasRef} 
          onNodesChange={handleNodesChange}
          onEdgesChange={handleEdgesChange}
          onNodeUpdate={handleNodeUpdate}
          nodes={nodes}
          edges={edges}
        />
        <PropertiesPanel 
          nodes={nodes}
          edges={edges}
          onNodeUpdate={handleNodeUpdate}
        />
      </div>
    </div>
  );
};

export default Index;
