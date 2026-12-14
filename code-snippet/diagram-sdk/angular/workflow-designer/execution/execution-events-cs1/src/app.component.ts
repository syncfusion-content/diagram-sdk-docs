import { Component, ViewChild } from '@angular/core';
import { WorkflowDesignerComponent, WorkflowDesignerModule } from '@syncfusion/ej2-angular-workflow-designer';
import type { WorkflowExecutionStepFailedEventArgs, WorkflowExecutionCompletedEventArgs, WorkflowImportError } from '@syncfusion/ej2-workflow-designer';

type WorkflowInput = Parameters<WorkflowDesignerComponent['loadWorkflow']>[0];

@Component({
    imports: [WorkflowDesignerModule],
    standalone: true,
    selector: 'app-container',
    template: `
        <button type="button" (click)="runWorkflow()">Run workflow</button>
        <ejs-workflowdesigner #workflow
            id="workflow"
            width="100%"
            height="600px"
            (executionStepFailed)="onExecutionStepFailed($event)"
            (executionCompleted)="onExecutionCompleted($event)"
            (created)="onCreated()"></ejs-workflowdesigner>
    `
})
export class AppComponent {
    @ViewChild('workflow')
    public workflow?: WorkflowDesignerComponent;

    public workflowDefinition: WorkflowInput = {
        schemaVersion: '1.0', id: 'execution-workflow', name: 'Run workflow',
        workflowSteps: [
            { id: 'start', stepType: 'ManualTrigger', label: 'Start', position: { x: 120, y: 200 } },
            { id: 'delay', stepType: 'Delay', label: 'Wait', position: { x: 380, y: 200 }, props: { delayType: 'Fixed', duration: 1, timeUnit: 'Seconds' } },
            { id: 'end', stepType: 'End', label: 'End', position: { x: 640, y: 200 } }
        ],
        workflowConnections: [
            { id: 'c1', sourceStepId: 'start', targetStepId: 'delay' },
            { id: 'c2', sourceStepId: 'delay', targetStepId: 'end' }
        ]
    };

    public onCreated(): void {
        const designer = this.workflow;
        if (!designer) {
            return;
        }

        designer.loadWorkflow(this.workflowDefinition).catch((error: WorkflowImportError) => {
            console.error(error.code, error.message);
        });
    }

    public runWorkflow(): void {
        const designer = this.workflow;
        if (!designer) {
            return;
        }

        designer.runWorkflow();
    }

    public onExecutionStepFailed(args: WorkflowExecutionStepFailedEventArgs): void {
        console.warn(args.step.label, args.error.code, args.error.message);
    }

    public onExecutionCompleted(args: WorkflowExecutionCompletedEventArgs): void {
        console.log('Run finished:', args.result.status);
        if (args.result.error) {
            console.error(args.result.error.type, args.result.error.message);
        }
    }
}
