import type { FlowState } from "../types/flow";

interface FlowCanvasProps {
  flow: FlowState;
  selectedNodeId: string | null;
}

export const FlowCanvas = ({ flow, selectedNodeId }: FlowCanvasProps) => {
  return (
    <div className="col-span-7 h-full">
        {flow.nodes.map((node) => <div key={node.id} className={`node ${selectedNodeId === node.id ? 'selected' : ''}`} style={{ left: node.position.x, top: node.position.y }}>
          {node.isStart && <span className="start-indicator">●</span>}
          {node.id}
        </div>)}
    </div>
  );
}