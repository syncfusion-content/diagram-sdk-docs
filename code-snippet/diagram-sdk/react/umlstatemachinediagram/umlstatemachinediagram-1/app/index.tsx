import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { DiagramComponent, Inject, SymbolPaletteComponent, PaletteModel } from '@syncfusion/ej2-react-diagrams';
import {
    UmlStateBehaviorType, UmlStateMachine, UmlStateMachineDiagramModel, UmlStatePseudostateType,
    UmlStateType, getUmlStateMachineSymbols
} from '@syncfusion/ej2-diagrams';

const model: UmlStateMachineDiagramModel = {
    states: [
        {
            id: 'idle',
            name: 'Idle',
            offsetX: 220,
            offsetY: 190,
            behaviors: [{ type: UmlStateBehaviorType.Entry, behavior: 'reset()' }]
        },
        {
            id: 'playing',
            name: 'Playing',
            offsetX: 430,
            offsetY: 190,
            internalTransitions: [
                { id: 'refresh', trigger: 'tick', guard: 'needsRefresh', effect: 'refreshDisplay()' }
            ]
        },
        { id: 'stopped', type: UmlStateType.Final, offsetX: 640, offsetY: 190 }
    ],
    pseudostates: [
        { id: 'start', type: UmlStatePseudostateType.Initial, offsetX: 80, offsetY: 190 }
    ],
    transitions: [
        { id: 'start-to-idle', sourceId: 'start', targetId: 'idle' },
        {
            id: 'play',
            sourceId: 'idle',
            targetId: 'playing',
            trigger: 'play',
            guard: 'hasMedia',
            effect: 'startPlayback()'
        },
        { id: 'stop', sourceId: 'playing', targetId: 'stopped', trigger: 'stop' }
    ],
    notes: [{
        id: 'note',
        text: 'Trigger labels are descriptive',
        annotatedElementIds: ['playing'],
        offsetX: 460,
        offsetY: 300
    }]
};

const palettes: PaletteModel[] = [
    {
        id: 'uml-state-machine',
        title: 'UML State Machine',
        expanded: true,
        symbols: getUmlStateMachineSymbols()
    }
];

function App() {
    return (
        <div style={{ display: 'flex', height: '500px' }}>
            <SymbolPaletteComponent
                id="palette"
                width="220px"
                height="500px"
                palettes={palettes}
                symbolHeight={56}
                symbolWidth={76}
            />
            <DiagramComponent
                id="diagram"
                width="calc(100% - 220px)"
                height="500px"
                umlStateMachineDiagramModel={model}
            >
                <Inject services={[UmlStateMachine]} />
            </DiagramComponent>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('app') as HTMLElement);
root.render(<App />);
