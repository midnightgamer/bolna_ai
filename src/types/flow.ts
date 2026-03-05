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