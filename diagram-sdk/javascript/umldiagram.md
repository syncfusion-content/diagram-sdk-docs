---
layout: post
title: UML Diagram Shapes in JavaScript Diagram | Syncfusion®
description: Model class, interface, enumeration, and relationship shapes in the Syncfusion® JavaScript Diagram for UML class diagrams.
platform: diagram-sdk
control: Umldiagram 
documentation: ug
domainurl: https://help.syncfusion.com/diagram-sdk
---

# UML Diagram Shapes in JavaScript Diagram

## UML Class Diagram

A class diagram visually depicts the static structure of an application and is extensively used in modeling object-oriented systems. It holds a unique position among UML diagrams, as it directly aligns with object-oriented languages. The diagram also facilitates the automatic generation of class diagram shapes based on business logic, streamlining the translation from conceptual models to practical implementation.

## UML Class Diagram Shapes

The UML class diagram shapes are explained as follows.

### Class

A class defines a group of objects that share common specifications, features, constraints, and semantics. To create a class object, the classifier should be defined using the [class](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlClassifierShapeModel#class) notation. This notation serves as a foundational element in object-oriented programming, encapsulating the Essential<sup style="font-size:70%">&reg;</sup> characteristics and behaviors that objects belonging to the class will exhibit. 

Also, define the [`name`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlClassModel#name), [`attributes`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlClassModel#attributes), and [`methods`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlClassModel#methods) of the class using the class property of node.

The attribute’s [`name`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlClassAttributeModel#name), [`type`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlClassAttributeModel#type), and [`scope`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlClassAttributeModel#scope) properties allow you to define the name, data type, and visibility of the attribute.

The method’s [`name`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlClassMethodModel#name), [`parameters`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlClassMethodModel#parameters), [`type`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlClassMethodModel#type), and [`scope`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlClassMethodModel#scope) properties allow you to define the name, parameter, return type, and visibility of the methods.

The method [`parameters`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/methodArgumentsModel) property allow you to define the name,type and style of the parameter.

The following code example illustrates how to create a class.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/javascript/umldiagramshapes-cs1" %}

### Interface

An [interface](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlClassifierShapeModel#interface) is a specific type of classifier that signifies a declaration of a cohesive set of public features and obligations. When creating an interface, you define the classifier property using the interface notation. This foundational concept in object-oriented programming outlines a contract for classes to adhere to, specifying the required methods and behaviors without delving into the implementation details.

Additionally, you can define the [`name`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlInterfaceModel#name), [`attributes`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlInterfaceModel#attributes), and [`methods`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlInterfaceModel#methods) of the interface using the interface property of the node. 

The attributes' name, type, and scope properties allow you to specify the name, data type, and visibility of each attribute.

Similarly, the methods' name, parameters, type, and scope properties enable you to define the name, parameters, return type, and visibility of the methods.

The parameters object within methods allows you to specify the name and type of each parameter.

The following code example illustrates how to create an interface:

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs2/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/javascript/umldiagramshapes-cs2" %}

### Enumeration

To establish an enumeration, designate the classifier property of the node as [enumeration](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlClassifierShapeModel#enumeration). Additionally, define the [`name`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlEnumerationModel#name) and enumerate the [`members`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlEnumerationMemberModel) of the enumeration using the appropriate enumeration property of the node. This process encapsulates a set of distinct values within the enumeration, allowing for a clear representation of specific and named constants within a system.

You can set a name for the enumeration members collection using the [`name`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlEnumerationMemberModel#name) property of the members collection.

The following code example illustrates how to create an enumeration.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs3/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/javascript/umldiagramshapes-cs3" %}


## UML Class Relationships

A class may be involved in one or more relationships with other classes. A relationship can be one of the following types:


| Shape       | Image                                |
| ----------- | ------------------------------------ |
| Association | ![Association](images/Association.png) |
| Aggregation | ![Aggregation](images/Aggregation.png)  |
| Composition | ![Composition](images/Composition.png) |
| Inheritance | ![Dependency](images/Dependency.png)  |
| Dependency  | ![Inheritance](images/Inheritance.png)  |

### Association

`Association` is basically a set of links that connects elements of a UML model. The type of association is as follows.

    1. Directional
    2. BiDirectional

The association property allows you to define the type of association. The default value of association is `“Directional”`. The following code example illustrates how to create an association.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs4/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs4/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/javascript/umldiagramshapes-cs4" %}

### Aggregation

`Aggregation` is a binary association between a property and one or more composite objects that group together a set of instances. Aggregation is decorated with a hollow diamond. To create an aggregation shape, define the [`relationship`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/relationShipModel#relationship) of connector shape as “Aggregation”.

The following code example illustrates how to create an aggregation.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs5/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs5/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/javascript/umldiagramshapes-cs5" %}

### Composition

Composition is a strong form of `aggregation`. The composition is decorated with a black diamond. To create a composition shape, define the [`relationship`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/relationShipModel#relationship) property of the connector shape as "Composition".

The following code example illustrates how to create a composition.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs6/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs6/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/javascript/umldiagramshapes-cs6" %}

### Inheritance

Inheritance is also called a “generalization”. Inheritance is a binary taxonomic directed relationship between a more general classifier (superclass) and a more specific classifier (subclass). Inheritance is shown as a line with a hollow triangle.

To create an inheritance, define the [`relationship`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/relationShipModel#relationship) as “inheritance”.

The following code example illustrates how to create an inheritance.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs8/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs8/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/javascript/umldiagramshapes-cs8" %}

### Dependency

Dependency is a directed relationship, which is used to show that some UML elements need or depend on other model elements for specifications. Dependency is shown as a dashed line with an opened arrow. To create a dependency, define the [`relationship`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/relationShipModel#relationship) property of the connector shape as “dependency”.

The following code example illustrates how to create a dependency.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs7/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs7/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/javascript/umldiagramshapes-cs7" %}

### Multiplicity

Multiplicity is a definition of an inclusive interval of non-negative integers to specify the allowable number of instances of a described element. The type of multiplicity are as follows.

    1. OneToOne
    2. ManyToOne
    3. OneToMany
    4. ManyToMany

By default the multiplicity will be considered as “OneToOne”.

The multiplicity property in UML allows you to specify large number of elements or some collection of elements.

The shape multiplicity’s [`source`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/classifierMultiplicityModel#source) property is used to set the source label to the connector and the [`target`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/classifierMultiplicityModel#target) property is used to set the target label to the connector.

To set an optionality or cardinality for the connector source label, use the [`optional`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/multiplicityLabelModel#optional) property.

The [`lowerBounds`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/multiplicityLabelModel#lowerBounds) and [`upperBounds`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/multiplicityLabelModel#upperBounds) could be natural constants or constant expressions evaluated to a natural (non negative) number. The upper bound could also be specified as an asterisk ‘\*’ which denotes an unlimited number of elements. The upper bound should be greater than or equal to the lower bound.

The following code example illustrates how to customize the multiplicity.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs9/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs9/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/javascript/umldiagramshapes-cs9" %}

## How to add UML child at runtime

In UML nodes, child elements such as members, methods and attributes can be added either programmatically or interactively.

### Adding UML child through code

The [addChildToUmlNode](https://ej2.syncfusion.com/javascript/documentation/api/diagram/index-default#addchildtoumlnode) method is employed for dynamically adding a child to the UML node during runtime, providing flexibility in modifying the diagram structure programmatically.

The following code example illustrates how to add members, methods and attributes to UML node at rumtime.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-addDynamic/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-addDynamic/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/javascript/umldiagramshapes-addDynamic" %}

### Adding UML child through user interaction

To include a child, select a node, move the mouse outside it, and position the pointer near the right side edge of the shape. A highlighter emerges between the two child elements. Click the highlighter to add a child type to the chosen UML node seamlessly. The following gif illustrates how to add a Child through user interaction.

![UML child](images/UMLChild.gif)

## Adding UML Nodes in Symbol palette

UML built-in shapes are easily rendered in a symbol palette. The [`symbols`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/paletteModel#symbols) property of [`palettes`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/paletteModel) is used to define UML symbols with the necessary classes and methods. This feature allows you to add a collection of predefined UML symbols to the palette, making your UML diagramming application more versatile.

The following code example showcases the rendering of UML built-in shapes in a symbol palette

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs12/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs12/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/javascript/umldiagramshapes-cs12" %}

## Editing in UML nodes

You can edit the name, attributes, and methods of the class diagram shapes just double clicking, similar to editing a node annotation.

The following image illustrates how the text editor looks in an edit mode.

![Editing Class Diagram](images/ClassEdit.png)

## Reordering members in UML class diagram nodes

You can change the order of the attributes, methods, and enumeration members of a UML Class, Interface, or Enumeration node at runtime by dragging and dropping them. 

* Click a member to select it, and then drag it over another member of the same compartment. A highlighter line shows where the member will be dropped.
* Release the pointer to move the member to that position. Separator lines move together with the member they belong to.
* A member can be reordered only within its own compartment. Dropping an attribute on a method, or on another node, is ignored and the order remains unchanged.
* Each reorder is stored in the diagram history as a single entry, so it can be reverted and restored using undo (`Ctrl+Z`) and redo (`Ctrl+Y`). The history entry uses the cause `UmlChildPositionChanged` in the [`historyChange`](https://ej2.syncfusion.com/javascript/documentation/api/diagram#historychange) event.
* The new order is saved with the diagram and restored when it is loaded using [`saveDiagram`](https://ej2.syncfusion.com/javascript/documentation/api/diagram#savediagram) and [`loadDiagram`](https://ej2.syncfusion.com/javascript/documentation/api/diagram#loaddiagram).

No additional property is required. The following code example shows a Class and an Interface node whose members can be reordered by dragging and dropping.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-reorder-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-reorder-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/javascript/umldiagramshapes-reorder-cs1" %}

## UML Activity diagram

An Activity diagram functions as a visual flowchart, illustrating the progression from one activity to the next within a system. Each activity corresponds to a system operation, providing a clear depiction of the sequential flow in a dynamic process.

The purpose of an activity diagram can be described as follows.

    1. Draw the activity flow of a system.

    2. Describe the sequence from one activity to another.

    3. Describe the parallel, branched, and concurrent flow of the system.

### UML Activity diagram Shapes

To create a UmlActivity, define the [`type`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlActivityShapeModel#type) as "UmlActivity" and set the list of built-in shapes in the [`shape`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/umlActivityShapeModel#shape) property as demonstrated below.

| Shape          | Image                                    |
| -------------- | ---------------------------------------- |
| Action         | ![Action](images/Action.png)          |
| Decision       | ![Decision](images/Decision.png)         |
| MergeNode      | ![MergeNode](images/MergeNode.png)       |
| InitialNode    | ![InitialNode](images/InitialNode.png)       |
| FinalNode      | ![FinalNode](images/FinalNode.png)      |
| ForkNode       | ![ForkNode](images/ForkNode.png)       |
| JoinNode       | ![JoinNode](images/JoinNode.png)       |
| TimeEvent      | ![TimeEvent](images/TimeEvent.png)      |
| AcceptingEvent | ![AcceptingEvent](images/AcceptingEvent.png) |
| SendSignal     | ![SendSignal](images/SendSignal.png)     |
| ReceiveSignal  | ![ReceiveSignal](images/ReceiveSignal.png)  |
| StructuredNode | ![StructuredNode](images/StructuredNode.png) |
| Note           | ![Note](images/Note.png)           |

The following code illustrates how to create a UmlActivity shapes.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs10/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs10/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/javascript/umldiagramshapes-cs10" %}

### UML Activity connector

To establish a UML Activity connector, specify the [`type`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/relationShipModel#type) of connector shape as "UmlActivity" and define the flow as either "Exception," "Control," or "Object." This configuration delineates the nature of the connection, allowing for a precise representation of the interaction within the activity diagram.

The following code illustrates how to create a UmlActivity connector.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs11/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/diagram-sdk/javascript/umldiagramshapes-cs11/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/javascript/umldiagramshapes-cs11" %}