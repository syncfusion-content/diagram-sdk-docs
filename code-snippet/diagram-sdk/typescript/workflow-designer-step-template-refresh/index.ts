import { WorkflowDesigner, WorkflowStepTemplateArgs, WorkflowStep, WorkflowSelectionChangedEventArgs, WorkflowImportError } from '@syncfusion/ej2-workflow-designer';

type WorkflowInput = Parameters<WorkflowDesigner['loadWorkflow']>[0];

let selectedStepId: string = '';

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
    const card: HTMLElement = document.createElement('div');
    card.className = 'step-card' + (args.step.id === selectedStepId ? ' is-selected' : '');
    card.textContent = args.step.label;
    return card;
}

function applyStepDefaults(step: WorkflowStep): WorkflowStep {
    step.size = { width: 220, height: 96 };
    return step;
}

function onSelectionChanged(args: WorkflowSelectionChangedEventArgs): void {
    const previous: string = selectedStepId;
    selectedStepId = args.selectedItem && (args.selectedItem as { stepType?: string }).stepType ? args.selectedItem.id : '';
    if (previous) { designer.refreshStepTemplate(previous); }
    if (selectedStepId) { designer.refreshStepTemplate(selectedStepId); }
}

const designer: WorkflowDesigner = new WorkflowDesigner({
    width: '100%',
    height: '600px',
    stepTemplate: stepTemplate,
    getStepDefaults: applyStepDefaults,
    selectionChanged: onSelectionChanged
});
designer.appendTo('#workflowDesigner');
designer.loadWorkflow(workflowDefinition).catch((error: WorkflowImportError) => {
    console.error(error.code, error.message);
});
