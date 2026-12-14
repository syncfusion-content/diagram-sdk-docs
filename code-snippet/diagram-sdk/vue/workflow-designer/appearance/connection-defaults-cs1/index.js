import Vue from 'vue';
import { WorkflowDesignerPlugin } from '@syncfusion/ej2-vue-workflow-designer';
Vue.use(WorkflowDesignerPlugin);

const workflowDefinition = {
    schemaVersion: '1.0', id: 'condition-workflow', name: 'Condition branches',
    workflowSteps: [
        { id: 'start', stepType: 'ManualTrigger', label: 'Start', position: { x: 100, y: 220 } },
        { id: 'check', stepType: 'Condition', label: 'Check value', position: { x: 350, y: 220 }, props: { conditions: [{ field: '10', valueType: 'Number', operator: 'GreaterThan', value: '5' }] } },
        { id: 'yes', stepType: 'End', label: 'True', position: { x: 620, y: 120 } },
        { id: 'no', stepType: 'End', label: 'False', position: { x: 620, y: 320 } }
    ],
    workflowConnections: [
        { id: 'c1', sourceStepId: 'start', targetStepId: 'check' },
        { id: 'c2', sourceStepId: 'check', sourcePort: 'true', targetStepId: 'yes' },
        { id: 'c3', sourceStepId: 'check', sourcePort: 'false', targetStepId: 'no' }
    ]
};

new Vue({
    el: '#app',
    template: `
        <div id="app">
            <ejs-workflowdesigner ref="workflow"
                id="workflow"
                width="100%"
                height="600px"
                :getConnectionDefaults="applyConnectionDefaults"
                :created="onCreated"></ejs-workflowdesigner>
        </div>
    `,
    name: 'app',
    methods: {
        onCreated: function () {
            const designer = this.$refs.workflow.ej2Instances;
            designer.loadWorkflow(workflowDefinition).catch((error) => {
                console.error(error.code, error.message);
            });
        },
        applyConnectionDefaults: function (connection) {
            connection.type = 'Bezier';
            connection.targetDecorator = 'Arrow';
            if (connection.sourcePort === 'true') {
                connection.style = { strokeColor: '#107c10', strokeWidth: 2 };
            }
            else if (connection.sourcePort === 'false') {
                connection.style = { strokeColor: '#ca5010', strokeWidth: 2 };
            }
            else {
                connection.style = { strokeColor: '#8a8886', strokeWidth: 2 };
            }
            return connection;
        }
    }
});
