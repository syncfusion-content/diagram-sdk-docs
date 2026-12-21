<template>
  <div id="app">
    <ejs-diagram ref="diagramRef" id="diagram" width="100%" height="500px" />
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { Diagram, DiagramComponent as EjsDiagram } from '@syncfusion/ej2-vue-diagrams';
import { UmlStateBehaviorType, UmlStateMachine, UmlStatePseudostateType, UmlStateType } from '@syncfusion/ej2-diagrams';
Diagram.Inject(UmlStateMachine);

const diagramRef = ref(null);
const model = {
  states: [
    { id: 'idle', name: 'Idle', offsetX: 180, offsetY: 180,
      behaviors: [{ type: UmlStateBehaviorType.Entry, behavior: 'reset()' }] },
    { id: 'playing', name: 'Playing', offsetX: 400, offsetY: 180,
      internalTransitions: [{ id: 'refresh', trigger: 'tick', guard: 'needsRefresh', effect: 'refreshDisplay()' }] },
    { id: 'stopped', type: UmlStateType.Final, offsetX: 620, offsetY: 180 }
  ],
  pseudostates: [
    { id: 'start', type: UmlStatePseudostateType.Initial, offsetX: 55, offsetY: 180 }
  ],
  transitions: [
    { id: 'start-idle', sourceId: 'start', targetId: 'idle' },
    { id: 'play', sourceId: 'idle', targetId: 'playing', trigger: 'play', guard: 'hasMedia', effect: 'startPlayback()' },
    { id: 'stop', sourceId: 'playing', targetId: 'stopped', trigger: 'stop' }
  ],
  notes: [{ id: 'note', text: 'Trigger labels are descriptive', annotatedElementIds: ['playing'], offsetX: 460, offsetY: 300 }]
};

onMounted(() => {
  const diagramInstance = diagramRef.value.ej2Instances;
  diagramInstance.umlStateMachineDiagramModel = model;
  diagramInstance.updateFromModel();
});
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/diagram/index.css";
</style>