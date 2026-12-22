import { Component, ViewEncapsulation } from '@angular/core';
import { DiagramModule } from '@syncfusion/ej2-angular-diagrams';
import {
  UmlCommunicationDiagramModel, UmlCommunicationParticipantStereotype,
  UmlCommunicationMessageDirection, UmlCommunicationMessageType
} from '@syncfusion/ej2-diagrams';

@Component({
  imports: [DiagramModule],
  standalone: true,
  selector: 'app-container',
  template: `<ejs-diagram id="diagram" width="100%" height="550px" [umlCommunicationDiagramModel]="umlCommunicationDiagramModel">
             </ejs-diagram>`,
  encapsulation: ViewEncapsulation.None,
})
export class AppComponent {
  // Define the model for the UML Communication Diagram
  public umlCommunicationDiagramModel: UmlCommunicationDiagramModel = {
    // Participants are the objects that take part in the interaction
    participants: [
      {
        id: 'customer', // Unique identifier of the participant
        content: 'Customer', // Label of the participant
        stereotype: UmlCommunicationParticipantStereotype.Actor, // Shape of the participant
        offsetX: 120, offsetY: 150, width: 60, height: 90
      },
      { id: 'atm', content: 'ATM', offsetX: 450, offsetY: 150, width: 140, height: 50 },
      {
        id: 'bank',
        instanceName: 'bank', // Label is built as "instanceName : classifierName" when content is empty
        classifierName: 'BankServer',
        offsetX: 800, offsetY: 150, width: 200, height: 50
      },
      {
        id: 'accounts', content: 'Accounts',
        stereotype: UmlCommunicationParticipantStereotype.Database,
        offsetX: 800, offsetY: 380, width: 80, height: 70
      }
    ],
    // Links connect two participants. A link from a participant to itself draws a loop
    links: [
      { id: 'customerAtm', sourceID: 'customer', targetID: 'atm' },
      { id: 'atmBank', sourceID: 'atm', targetID: 'bank' },
      { id: 'bankAccounts', sourceID: 'bank', targetID: 'accounts' },
      { id: 'atmSelf', sourceID: 'atm', targetID: 'atm' }
    ],
    // Messages travel over links. Each message has a sequence number
    messages: [
      { id: 'm1', linkID: 'customerAtm', sequenceNumber: '1', content: 'Insert card' },
      {
        id: 'm2', linkID: 'customerAtm', sequenceNumber: '4', content: 'Cash',
        direction: UmlCommunicationMessageDirection.TargetToSource, // Flows from the link target to its source
        type: UmlCommunicationMessageType.Reply
      },
      { id: 'm3', linkID: 'atmSelf', sequenceNumber: '1.1', content: 'Read card' },
      { id: 'm4', linkID: 'atmBank', sequenceNumber: '2', content: 'Check PIN' },
      {
        id: 'm5', linkID: 'atmBank', sequenceNumber: '3', content: 'Approved',
        direction: UmlCommunicationMessageDirection.TargetToSource,
        type: UmlCommunicationMessageType.Reply
      },
      {
        id: 'm6', linkID: 'bankAccounts', sequenceNumber: '2.1', content: 'Load account',
        type: UmlCommunicationMessageType.Asynchronous
      }
    ]
  };
}
