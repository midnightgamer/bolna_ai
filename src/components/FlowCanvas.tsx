import type { FlowState } from "../types/flow";
import {
  ReactFlow,
  Background,
  MiniMap,
  Controls,
  MarkerType,
} from "reactflow";
import type { Node, Edge, Connection, XYPosition } from "reactflow";

interface FlowCanvasProps {
  flow: FlowState;
  selectedNodeId: string | null;
  handleNodeSelect: (nodeId: string | null) => void;
  handleConnect: (connection: Connection) => void;
  handleNodeDragStop: (nodeId: string, position: XYPosition) => void;
  handleNodesDelete: (nodeIds: string[]) => void;
  handleEdgesDelete: (edgeIds: string[]) => void;
}

export const FlowCanvas = ({
  flow,
  selectedNodeId,
  handleNodeSelect,
  handleConnect,
  handleNodeDragStop,
  handleNodesDelete,
  handleEdgesDelete,
}: FlowCanvasProps) => {
  const nodes: Node[] = flow.nodes.map((node) => ({
    id: node.id,
    position: node.position,
    data: {
      label: (
        <div className="text-xs font-medium">
          {node.isStart ? (
            <span className="mr-1 text-emerald-600">●</span>
          ) : null}
          <span>{node.id}</span>
        </div>
      ),
    },
    style: {
      border:
        selectedNodeId === node.id
          ? "2px solid #2563eb"
          : node.isStart
            ? "2px solid #059669"
            : "1px solid #cbd5e1",
      borderRadius: 10,
      background: "#fff",
      padding: 4,
      boxShadow: selectedNodeId === node.id ? "0 0 0 2px #bfdbfe" : "none",
      minWidth: 20,
    },
  }));

  const edges: Edge[] = flow.edges.map((edge) => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
    label: edge.condition,
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
    style: {
      strokeWidth: 1.8,
      stroke: "#334155",
    },
    labelStyle: {
      fill: "#0f172a",
      fontSize: 11,
      fontWeight: 600,
    },
    labelBgPadding: [6, 2],
    labelBgBorderRadius: 4,
    labelBgStyle: { fill: "#f8fafc", color: "#0f172a", fillOpacity: 0.9 },
  }));

  return (
    <div className="h-full w-full rounded-xl border border-slate-200 bg-white shadow-sm">
      <ReactFlow
        fitView
        nodes={nodes}
        edges={edges}
        onNodeClick={(_, node) => handleNodeSelect(node.id)}
        onConnect={handleConnect}
        onNodeDragStop={(_, node) => handleNodeDragStop(node.id, node.position)}
        onNodesDelete={(nodes) =>
          handleNodesDelete(nodes.map((node) => node.id))
        }
        onEdgesDelete={(edges) =>
          handleEdgesDelete(edges.map((edge) => edge.id))
        }
        onPaneClick={() => handleNodeSelect(null)}
      >
        <Controls position="bottom-right" />
        <MiniMap zoomable pannable />
        <Background gap={16} size={1} color="#e2e8f0" />
      </ReactFlow>
    </div>
  );
};
