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

## Structure of a communication diagram

A communication diagram model has three collections that refer to each other by `id`:

| Collection | Item | Purpose |
|---|---|---|
| participants | [UmlCommunicationParticipantModel](https://ej2.syncfusion.com/vue/documentation/api/diagram/umlCommunicationParticipantModel) | The objects that take part in the interaction. Each participant is rendered as a node. |
| links | [UmlCommunicationLinkModel](https://ej2.syncfusion.com/vue/documentation/api/diagram/umlCommunicationLinkModel) | The connections between two participants. Each link is rendered as a connector. |
| messages | [UmlCommunicationMessageModel](https://ej2.syncfusion.com/vue/documentation/api/diagram/umlCommunicationMessageModel) | The numbered messages sent over a link. Each message is rendered as text next to its link, with a direction arrow. |

N> Every `id` must be unique across participants, links and messages, and must not match the `id` of another node or connector in the diagram.

## Getting started

The following example creates a communication diagram with four participants, four links and six messages. It uses an actor and a database participant, messages in both directions, the three message types, and a self-message.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
<template>
  <div id="app">
    <ejs-diagram id="diagram" width="100%" height="550px" :umlCommunicationDiagramModel='model' />
  </div>
</template>

<script setup>
import {
  DiagramComponent as EjsDiagram, UmlCommunicationParticipantStereotype,
  UmlCommunicationMessageDirection, UmlCommunicationMessageType
} from '@syncfusion/ej2-vue-diagrams';

// Define the model for the UML Communication Diagram
const model = {
  // Participants are the objects that take part in the interaction
  participants: [
    {
      id: 'customer', // Unique identifier of the participant
      content: 'Customer', // Label of the participant
      stereotype: UmlCommunicationParticipantStereotype.Actor, // Shape of the participant
      offsetX: 120, offsetY: 150, width: 60, height: 90
    },
    { id: 'atm', content: 'ATM', offsetX: 450, offsetY: 150, width: 140, height: 50 },
    {
      id: 'bank',
      instanceName: 'bank', // Label is built as "instanceName : classifierName" when content is empty
      classifierName: 'BankServer',
      offsetX: 800, offsetY: 150, width: 200, height: 50
    },
    {
      id: 'accounts', content: 'Accounts',
      stereotype: UmlCommunicationParticipantStereotype.Database,
      offsetX: 800, offsetY: 380, width: 80, height: 70
    }
  ],
  // Links connect two participants. A link from a participant to itself draws a loop
  links: [
    { id: 'customerAtm', sourceID: 'customer', targetID: 'atm' },
    { id: 'atmBank', sourceID: 'atm', targetID: 'bank' },
    { id: 'bankAccounts', sourceID: 'bank', targetID: 'accounts' },
    { id: 'atmSelf', sourceID: 'atm', targetID: 'atm' }
  ],
  // Messages travel over links. Each message has a sequence number
  messages: [
    { id: 'm1', linkID: 'customerAtm', sequenceNumber: '1', content: 'Insert card' },
    {
      id: 'm2', linkID: 'customerAtm', sequenceNumber: '4', content: 'Cash',
      direction: UmlCommunicationMessageDirection.TargetToSource, // Flows from the link target to its source
      type: UmlCommunicationMessageType.Reply
    },
    { id: 'm3', linkID: 'atmSelf', sequenceNumber: '1.1', content: 'Read card' },
    { id: 'm4', linkID: 'atmBank', sequenceNumber: '2', content: 'Check PIN' },
    {
      id: 'm5', linkID: 'atmBank', sequenceNumber: '3', content: 'Approved',
      direction: UmlCommunicationMessageDirection.TargetToSource,
      type: UmlCommunicationMessageType.Reply
    },
    {
      id: 'm6', linkID: 'bankAccounts', sequenceNumber: '2.1', content: 'Load account',
      type: UmlCommunicationMessageType.Asynchronous
    }
  ]
};
</script>
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
<template>
  <div id="app">
    <ejs-diagram id="diagram" width="100%" height="550px" :umlCommunicationDiagramModel='model'/>
  </div>
</template>

<script>
import {
  DiagramComponent, UmlCommunicationParticipantStereotype,
  UmlCommunicationMessageDirection, UmlCommunicationMessageType
} from "@syncfusion/ej2-vue-diagrams";

// Define the model for the UML Communication Diagram
const model = {
  // Participants are the objects that take part in the interaction
  participants: [
    {
      id: 'customer', // Unique identifier of the participant
      content: 'Customer', // Label of the participant
      stereotype: UmlCommunicationParticipantStereotype.Actor, // Shape of the participant
      offsetX: 120, offsetY: 150, width: 60, height: 90
    },
    { id: 'atm', content: 'ATM', offsetX: 450, offsetY: 150, width: 140, height: 50 },
    {
      id: 'bank',
      instanceName: 'bank', // Label is built as "instanceName : classifierName" when content is empty
      classifierName: 'BankServer',
      offsetX: 800, offsetY: 150, width: 200, height: 50
    },
    {
      id: 'accounts', content: 'Accounts',
      stereotype: UmlCommunicationParticipantStereotype.Database,
      offsetX: 800, offsetY: 380, width: 80, height: 70
    }
  ],
  // Links connect two participants. A link from a participant to itself draws a loop
  links: [
    { id: 'customerAtm', sourceID: 'customer', targetID: 'atm' },
    { id: 'atmBank', sourceID: 'atm', targetID: 'bank' },
    { id: 'bankAccounts', sourceID: 'bank', targetID: 'accounts' },
    { id: 'atmSelf', sourceID: 'atm', targetID: 'atm' }
  ],
  // Messages travel over links. Each message has a sequence number
  messages: [
    { id: 'm1', linkID: 'customerAtm', sequenceNumber: '1', content: 'Insert card' },
    {
      id: 'm2', linkID: 'customerAtm', sequenceNumber: '4', content: 'Cash',
      direction: UmlCommunicationMessageDirection.TargetToSource, // Flows from the link target to its source
      type: UmlCommunicationMessageType.Reply
    },
    { id: 'm3', linkID: 'atmSelf', sequenceNumber: '1.1', content: 'Read card' },
    { id: 'm4', linkID: 'atmBank', sequenceNumber: '2', content: 'Check PIN' },
    {
      id: 'm5', linkID: 'atmBank', sequenceNumber: '3', content: 'Approved',
      direction: UmlCommunicationMessageDirection.TargetToSource,
      type: UmlCommunicationMessageType.Reply
    },
    {
      id: 'm6', linkID: 'bankAccounts', sequenceNumber: '2.1', content: 'Load account',
      type: UmlCommunicationMessageType.Asynchronous
    }
  ]
};

export default {
  name: "App",
  components: { "ejs-diagram": DiagramComponent },
  data() {
    return {
      model: model
    }
  }
};
</script>
{% endhighlight %}
{% endtabs %}

## UML Communication Diagram elements

### Participants

A participant represents an object of the interaction. Participants can be positioned manually using the `offsetX` and `offsetY` properties, which set the center of each participant. If the positions are not specified, the component assigns default positions using a simple grid arrangement and adds a warning to `validationMessages`. Automatic UML communication diagram layout is not supported.

#### UmlCommunicationParticipantModel properties

| Property | Type | Description |
|---|---|---|
| id | string | A unique identifier of the participant. It is also the `id` of the generated node. |
| content | string | The label of the participant. When it is empty, the label is built from `instanceName` and `classifierName`. |
| instanceName | string | The instance name, for example `bank`. |
| classifierName | string | The classifier name, for example `BankServer`. |
| stereotype | UmlCommunicationParticipantStereotype | The stereotype that decides the shape of the participant. |
| offsetX | number | The horizontal position of the center of the participant. |
| offsetY | number | The vertical position of the center of the participant. |
| width | number | The width of the participant. The default value is 120. |
| height | number | The height of the participant. The default value is 50. |
| style | ShapeStyleModel | The fill and stroke of the participant. |
| ports | PointPortModel[] | Optional fixed connection points that links can use through `sourcePortID` and `targetPortID`. |
| addInfo | Object | Application data. It does not affect the rendering. |

#### Participant stereotypes

The [UmlCommunicationParticipantStereotype](https://ej2.syncfusion.com/vue/documentation/api/diagram/umlCommunicationParticipantStereotype) enum defines the shape of a participant.

| Stereotype | Description | Shape |
|---|---|---|
| Object | A labelled rectangle. This is the default. | ![Object stereotype](../images/umlCommunicationDiagram-images/uml-communication-stereotype-object.png) |
| Actor | An external person or system. | ![Actor stereotype](../images/umlCommunicationDiagram-images/uml-communication-stereotype-actor.png) |
| Boundary | An interface or entry point, such as a user interface or an API gateway. | ![Boundary stereotype](../images/umlCommunicationDiagram-images/uml-communication-stereotype-boundary.png) |
| Control | An object that manages the flow, such as a controller. | ![Control stereotype](../images/umlCommunicationDiagram-images/uml-communication-stereotype-control.png) |
| Entity | An object that represents data or stored information. | ![Entity stereotype](../images/umlCommunicationDiagram-images/uml-communication-stereotype-entity.png) |
| Database | A database, drawn as a cylinder. | ![Database stereotype](../images/umlCommunicationDiagram-images/uml-communication-stereotype-database.png) |
| Collections | A collection of objects. | ![Collections stereotype](../images/umlCommunicationDiagram-images/uml-communication-stereotype-collections.png) |
| Queue | A queue. | ![Queue stereotype](../images/umlCommunicationDiagram-images/uml-communication-stereotype-queue.png) |

```javascript
const participants = [
  { id: 'customer', content: 'Customer', stereotype: UmlCommunicationParticipantStereotype.Actor, offsetX: 120, offsetY: 150 },
  { id: 'accounts', content: 'Accounts', stereotype: UmlCommunicationParticipantStereotype.Database, offsetX: 800, offsetY: 380 }
];
```

N> A participant label can also be edited at runtime with the text editor. A participant with `content` accepts any text. A participant without `content` accepts text in the form of its label: `instance : Classifier` when it has both names, `:Classifier` when it has only a classifier name, and `instance` when it has only an instance name. Other text is rejected and the edit is reverted.

### Links

A link connects a source participant with a target participant. A link carries messages but has no label of its own.

#### UmlCommunicationLinkModel properties

| Property | Type | Description |
| --- | --- | --- |
| id | string | A unique identifier of the link. It is also the `id` of the generated connector. |
| sourceID | string | The `id` of the source participant. |
| targetID | string | The `id` of the target participant. |
| sourcePortID | string | Optional port `id` on the source participant. For advanced use. |
| targetPortID | string | Optional port `id` on the target participant. For advanced use. |
| type | Segments | The routing type of the connector. The default is `Straight`. |
| style | StrokeStyleModel | The stroke of the connector. |
| arrowStyle | TextStyleModel | The text style of the direction arrows, for example `color` and `fontSize`. It applies to the arrows of both directions. |
| addInfo | Object | Application data. It does not affect the rendering. |

N> The following applies to links,
<br/>* A link whose `sourceID` and `targetID` name the same participant is a self-link. It is drawn as a loop and is always orthogonal, whatever `type` is set to.
<br/>* When several links join the same two participants, the diagram generates separate connection points so that the links do not overlap.

### Messages

A message is shown as text with a sequence number, such as `1.1: Read card`, next to its link. One direction arrow is drawn for each direction of a link, and the messages of that direction are stacked behind the arrow.

#### UmlCommunicationMessageModel properties

| Property | Type | Description |
| --- | --- | --- |
| id | string | A unique identifier of the message. |
| linkID | string | The `id` of the link that carries the message. |
| sequenceNumber | string | The sequence number, for example `1`, `1.1` or `2a`. It is required and is never read from `content`. |
| content | string | The text of the message. |
| direction | UmlCommunicationMessageDirection | The direction of the message relative to its link. The default is `SourceToTarget`. |
| type | UmlCommunicationMessageType | The type of the message. It decides the arrow character. The default is `Synchronous`. |
| style | TextStyleModel | The text style of the message, for example `color`, `fontSize`, `bold` and `fontFamily`. |

N> The diagram does not generate or renumber sequence numbers. You provide them in `sequenceNumber`.

N> A message can also be edited at runtime with the text editor. Text in the form `seq_no: content`, for example `1.1: Validate card`, updates both the sequence number and the content. Any other text updates only the content and keeps the sequence number. Empty text is rejected and the edit is reverted.

#### Message direction

The [UmlCommunicationMessageDirection](https://ej2.syncfusion.com/vue/documentation/api/diagram/umlCommunicationMessageDirection) enum sets the direction of a message relative to the link it belongs to.

| Value | Description |
|---|---|
| SourceToTarget | The message flows from the link source to the link target. This is the default. |
| TargetToSource | The message flows from the link target to the link source. |

#### Message types

The [UmlCommunicationMessageType](https://ej2.syncfusion.com/vue/documentation/api/diagram/umlCommunicationMessageType) enum sets the type of a message. Each type has its own arrow character.

| Value | Description | Example |
|---|---|---|
| Synchronous | A call where the sender waits for the result. This is the default. | ![Synchronous message](../images/umlCommunicationDiagram-images/uml-communication-message-synchronous.png) |
| Asynchronous | A signal where the sender continues without waiting. | ![Asynchronous message](../images/umlCommunicationDiagram-images/uml-communication-message-asynchronous.png) |
| Reply | A reply to an earlier call. | ![Reply message](../images/umlCommunicationDiagram-images/uml-communication-message-reply.png) |

#### Several messages on one link

A link can carry any number of messages, in one or both directions. The messages of one direction are stacked behind that direction arrow in the order of their sequence numbers.

```javascript
const messages = [
  { id: 'm4', linkID: 'atmBank', sequenceNumber: '2', content: 'Check PIN' },
  {
    id: 'm5', linkID: 'atmBank', sequenceNumber: '3', content: 'Approved',
    direction: UmlCommunicationMessageDirection.TargetToSource,
    type: UmlCommunicationMessageType.Reply
  }
];
```

![Several messages on one link](../images/umlCommunicationDiagram-images/uml-communication-multiple-messages.png)

N> When multiple messages with different types share the same link and direction, the component displays a single direction arrow based on the first message (the one with the lowest sequence number), and a warning is reported. Therefore, the arrow may not represent the type of every message. To display message types accurately, avoid mixing synchronous, asynchronous, and reply messages in the same direction on a single link. This is an implementation limitation.

#### Self-links and self-messages

To send a message from an object to itself, create a link whose `sourceID` and `targetID` are the same participant, and add the message to that link.

```javascript
const links = [{ id: 'atmSelf', sourceID: 'atm', targetID: 'atm' }];
const messages = [{ id: 'm3', linkID: 'atmSelf', sequenceNumber: '1.1', content: 'Read card' }];
```

![Self-message](../images/umlCommunicationDiagram-images/uml-communication-self-message.png)

N> More than one self-link on a participant uses a different corner of the participant for each loop.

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
<template>
  <div id="app">
    <button @click="add">Add participant</button>
    <button @click="update">Update message</button>
    <button @click="remove">Remove participant</button>
    <ejs-diagram ref="diagramRef" id="diagram" width="100%" height="450px" :umlCommunicationDiagramModel='model' />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { DiagramComponent as EjsDiagram, UmlCommunicationParticipantStereotype } from '@syncfusion/ej2-vue-diagrams';

const model = {
  participants: [
    { id: 'user', content: 'User', stereotype: UmlCommunicationParticipantStereotype.Actor, offsetX: 120, offsetY: 150, width: 60, height: 90 },
    { id: 'app', content: 'Application', offsetX: 450, offsetY: 150, width: 140, height: 50 },
    { id: 'service', content: 'Service', offsetX: 780, offsetY: 150, width: 140, height: 50 }
  ],
  links: [
    { id: 'userApp', sourceID: 'user', targetID: 'app' },
    { id: 'appService', sourceID: 'app', targetID: 'service' }
  ],
  messages: [
    { id: 'm1', linkID: 'userApp', sequenceNumber: '1', content: 'Request' },
    { id: 'm2', linkID: 'appService', sequenceNumber: '2', content: 'Fetch data' }
  ]
};

const diagramRef = ref(null);
let count = 0;

// Adds a participant, the link to it and a message. Each call returns true when the element is accepted
const add = () => {
  const diagram = diagramRef.value.ej2Instances;
  count++;
  diagram.addCommunicationElement('participant', { id: 'audit' + count, content: 'Audit ' + count, offsetX: 250 + count * 180, offsetY: 350, width: 140, height: 50 });
  diagram.addCommunicationElement('link', { id: 'auditLink' + count, sourceID: 'app', targetID: 'audit' + count });
  diagram.addCommunicationElement('message', { id: 'auditMsg' + count, linkID: 'auditLink' + count, sequenceNumber: '3.' + count, content: 'Log request' });
};
// Updates the changed properties of the element selected by its id
const update = () => {
  diagramRef.value.ej2Instances.updateCommunicationElement('message', { id: 'm1', content: 'Request (updated)' });
};
// Removes a participant together with its links and messages
const remove = () => {
  diagramRef.value.ej2Instances.removeCommunicationElement('participant', 'service');
};
</script>
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
<template>
  <div id="app">
    <button @click="add">Add participant</button>
    <button @click="update">Update message</button>
    <button @click="remove">Remove participant</button>
    <ejs-diagram ref="diagramRef" id="diagram" width="100%" height="450px" :umlCommunicationDiagramModel='model'/>
  </div>
</template>

<script>
import { DiagramComponent, UmlCommunicationParticipantStereotype } from "@syncfusion/ej2-vue-diagrams";

const model = {
  participants: [
    { id: 'user', content: 'User', stereotype: UmlCommunicationParticipantStereotype.Actor, offsetX: 120, offsetY: 150, width: 60, height: 90 },
    { id: 'app', content: 'Application', offsetX: 450, offsetY: 150, width: 140, height: 50 },
    { id: 'service', content: 'Service', offsetX: 780, offsetY: 150, width: 140, height: 50 }
  ],
  links: [
    { id: 'userApp', sourceID: 'user', targetID: 'app' },
    { id: 'appService', sourceID: 'app', targetID: 'service' }
  ],
  messages: [
    { id: 'm1', linkID: 'userApp', sequenceNumber: '1', content: 'Request' },
    { id: 'm2', linkID: 'appService', sequenceNumber: '2', content: 'Fetch data' }
  ]
};

let count = 0;

export default {
  name: "App",
  components: { "ejs-diagram": DiagramComponent },
  data() {
    return {
      model: model
    }
  },
  methods: {
    // Adds a participant, the link to it and a message. Each call returns true when the element is accepted
    add() {
      const diagram = this.$refs.diagramRef.ej2Instances;
      count++;
      diagram.addCommunicationElement('participant', { id: 'audit' + count, content: 'Audit ' + count, offsetX: 250 + count * 180, offsetY: 350, width: 140, height: 50 });
      diagram.addCommunicationElement('link', { id: 'auditLink' + count, sourceID: 'app', targetID: 'audit' + count });
      diagram.addCommunicationElement('message', { id: 'auditMsg' + count, linkID: 'auditLink' + count, sequenceNumber: '3.' + count, content: 'Log request' });
    },
    // Updates the changed properties of the element selected by its id
    update() {
      this.$refs.diagramRef.ej2Instances.updateCommunicationElement('message', { id: 'm1', content: 'Request (updated)' });
    },
    // Removes a participant together with its links and messages
    remove() {
      this.$refs.diagramRef.ej2Instances.removeCommunicationElement('participant', 'service');
    }
  }
};
</script>
{% endhighlight %}
{% endtabs %}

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
<template>
  <div id="app">
    <ejs-diagram id="diagram" width="100%" height="500px" :umlCommunicationDiagramModel='model' />
  </div>
</template>

<script setup>
import { DiagramComponent as EjsDiagram, UmlCommunicationMessageDirection, UmlCommunicationMessageType } from '@syncfusion/ej2-vue-diagrams';

const model = {
  // Distance in pixels between a link and its direction arrows
  baseDistance: 8,
  participants: [
    {
      id: 'client', content: 'Client', offsetX: 150, offsetY: 150, width: 140, height: 50,
      // Fill and stroke of the participant
      style: { fill: '#E3F2FD', strokeColor: '#1976D2', strokeWidth: 2 }
    },
    {
      id: 'server', content: 'Server', offsetX: 600, offsetY: 150, width: 140, height: 50,
      style: { fill: '#E8F5E9', strokeColor: '#388E3C', strokeWidth: 2 }
    },
    { id: 'store', content: 'Store', offsetX: 600, offsetY: 380, width: 140, height: 50 }
  ],
  links: [
    {
      id: 'clientServer', sourceID: 'client', targetID: 'server',
      style: { strokeColor: '#1976D2', strokeWidth: 3 }, // Stroke of the link
      arrowStyle: { color: '#1976D2', fontSize: 28 } // Text style of the direction arrows
    },
    // The routing type of the link
    { id: 'serverStore', sourceID: 'server', targetID: 'store', type: 'Orthogonal' }
  ],
  messages: [
    {
      id: 'm1', linkID: 'clientServer', sequenceNumber: '1', content: 'Login',
      style: { color: '#1976D2', bold: true, fontSize: 14 } // Text style of the message
    },
    {
      id: 'm2', linkID: 'clientServer', sequenceNumber: '2', content: 'Token',
      direction: UmlCommunicationMessageDirection.TargetToSource,
      type: UmlCommunicationMessageType.Reply,
      style: { color: '#388E3C', fontFamily: 'Georgia' }
    },
    { id: 'm3', linkID: 'serverStore', sequenceNumber: '1.1', content: 'Save session' }
  ]
};
</script>
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
<template>
  <div id="app">
    <ejs-diagram id="diagram" width="100%" height="500px" :umlCommunicationDiagramModel='model'/>
  </div>
</template>

<script>
import { DiagramComponent, UmlCommunicationMessageDirection, UmlCommunicationMessageType } from "@syncfusion/ej2-vue-diagrams";

const model = {
  // Distance in pixels between a link and its direction arrows
  baseDistance: 8,
  participants: [
    {
      id: 'client', content: 'Client', offsetX: 150, offsetY: 150, width: 140, height: 50,
      // Fill and stroke of the participant
      style: { fill: '#E3F2FD', strokeColor: '#1976D2', strokeWidth: 2 }
    },
    {
      id: 'server', content: 'Server', offsetX: 600, offsetY: 150, width: 140, height: 50,
      style: { fill: '#E8F5E9', strokeColor: '#388E3C', strokeWidth: 2 }
    },
    { id: 'store', content: 'Store', offsetX: 600, offsetY: 380, width: 140, height: 50 }
  ],
  links: [
    {
      id: 'clientServer', sourceID: 'client', targetID: 'server',
      style: { strokeColor: '#1976D2', strokeWidth: 3 }, // Stroke of the link
      arrowStyle: { color: '#1976D2', fontSize: 28 } // Text style of the direction arrows
    },
    // The routing type of the link
    { id: 'serverStore', sourceID: 'server', targetID: 'store', type: 'Orthogonal' }
  ],
  messages: [
    {
      id: 'm1', linkID: 'clientServer', sequenceNumber: '1', content: 'Login',
      style: { color: '#1976D2', bold: true, fontSize: 14 } // Text style of the message
    },
    {
      id: 'm2', linkID: 'clientServer', sequenceNumber: '2', content: 'Token',
      direction: UmlCommunicationMessageDirection.TargetToSource,
      type: UmlCommunicationMessageType.Reply,
      style: { color: '#388E3C', fontFamily: 'Georgia' }
    },
    { id: 'm3', linkID: 'serverStore', sequenceNumber: '1.1', content: 'Save session' }
  ]
};

export default {
  name: "App",
  components: { "ejs-diagram": DiagramComponent },
  data() {
    return {
      model: model
    }
  }
};
</script>
{% endhighlight %}
{% endtabs %}

## Validation

The diagram validates the model when it renders and when a runtime method is called. Items that cannot be rendered are skipped, and the problems found are collected in the `validationMessages` property of the model, where each entry names the `id` of the item.

```javascript
// Read the messages of the last validation. diagramRef is the template reference of ejs-diagram
console.log(diagramRef.value.ej2Instances.umlCommunicationDiagramModel.validationMessages);
```

## See also

* [UML Sequence Diagram](./umlsequencediagram)
