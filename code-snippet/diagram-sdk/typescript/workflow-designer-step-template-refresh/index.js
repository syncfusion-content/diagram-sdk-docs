"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ej2_workflow_designer_1 = require("@syncfusion/ej2-workflow-designer");
var selectedStepId = '';
var workflowDefinition = {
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
function stepTemplate(args) {
    var card = document.createElement('div');
    card.className = 'step-card' + (args.step.id === selectedStepId ? ' is-selected' : '');
    card.textContent = args.step.label;
    return card;
}
function applyStepDefaults(step) {
    step.size = { width: 220, height: 96 };
    return step;
}
function onSelectionChanged(args) {
    var previous = selectedStepId;
    selectedStepId = args.selectedItem && args.selectedItem.stepType ? args.selectedItem.id : '';
    if (previous) {
        designer.refreshStepTemplate(previous);
    }
    if (selectedStepId) {
        designer.refreshStepTemplate(selectedStepId);
    }
}
var designer = new ej2_workflow_designer_1.WorkflowDesigner({
    width: '100%',
    height: '600px',
    stepTemplate: stepTemplate,
    getStepDefaults: applyStepDefaults,
    selectionChanged: onSelectionChanged
});
designer.appendTo('#workflowDesigner');
designer.loadWorkflow(workflowDefinition).catch(function (error) {
    console.error(error.code, error.message);
});
