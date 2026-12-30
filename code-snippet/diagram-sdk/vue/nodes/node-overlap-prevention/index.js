import Vue from 'vue';
import { DiagramPlugin } from '@syncfusion/ej2-vue-diagrams';

Vue.use(DiagramPlugin);

const nodes = [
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

new Vue({
  el: '#app',
  template: `
    <div id="app">
      <label for="nodeOverlapMode">Node overlap mode:</label>
      <select id="nodeOverlapMode" v-model="nodeOverlapMode">
        <option value="None">None (allow overlap)</option>
        <option value="Revert">Revert on overlap</option>
        <option value="Restrict">Restrict at node boundary</option>
      </select>
      <ejs-diagram
        id="diagram"
        :width="width"
        :height="height"
        :nodes="nodes"
        :nodeOverlapMode="nodeOverlapMode">
      </ejs-diagram>
    </div>
  `,
  data() {
    return {
      width: '100%',
      height: '420px',
      nodeOverlapMode: 'None',
      nodes
    };
  }
});
