import { NodeLibrary } from "@/components/NodeLibrary";
import { WorkflowCanvas } from "@/components/WorkflowCanvas";
import { PropertiesPanel } from "@/components/PropertiesPanel";
import { FlowHeader } from "@/components/FlowHeader";

const Index = () => {
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <FlowHeader />
      <div className="flex flex-1 overflow-hidden">
        <NodeLibrary />
        <WorkflowCanvas />
        <PropertiesPanel />
      </div>
    </div>
  );
};

export default Index;
