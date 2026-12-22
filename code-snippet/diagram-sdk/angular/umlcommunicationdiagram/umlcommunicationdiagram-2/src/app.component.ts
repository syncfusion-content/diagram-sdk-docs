import { Component, ViewEncapsulation, ViewChild } from '@angular/core';
import { DiagramComponent, DiagramModule } from '@syncfusion/ej2-angular-diagrams';
import { UmlCommunicationDiagramModel, UmlCommunicationParticipantStereotype } from '@syncfusion/ej2-diagrams';

@Component({
  imports: [DiagramModule],
  standalone: true,
  selector: 'app-container',
  template: `<div>
               <button (click)="add()">Add participant</button>
               <button (click)="update()">Update message</button>
               <button (click)="remove()">Remove participant</button>
               <ejs-diagram #diagram id="diagram" width="100%" height="450px" [umlCommunicationDiagramModel]="umlCommunicationDiagramModel">
               </ejs-diagram>
             </div>`,
  encapsulation: ViewEncapsulation.None,
})
export class AppComponent {
  @ViewChild('diagram', { static: false })
  public diagram?: DiagramComponent;
  private count: number = 0;

  public umlCommunicationDiagramModel: UmlCommunicationDiagramModel = {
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

  // Adds a participant, the link to it and a message. Each call returns true when the element is accepted
  add() {
    this.count++;
    this.diagram?.addCommunicationElement('participant', { id: 'audit' + this.count, content: 'Audit ' + this.count, offsetX: 250 + this.count * 180, offsetY: 350, width: 140, height: 50 });
    this.diagram?.addCommunicationElement('link', { id: 'auditLink' + this.count, sourceID: 'app', targetID: 'audit' + this.count });
    this.diagram?.addCommunicationElement('message', { id: 'auditMsg' + this.count, linkID: 'auditLink' + this.count, sequenceNumber: '3.' + this.count, content: 'Log request' });
  }

  // Updates the changed properties of the element selected by its id
  update() {
    this.diagram?.updateCommunicationElement('message', { id: 'm1', content: 'Request (updated)' });
  }

  // Removes a participant together with its links and messages
  remove() {
    this.diagram?.removeCommunicationElement('participant', 'service');
  }
}
