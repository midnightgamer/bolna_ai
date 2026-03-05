import "./App.css";
import { FlowCanvas } from "./components/FlowCanvas";
import { NodeSidebar } from "./components/NodeSidebar";
import { JsonPreview } from "./components/JsonPreview";
import { initialFlowState, flowReducer } from "./state/flowReducer";
import { useReducer, useState } from "react";
import "reactflow/dist/style.css";
import type { Connection } from "reactflow";
import type { FlowNode } from "./types/flow";

function App() {
  const [flow, dispatch] = useReducer(flowReducer, initialFlowState);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(
    initialFlowState.nodes[0]?.id ?? null,
  );

  const AddNode = () => {
    dispatch({
      type: "ADD_NODE",
      payload: {
        id: `node-${flow.nodes.length + 1}`,
        position: { x: 100, y: 100 },
      },
    });
  };

  const handleRenameNode = (oldId: string, newId: string) => {
    dispatch({ type: "RENAME_NODE", payload: { oldId, newId } });
    setSelectedNodeId(newId);
  };

  const handleNodeSelect = (nodeId: string | null) => {
    setSelectedNodeId(nodeId);
  };

  const handleDragStop = (
    nodeId: string,
    position: { x: number; y: number },
  ) => {
    dispatch({ type: "MOVE_NODE", payload: { nodeId, position } });
  };

  const handleConnect = (connection: Connection) => {
    if (!connection.source || !connection.target) {
      return;
    }
    dispatch({
      type: "ADD_EDGE",
      payload: { source: connection.source, target: connection.target },
    });
  };

  const handleNodesDelete = (nodeIds: string[]) => {
    nodeIds.forEach((nodeId) => {
      dispatch({ type: "DELETE_NODE", payload: { nodeId } });
      if (selectedNodeId === nodeId) {
        setSelectedNodeId(null);
      }
    });
  };

  const handleEdgesDelete = (edgeIds: string[]) => {
    edgeIds.forEach((edgeId) => {
      dispatch({ type: "DELETE_EDGE", payload: { edgeId } });
    });
  };

  const handleUpdateEdge = (
    edgeId: string,
    patch: Partial<{ condition: string }>,
  ) => {
    dispatch({ type: "UPDATE_EDGE", payload: { edgeId, patch } });
  };

  const handleUpdateNode = (
    nodeId: string,
    patch: Partial<Omit<FlowNode, "id">>,
  ) => {
    dispatch({ type: "UPDATE_NODE", payload: { nodeId, patch } });
  };

  const handleSetStartNode = (nodeId: string) => {
    dispatch({ type: "SET_START_NODE", payload: { nodeId } });
    setSelectedNodeId(nodeId);
  };

  const handleAddOutgoingEdge = (sourceId: string) => {
    const fallbackTarget = flow.nodes.find((node) => node.id !== sourceId)?.id;
    dispatch({
      type: "ADD_EDGE",
      payload: {
        source: sourceId,
        target: fallbackTarget ?? "",
        condition: "",
      },
    });
  };

  return (
    <div className="h-screen overflow-hidden p-4">
      <div className="mb-3 flex justify-between items-center">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">
            Bolna AI - Flow Editor
          </h1>
          <p className="text-sm text-slate-500">
            Add nodes, connect edges, edit conditions, and export JSON.
          </p>
        </div>
        <button
          type="button"
          onClick={AddNode}
          className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Add Node
        </button>
      </div>
      <div className="grid h-[calc(100%-5.5rem)] grid-cols-12 gap-4">
        <div className="col-span-7 h-full">
          <FlowCanvas
            flow={flow}
            selectedNodeId={selectedNodeId}
            handleNodeSelect={handleNodeSelect}
            handleNodeDragStop={handleDragStop}
            handleConnect={handleConnect}
            handleNodesDelete={handleNodesDelete}
            handleEdgesDelete={handleEdgesDelete}
          />
        </div>
        <div className="col-span-3 h-full">
          <NodeSidebar
            nodes={flow.nodes}
            edges={flow.edges}
            selectedNode={
              flow.nodes.find((node) => node.id === selectedNodeId) ?? null
            }
            onRenameNode={handleRenameNode}
            onUpdateEdge={handleUpdateEdge}
            onUpdateNode={handleUpdateNode}
            onSetStartNode={handleSetStartNode}
            onDeleteNode={(nodeId) => {
              dispatch({ type: "DELETE_NODE", payload: { nodeId } });
              if (selectedNodeId === nodeId) {
                setSelectedNodeId(null);
              }
            }}
            onDeleteEdge={(edgeId) => {
              dispatch({ type: "DELETE_EDGE", payload: { edgeId } });
            }}
            onAddOutgoingEdge={handleAddOutgoingEdge}
          />
        </div>
        <div className="col-span-2 h-full">
          <JsonPreview />
        </div>
      </div>
    </div>
  );
}

export default App;
