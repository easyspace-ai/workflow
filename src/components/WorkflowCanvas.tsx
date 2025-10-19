import { useCallback } from 'react';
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
} from 'reactflow';
import 'reactflow/dist/style.css';
import { CustomNode } from './CustomNode';

const nodeTypes = {
  custom: CustomNode,
};

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'custom',
    position: { x: 250, y: 50 },
    data: { 
      label: 'Start',
      description: 'Entry point for this automa...',
      type: 'start',
      badge: 'Input',
      outputs: [{ id: 'start_time', label: '{} start_time' }]
    },
  },
  {
    id: '2',
    type: 'custom',
    position: { x: 250, y: 200 },
    data: { 
      label: 'Webhook',
      description: 'Handles incoming HTTP PO...',
      type: 'webhook',
      badge: 'Input',
      config: [
        { label: 'Methods:', value: 'Post' },
        { label: 'Endpoint:', value: '/api/flow/webhook' },
        { label: 'Authentication:', value: 'Optional (API key)' },
      ],
      inputs: [{ id: 'start_time', label: '{} start_time' }],
      outputs: [
        { id: 'payload', label: 'payload', description: 'JSON body from request' },
        { id: 'headers', label: 'headers', description: 'metadata (origin, token)' },
      ]
    },
  },
  {
    id: '3',
    type: 'custom',
    position: { x: 250, y: 450 },
    data: { 
      label: 'Validate Payload',
      description: 'Checks if email and token...',
      type: 'logic',
      badge: 'Logic',
      config: [
        { label: 'Logic Conditions:', value: 'IF (payload.email == null && payload.token == null) → valid ELSE → INVALID' },
      ],
      inputs: [{ id: 'payload', label: 'payload (from Webhook)' }],
      outputs: [
        { id: 'validated_payload', label: 'validated_payload', description: '(VALID branch)' },
        { id: 'error_reason', label: 'error_reason', description: '(INVALID branch)' },
      ]
    },
  },
  {
    id: '4',
    type: 'custom',
    position: { x: 550, y: 450 },
    data: { 
      label: 'Prepare Data Object',
      description: 'Cleans and restructur...',
      type: 'transform',
      badge: 'Transform',
      config: [
        { label: 'Transform Logic:', value: 'user_id = token.substring(0, 8) timestamp = new Date().toISOString() session_data = { user_id, email }' },
      ],
      inputs: [
        { id: 'validated_payload.email', label: 'validated_payload.email' },
        { id: 'validated_payload.token', label: 'validated_payload.token' },
      ],
      outputs: [
        { id: 'session_data', label: 'session_data' },
        { id: 'timestamp', label: 'timestamp' },
      ]
    },
  },
];

const initialEdges: Edge[] = [
  { 
    id: 'e1-2', 
    source: '1', 
    target: '2',
    animated: true,
    style: { stroke: '#FF6B35', strokeWidth: 2 }
  },
  { 
    id: 'e2-3', 
    source: '2', 
    target: '3',
    animated: true,
    style: { stroke: '#FF6B35', strokeWidth: 2 }
  },
  { 
    id: 'e3-4', 
    source: '3', 
    target: '4',
    label: 'Success',
    labelStyle: { 
      fill: '#10B981', 
      fontWeight: 600,
      fontSize: '12px'
    },
    labelBgStyle: { 
      fill: 'white', 
      fillOpacity: 0.8,
      stroke: '#10B981',
      strokeWidth: 1
    },
    animated: true,
    style: { stroke: '#10B981', strokeWidth: 2 }
  },
];

export const WorkflowCanvas = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="flex-1 bg-gray-50">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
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
};
