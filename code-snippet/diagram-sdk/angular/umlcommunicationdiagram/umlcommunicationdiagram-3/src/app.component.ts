import { Component, ViewEncapsulation } from '@angular/core';
import { DiagramModule } from '@syncfusion/ej2-angular-diagrams';
import { UmlCommunicationDiagramModel, UmlCommunicationMessageDirection, UmlCommunicationMessageType } from '@syncfusion/ej2-diagrams';

@Component({
  imports: [DiagramModule],
  standalone: true,
  selector: 'app-container',
  template: `<ejs-diagram id="diagram" width="100%" height="500px" [umlCommunicationDiagramModel]="umlCommunicationDiagramModel">
             </ejs-diagram>`,
  encapsulation: ViewEncapsulation.None,
})
export class AppComponent {
  public umlCommunicationDiagramModel: UmlCommunicationDiagramModel = {
    // Distance in pixels between a link and its direction arrows
    baseDistance: 8,
    participants: [
      {
        id: 'client', content: 'Client', offsetX: 150, offsetY: 150, width: 140, height: 50,
        // Fill and stroke of the participant
        style: { fill: '#E3F2FD', strokeColor: '#1976D2', strokeWidth: 2 }
      },
      {
        id: 'server', content: 'Server', offsetX: 600, offsetY: 150, width: 140, height: 50,
        style: { fill: '#E8F5E9', strokeColor: '#388E3C', strokeWidth: 2 }
      },
      { id: 'store', content: 'Store', offsetX: 600, offsetY: 380, width: 140, height: 50 }
    ],
    links: [
      {
        id: 'clientServer', sourceID: 'client', targetID: 'server',
        style: { strokeColor: '#1976D2', strokeWidth: 3 }, // Stroke of the link
        arrowStyle: { color: '#1976D2', fontSize: 28 } // Text style of the direction arrows
      },
      // The routing type of the link
      { id: 'serverStore', sourceID: 'server', targetID: 'store', type: 'Orthogonal' }
    ],
    messages: [
      {
        id: 'm1', linkID: 'clientServer', sequenceNumber: '1', content: 'Login',
        style: { color: '#1976D2', bold: true, fontSize: 14 } // Text style of the message
      },
      {
        id: 'm2', linkID: 'clientServer', sequenceNumber: '2', content: 'Token',
        direction: UmlCommunicationMessageDirection.TargetToSource,
        type: UmlCommunicationMessageType.Reply,
        style: { color: '#388E3C', fontFamily: 'Georgia' }
      },
      { id: 'm3', linkID: 'serverStore', sequenceNumber: '1.1', content: 'Save session' }
    ]
  };
}
