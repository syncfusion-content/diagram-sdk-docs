import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';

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
        const statusText = {
            Idle: 'Not run yet', Running: 'Running', Completed: 'Completed', Failed: 'Failed'
        };
        const card = document.createElement('div');
        card.className = 'step-card step-' + args.state.toLowerCase();
        const title = document.createElement('strong');
        title.textContent = args.step.label; // textContent keeps user-entered labels safe
        const type = document.createElement('span');
        type.textContent = args.step.stepType;
        const status = document.createElement('small');
        status.textContent = statusText[args.state];
        card.append(title, type, status);
        return card;
    }

    function applyStepDefaults(step) {
        // Give every step room for the template content.
        step.size = { width: 220, height: 96 };
        return step;
    }

    function runWorkflow() {
        const designer = workflowInstance.current;
        if (!designer) {
            return;
        }
        designer.runWorkflow();
    }

    return (
        <>
            <button type="button" onClick={runWorkflow}>Run workflow</button>
            <WorkflowDesignerComponent
                id="workflow"
                ref={workflowInstance}
                width="100%"
                height="600px"
                stepTemplate={stepTemplate}
                getStepDefaults={applyStepDefaults}
            />
        </>
    );
}

ReactDOM.createRoot(document.getElementById('sample')).render(<App />);
