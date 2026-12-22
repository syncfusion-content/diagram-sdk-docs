<template>
  <div id="app">
    <button @click="add">Add participant</button>
    <button @click="update">Update message</button>
    <button @click="remove">Remove participant</button>
    <ejs-diagram ref="diagramRef" id="diagram" width="100%" height="450px" :umlCommunicationDiagramModel='model'/>
  </div>
</template>

<script>
import { DiagramComponent, UmlCommunicationParticipantStereotype } from "@syncfusion/ej2-vue-diagrams";

const model = {
  participants: [
    { id: 'user', content: 'User', stereotype: UmlCommunicationParticipantStereotype.Actor, offsetX: 120, offsetY: 150, width: 60, height: 90 },
    { id: 'app', content: 'Application', offsetX: 450, offsetY: 150, width: 140, height: 50 },
    { id: 'service', content: 'Service', offsetX: 780, offsetY: 150, width: 140, height: 50 }
  ],
  links: [
    { id: 'userApp', sourceID: 'user', targetID: 'app' },
    { id: 'appService', sourceID: 'app', targetID: 'service' }
  ],
  messages: [
    { id: 'm1', linkID: 'userApp', sequenceNumber: '1', content: 'Request' },
    { id: 'm2', linkID: 'appService', sequenceNumber: '2', content: 'Fetch data' }
  ]
};

let count = 0;

export default {
  name: "App",
  components: { "ejs-diagram": DiagramComponent },
  data() {
    return {
      model: model
    }
  },
  methods: {
    // Adds a participant, the link to it and a message. Each call returns true when the element is accepted
    add() {
      const diagram = this.$refs.diagramRef.ej2Instances;
      count++;
      diagram.addCommunicationElement('participant', { id: 'audit' + count, content: 'Audit ' + count, offsetX: 250 + count * 180, offsetY: 350, width: 140, height: 50 });
      diagram.addCommunicationElement('link', { id: 'auditLink' + count, sourceID: 'app', targetID: 'audit' + count });
      diagram.addCommunicationElement('message', { id: 'auditMsg' + count, linkID: 'auditLink' + count, sequenceNumber: '3.' + count, content: 'Log request' });
    },
    // Updates the changed properties of the element selected by its id
    update() {
      this.$refs.diagramRef.ej2Instances.updateCommunicationElement('message', { id: 'm1', content: 'Request (updated)' });
    },
    // Removes a participant together with its links and messages
    remove() {
      this.$refs.diagramRef.ej2Instances.removeCommunicationElement('participant', 'service');
    }
  }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/diagram/index.css";
</style>
