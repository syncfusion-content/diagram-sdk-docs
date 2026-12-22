import { DiagramModule } from '@syncfusion/ej2-angular-diagrams'
import { Component } from "@angular/core";
import { NodeModel, UmlClassifierShapeModel } from '@syncfusion/ej2-diagrams';

@Component({
  imports: [
    DiagramModule
  ],
  standalone: true,
  selector: "app-container",
  // specifies the template string for the diagram component
  template: `<ejs-diagram id="diagram" width="100%" height="600px" [nodes]='nodes'></ejs-diagram>`
})
export class AppComponent {
  // Two UML nodes. Drag any attribute or method and drop it within its own compartment to reorder it.
  public nodes: NodeModel[] = [
    {
      id: "Patient",
      style: { fill: '#26A0DA' },
      offsetX: 250,
      offsetY: 250,
      shape: {
        type: "UmlClassifier",
        classifier: "Class",
        classShape: {
          name: "Patient",
          attributes: [
            { name: "accepted", type: "Date" },
            { name: "sickness", type: "History" },
            { name: "prescriptions", type: "History[]" }
          ],
          methods: [
            { name: "getHistory", type: "History" },
            { name: "setHistory", type: "void" },
            { name: "getName", type: "string" }
          ]
        }
      } as UmlClassifierShapeModel
    },
    {
      id: "Person",
      style: { fill: '#26A0DA' },
      offsetX: 600,
      offsetY: 250,
      shape: {
        type: "UmlClassifier",
        classifier: "Interface",
        interfaceShape: {
          name: "Person",
          attributes: [
            { name: "id", type: "number" },
            { name: "name", type: "string" },
            { name: "age", type: "number" }
          ],
          methods: [
            { name: "getId", type: "number" },
            { name: "getName", type: "string" },
            { name: "getAge", type: "number" }
          ]
        }
      } as UmlClassifierShapeModel
    }
  ];
}
