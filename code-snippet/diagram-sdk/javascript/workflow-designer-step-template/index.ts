import { WorkflowDesigner, WorkflowStepTemplateArgs, WorkflowStep, WorkflowImportError } from '@syncfusion/ej2-workflow-designer';

type WorkflowInput = Parameters<WorkflowDesigner['loadWorkflow']>[0];

const workflowDefinition: WorkflowInput = {
    schemaVersion: '1.0', id: 'template-workflow', name: 'Step template',
    workflowSteps: [
        { id: 'start', stepType: 'ManualTrigger', label: 'Start', position: { x: 100, y: 200 } },
        { id: 'wait', stepType: 'Delay', label: 'Wait', position: { x: 380, y: 200 }, props: { delayType: 'Fixed', duration: 1, timeUnit: 'Seconds' } },
        { id: 'end', stepType: 'End', label: 'End', position: { x: 660, y: 200 } }
    ],
    workflowConnections: [
        { id: 'c1', sourceStepId: 'start', targetStepId: 'wait' },
        { id: 'c2', sourceStepId: 'wait', targetStepId: 'end' }
    ]
};

function stepTemplate(args: WorkflowStepTemplateArgs): HTMLElement {
    const statusText: { [state: string]: string } = {
        Idle: 'Not run yet', Running: 'Running', Completed: 'Completed', Failed: 'Failed'
    };
    const card: HTMLElement = document.createElement('div');
    card.className = 'step-card step-' + args.state.toLowerCase();
    const title: HTMLElement = document.createElement('strong');
    title.textContent = args.step.label;      // textContent keeps user-entered labels safe
    const type: HTMLElement = document.createElement('span');
    type.textContent = args.step.stepType;
    const status: HTMLElement = document.createElement('small');
    status.textContent = statusText[args.state];
    card.append(title, type, status);
    return card;
}

function applyStepDefaults(step: WorkflowStep): WorkflowStep {
    // Give every step room for the template content.
    step.size = { width: 220, height: 96 };
    return step;
}

function runWorkflow(): void {
    designer.runWorkflow();
}

const designer: WorkflowDesigner = new WorkflowDesigner({
    width: '100%',
    height: '600px',
    stepTemplate: stepTemplate,
    getStepDefaults: applyStepDefaults
});
designer.appendTo('#workflowDesigner');
designer.loadWorkflow(workflowDefinition).catch((error: WorkflowImportError) => {
    console.error(error.code, error.message);
});
document.getElementById('runWorkflow')!.addEventListener('click', runWorkflow);
