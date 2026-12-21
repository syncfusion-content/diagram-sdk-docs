import { Component, ViewEncapsulation, ViewChild } from '@angular/core';
import { DiagramComponent, DiagramModule } from '@syncfusion/ej2-angular-diagrams';
import {
  Diagram, UmlStateBehaviorType, UmlStateMachine, UmlStateMachineDiagramModel,
  UmlStatePseudostateType, UmlStateType
} from '@syncfusion/ej2-diagrams';

Diagram.Inject(UmlStateMachine);

const model: UmlStateMachineDiagramModel = {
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

@Component({
  imports: [DiagramModule],
  standalone: true,
  selector: 'app-container',
  template: `<ejs-diagram #diagram id="diagram" width="100%" height="500px" (created)="diagramCreated()">
             </ejs-diagram>`,
  encapsulation: ViewEncapsulation.None,
})
export class AppComponent {
  @ViewChild('diagram', { static: false })
  public diagram?: DiagramComponent;
  public diagramCreated(): void {
    if (this.diagram) {
      this.diagram.umlStateMachineDiagramModel = model;
      this.diagram.updateFromModel();
    }
  }
}