import { Component, ViewEncapsulation } from '@angular/core';
import { DiagramModule, NodeModel } from '@syncfusion/ej2-angular-diagrams';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [DiagramModule, FormsModule],
  providers: [],
  standalone: true,
  selector: 'app-container',
  template: `
    <label for="nodeOverlapMode">Node overlap mode:</label>
    <select id="nodeOverlapMode" [(ngModel)]="nodeOverlapMode">
      <option value="None">None (allow overlap)</option>
      <option value="Revert">Revert on overlap</option>
      <option value="Restrict">Restrict at node boundary</option>
    </select>
    <ejs-diagram
      id="diagram"
      width="100%"
      height="420px"
      [nodes]="nodes"
      [nodeOverlapMode]="nodeOverlapMode">
    </ejs-diagram>`,
  encapsulation: ViewEncapsulation.None
})
export class AppComponent {
  public nodeOverlapMode: 'None' | 'Revert' | 'Restrict' = 'None';
  public nodes: NodeModel[] = [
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
}
