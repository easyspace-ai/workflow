import { useCallback, useRef, useState, forwardRef, useImperativeHandle, useEffect } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  BackgroundVariant,
  ReactFlowInstance,
  useReactFlow,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { nodeRegistry } from './nodes';
import { NodeType } from '@/types/node';
import { WorkflowRunner } from './WorkflowRunner';
import { DataEdge } from './DataEdge';

// 创建节点类型映射
const nodeTypes = Object.keys(nodeRegistry).reduce((acc, nodeType) => {
  const registration = nodeRegistry[nodeType];
  acc[nodeType] = registration.component;
  return acc;
}, {} as Record<string, React.ComponentType<any>>);

// 创建边类型映射
const edgeTypes = {
  data: DataEdge,
};

// 初始化为空画布
const initialNodes: Node[] = [];

const initialEdges: Edge[] = [];

interface WorkflowCanvasProps {
  onNodesChange?: (nodes: any[]) => void;
  onEdgesChange?: (edges: any[]) => void;
  onNodeUpdate?: (nodeId: string, data: any) => void;
  nodes?: any[];
  edges?: any[];
}

export const WorkflowCanvas = forwardRef<any, WorkflowCanvasProps>(({ onNodesChange, onEdgesChange, onNodeUpdate, nodes: externalNodes, edges: externalEdges }, ref) => {
  const [nodes, setNodes, onNodesChangeInternal] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChangeInternal] = useEdgesState(initialEdges);

  // 处理节点更新
  const handleNodeUpdate = useCallback((nodeId: string, data: any) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...data } }
          : node
      )
    );
    // 同时调用父组件的回调
    onNodeUpdate?.(nodeId, data);
  }, [onNodeUpdate]);

  const handleNodesChange = useCallback((changes: any) => {
    onNodesChangeInternal(changes);
  }, [onNodesChangeInternal]);

  const handleEdgesChange = useCallback((changes: any) => {
    onEdgesChangeInternal(changes);
  }, [onEdgesChangeInternal]);
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => {
      // 创建数据边，包含数据传递信息
      const dataEdge = {
        ...params,
        type: 'data',
        data: { 
          key: 'data',
          value: '连接建立'
        }
      };
      const newEdges = addEdge(dataEdge, eds);
      // 通知父组件状态已更新
      onEdgesChange?.(newEdges);
      return newEdges;
    }),
    [setEdges, onEdgesChange]
  );

  // 处理拖拽放置
  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();
      const type = event.dataTransfer.getData('application/reactflow') as NodeType;

      if (typeof type === 'undefined' || !type || !reactFlowBounds || !reactFlowInstance) {
        return;
      }

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      addNode(type, position);
    },
    [reactFlowInstance]
  );

  // 添加新节点
  const addNode = useCallback(
    (nodeType: NodeType, position: { x: number; y: number }) => {
      const nodeRegistration = nodeRegistry[nodeType];
      if (!nodeRegistration) return;

      const newNodeId = `${nodeType}_${Date.now()}`;
      const newNode: Node = {
        id: newNodeId,
        type: nodeType,
        position,
        data: {
          id: newNodeId,
          ...nodeRegistration.defaultData,
          type: nodeType,
        },
      };

      setNodes((nds) => {
        const newNodes = [...nds, newNode];
        // 通知父组件状态已更新
        onNodesChange?.(newNodes);
        return newNodes;
      });
    },
    [onNodesChange]
  );

  // 处理拖拽悬停
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  // 暴露给父组件的添加节点方法
  const handleNodeAdd = useCallback(
    (nodeType: NodeType, position: { x: number; y: number }) => {
      addNode(nodeType, position);
    },
    [addNode]
  );

  // 加载工作流
  const loadWorkflow = useCallback((newNodes: any[], newEdges: any[]) => {
    setNodes(newNodes);
    setEdges(newEdges);
    // 通知父组件状态已更新
    onNodesChange?.(newNodes);
    onEdgesChange?.(newEdges);
  }, [setNodes, setEdges, onNodesChange, onEdgesChange]);

  // 获取当前状态
  const getCurrentState = useCallback(() => {
    return { nodes, edges };
  }, [nodes, edges]);

  // 暴露方法给父组件
  useImperativeHandle(ref, () => ({
    handleNodeAdd,
    loadWorkflow,
    getCurrentState,
  }));


  return (
    <div className="flex-1 bg-gray-50" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={handleNodesChange}
          onEdgesChange={handleEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          className="bg-gray-50"
          defaultViewport={{ x: 0, y: 0, zoom: 1 }}
          minZoom={0.1}
          maxZoom={2}
        >
        <Controls 
          className="bg-white border border-gray-200 shadow-sm rounded-lg"
          position="bottom-left"
        />
        <Background 
          variant={BackgroundVariant.Dots} 
          gap={20} 
          size={1} 
          color="#e5e7eb" 
        />
      </ReactFlow>
    </div>
  );
});
