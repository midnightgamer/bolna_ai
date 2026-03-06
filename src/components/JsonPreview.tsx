import { useMemo, useState } from "react";
import type { FlowState } from "../types/flow";

interface JsonPreviewProps {
  flow: FlowState;
}

export const JsonPreview = ({ flow }: JsonPreviewProps) => {
  const toSerializedJson = (flow: FlowState): string => {
    const startNode = flow.nodes.find((node) => node.isStart);

    const exportSchema = {
      startNodeId: startNode ? startNode.id : null,
      nodes: flow.nodes.map((node) => ({
        id: node.id,
        description: node.description,
        position: node.position,
        edges: flow.edges
          .filter((edge) => edge.source === node.id)
          .map((edge) => ({
            targetId: edge.target,
            condition: edge.condition,
          })),
      })),
    };

    return JSON.stringify(exportSchema, null, 2);
  }


  const [copied, setCopied] = useState<boolean>(false);
  const jsonText = useMemo(() => toSerializedJson(flow), [flow]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    } catch {
      setCopied(false);
    }
  }

  const handleDownload = () => {
    const blob = new Blob([jsonText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'flow-schema.json';
    anchor.click();
    URL.revokeObjectURL(url);
  }
  
  return (
    <div className="h-full rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-900">JSON Preview</h2>
        <div className="flex items-center gap-2">
          <button type="button" className="rounded-md border border-slate-300 px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50" onClick={handleCopy}>
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button type="button" className="rounded-md bg-slate-900 px-2 py-1 text-xs font-medium text-white hover:bg-slate-700" onClick={handleDownload}>Download</button>
        </div>
      </div>
      <pre className="mt-3 h-[calc(100%-2.2rem)] overflow-auto rounded-lg bg-slate-950 p-3 text-xs text-emerald-300">
        <code>{jsonText}</code>
      </pre>
    </div>
  );
};
