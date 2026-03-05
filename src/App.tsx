import './App.css'
import { FlowCanvas } from './components/FlowCanvas'
import { NodeSidebar } from './components/NodeSidebar'
import { JsonPreview } from './components/JsonPreview'
import { initialFlowState,flowReducer } from './state/flowReducer'
import { useReducer, useState } from 'react'

function App() {
  const [flow, dispatch] = useReducer(flowReducer, initialFlowState);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(initialFlowState.nodes[0]?.id ?? null);

  const AddNode = () => {
    dispatch({
      type: 'ADD_NODE',
      payload: {
        id: `node-${flow.nodes.length + 1}`,
        position: { x: 100, y: 100 },
      },
    });
  }

  const handleRenameNode = (oldId: string, newId: string) => {
    dispatch({ type: 'RENAME_NODE', payload: { oldId, newId } });
    setSelectedNodeId(newId);
  }

  return (
    <div className='h-screen overflow-hidden p-4'>
      <div className='mb-3 flex justify-between items-center'>
        <div>
          <h1 className='text-lg font-semibold text-slate-900'>Bolna AI - Flow Editor</h1>
          <p className='text-sm text-slate-500'>Add nodes, connect edges, edit conditions, and export JSON.</p>
        </div>
        <button
          type="button"
          onClick={AddNode}
          className='rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700'
        >
          Add Node
        </button>
      </div>
        <div className='grid h-[calc(100%-5.5rem)] grid-cols-12 gap-4'>
            <div className='col-span-7 h-full'>
              <FlowCanvas flow={flow} selectedNodeId={selectedNodeId} />
            </div>
            <div className='col-span-3 h-full'>
              <NodeSidebar nodes={flow.nodes} edges={flow.edges} selectedNode={flow.nodes.find((node) => node.id === selectedNodeId) ?? null} onRenameNode={handleRenameNode} />
            </div>
           <div className='col-span-2 h-full'>
             <JsonPreview />
           </div>
        </div>

    </div>
  )
}

export default App
