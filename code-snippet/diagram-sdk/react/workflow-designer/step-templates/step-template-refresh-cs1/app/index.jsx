import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';

let selectedStepId = '';

const workflowDefinition = {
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

function App() {
    const workflowInstance = React.useRef(null);

    React.useEffect(() => {
        workflowInstance.current?.loadWorkflow(workflowDefinition).catch((error) => {
            console.error(error.code, error.message);
        });
    }, []);

    function stepTemplate(args) {
        const card = document.createElement('div');
        card.className = 'step-card' + (args.step.id === selectedStepId ? ' is-selected' : '');
        card.textContent = args.step.label;
        return card;
    }

    function applyStepDefaults(step) {
        step.size = { width: 220, height: 96 };
        return step;
    }

    function onSelectionChanged(args) {
        const designer = workflowInstance.current;
        if (!designer) {
            return;
        }
        const previous = selectedStepId;
        selectedStepId = args.selectedItem && args.selectedItem.stepType ? args.selectedItem.id : '';
        if (previous) {
            designer.refreshStepTemplate(previous);
        }
        if (selectedStepId) {
            designer.refreshStepTemplate(selectedStepId);
        }
    }

    return (
        <WorkflowDesignerComponent
            id="workflow"
            ref={workflowInstance}
            width="100%"
            height="600px"
            stepTemplate={stepTemplate}
            getStepDefaults={applyStepDefaults}
            selectionChanged={onSelectionChanged}
        />
    );
}

ReactDOM.createRoot(document.getElementById('sample')).render(<App />);
