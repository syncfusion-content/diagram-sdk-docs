"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ej2_workflow_designer_1 = require("@syncfusion/ej2-workflow-designer");
var designer = new ej2_workflow_designer_1.WorkflowDesigner({
    height: '640px',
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
    }
});
designer.appendTo('#workflowDesigner');
