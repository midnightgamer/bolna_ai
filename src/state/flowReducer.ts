import type { FlowNode, FlowPosition, FlowEdge, FlowState } from '../types/flow';

type FlowActions =
  | { type: 'ADD_NODE'; payload: { id: string; position: FlowPosition } }
  | { type: 'DELETE_NODE'; payload: { nodeId: string } }
  | { type: 'UPDATE_NODE'; payload: { nodeId: string; patch: Partial<Omit<FlowNode, 'id'>> } }
  | { type: 'RENAME_NODE'; payload: { oldId: string; newId: string } }
    | { type: 'MOVE_NODE'; payload: { nodeId: string; position: FlowPosition } }
    | { type: 'SET_START_NODE'; payload: { nodeId: string } }
    | { type: 'ADD_EDGE'; payload: { source: string; target: string; condition?: string } }
    | { type: 'UPDATE_EDGE'; payload: { edgeId: string; patch: Partial<Omit<FlowEdge, 'id' | 'source'>> } }
    | { type: 'DELETE_EDGE'; payload: { edgeId: string } };

const createNode = (id: string, position: FlowPosition, isStart = false): FlowNode => ({
  id,
  description: '',
  position,
  isStart,
});

const createEdge = (source: string, target: string, condition = ''): FlowEdge => ({
  id: `edge-${Date.now()}`,
  source,
  target,
  condition,
});

export const initialFlowState: FlowState = {
  nodes: [
    createNode('node-1', { x: 100, y: 100 }, true),
    createNode('node-2', { x: 300, y: 200 }),
  ],
  edges: [createEdge('node-1', 'node-2', 'default')],
};



export const flowReducer = (state: FlowState, action: FlowActions): FlowState => {
  switch (action.type) {
    case 'ADD_NODE': {
      return {
        ...state,
        nodes: [...state.nodes, createNode(action.payload.id, action.payload.position)],
      };
    }
    case 'DELETE_NODE':{
        return{
            ...state,
            nodes: state.nodes.filter(node => node.id !== action.payload.nodeId),
            edges: state.edges.filter(edge => edge.source !== action.payload.nodeId && edge.target !== action.payload.nodeId)
        }
    }
    case 'UPDATE_NODE':{
        const { nodeId, patch } = action.payload;
        return {
            ...state,
            nodes: state.nodes.map(node => node.id === nodeId ? { ...node, ...patch } : node)
        }
    }
    case 'RENAME_NODE': {
        const { oldId, newId } = action.payload;
        return {
            ...state,
            nodes: state.nodes.map(node => node.id === oldId ? { ...node, id: newId } : node),
            edges: state.edges.map(edge => {
                if (edge.source === oldId) {
                    return { ...edge, source: newId };
                }
                if (edge.target === oldId) {
                    return { ...edge, target: newId };
                }
                return edge;
            }),
        }
    }
    case 'MOVE_NODE': {
        const { nodeId, position } = action.payload;
        return {
            ...state,
            nodes: state.nodes.map(node => node.id === nodeId ? { ...node, position } : node)
        }
    }
    case 'SET_START_NODE': {
        const { nodeId } = action.payload;
        return {
            ...state,
            nodes: state.nodes.map(node => ({ ...node, isStart: node.id === nodeId }))
        }
    }
    case 'ADD_EDGE': {
        const { source, target, condition = '' } = action.payload;
        const newEdge: FlowEdge = {
            id: `edge-${Date.now()}`,
            source,
            target,
            condition,
        };
        return {
            ...state,
            edges: [...state.edges, newEdge],
        };
    }
    case 'UPDATE_EDGE': {
        const { edgeId, patch } = action.payload;
        return {
            ...state,
            edges: state.edges.map(edge => edge.id === edgeId ? { ...edge, ...patch } : edge)
        }
    }
    case 'DELETE_EDGE': {
      const { edgeId } = action.payload;
      return {
        ...state,
        edges: state.edges.filter(edge => edge.id !== edgeId)
      }
    }
    default:
      return state;
  }
};

export default flowReducer;