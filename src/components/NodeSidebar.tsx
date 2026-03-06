import { useEffect, useMemo, useState } from "react";
import type { FlowNode, FlowEdge, RenameResult, NodeError, EdgeError } from "../types/flow";

interface NodeSidebarProps {
  nodes: FlowNode[];
  edges: FlowEdge[];
  selectedNode: FlowNode | null;
  onRenameNode: (oldId: string, newId: string) => RenameResult;
  onUpdateNode: (nodeId: string, patch: Partial<Omit<FlowNode, "id">>) => void;
  onDeleteNode: (nodeId: string) => void;
  onSetStartNode: (nodeId: string) => void;
  onAddOutgoingEdge: (sourceId: string) => void;
  onUpdateEdge: (
    edgeId: string,
    patch: Partial<Omit<FlowEdge, "id" | "source">>,
  ) => void;
  onDeleteEdge: (edgeId: string) => void;
  nodeErrors: NodeError;
  edgeErrors: Record<string, EdgeError>;
}

export const NodeSidebar = ({
  nodes,
  edges,
  selectedNode,
  onRenameNode,
  onUpdateNode,
  onUpdateEdge,
  onSetStartNode,
  onDeleteNode,
  onAddOutgoingEdge,
  onDeleteEdge,
  nodeErrors,
  edgeErrors,
}: NodeSidebarProps) => {
  const [renameValue, setRenameValue] = useState(selectedNode?.id ?? "");
  const [renameError, setRenameError] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRenameValue(selectedNode?.id ?? "");
  }, [selectedNode]);

  const outgoingEdges = useMemo(() => {
    if (!selectedNode) {
      return [];
    }
    return edges.filter((edge) => edge.source === selectedNode.id);
  }, [edges, selectedNode]);

  const targetNodes = useMemo(() => {
    return nodes.filter((node) => node.id !== selectedNode?.id);
  }, [nodes, selectedNode]);

  const handleRenameNode = (oldId: string, newId: string) => {
    const result = onRenameNode(oldId, newId);
    if (!result.ok) {
      setRenameError(result.error || "An error occurred");
      return;
    }
    setRenameError("");
  };

  if (!selectedNode) {
    return (
      <aside className="h-full rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900">Node Editor</h2>
        <p className="mt-2 text-sm text-slate-500">
          Select a node on the canvas to edit its properties and outgoing
          transitions.
        </p>
      </aside>
    );
  }
  return (
    <aside className="h-full overflow-auto rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-900ˇ">Node Editor</h2>
        {selectedNode && (
          <button
            className="rounded-md border border-rose-200 px-2 py-1 text-xs font-medium text-rose-700 hover:bg-rose-50"
            onClick={() => onDeleteNode(selectedNode.id)}
          >
            Delete Node
          </button>
        )}
      </div>
      {selectedNode && (
        <>
          <div className="mt-4 space-y-3">
            <label
              className="block text-xs font-medium text-slate-700"
              htmlFor="nodeRename"
            >
              Node Id
            </label>
            <div className="flex gap-2">
              <input
                className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm outline-none ring-0 focus:border-blue-500"
                id="nodeRename"
                type="text"
                value={renameValue}
                onChange={(e) => setRenameValue(e.target.value)}
              />
              <button
                type="button"
                className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
                onClick={() =>
                  handleRenameNode(selectedNode.id, renameValue.trim())
                }
              >
                Rename
              </button>
            </div>
            {renameError ? (
              <p className="text-xs text-rose-600">{renameError}</p>
            ) : null}
            {nodeErrors?.id ? (
              <p className="text-xs text-rose-600">{nodeErrors?.id}</p>
            ) : null}
          </div>
          <div className="mt-4 space-y-3">
            <label
              className="block text-xs font-medium text-slate-700"
              htmlFor="nodeDescription"
            >
              Description
            </label>
            <textarea
              className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm outline-none ring-0 focus:border-blue-500"
              id="nodeDescription"
              placeholder="Describle this stepˇ"
              rows={4}
              value={selectedNode?.description || ""}
              onChange={(e) =>
                onUpdateNode(selectedNode.id, { description: e.target.value })
              }
            />
            {nodeErrors?.description ? (
              <p className="text-xs text-rose-600">{nodeErrors?.description}</p>
            ) : null}
          </div>
          <div className="mt-4">
            {selectedNode.isStart ? (
              <button
                type="button"
                className="rounded-md px-3 py-1.5 text-xs font-semibold bg-emerald-100 text-emerald-800"
              >
                Start Node
              </button>
            ) : (
              <button
                type="button"
                className="rounded-md px-3 py-1.5 text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700"
                onClick={() => onSetStartNode(selectedNode.id)}
              >
                Mark as Start
              </button>
            )}
          </div>
          <div className="mt-6 border-t border-slate-200 pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                Connected Edges
              </h3>
              <button
                className="rounded-md border border-slate-300 px-2 py-1 text-xs font-medium text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                onClick={() => onAddOutgoingEdge(selectedNode.id)}
                disabled={targetNodes.length === 0}
              >
                Add Edges
              </button>
            </div>
            <div className="mt-3 space-y-3">
              {outgoingEdges.length === 0 ? (
                <p className="text-xs text-slate-500">No outgoing edges yet.</p>
              ) : (
                outgoingEdges.map((edge) => (
                  <div
                    className="rounded-md border border-slate-200 p-2"
                    key={edge.id}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-slate-500">
                        {edge.id}
                      </span>
                      <button
                        className="text-[11px] font-medium text-rose-600 hover:text-rose-700"
                        onClick={() => onDeleteEdge(edge.id)}
                      >
                        Remove
                      </button>
                    </div>
                    <div className="mt-2 space-y-2">
                      <select
                        value={edge.target}
                        onChange={(e) =>
                          onUpdateEdge(edge.id, { target: e.target.value })
                        }
                        className="w-full rounded-md border border-slate-300 px-2 py-1 text-xs outline-none focus:border-blue-500"
                      >
                        <option value="">Select Target</option>
                        {targetNodes.map((node) => (
                          <option key={node.id} value={node.id}>
                            {node.id}
                          </option>
                        ))}
                      </select>
                      {edgeErrors[edge.id] ? (
                        <p className="text-xs text-rose-600">
                          {edgeErrors[edge.id].condition}
                        </p>
                      ) : null}
                      <input
                        className="w-full rounded-md border border-slate-300 px-2 py-1 text-xs outline-none focus:border-blue-500"
                        placeholder="Condition"
                        value={edge.condition}
                        onChange={(e) =>
                          onUpdateEdge(edge.id, { condition: e.target.value })
                        }
                      />
                      {edgeErrors[edge.id] ? (
                        <p className="text-xs text-rose-600">
                          {edgeErrors[edge.id].target}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </aside>
  );
};
