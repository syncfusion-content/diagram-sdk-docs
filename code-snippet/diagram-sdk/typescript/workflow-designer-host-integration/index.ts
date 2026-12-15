import { WorkflowDesigner, WorkflowCustomStepRequestedEventArgs, WorkflowImportError } from '@syncfusion/ej2-workflow-designer';

type WorkflowInput = Parameters<WorkflowDesigner['loadWorkflow']>[0];

const workflowDefinition: WorkflowInput = {
    schemaVersion: '1.0', id: 'custom-workflow', name: 'Custom execution',
    workflowSteps: [
        { id: 'start', stepType: 'ManualTrigger', label: 'Start', position: { x: 120, y: 200 } },
        { id: 'custom', stepType: 'Custom', label: 'Create invoice', position: { x: 380, y: 200 }, props: { actionType: 'createInvoice', input: { orderId: 'SO-1001' } } },
        { id: 'end', stepType: 'End', label: 'End', position: { x: 640, y: 200 } }
    ],
    workflowConnections: [
        { id: 'c1', sourceStepId: 'start', targetStepId: 'custom' },
        { id: 'c2', sourceStepId: 'custom', targetStepId: 'end' }
    ]
};

function onCustomStepRequested(args: WorkflowCustomStepRequestedEventArgs): void {
    const props: { actionType: string; input: { orderId: string } } = args.step.props as {
        actionType: string;
        input: { orderId: string };
    };
    if (props.actionType !== 'createInvoice') {
        args.fail(new Error('Unsupported action: ' + props.actionType));
        return;
    }
    args.complete({ invoiceId: 'INV-1001', orderId: props.input.orderId });
    alert('Custom execution completed!');
}

function runWorkflow(): void {
    designer.runWorkflow();
}

const designer: WorkflowDesigner = new WorkflowDesigner({
    width: '100%',
    height: '600px',
    customStepRequested: onCustomStepRequested
});
designer.appendTo('#workflowDesigner');
designer.loadWorkflow(workflowDefinition).catch((error: WorkflowImportError) => {
    console.error(error.code, error.message);
});
document.getElementById('runWorkflow')!.addEventListener('click', runWorkflow);
