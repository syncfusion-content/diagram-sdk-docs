import { Diagram, NodeModel } from '@syncfusion/ej2-diagrams';

let nodes: NodeModel[] = [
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

let diagram: Diagram = new Diagram({
  width: '100%',
  height: '420px',
  nodes: nodes,
  nodeOverlapMode: 'None'
});
diagram.appendTo('#element');

(document.getElementById('nodeOverlapMode') as HTMLSelectElement).onchange = (event: Event) => {
  diagram.nodeOverlapMode = (event.target as HTMLSelectElement).value as 'None' | 'Revert' | 'Restrict';
  diagram.dataBind();
};
