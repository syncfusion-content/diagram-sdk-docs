<template>
    <div id="app">
        <ejs-workflowdesigner ref="workflow"
            id="workflow"
            height="640px"
            :stepPaletteSettings="stepPaletteSettings"></ejs-workflowdesigner>
    </div>
</template>

<script>
import { WorkflowDesignerComponent } from '@syncfusion/ej2-vue-workflow-designer';

const stepPaletteSettings = {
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

export default {
    name: 'App',
    components: {
        'ejs-workflowdesigner': WorkflowDesignerComponent
    },
    data: function () {
        return {
            stepPaletteSettings: stepPaletteSettings
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/workflow-designer/index.css";
</style>
