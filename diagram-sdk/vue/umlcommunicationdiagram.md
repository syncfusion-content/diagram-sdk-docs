---
layout: post
title: UML Communication Diagram in Vue Diagram | Syncfusion®
description: Model object interactions with numbered messages in a UML Communication Diagram using participants, links, and messages in the Syncfusion® Vue Diagram.
platform: diagram-sdk
control: UmlCommunicationDiagram 
documentation: ug
domainurl: https://help.syncfusion.com/diagram-sdk
---

# UML Communication Diagram in Vue Diagram

A UML communication diagram is an interaction diagram that shows how objects work together to complete a task. It focuses on the structure of the collaboration: which objects are connected and which numbered messages travel between them. The Syncfusion® Vue Diagram component creates communication diagrams from a [UmlCommunicationDiagramModel](https://ej2.syncfusion.com/vue/documentation/api/diagram/umlCommunicationDiagramModel). To use it, assign the model to the [umlCommunicationDiagramModel](https://ej2.syncfusion.com/vue/documentation/api/diagram#umlcommunicationdiagrammodel) property of the `ejs-diagram` component.

![UML communication diagram overview](./images/umlCommunicationDiagram-images/uml-communication-diagram-overview.png)

## Structure of a communication diagram

A communication diagram model has three collections that refer to each other by `id`:

| Collection | Item | Purpose |
|---|---|---|
| participants | [UmlCommunicationParticipantModel](https://ej2.syncfusion.com/vue/documentation/api/diagram/umlCommunicationParticipantModel) | The objects that take part in the interaction. Each participant is rendered as a node. |
| links | [UmlCommunicationLinkModel](https://ej2.syncfusion.com/vue/documentation/api/diagram/umlCommunicationLinkModel) | The connections between two participants. Each link is rendered as a connector. |
| messages | [UmlCommunicationMessageModel](https://ej2.syncfusion.com/vue/documentation/api/diagram/umlCommunicationMessageModel) | The numbered messages sent over a link. Each message is rendered as text next to its link, with a direction arrow. |

The following diagram shows how the items refer to each other.

```
participants (id) <-- sourceID / targetID -- links (id) <-- linkID -- messages (id)
```

Every `id` must be unique across participants, links and messages.

## Getting started

The following example creates a communication diagram with four participants, four links and six messages. It uses an actor and a database participant, messages in both directions, the three message types, and a self-message.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/diagram-sdk/vue/umlcommunicationdiagram/umlcommunicationdiagram-1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/diagram-sdk/vue/umlcommunicationdiagram/umlcommunicationdiagram-1/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/vue/umlcommunicationdiagram/umlcommunicationdiagram-1" %}

## UML Communication Diagram elements

### Participants

A participant represents an object of the interaction. Participants are not laid out automatically. Set `offsetX` and `offsetY` to place the center of each participant.

#### UmlCommunicationParticipantModel properties

| Property | Type | Default | Description |
|---|---|---|---|
| id | string | undefined | A unique identifier of the participant. It is also the `id` of the generated node. |
| content | string | '' | The label of the participant. When it is empty, the label is built from `instanceName` and `classifierName`. |
| instanceName | string | '' | The instance name, for example `bank`. |
| classifierName | string | '' | The classifier name, for example `BankServer`. |
| stereotype | UmlCommunicationParticipantStereotype | 'Object' | The stereotype that decides the shape of the participant. |
| offsetX | number | undefined | The horizontal position of the center of the participant. |
| offsetY | number | undefined | The vertical position of the center of the participant. |
| width | number | 120 | The width of the participant. |
| height | number | 50 | The height of the participant. |
| style | ShapeStyleModel | {} | The fill and stroke of the participant. |
| ports | PointPortModel[] | [] | Optional fixed connection points that links can use through `sourcePortID` and `targetPortID`. |
| addInfo | Object | undefined | Application data. It does not affect the rendering. |

The label is chosen in this order:

| Properties set | Label |
|---|---|
| content | The `content` text. |
| instanceName and classifierName | `instanceName : classifierName` |
| classifierName only | `:classifierName` |
| instanceName only | The `instanceName` text. |
| none | The participant `id`. |

#### Participant stereotypes

The [UmlCommunicationParticipantStereotype](https://ej2.syncfusion.com/vue/documentation/api/diagram/umlCommunicationParticipantStereotype) enum defines the shape of a participant. The shapes are the same as the stereotypes of the UML sequence diagram.

| Stereotype | Description | Shape |
|---|---|---|
| Object | A labelled rectangle. This is the default. | ![Object stereotype](./images/umlCommunicationDiagram-images/uml-communication-stereotype-object.png) |
| Actor | An external person or system. | ![Actor stereotype](./images/umlCommunicationDiagram-images/uml-communication-stereotype-actor.png) |
| Boundary | An interface or entry point, such as a user interface or an API gateway. | ![Boundary stereotype](./images/umlCommunicationDiagram-images/uml-communication-stereotype-boundary.png) |
| Control | An object that manages the flow, such as a controller. | ![Control stereotype](./images/umlCommunicationDiagram-images/uml-communication-stereotype-control.png) |
| Entity | An object that represents data or stored information. | ![Entity stereotype](./images/umlCommunicationDiagram-images/uml-communication-stereotype-entity.png) |
| Database | A database, drawn as a cylinder. | ![Database stereotype](./images/umlCommunicationDiagram-images/uml-communication-stereotype-database.png) |
| Collections | A collection of objects. | ![Collections stereotype](./images/umlCommunicationDiagram-images/uml-communication-stereotype-collections.png) |
| Queue | A queue. | ![Queue stereotype](./images/umlCommunicationDiagram-images/uml-communication-stereotype-queue.png) |

```javascript
var participants = [
  { id: 'customer', content: 'Customer', stereotype: UmlCommunicationParticipantStereotype.Actor, offsetX: 120, offsetY: 150 },
  { id: 'accounts', content: 'Accounts', stereotype: UmlCommunicationParticipantStereotype.Database, offsetX: 800, offsetY: 380 }
];
```

### Links

A link connects a source participant with a target participant. A link carries messages but has no label of its own.

#### UmlCommunicationLinkModel properties

| Property | Type | Default | Description |
|---|---|---|---|
| id | string | undefined | A unique identifier of the link. It is also the `id` of the generated connector. |
| sourceID | string | undefined | The `id` of the source participant. |
| targetID | string | undefined | The `id` of the target participant. |
| sourcePortID | string | undefined | Optional port `id` on the source participant. For advanced use. |
| targetPortID | string | undefined | Optional port `id` on the target participant. For advanced use. |
| type | Segments | 'Straight' | The routing type of the connector. |
| style | StrokeStyleModel | {} | The stroke of the connector. |
| arrowStyle | TextStyleModel | {} | The text style of the direction arrows, for example `color` and `fontSize`. It applies to the arrows of both directions. |
| addInfo | Object | undefined | Application data. It does not affect the rendering. |

N> A link whose `sourceID` and `targetID` name the same participant is a self-link. It is drawn as a loop and is always orthogonal, whatever `type` is set to. This is an implementation behavior.

N> When several links join the same two participants, the diagram generates separate connection points so that the links do not overlap. A port that is not defined on the participant is ignored and the link docks to the participant.

### Messages

A message is shown as text with a sequence number, such as `1.1: Read card`, next to its link. One direction arrow is drawn for each direction of a link, and the messages of that direction are stacked behind the arrow.

#### UmlCommunicationMessageModel properties

| Property | Type | Default | Description |
|---|---|---|---|
| id | string | undefined | A unique identifier of the message. |
| linkID | string | undefined | The `id` of the link that carries the message. |
| sequenceNumber | string | undefined | The sequence number, for example `1`, `1.1` or `2a`. It is required and is never read from `content`. |
| content | string | '' | The text of the message. |
| direction | UmlCommunicationMessageDirection | 'SourceToTarget' | The direction of the message relative to its link. |
| type | UmlCommunicationMessageType | 'Synchronous' | The type of the message. It decides the arrow character. |
| style | TextStyleModel | {} | The text style of the message, for example `color`, `fontSize`, `bold` and `fontFamily`. |

#### Sequence numbers

The sequence number gives the order of the messages in the interaction. A number is a series of integers separated by dots, for example `1`, `2.1` or `2.1.3`. A trailing letter, such as `3a`, marks a message that runs in parallel with other messages of the same number.

N> The diagram does not generate or renumber sequence numbers. You provide them in `sequenceNumber`. Using the same number for two messages is reported as a warning.

#### Message direction

The [UmlCommunicationMessageDirection](https://ej2.syncfusion.com/vue/documentation/api/diagram/umlCommunicationMessageDirection) enum sets the direction of a message relative to the link it belongs to.

| Value | Description |
|---|---|
| SourceToTarget | The message flows from the link source to the link target. This is the default. |
| TargetToSource | The message flows from the link target to the link source. |

![Message direction](./images/umlCommunicationDiagram-images/uml-communication-message-direction.png)

#### Message types

The [UmlCommunicationMessageType](https://ej2.syncfusion.com/vue/documentation/api/diagram/umlCommunicationMessageType) enum sets the type of a message. Each type has its own arrow character.

| Value | Description | Example |
|---|---|---|
| Synchronous | A call where the sender waits for the result. This is the default. | ![Synchronous message](./images/umlCommunicationDiagram-images/uml-communication-message-synchronous.png) |
| Asynchronous | A signal where the sender continues without waiting. | ![Asynchronous message](./images/umlCommunicationDiagram-images/uml-communication-message-asynchronous.png) |
| Reply | A reply to an earlier call. | ![Reply message](./images/umlCommunicationDiagram-images/uml-communication-message-reply.png) |

#### Several messages on one link

A link can carry any number of messages, in one or both directions. The messages of one direction are stacked behind that direction arrow in the order of their sequence numbers.

```javascript
var messages = [
  { id: 'm4', linkID: 'atmBank', sequenceNumber: '2', content: 'Check PIN' },
  {
    id: 'm5', linkID: 'atmBank', sequenceNumber: '3', content: 'Approved',
    direction: UmlCommunicationMessageDirection.TargetToSource,
    type: UmlCommunicationMessageType.Reply
  }
];
```

![Several messages on one link](./images/umlCommunicationDiagram-images/uml-communication-multiple-messages.png)

N> One arrow is drawn for each link and direction. When messages that go the same way on a link have different types, the arrow shows the type of the message with the lowest sequence number, and a warning is reported. This is an implementation limitation.

#### Self-links and self-messages

To send a message from an object to itself, create a link whose `sourceID` and `targetID` are the same participant, and add the message to that link.

```javascript
var links = [{ id: 'atmSelf', sourceID: 'atm', targetID: 'atm' }];
var messages = [{ id: 'm3', linkID: 'atmSelf', sequenceNumber: '1.1', content: 'Read card' }];
```

![Self-message](./images/umlCommunicationDiagram-images/uml-communication-self-message.png)

N> More than one self-link on a participant uses a different corner of the participant for each loop.

### Automatic message positioning

The diagram places the arrows and the messages of each link. You do not set a position for a message.

* The side of the link follows the way the message travels on the screen: messages that go right are placed above a horizontal link, and messages that go left are placed below it.
* The messages are stacked behind the arrow, in the order of their sequence numbers.
* The positions are calculated again when a participant is moved or edited, and when an element is added, updated or removed.
* [baseDistance](#customization) changes the distance between a link and its arrows.

## Runtime operations

After the diagram is created, change the model with these methods of the Diagram. They validate the change, update the affected nodes and connectors, and add one entry to the undo and redo history for each call.

| Method | Description |
|---|---|
| addCommunicationElement(type, element): boolean | Adds a participant, link or message. Returns `true` when the element was added. |
| updateCommunicationElement(type, element): boolean | Updates the properties given in `element` for the element whose `id` matches. The `id` is not changed. Returns `true` when the element was updated. |
| removeCommunicationElement(type, id): boolean | Removes the element with the given `id`. Returns `true` when the element was removed. |

The `type` argument is `'participant'`, `'link'` or `'message'`.

* Removing a participant also removes its links and the messages of those links.
* Removing a link also removes its messages.
* A method returns `false` when the diagram has no communication model, the `id` is missing or already used, the element is not found, or the new element cannot be rendered. In the last case the model is restored to its earlier state.
* The methods do not run a layout. Give a new participant `offsetX` and `offsetY`.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/diagram-sdk/vue/umlcommunicationdiagram/umlcommunicationdiagram-2/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/diagram-sdk/vue/umlcommunicationdiagram/umlcommunicationdiagram-2/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/vue/umlcommunicationdiagram/umlcommunicationdiagram-2" %}

![Runtime operations](./images/umlCommunicationDiagram-images/uml-communication-runtime-operations.png)

### Interactive editing

* Drag a participant to move it. The new position is written back to `offsetX` and `offsetY` of the participant, and the messages are placed again.
* Edit the text of a message with the text editor. Use the format `seq_no: content`, for example `1.1: Validate card`. A text in a different format is rejected.
* Edit the label of a participant. When the participant has `content`, any text that is not empty is accepted. Otherwise the text must follow the label of the participant: `instance : Classifier`, `:Classifier` or `instance`.

## Customization

Use the `style` properties and `baseDistance` to change the appearance of the diagram.

| Element | Property | Customizes |
|---|---|---|
| Model | baseDistance | The distance in pixels between a link and its direction arrows. The default is `0`. |
| Participant | style | The fill and stroke of the participant. |
| Link | style | The stroke of the link. |
| Link | arrowStyle | The text style of the direction arrows. |
| Link | type | The routing type of the link. |
| Message | style | The text style of the message. |

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/diagram-sdk/vue/umlcommunicationdiagram/umlcommunicationdiagram-3/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/diagram-sdk/vue/umlcommunicationdiagram/umlcommunicationdiagram-3/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/vue/umlcommunicationdiagram/umlcommunicationdiagram-3" %}

![Customized communication diagram](./images/umlCommunicationDiagram-images/uml-communication-customization.png)

## Validation and restrictions

The diagram validates the model when it renders and when you call a runtime method. An item that cannot be rendered is skipped, and the other items are still drawn. Each problem is written to the browser console and added to the `validationMessages` array of the model, with the `id` of the item.

| Problem | Result |
|---|---|
| A participant, link or message has no `id`, or the `id` is used twice. | Error. The item is skipped. |
| A link refers to a participant that does not exist. | Error. The link is skipped. |
| A message refers to a link that does not exist. | Error. The message is skipped. |
| A message has no `sequenceNumber`. | Error. The message is skipped. |
| A message has an invalid `direction`. | Warning. `SourceToTarget` is used. |
| Two messages have the same `sequenceNumber`. | Warning. Both are drawn. |
| A message has no `content`. | Warning. |
| Two messages that go the same way on a link have different types. | Warning. The arrow shows the type of the first message. |
| A link refers to a port that the participant does not have. | Warning. The link docks to the participant. |

```javascript
// Read the messages of the last validation. diagramRef is the template reference of ejs-diagram
console.log(diagramRef.value.ej2Instances.umlCommunicationDiagramModel.validationMessages);
```

The restrictions and limitations of the communication diagram are of three kinds.

| Kind | Statement |
|---|---|
| UML rule | A message is identified by its sequence number, and a number such as `1.1` shows that the message is nested in message `1`. |
| UML rule | A message flows over a link between two objects, and a link may carry many messages. |
| Implementation limitation | The sequence numbers are not generated. The diagram only validates and displays the numbers that you provide. |
| Implementation limitation | The diagram needs at least one participant to render. |
| Implementation limitation | The model is read when the diagram is created. Use the runtime methods to change it afterwards. |
| Implementation limitation | The participants are not laid out automatically. A participant without `offsetX` and `offsetY` is placed on a simple grid. |
| Implementation limitation | One arrow is drawn for each link and direction, and its type is the type of the first message. |
| Implementation limitation | A self-link is always orthogonal. |
| Implementation limitation | The communication diagram and the UML sequence diagram cannot be converted to each other. |
| Recommended practice | Use the numbering scheme of your design, such as `1`, `1.1`, `1.2`, `2`, so that the order is easy to follow. |
| Recommended practice | Give every message a short `content` text. |
| Recommended practice | Use one link for each pair of participants, and put all the messages of that pair on it. |
| Recommended practice | Set `offsetX` and `offsetY` for every participant and leave enough space for the messages. |

## See also

* [UML Sequence Diagram](./umlsequencediagram)
