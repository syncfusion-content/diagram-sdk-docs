import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { DiagramComponent, NodeModel } from '@syncfusion/ej2-react-diagrams';

const nodes: NodeModel[] = [
  {
    id: 'movingNode',
    offsetX: 180,
    offsetY: 180,
    width: 120,
    height: 80,
    style: { fill: '#6AA8D7', strokeColor: '#333333', strokeWidth: 1 },
    annotations: [{ content: 'Node 1' }]
  },
  {
    id: 'stationaryNode',
    offsetX: 430,
    offsetY: 180,
    width: 120,
    height: 80,
    style: { fill: '#F3A6A6', strokeColor: '#333333', strokeWidth: 1 },
    annotations: [{ content: 'Node 2' }]
  }
];

function App() {
  const [nodeOverlapMode, setNodeOverlapMode] =
    React.useState<'None' | 'Revert' | 'Restrict'>('None');

  return (
    <div>
      <label htmlFor="nodeOverlapMode">Node overlap mode:</label>
      <select
        id="nodeOverlapMode"
        value={nodeOverlapMode}
        onChange={(event) =>
          setNodeOverlapMode(event.target.value as 'None' | 'Revert' | 'Restrict')
        }
      >
        <option value="None">None (allow overlap)</option>
        <option value="Revert">Revert on overlap</option>
        <option value="Restrict">Restrict at node boundary</option>
      </select>
      <DiagramComponent
        id="diagram"
        width={'100%'}
        height={'420px'}
        nodes={nodes}
        nodeOverlapMode={nodeOverlapMode}
      />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('diagram') as HTMLElement);
root.render(<App />);
