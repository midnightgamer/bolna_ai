export interface FlowPosition {
  x: number;
  y: number;
}

export interface FlowNode{
    id: string;
    description: string;
    isStart: boolean;
    position: FlowPosition;
}

export interface FlowEdge {
    id: string;
    source: string;
    target: string;
    condition: string;
}

export interface FlowState {
    nodes: FlowNode[];
    edges: FlowEdge[];
}

export interface NodeError {
    id?: string;
    description?: string;
}

export interface EdgeError {
    target?: string;
    condition?: string;
}

export interface RenameResult{
    ok: boolean;
    error?: string;
}

export const FlowValidationResult = {
    nodeErrors: {} as Record<string, NodeError>,
    edgeErrors: {} as Record<string, EdgeError>,
    globalErrors: [] as string[],
    isValid: true
}