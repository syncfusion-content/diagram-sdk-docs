var workflowDefinition = {
    schemaVersion: '1.0', id: 'notify-workflow', name: 'Notify customer',
    workflowSteps: [
        { id: 'start', stepType: 'ManualTrigger', label: 'Start', position: { x: 120, y: 200 } },
        { id: 'notify', stepType: 'Notify', label: 'Notify customer', position: { x: 380, y: 200 }, props: { channel: 'Email', to: 'customer@example.com', subject: 'Order update', message: 'Your order has shipped.' } },
        { id: 'end', stepType: 'End', label: 'End', position: { x: 640, y: 200 } }
    ],
    workflowConnections: [
        { id: 'c1', sourceStepId: 'start', targetStepId: 'notify' },
        { id: 'c2', sourceStepId: 'notify', targetStepId: 'end' }
    ]
};
function onNotificationRequested(args) {
    // '/api/notify' stands for your application's notification endpoint.
    fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stepId: args.step.id, notification: args.notification }),
        signal: args.signal
    })
        .then(function (response) {
        if (!response.ok) {
            // fetch resolves for HTTP 4xx and 5xx responses, so fail the step explicitly.
            args.fail(new Error('Notification failed with HTTP ' + response.status));
            return;
        }
        args.complete({ sent: true });
    })
        .catch(function (error) { return args.fail(error); });
}
function runWorkflow() {
    designer.runWorkflow();
}
var designer = new ej.workflowdesigner.WorkflowDesigner({
    width: '100%',
    height: '600px',
    notificationRequested: onNotificationRequested
});
designer.appendTo('#workflowDesigner');
designer.loadWorkflow(workflowDefinition).catch(function (error) {
    console.error(error.code, error.message);
});
document.getElementById('runWorkflow').addEventListener('click', runWorkflow);
