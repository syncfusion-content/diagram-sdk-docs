var nodes = [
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

var diagram = new ej.diagrams.Diagram({
  width: '100%',
  height: '420px',
  nodes: nodes,
  nodeOverlapMode: 'None'
});
diagram.appendTo('#element');

document.getElementById('nodeOverlapMode').addEventListener('change', function (event) {
  diagram.nodeOverlapMode = event.target.value;
  diagram.dataBind();
});
