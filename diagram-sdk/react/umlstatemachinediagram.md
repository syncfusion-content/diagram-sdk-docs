---
layout: post
title: UML State Machine in React Diagram | Syncfusion®
description: Learn how to create UML state machine diagrams in the Syncfusion® React Diagram using states, pseudostates, regions, transitions, and notes.
control: UML State Machine
platform: diagram-sdk
documentation: ug
domainurl: https://help.syncfusion.com/diagram-sdk
---

# UML State Machine in React Diagram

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

The following example creates an initial pseudostate, two named states, a final state, and transitions. It also shows an entry behavior, an internal transition, and a note linked to a state.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/diagram-sdk/react/umlstatemachinediagram/umlstatemachinediagram-1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/diagram-sdk/react/umlstatemachinediagram/umlstatemachinediagram-1/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/react/umlstatemachinediagram/umlstatemachinediagram-1" %}

In the transition from **Idle** to **Playing**, `trigger`, `guard`, and `effect` describe the transition label. These strings are not executed by the Diagram. The note below **Playing** is linked to that state through `annotatedElementIds`.

## UML state machine palette

The `getUmlStateMachineSymbols()` function returns `(NodeModel | ConnectorModel)[]` palette symbols for the five state types, all ten pseudostate types, and a transition. Add the returned symbols to a `SymbolPaletteComponent` as shown in the sample above. When you drop a state or pseudostate symbol onto the Diagram, the state machine module adds the corresponding model element.

Entry and exit point symbols represent connection points on a composite, orthogonal, or submachine state; they are not independent states. The transition symbol is an unconnected placeholder. To create a transition, connect two valid elements in the Diagram, or add a transition to the model with valid `sourceId` and `targetId` values.

## State and pseudostate shapes

### State types

Use the `type` property of a state to choose its kind. If `type` is omitted, the implementation derives it from the number of regions.

| State type | Appearance and use |
|---|---|
| `Simple` | A rounded rectangle with a 10-pixel corner radius and a minimum size of 120 by 60 pixels. It can show its name, behaviors, and internal transitions. |
| `Composite` | A state with one region. When expanded, it appears as a container with child elements; when collapsed, it appears as a state with an expand indicator. |
| `Orthogonal` | A state with two or more regions for concurrent behavior. Expanded regions appear in one container with separators. |
| `Final` | A 28-by-28 final-state ring and center disc. A final state has no name and cannot have outgoing transitions, behaviors, or internal transitions. |
| `Submachine` | A rounded state with a boxed-plus marker. Set `submachineId` to the ID of a machine in the root model's `submachines` collection. A submachine state cannot contain regions. |

### Pseudostate types

Most pseudostates are transition vertices. Entry and exit points are attached to a state boundary. Set a pseudostate's `type` with the `UmlStatePseudostateType` enum.

| Pseudostate type | Appearance and use |
|---|---|
| `Initial` | A 20-by-20 filled black circle that marks the start of a region. It has one outgoing transition and no incoming transition. |
| `Choice` | A 36-by-36 diamond for branching based on guards. Each outgoing transition should have a guard; use `else` for the default branch. |
| `Junction` | A 12-by-12 filled black circle for joining or splitting transition paths. |
| `Fork` | A filled black bar, 80 by 8 or 8 by 80, that splits one incoming transition into parallel transitions. |
| `Join` | A filled black bar, 80 by 8 or 8 by 80, that synchronizes parallel incoming transitions into one outgoing transition. |
| `ShallowHistory` | A 24-by-24 circle marked `H` that represents the most recently active direct substate of a region. |
| `DeepHistory` | A 24-by-24 circle marked `H*` that represents the most recently active nested state configuration. |
| `EntryPoint` | A 12-by-12 circular connection point on the left border of its owning state. Add it to the state's `connectionPoints` collection. |
| `ExitPoint` | A 12-by-12 X-marked connection point on the right border of its owning state. Add it to the state's `connectionPoints` collection. |
| `Terminate` | A 20-by-20 crossed shape that terminates the flow. It cannot have outgoing transitions. |

The listed dimensions are the default rendered sizes. Initial, choice, junction, history, and terminate pseudostates have fixed sizes. Entry and exit points are fixed-size ports attached to their owner. Fork and join bars can be resized only along their length: horizontal bars change `width`, and vertical bars change `height`.

## Regions, transitions, and notes

| Element | Description |
|---|---|
| `Region` | A transparent container inside an expanded composite or orthogonal state. It owns states, pseudostates, and transitions and can display a `name` as its title. Regions are not independently draggable or selectable. |
| `Transition` | An orthogonal connector by default, with an open arrow at its target. Its label can show a trigger, guard, and effect. |
| `Note` | A folded-corner note with text. `annotatedElementIds` adds dashed links from the note to the referenced elements. |

### Region orientation

`UmlStateRegionOrientation.Vertical` (the default) places regions side by side with vertical separators. `UmlStateRegionOrientation.Horizontal` stacks regions from top to bottom with horizontal separators.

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

## Transition labels and event types

### Transition label options

The `UmlStateLabelDisplay` enum controls which parts of a transition label are visible:

| Value | Display |
|---|---|
| `Full` | Trigger, guard, and effect. This is the default. |
| `TriggerGuard` | Trigger and guard. |
| `TriggerOnly` | Trigger only. |
| `None` | No label. |

The `UmlStateEventType` enum supports `Call`, `Change`, `Signal`, `Time`, and `AnyReceive`. For `Change`, set `specification` to the condition text; for `Time`, set it to the time expression. These values are displayed as model information and do not run behavior.

The `UmlStateTransitionKind` enum supports `External`, `Local`, and `Internal`. Internal transitions are represented in a state's `internalTransitions` collection and displayed in the state compartment.

## Model properties

The state machine model is provided through the Diagram's `umlStateMachineDiagramModel` property. The fields below are available on the corresponding model objects.

The public model interfaces are `UmlStateMachineDiagramModel`, `UmlStateModel`, `UmlStateRegionModel`, `UmlStatePseudostateModel`, `UmlStateTransitionModel`, `UmlStateInternalTransitionModel`, `UmlStateBehaviorModel`, and `UmlStateNoteModel`. Their EJ2 child-property classes are `UmlStateMachineDiagram`, `UmlState`, `UmlStateRegion`, `UmlStatePseudostate`, `UmlStateTransition`, `UmlStateInternalTransition`, `UmlStateBehavior`, and `UmlStateNote`; configure the Diagram with the model interfaces.

### UmlStateMachineDiagramModel

| Property | Type | Description |
|---|---|---|
| `id` | `string` | Machine identifier. Stored in the model but not drawn. |
| `name` | `string` | Machine name. Stored in the model but not drawn. |
| `states` | `UmlState[]` | States at the root of the machine. Nested states are stored in regions. |
| `pseudostates` | `UmlStatePseudostate[]` | Pseudostates at the root of the machine. |
| `transitions` | `UmlStateTransition[]` | Root transitions, including transitions that cross a state border. |
| `notes` | `UmlStateNote[]` | Notes in the diagram. |
| `submachines` | `UmlStateMachineDiagram[]` | State machine definitions referenced by a state's `submachineId`. |
| `validationMode` | `UmlStateValidationMode` | Validation behavior. The default is `Strict`. |
| `labelDisplay` | `UmlStateLabelDisplay` | Default transition label content. The default is `Full`. |
| `showBehaviors` | `boolean` | Whether state behavior compartments are shown by default. The default is `true`. |
| `addInfo` | `Object` | Application data stored with the model; it is not rendered or interpreted by the feature. |

### UmlStateModel

| Property | Type | Description |
|---|---|---|
| `id` | `string` | Unique state ID used by transitions. IDs beginning with the reserved `sm_` prefix are not allowed. |
| `name` | `string` | Text shown inside the state. Required except for final states. |
| `type` | `UmlStateType` | State kind. If omitted, the kind is derived from the region count. |
| `behaviors` | `UmlStateBehavior[]` | Entry, do, or exit behavior descriptions. |
| `internalTransitions` | `UmlStateInternalTransition[]` | Transitions shown inside the state compartment, not as external connectors. |
| `regions` | `UmlStateRegion[]` | Nested state regions. |
| `regionOrientation` | `UmlStateRegionOrientation` | Region division. `Vertical` places regions side by side; `Horizontal` stacks them. The default is `Vertical`. |
| `connectionPoints` | `UmlStatePseudostate[]` | Entry and exit points attached to the state boundary. |
| `submachineId` | `string` | ID of the referenced machine when `type` is `Submachine`. |
| `offsetX`, `offsetY` | `number` | State position. For states inside regions, the position is relative to the region. Root states without explicit positions use default slots. |
| `width`, `height` | `number` | State dimensions. If omitted, the state is sized to fit its content. |
| `style` | `ShapeStyle` | Fill and outline style of the rendered state. |
| `isExpanded` | `boolean` | Whether a composite or orthogonal state is expanded. The default is `true`. |
| `showBehaviors` | `boolean` | Whether this state's behavior compartment is shown. When set, it overrides the root model setting. |
| `textStyle` | `TextStyle` | Font style for the state name, behaviors, and internal transitions. |
| `addInfo` | `Object` | Application data stored with the state; it is not rendered or interpreted by the feature. |

### UmlStateRegionModel

| Property | Type | Description |
|---|---|---|
| `id` | `string` | Region ID, unique within its owning state. |
| `name` | `string` | Region title shown in the container. |
| `states` | `UmlState[]` | States in this region. |
| `pseudostates` | `UmlStatePseudostate[]` | Pseudostates in this region. Entry and exit points belong in a state's `connectionPoints`, not here. |
| `transitions` | `UmlStateTransition[]` | Transitions whose endpoints are within this region. |
| `textStyle` | `TextStyle` | Font style for the region title. |
| `addInfo` | `Object` | Application data stored with the region; it is not rendered or interpreted by the feature. |

### UmlStatePseudostateModel

| Property | Type | Description |
|---|---|---|
| `id` | `string` | Unique pseudostate ID used by transitions. |
| `type` | `UmlStatePseudostateType` | Pseudostate kind. The default is `Initial`. |
| `name` | `string` | Name shown beside an entry or exit point. Other pseudostate names are not generally rendered. |
| `offsetX`, `offsetY` | `number` | Pseudostate position. Root pseudostates without explicit positions use default slots. |
| `orientation` | `Orientation` | `Horizontal` draws a horizontal fork or join bar; `Vertical` draws a vertical bar. If omitted, orientation can be inferred from connected transitions. |
| `width`, `height` | `number` | Length of a resized fork or join bar. Other pseudostates ignore these values. |
| `style` | `ShapeStyle` | Style of the rendered pseudostate. |
| `textStyle` | `TextStyle` | Text style where the pseudostate displays a name. |
| `addInfo` | `Object` | Application data stored with the pseudostate; it is not rendered or interpreted by the feature. |

### UmlStateTransitionModel

| Property | Type | Description |
|---|---|---|
| `id` | `string` | Unique transition ID. |
| `sourceId`, `targetId` | `string` | IDs of the source and target state or pseudostate. |
| `trigger` | `string` | Single trigger label. Omit it for a completion transition. |
| `triggers` | `string[]` | Multiple trigger labels, shown separated by commas. Takes precedence over `trigger`. |
| `guard` | `string` | Guard text displayed in brackets. Use `else` for a choice's default branch. |
| `effect` | `string` | Effect text displayed after a slash. It is not executed. |
| `eventType` | `UmlStateEventType` | Classification of the trigger event. |
| `specification` | `string` | Specification for a `Time` event (`after(...)`) or `Change` event (`when(...)`). |
| `kind` | `UmlStateTransitionKind` | Transition kind. The default is `External`. |
| `sourcePortId`, `targetPortId` | `string` | Optional source and target port overrides. |
| `connectorType` | `Segments` | Connector routing type. The default is `Orthogonal`. |
| `labelDisplay` | `UmlStateLabelDisplay` | Label content for this transition. When set, it overrides the model's `labelDisplay`. |
| `style` | `StrokeStyle` | Connector line style. |
| `textStyle` | `TextStyle` | Transition label font style. |
| `addInfo` | `Object` | Application data stored with the transition; it is not rendered or interpreted by the feature. |

The label format is `trigger [guard] / effect`. The event type and specification describe the event; they do not execute or schedule it.

### UmlStateInternalTransitionModel

| Property | Type | Description |
|---|---|---|
| `id` | `string` | ID unique within the owning state. |
| `trigger` | `string` | Single trigger label. |
| `triggers` | `string[]` | Multiple comma-separated trigger labels. Takes precedence over `trigger`. |
| `guard` | `string` | Guard text shown in the state's compartment. |
| `effect` | `string` | Effect text shown in the state's compartment. It is not executed. |
| `eventType` | `UmlStateEventType` | Classification of the trigger event. |
| `specification` | `string` | Specification for a `Time` or `Change` event. |
| `addInfo` | `Object` | Application data stored with the transition; it is not rendered or interpreted by the feature. |

### UmlStateBehaviorModel

| Property | Type | Description |
|---|---|---|
| `type` | `UmlStateBehaviorType` | Behavior kind: `Entry`, `Do`, or `Exit`. The default is `Entry`. |
| `behavior` | `string` | Descriptive text shown after the behavior keyword. It is not executed. |

### UmlStateNoteModel

| Property | Type | Description |
|---|---|---|
| `id` | `string` | Unique note ID. |
| `text` | `string` | Text displayed in the note. |
| `annotatedElementIds` | `string[]` | IDs of elements linked to the note with dashed lines. |
| `offsetX`, `offsetY` | `number` | Note position. The default position is `(100, 100)`. |
| `width`, `height` | `number` | Note dimensions. The default size is 140 by 60 pixels. |
| `style` | `ShapeStyle` | Note fill and outline style. |
| `addInfo` | `Object` | Application data stored with the note; it is not rendered or interpreted by the feature. |

## Manage state machine elements programmatically

The following methods are available on the Diagram component after injecting `UmlStateMachine`.

| Method | Signature | Description |
|---|---|---|
| `addStateMachineElement` | `(elementType: UmlStateMachineElementType, element: UmlStateMachineElement, owner?: UmlStateMachineOwner): void` | Adds a model element and renders it. If `owner` is omitted, the element is added at the root. |
| `updateStateMachineElement` | `(elementType: UmlStateMachineElementType, id: string, changes: Partial<UmlStateMachineElement>): void` | Updates an element and refreshes the rendered Diagram. An element's ID cannot be changed. |
| `removeStateMachineElement` | `(elementType: UmlStateMachineElementType, id: string): void` | Removes an element, its children, and transitions that would be left without an endpoint. |
| `getStateMachineElement` | `(elementType: UmlStateMachineElementType, id: string): UmlStateMachineElementInfo \| undefined` | Returns a copy of the element and its owner, or `undefined` if it is not found. |
| `validateStateMachine` | `(): UmlStateMachineValidationResult[]` | Checks the entire model without changing it and returns a list of violations. |

Use `UmlStateMachineElementType` to specify `State`, `Pseudostate`, `Transition`, `Region`, `InternalTransition`, or `Note`. `UmlStateMachineOwner` can contain a `stateId`, a `regionId`, or both to identify where a new element belongs.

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

### Supporting types

`UmlStateMachineElement` is a union of the state, pseudostate, transition, region, internal-transition, and note model types.

#### UmlStateMachineOwner

| Property | Type | Description |
|---|---|---|
| `stateId?` | `string` | ID of the owning state, for a region or connection point. |
| `regionId?` | `string` | ID of the owning region. Omit both owner IDs for the root. |

#### UmlStateMachineElementInfo

| Property | Type | Description |
|---|---|---|
| `element` | `UmlStateMachineElement` | Copy of the model element. |
| `owner` | `UmlStateMachineOwner` | Owner of the element. |

#### UmlStateMachineValidationResult

| Property | Type | Description |
|---|---|---|
| `rule` | `UmlStateMachineRule` | Rule that was violated. |
| `severity` | `'Error' \| 'Warning'` | Severity of the violation. |
| `message` | `string` | Localized validation message. |
| `elementType` | `UmlStateMachineElementType` | Type of the element related to the violation. |
| `elementId` | `string` | ID of the element related to the violation. |
| `relatedElementIds` | `string[]` | IDs of other related elements. |

## Validation and events

### Validation modes

Set `validationMode` on the root model to choose how rule violations are handled:

| Value | Behavior |
|---|---|
| `Strict` | Blocks actions that violate error-level rules. This is the default. |
| `Warn` | Reports violations and allows the action. |
| `None` | Disables validation. |

Some completeness checks are reported when the model is loaded or when `validateStateMachine()` is called; they do not necessarily block intermediate editing.

### Validation rules

`UmlStateMachineRule` identifies a validation result or event. The following values are supported:

| Rule group | `UmlStateMachineRule` values |
|---|---|
| IDs and references | `DuplicateId`, `UnresolvedEndpoint`, `InvalidOwner`, `ElementNotFound`, `IdImmutable` |
| State structure | `StateNameMissing`, `RegionCountMismatch`, `BehaviorDuplicate`, `FinalOutgoing`, `FinalHasBehavior`, `SubmachineUnresolved`, `SubmachineHasRegions` |
| Transitions and pseudostates | `InitialInvalid`, `TerminateOutgoing`, `ChoiceInvalid`, `ChoiceElseCount`, `ChoiceGuardMissing`, `JunctionInvalid`, `ForkInvalid`, `JoinInvalid`, `PseudostateTrigger`, `OverlappingGuards`, `LabelParse` |
| Regions and history | `ChildOffsetMissing`, `InvalidInternalTransition`, `CrossRegionTransition`, `ForkSameRegion`, `JoinSameRegion`, `HistoryOwner`, `HistoryDuplicate`, `HistoryOutgoing` |
| Connection points | `ConnectionPointOwner`, `ConnectionPointDirection` |

### Diagram events

| Event | Description |
|---|---|
| `stateMachineElementChange` | Fires before and after a state machine element changes. Set `cancel = true` while `state` is `Changing` to cancel the change. |
| `stateMachineValidation` | Fires when validation finds a violation. Its `cancel` flag can block error-level violations during API, interaction, or load operations; it is ignored for `source: 'Validate'`. |

The event argument interfaces are `IUmlStateMachineElementChangeEventArgs` and `IUmlStateMachineValidationEventArgs`.

`stateMachineValidation` has no `state` property. For an error-level violation from an API action, interaction, or model load, `cancel` can block the operation. When you call `validateStateMachine()` (`source: 'Validate'`), the event reports violations but `cancel` cannot stop the validation call. Warning-level violations in `Warn` mode do not block operations, and some invalid operations are always rejected. The `Changing` and `Changed` states belong to `stateMachineElementChange`; only its `Changing` event can be cancelled.

```typescript
import {
    IUmlStateMachineElementChangeEventArgs, IUmlStateMachineValidationEventArgs
} from '@syncfusion/ej2-diagrams';

function onElementChange(args: IUmlStateMachineElementChangeEventArgs): void {
    if (args.state === 'Changed') {
        console.log(`${args.action}: ${args.elementId}`);
    }
}

function onValidation(args: IUmlStateMachineValidationEventArgs): void {
    console.warn(args.message);
}

<DiagramComponent
    stateMachineElementChange={onElementChange}
    stateMachineValidation={onValidation}
/>
```

#### IUmlStateMachineElementChangeEventArgs

| Property | Type | Description |
|---|---|---|
| `elementType` | `UmlStateMachineElementType` | Type of the changed element. |
| `elementId` | `string` | ID of the changed element. |
| `action` | `'Add' \| 'Update' \| 'Remove' \| 'Reparent'` | Change operation. |
| `element` | `UmlStateMachineElement` | Element after the change, or before it for a removal. |
| `oldValue?`, `newValue?` | `Partial<UmlStateMachineElement>` | Properties before and after the change, when available. |
| `oldOwner?` | `UmlStateMachineOwner` | Previous owner for a `Reparent` operation. |
| `owner` | `UmlStateMachineOwner` | Owner of the element. |
| `source` | `'Api' \| 'Interaction' \| 'Load'` | Origin of the change. |
| `interaction?` | `'Draw' \| 'Reconnect' \| 'TextEdit' \| 'Drag' \| 'Delete' \| 'Paste' \| 'Expand'` | Interaction that caused the change, when `source` is `Interaction`. |
| `textPart?` | `'StateName' \| 'Behavior' \| 'InternalTransition' \| 'TransitionLabel' \| 'PseudostateName' \| 'RegionName'` | Text part that was edited, when applicable. |
| `cause` | `DiagramAction` | Diagram action that caused the change. |
| `state` | `EventState` | Whether the event is `Changing` or `Changed`. |
| `generatedIds?` | `string[]` | IDs of generated Diagram primitives, available in the `Changed` state. |
| `cancel` | `boolean` | Set to `true` during `Changing` to cancel the operation. |

#### IUmlStateMachineValidationEventArgs

| Property | Type | Description |
|---|---|---|
| `rule` | `UmlStateMachineRule` | Rule that was violated. |
| `severity` | `'Error' \| 'Warning'` | Violation severity. |
| `message` | `string` | Localized validation message. |
| `elementType` | `UmlStateMachineElementType` | Type of the element related to the violation. |
| `elementId` | `string` | ID of the element related to the violation. |
| `relatedElementIds` | `string[]` | IDs of other related elements. |
| `attemptedAction?` | `'Add' \| 'Update' \| 'Remove' \| 'Reparent'` | Action that was attempted, when applicable. |
| `source` | `'Api' \| 'Interaction' \| 'Load' \| 'Validate'` | Where the violation was found. |
| `cancel` | `boolean` | Whether an error-level violation blocks the operation. Defaults to `true` in `Strict` mode and `false` in `Warn` mode; it cannot cancel `validateStateMachine()`. |

`UmlStateMachineValidationResult` returned by `validateStateMachine()` contains `rule`, `severity`, `message`, `elementType`, `elementId`, and `relatedElementIds`.

## Notes

* Entry and exit points are fixed-size ports and cannot be resized independently.
* Elements need unique IDs. The generated `sm_` prefix is reserved, and IDs cannot be changed through `updateStateMachineElement`.
* A transition must connect valid state machine elements. Palette transition symbols are placeholders and are not added as unconnected transitions.
* Entry and exit points belong in a state's `connectionPoints` collection. Region `pseudostates` cannot contain entry or exit points.
* Transition triggers, guards, effects, behaviors, and event specifications are displayed as text only. The Diagram does not execute state machine logic.
* In an expanded composite or orthogonal state, regions are containers rather than independent draggable Diagram elements.
