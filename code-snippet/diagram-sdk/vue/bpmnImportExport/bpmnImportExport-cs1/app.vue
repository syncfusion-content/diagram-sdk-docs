<template>
    <div id="app">
        <div class="toolbar">
            <button type="button" @click="importSample">Import sample BPMN</button>
            <label for="bpmnFile">Import a BPMN file:</label>
            <input id="bpmnFile" type="file" accept=".bpmn,.xml,application/xml,text/xml" @change="onFileSelected">
            <button type="button" @click="exportBpmn">Export and download BPMN</button>
        </div>
        <p id="status" role="status">{{ status }}</p>
        <ejs-diagram ref="diagramObj" id="diagram" width="100%" height="500px"></ejs-diagram>
        <label for="exportedXml">Exported BPMN XML</label>
        <textarea id="exportedXml" rows="12" :value="xml" readonly></textarea>
    </div>
</template>

<script>
import { DiagramComponent, BpmnDiagrams, ImportAndExportBPMN } from '@syncfusion/ej2-vue-diagrams';

const sampleBpmn = `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="Definitions_1" targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="Process_1" isExecutable="false">
    <bpmn:startEvent id="StartEvent_1" name="Start"><bpmn:outgoing>Flow_1</bpmn:outgoing></bpmn:startEvent>
    <bpmn:task id="Task_1" name="Review request"><bpmn:incoming>Flow_1</bpmn:incoming><bpmn:outgoing>Flow_2</bpmn:outgoing></bpmn:task>
    <bpmn:endEvent id="EndEvent_1" name="Completed"><bpmn:incoming>Flow_2</bpmn:incoming></bpmn:endEvent>
    <bpmn:sequenceFlow id="Flow_1" sourceRef="StartEvent_1" targetRef="Task_1"/>
    <bpmn:sequenceFlow id="Flow_2" sourceRef="Task_1" targetRef="EndEvent_1"/>
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1"><bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="Process_1">
    <bpmndi:BPMNShape id="StartEvent_1_di" bpmnElement="StartEvent_1"><dc:Bounds x="100" y="132" width="36" height="36"/></bpmndi:BPMNShape>
    <bpmndi:BPMNShape id="Task_1_di" bpmnElement="Task_1"><dc:Bounds x="190" y="110" width="100" height="80"/></bpmndi:BPMNShape>
    <bpmndi:BPMNShape id="EndEvent_1_di" bpmnElement="EndEvent_1"><dc:Bounds x="344" y="132" width="36" height="36"/></bpmndi:BPMNShape>
    <bpmndi:BPMNEdge id="Flow_1_di" bpmnElement="Flow_1"><di:waypoint x="136" y="150"/><di:waypoint x="190" y="150"/></bpmndi:BPMNEdge>
    <bpmndi:BPMNEdge id="Flow_2_di" bpmnElement="Flow_2"><di:waypoint x="290" y="150"/><di:waypoint x="344" y="150"/></bpmndi:BPMNEdge>
  </bpmndi:BPMNPlane></bpmndi:BPMNDiagram>
</bpmn:definitions>`;

export default {
    name: 'BpmnImportExport',
    components: { 'ejs-diagram': DiagramComponent },
    data() {
        return { status: '', xml: '' };
    },
    provide: {
        diagram: [BpmnDiagrams, ImportAndExportBPMN]
    },
    mounted() {
        this.importBpmn(sampleBpmn);
    },
    methods: {
        getDiagram() {
            return this.$refs.diagramObj.ej2Instances;
        },
        async importBpmn(source) {
            const result = await this.getDiagram().importFromBpmn(source);
            this.status = `Import status: ${result.status}`;
            result.diagnostics.forEach((diagnostic) => {
                console.warn(diagnostic.code, diagnostic.message, diagnostic.elementId);
            });
        },
        importSample() {
            this.importBpmn(sampleBpmn);
        },
        onFileSelected(event) {
            const file = event.target.files[0];
            if (file) {
                this.importBpmn(file);
            }
        },
        async exportBpmn() {
            const result = await this.getDiagram().exportToBpmn({
                mode: 'Download',
                fileName: 'business-process.bpmn'
            });
            this.status = `Export status: ${result.status}`;
            this.xml = result.xml || '';
            if (result.downloadFailed) {
                this.status += ' (The XML was created, but the file could not be downloaded.)';
            }
            result.diagnostics.forEach((diagnostic) => {
                console.warn(diagnostic.code, diagnostic.message, diagnostic.elementId);
            });
        }
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/diagram/index.css";
</style>
