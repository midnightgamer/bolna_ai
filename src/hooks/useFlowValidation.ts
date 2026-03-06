import { useMemo } from "react";
import type { EdgeError, FlowState, NodeError } from "../types/flow";

export const useFlowValidation = (flow: FlowState) => {
  return useMemo(() => {
    const nodeErrors: Record<string, NodeError> = {};
    const edgeErrors: Record<string, EdgeError> = {};
    const globalErrors: string[] = [];

    const nodeIds = flow.nodes.map((node) => node.id);
    const counts = nodeIds.reduce<Record<string, number>>((acc, id) => {
      acc[id] = (acc[id] || 0) + 1;
      return acc;
    }, {});

    flow.nodes.forEach((node) => {
      const errors: NodeError = {};

      if (!node.id || !node.id.trim()) {
        errors.id = "Node ID is required.";
      } else if (counts[node.id] > 1) {
        errors.id = "Node ID must be unique.";
      }

      if (!node.description || !node.description.trim()) {
        errors.description = "Description is required.";
      }

      if (Object.keys(errors).length > 0) {
        nodeErrors[node.id] = errors;
      }
    });
    flow.edges.forEach((edge) => {
      const errors: EdgeError = {};
      if (!edge.target || !nodeIds.includes(edge.target)) {
        errors.target = "Select a valid target node.";
      }
      if (!edge.condition || !edge.condition.trim()) {
        errors.condition = "Condition is required.";
      }
      if (Object.keys(errors).length > 0) {
        edgeErrors[edge.id] = errors;
      }
    });

    const hasStartNode = flow.nodes.some((node) => node.isStart);
    if (!hasStartNode) {
      globalErrors.push("A start node must be selected.");
    }
    return {
      nodeErrors,
      edgeErrors,
      globalErrors,
      isValid:
        globalErrors.length === 0 &&
        Object.keys(nodeErrors).length === 0 &&
        Object.keys(edgeErrors).length === 0,
    };
  }, [flow]);
};
