"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ej2_workflow_designer_1 = require("@syncfusion/ej2-workflow-designer");
var workflowDefinition = {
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
function onCustomStepRequested(args) {
    if (args.step.customStepId !== 'check-credit-score') {
        args.fail(new Error('Unknown custom step: ' + args.step.customStepId));
        return;
    }
    var props = args.step.props;
    // '/api/credit-score' stands for your application's endpoint.
    fetch('/api/credit-score?applicant=' + encodeURIComponent(String(props.applicant)), { signal: args.signal })
        .then(function (response) { return response.json(); })
        .then(function (data) { return args.complete({ score: data.score, passed: data.score >= Number(props.minimumScore) }); })
        .catch(function (error) { return args.fail(error); });
}
function runWorkflow() {
    designer.runWorkflow();
}
var designer = new ej2_workflow_designer_1.WorkflowDesigner({
    width: '100%',
    height: '600px',
    stepPaletteSettings: {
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
    },
    customStepRequested: onCustomStepRequested
});
designer.appendTo('#workflowDesigner');
designer.loadWorkflow(workflowDefinition).catch(function (error) {
    console.error(error.code, error.message);
});
document.getElementById('runWorkflow').addEventListener('click', runWorkflow);
