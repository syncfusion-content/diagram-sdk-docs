---
layout: post
title: UML State Machine Diagram | Syncfusion®
description: Learn how to create UML state machine diagrams in the Syncfusion® React Diagram using states, pseudostates, regions, transitions, and notes.
control: UML State Machine
platform: diagram-sdk
documentation: ug
domainurl: https://help.syncfusion.com/diagram-sdk
---

# UML State Machine Diagram

A UML state machine diagram shows the states of an object or process and the transitions between them. Use it to describe a workflow, a device lifecycle, or another process that changes state in response to events.

The React Diagram component draws a state machine from a model of states, pseudostates, regions, transitions, and notes. The text used for triggers, guards, effects, and state behaviors is descriptive; the Diagram does not execute it.

## Prerequisites

* Add the React Diagram component to your application. For setup instructions, see [Getting Started](./getting-started).

## Inject the UML state machine module

Import `UmlStateMachine` from `@syncfusion/ej2-diagrams` and add it to the React Diagram component's `Inject` services:

```typescript
import { DiagramComponent, Inject } from '@syncfusion/ej2-react-diagrams';
import { UmlStateMachine } from '@syncfusion/ej2-diagrams';

<DiagramComponent width="100%" height="500px">
    <Inject services={[UmlStateMachine]} />
</DiagramComponent>
```

## Create a state machine

Set the `umlStateMachineDiagramModel` property to describe the diagram. Each state and pseudostate has an ID. Transitions refer to those IDs through `sourceId` and `targetId`.
Do not use the **sm_** prefix or duplicate IDs. The Diagram reserves the **sm_** prefix for its generated elements.

The following example creates an initial pseudostate, two named states, a final state, and transitions. It also shows an entry behavior, an internal transition, and a note linked to a state.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/diagram-sdk/react/umlstatemachinediagram/umlstatemachinediagram-1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/diagram-sdk/react/umlstatemachinediagram/umlstatemachinediagram-1/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

In the transition from **Idle** to **Playing**, `trigger`, `guard`, and `effect` describe the transition label. These strings are not executed by the Diagram. The note below **Playing** is linked to that state through `annotatedElementIds`.

## UML state machine palette

The `getUmlStateMachineSymbols()` function returns `(NodeModel | ConnectorModel)[]` palette symbols for the five state types, all ten pseudostate types, and a transition. This example adds these symbols to a `SymbolPaletteComponent`. When you drop a state or pseudostate symbol onto the Diagram, the state machine module adds the corresponding model element.

Entry and exit point symbols represent connection points on a composite, orthogonal, or submachine state; they are not independent states. The transition symbol is an unconnected placeholder. To create a transition, connect two valid elements in the Diagram, or add a transition to the model with valid `sourceId` and `targetId` values.

## State and pseudostate shapes

### State types

States represent the object or process conditions in a state machine. Use the `type` property to choose the state kind. If omitted, the Diagram infers the kind from the number of regions.

| State type | Appearance and use |
|---|---|
| `Simple` | A rounded rectangle with a 10-pixel corner radius and a minimum size of 120 by 60 pixels. It can show its name, behaviors, and internal transitions. |
| `Composite` | A state with one region. When expanded, it appears as a container with child elements; when collapsed, it appears as a state with an expand indicator. |
| `Orthogonal` | A state with two or more regions for concurrent behavior. Expanded regions appear in one container with separators. |
| `Final` | A 28-by-28 final-state ring and center disc. A final state has no name and cannot have outgoing transitions, behaviors, or internal transitions. |
| `Submachine` | A rounded state with a boxed-plus marker. Set `submachineId` to the ID of a machine in the root model's `submachines` collection. A submachine state cannot contain regions. |

The following properties control state appearance and behavior:

| Properties | Purpose |
|---|---|
| `id` | Give the state a unique ID. |
| `name` | Set the state name displayed in the diagram. Names are not required for final states. |
| `type` | Choose the state kind. If omitted, the Diagram infers it from the number of regions. |
| `offsetX`, `offsetY` | Set the state's position. For a state inside a region, the position is relative to that region. |
| `width`, `height` | Set the state size. If omitted, the state is sized to fit its content. |
| `regions` | Add nested regions to a composite or orthogonal state. |
| `regionOrientation` | Arrange regions side by side (`Vertical`, the default) or stacked (`Horizontal`). |
| `isExpanded` | Choose whether a composite or orthogonal state is expanded. |
| `behaviors` | Show entry, do, or exit descriptions in the state's compartment. These descriptions are not executed. |
| `internalTransitions` | Add transitions displayed inside the state's compartment. These descriptions are not executed. |
| `connectionPoints` | Attach entry and exit points to the state's boundary. |
| `submachineId` | Reference a machine in `submachines`. |
| `style` | Customize the state's fill and outline. |
| `textStyle` | Customize the state's text. |
| `showBehaviors` | Choose whether the behavior compartment is visible. |

### Pseudostate types

Pseudostates mark control-flow points such as the beginning of a region, a decision, or a parallel split. Entry and exit points attach to a state's boundary. Choose the pseudostate's `type` from the options below.

| Pseudostate type | Appearance and use |
|---|---|
| `Initial` | A 20-by-20 filled black circle that marks the start of a region. It has one outgoing transition and no incoming transition. |
| `Choice` | A 36-by-36 diamond for branching based on guards. Each outgoing transition should have a guard; use **else** for the default branch. |
| `Junction` | A 12-by-12 filled black circle for joining or splitting transition paths. |
| `Fork` | A filled black bar, 80 by 8 or 8 by 80, that splits one incoming transition into parallel transitions. |
| `Join` | A filled black bar, 80 by 8 or 8 by 80, that synchronizes parallel incoming transitions into one outgoing transition. |
| `ShallowHistory` | A 24-by-24 circle marked **H** that represents the most recently active direct substate of a region. |
| `DeepHistory` | A 24-by-24 circle marked **H*** that represents the most recently active nested state configuration. |
| `EntryPoint` | A 12-by-12 circular connection point on the left border of its owning state. Add it to the state's `connectionPoints` collection. |
| `ExitPoint` | A 12-by-12 X-marked connection point on the right border of its owning state. Add it to the state's `connectionPoints` collection. |
| `Terminate` | A 20-by-20 crossed shape that terminates the flow. It cannot have outgoing transitions. |

The listed dimensions are the default rendered sizes. Initial, choice, junction, history, and terminate pseudostates have fixed sizes. Entry and exit points are fixed-size ports attached to their owner. Fork and join bars can be resized only along their length: horizontal bars change `width`, and vertical bars change `height`.

Use these properties to identify and customize pseudostate elements:

| Properties | Purpose |
|---|---|
| `id` | Give the pseudostate a unique ID. |
| `type` | Choose the pseudostate shape. The default type is `Initial`. |
| `offsetX`, `offsetY` | Set the pseudostate position. |
| `orientation` | Set a Fork or Join bar's direction. If omitted, it can be inferred from connected transitions. |
| `width`, `height` | Set the length of a Fork or Join bar. Other pseudostates have fixed sizes. |
| `name` | Set a name for an EntryPoint or ExitPoint. Other pseudostate names are not generally displayed. |
| `style` | Customize the pseudostate shape. |
| `textStyle` | Customize the pseudostate text. |

## Regions

Regions divide a composite or orthogonal state into separate areas. A region owns its states, pseudostates, and transitions. Regions are transparent containers and are not independently draggable or selectable.

### Region orientation

By default (`Vertical`), regions are arranged side by side. Set `regionOrientation` to `Horizontal` to stack them from top to bottom.

### Nest states in a region

A composite state contains one region. An orthogonal state contains two or more regions. Add each region's states, pseudostates, and transitions to its `regions` collection:

```typescript
import { UmlStatePseudostateType, UmlStateType } from '@syncfusion/ej2-diagrams';

const compositeState = {
    id: 'session',
    name: 'Session',
    type: UmlStateType.Composite,
    offsetX: 280,
    offsetY: 180,
    regions: [{
        id: 'main',
        name: 'Main',
        pseudostates: [{ id: 'sessionStart', type: UmlStatePseudostateType.Initial, offsetX: 40, offsetY: 100 }],
        states: [{ id: 'ready', name: 'Ready', offsetX: 160, offsetY: 100 }],
        transitions: [{ id: 'startReady', sourceId: 'sessionStart', targetId: 'ready' }]
    }]
};

const note = {
    id: 'sessionNote',
    text: 'The session starts in Ready',
    annotatedElementIds: ['session'],
    offsetX: 320,
    offsetY: 340
};
```

Add `compositeState` to the root `states` array and `note` to `notes` in `umlStateMachineDiagramModel`. Set the state type to `UmlStateType.Orthogonal` and provide at least two regions to model concurrent regions.

Each region has an ID unique within its owning state and can display a `name` as its title. It uses the following properties:

| Properties | Purpose |
|---|---|
| `id` | Give the region a unique ID within its owning state. |
| `name` | Set the optional region title. |
| `states` | Hold the region's state elements. |
| `pseudostates` | Hold the region's pseudostate elements. |
| `transitions` | Hold the region's transition elements. |
| `textStyle` | Format the region title. |

## Transitions

Transitions connect states and pseudostates to describe movement through the diagram. An orthogonal connector is used by default and points to the target with an open arrow.

### Transition label options

The `labelDisplay` setting controls which parts of a transition label are visible:

| Value | Display |
|---|---|
| `Full` | Trigger, guard, and effect. This is the default. |
| `TriggerGuard` | Trigger and guard. |
| `TriggerOnly` | Trigger only. |
| `None` | No label. |

The `eventType` setting supports `Call`, `Change`, `Signal`, `Time`, and `AnyReceive`. Type **when(...)** or **after(...)** in `specification` yourself for a Change or Time expression. The Diagram shows the text exactly as supplied and does not add or execute the expressions.

The `kind` setting supports `External`, `Local`, and `Internal`. Internal transitions are represented in a state's `internalTransitions` collection and displayed in the state compartment.

Use these properties to define and customize transitions:

| Properties | Purpose |
|---|---|
| `id` | Give the transition a unique ID. |
| `sourceId` | Set the existing state or pseudostate from which the transition starts. |
| `targetId` | Set the existing state or pseudostate at which the transition ends. |
| `trigger` or `triggers` | Describe an event that starts the transition. Multiple `triggers` appear separated by commas and take precedence over `trigger`. |
| `guard` | Specify a condition that must be true for the transition. Use **else** as a choice's default guard. |
| `effect` | Describe behavior executed when the transition occurs. |
| `eventType` | Describe a Call, Change, Signal, Time, or AnyReceive event. |
| `specification` | Store the event condition or time expression. Use **when(...)** for a Change condition and **after(...)** for a Time expression. |
| `kind` | Choose External, Local, or Internal behavior. |
| `labelDisplay` | Override the default label display for this transition. |
| `sourcePortId` | Choose the source connection point when needed. |
| `targetPortId` | Choose the target connection point when needed. |
| `connectorType` | Choose the transition routing. Orthogonal routing is the default. |
| `style` | Customize the transition line. |
| `textStyle` | Customize the transition label text. |

## Behaviors and notes

Behaviors add descriptive text to a state's Entry, Do, and Exit compartments. Notes add explanatory text and can link to diagram elements. The Diagram does not execute behavior text.

| Properties | Purpose |
|---|---|
| `behaviors` | Add Entry, Do, or Exit descriptions to a state. |
| `behaviors.type` | Set whether the behavior is Entry, Do, or Exit. |
| `behaviors.behavior` | Set the descriptive text for the behavior. |
| `internalTransitions` | Add transitions shown inside a state's compartment rather than as connector lines. |
| `internalTransitions.id` | Give the internal transition a unique ID. |
| `internalTransitions.trigger` or `internalTransitions.triggers` | Describe the event that starts the transition. Multiple triggers appear separated by commas and take precedence over a single trigger. |
| `internalTransitions.guard` | Describe the condition that must be true for the internal transition. |
| `internalTransitions.effect` | Describe the behavior associated with the internal transition. |
| `internalTransitions.eventType` | Describe a Call, Change, Signal, Time, or AnyReceive event. |
| `internalTransitions.specification` | Store the event condition or time expression. |
| `notes` | Add folded-corner explanatory notes to the diagram. |
| `notes.id` | Give the note a unique ID. |
| `notes.text` | Set the text displayed in the note. |
| `notes.annotatedElementIds` | Draw dashed links from the note to diagram elements listed by ID. |
| `notes.offsetX`, `notes.offsetY` | Set the note's position. |
| `notes.width`, `notes.height` | Set the note's size. |
| `notes.style` | Customize the note's appearance. |

## Customize the diagram

The `umlStateMachineDiagramModel` in the first example holds the diagram data. Put top-level elements in the matching collections. Place elements that belong inside a composite or orthogonal state in that state's `regions` collection. Give every element a unique ID so transitions and notes can refer to it.

### Diagram-wide settings

Diagram-wide settings control collections, validation, labels, and behavior compartments for the whole state machine.

| Setting | Purpose |
|---|---|
| `states` | Store the diagram's top-level states. Nested states belong in a region. |
| `pseudostates` | Store the diagram's top-level pseudostates. |
| `transitions` | Store the diagram's top-level transitions. |
| `notes` | Store the diagram's notes. |
| `submachines` | Store machine definitions used by a Submachine state. |
| `validationMode` | Choose `Strict` (default), `Warn`, or `None`. See [Validation and events](#validation-and-events). |
| `labelDisplay` | Choose which parts of transition labels are shown by default. |
| `showBehaviors` | Show or hide behavior compartments by default. A state can override this setting. |

To customize the `Playing` state from the first example, update the state in the `model` declared before creating the Diagram:

```typescript
const playing = model.states[1];
if (playing) {
    playing.width = 160;
    playing.height = 90;
    playing.style = { fill: '#E8F5E9', strokeColor: '#2E7D32' };
    playing.textStyle = { color: '#1F2937', fontSize: 14, bold: true };
}
```

## Update a rendered diagram

After the Diagram is rendered, use these methods to make changes. For an element inside a state or region, provide its owner when adding it.

| Method | Use it to |
|---|---|
| `addStateMachineElement` | Add a state, pseudostate, transition, region, internal transition, or note. |
| `updateStateMachineElement` | Change an existing element by ID. An element's ID cannot be changed. |
| `removeStateMachineElement` | Remove an element and any children or transitions that depend on it. |
| `getStateMachineElement` | Read an element and its owner. |
| `validateStateMachine` | Check the model and get a list of violations. |

The add, update, remove, and get methods take an element category: `State`, `Pseudostate`, `Transition`, `Region`, `InternalTransition`, or `Note`.

Example: add a state, rename it, check the model, and remove it:

```typescript
import { UmlStateMachineElementType } from '@syncfusion/ej2-diagrams';

// diagramInstance is a reference to the rendered DiagramComponent.
diagramInstance.addStateMachineElement(UmlStateMachineElementType.State, {
    id: 'paused',
    name: 'Paused',
    offsetX: 420,
    offsetY: 280
});

const paused = diagramInstance.getStateMachineElement(UmlStateMachineElementType.State, 'paused');
diagramInstance.updateStateMachineElement(UmlStateMachineElementType.State, 'paused', {
    name: 'On hold'
});

const violations = diagramInstance.validateStateMachine();
console.log(paused, violations);

diagramInstance.removeStateMachineElement(UmlStateMachineElementType.State, 'paused');
```

## Validation and events

### Validation modes

Validation rules check IDs, transition endpoints, state structure, pseudostates, and regions. Choose `validationMode` on the model to decide how the Diagram handles invalid changes:

| Mode | Result |
|---|---|
| `Strict` | Blocks changes that break error-level rules. This is the default. |
| `Warn` | Reports violations and allows the change. |
| `None` | Turns validation off. |

Call `validateStateMachine()` to check the current model and get a list of violations without changing the Diagram.

### Events

State-machine events let the application monitor element changes and validation results:

| Event | Use it to |
|---|---|
| `stateMachineElementChange` | Monitor elements being added, updated, removed, or moved to another state or region. Inspect the action and element ID; set `args.cancel = true` during `Changing` to reject a change. |
| `stateMachineValidation` | Read the validation message and severity. Set `args.cancel = true` to block an error-level attempted change. Warnings in `Warn` mode are allowed; `validateStateMachine()` reports violations but cannot be cancelled. |
