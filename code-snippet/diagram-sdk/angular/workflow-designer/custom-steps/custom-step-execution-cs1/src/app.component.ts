import { Component, ViewChild } from '@angular/core';
import { WorkflowDesignerComponent, WorkflowDesignerModule } from '@syncfusion/ej2-angular-workflow-designer';
import type { WorkflowCustomStepRequestedEventArgs, WorkflowImportError } from '@syncfusion/ej2-workflow-designer';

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
            [stepPaletteSettings]="stepPaletteSettings"
            (customStepRequested)="onCustomStepRequested($event)"
            (created)="onCreated()"></ejs-workflowdesigner>
    `
})
export class AppComponent {
    @ViewChild('workflow')
    public workflow?: WorkflowDesignerComponent;

    public workflowDefinition: WorkflowInput = {
        schemaVersion: '1.0', id: 'credit-workflow', name: 'Credit check',
        workflowSteps: [
            { id: 'start', stepType: 'ManualTrigger', label: 'Start', position: { x: 120, y: 200 } },
            { id: 'credit', stepType: 'Custom', customStepId: 'check-credit-score', label: 'Check Credit Score', position: { x: 380, y: 200 }, props: { applicant: 'Jane Doe', bureau: 'experian', minimumScore: 650 } },
            { id: 'end', stepType: 'End', label: 'End', position: { x: 640, y: 200 } }
        ],
        workflowConnections: [
            { id: 'c1', sourceStepId: 'start', targetStepId: 'credit' },
            { id: 'c2', sourceStepId: 'credit', targetStepId: 'end' }
        ]
    };

    public stepPaletteSettings: WorkflowDesignerComponent['stepPaletteSettings'] = {
        customSteps: [{
            id: 'check-credit-score',
            label: 'Check Credit Score',
            description: 'Looks up the credit score of an applicant.',
            appearance: { iconCss: 'e-icons e-check' },
            fields: [
                { key: 'applicant', label: 'Applicant', type: 'TextBox', required: true },
                { key: 'bureau', label: 'Credit bureau', type: 'DropDownList', defaultValue: 'experian',
                  options: [{ text: 'Experian', value: 'experian' }, { text: 'Equifax', value: 'equifax' }] },
                { key: 'minimumScore', label: 'Minimum score', type: 'NumericTextBox', defaultValue: 650,
                  validation: { min: 300, max: 850 } }
            ]
        }]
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

    public onCustomStepRequested(args: WorkflowCustomStepRequestedEventArgs): void {
        if (args.step.customStepId !== 'check-credit-score') {
            args.fail(new Error('Unknown custom step: ' + args.step.customStepId));
            return;
        }
        const props: { [key: string]: unknown } = args.step.props as { [key: string]: unknown };
        // '/api/credit-score' stands for your application's endpoint.
        fetch('/api/credit-score?applicant=' + encodeURIComponent(String(props.applicant)), { signal: args.signal })
            .then((response: Response) => response.json())
            .then((data: { score: number }) => args.complete({ score: data.score, passed: data.score >= Number(props.minimumScore) }))
            .catch((error: Error) => args.fail(error));
    }

    public runWorkflow(): void {
        const designer = this.workflow;
        if (!designer) {
            return;
        }

        designer.runWorkflow();
    }
}
