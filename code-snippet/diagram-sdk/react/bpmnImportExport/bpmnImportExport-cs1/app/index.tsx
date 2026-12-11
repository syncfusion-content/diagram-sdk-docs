import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { DiagramComponent, Inject, BpmnDiagrams, ImportAndExportBPMN } from '@syncfusion/ej2-react-diagrams';

const sampleBpmn: string = `<?xml version="1.0" encoding="UTF-8"?>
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

function App() {
    let diagramInstance: DiagramComponent;
    const [status, setStatus] = React.useState<string>('');
    const [xml, setXml] = React.useState<string>('');

    async function importBpmn(source: string | Blob): Promise<void> {
        const result = await diagramInstance.importFromBpmn(source);
        setStatus(`Import status: ${result.status}`);
        result.diagnostics.forEach((diagnostic) => {
            console.warn(diagnostic.code, diagnostic.message, diagnostic.elementId);
        });
    }

    async function exportBpmn(): Promise<void> {
        const result = await diagramInstance.exportToBpmn({
            mode: 'Download',
            fileName: 'business-process.bpmn'
        });
        setStatus(`Export status: ${result.status}`);
        setXml(result.xml || '');
        if (result.downloadFailed) {
            setStatus(`Export status: ${result.status} (The XML was created, but the file could not be downloaded.)`);
        }
        result.diagnostics.forEach((diagnostic) => {
            console.warn(diagnostic.code, diagnostic.message, diagnostic.elementId);
        });
    }

    React.useEffect(() => {
        importBpmn(sampleBpmn);
    }, []);

    return (
        <div>
            <div className="toolbar">
                <button type="button" onClick={() => importBpmn(sampleBpmn)}>Import sample BPMN</button>
                <label htmlFor="bpmnFile">Import a BPMN file:</label>
                <input id="bpmnFile" type="file" accept=".bpmn,.xml,application/xml,text/xml"
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                        const files = event.target.files;
                        const file = files && files[0];
                        if (file) {
                            importBpmn(file);
                        }
                    }} />
                <button type="button" onClick={exportBpmn}>Export and download BPMN</button>
            </div>
            <p id="status" role="status">{status}</p>
            <DiagramComponent id="diagram" ref={(instance: DiagramComponent) => { diagramInstance = instance; }}
                width="100%" height="500px">
                <Inject services={[BpmnDiagrams, ImportAndExportBPMN]} />
            </DiagramComponent>
            <label htmlFor="exportedXml">Exported BPMN XML</label>
            <textarea id="exportedXml" rows={12} value={xml} readOnly />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('app') as HTMLElement);
root.render(<App />);
