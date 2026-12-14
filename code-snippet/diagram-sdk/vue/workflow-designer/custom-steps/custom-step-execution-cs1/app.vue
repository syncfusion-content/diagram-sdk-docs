<template>
    <div id="app">
        <button type="button" @click="runWorkflow">Run workflow</button>
        <ejs-workflowdesigner ref="workflow"
            id="workflow"
            width="100%"
            height="600px"
            :stepPaletteSettings="stepPaletteSettings"
            :customStepRequested="onCustomStepRequested"
            :created="onCreated"></ejs-workflowdesigner>
    </div>
</template>

<script>
import { WorkflowDesignerComponent } from '@syncfusion/ej2-vue-workflow-designer';

const workflowDefinition = {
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
    },
    methods: {
        onCreated: function () {
            const designer = this.$refs.workflow.ej2Instances;
            designer.loadWorkflow(workflowDefinition).catch((error) => {
                console.error(error.code, error.message);
            });
        },
        onCustomStepRequested: function (args) {
            if (args.step.customStepId !== 'check-credit-score') {
                args.fail(new Error('Unknown custom step: ' + args.step.customStepId));
                return;
            }
            const props = args.step.props;
            // '/api/credit-score' stands for your application's endpoint.
            fetch('/api/credit-score?applicant=' + encodeURIComponent(String(props.applicant)), { signal: args.signal })
                .then((response) => response.json())
                .then((data) => args.complete({ score: data.score, passed: data.score >= Number(props.minimumScore) }))
                .catch((error) => args.fail(error));
        },
        runWorkflow: function () {
            const designer = this.$refs.workflow.ej2Instances;
            designer.runWorkflow();
        }
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/workflow-designer/index.css";
</style>
