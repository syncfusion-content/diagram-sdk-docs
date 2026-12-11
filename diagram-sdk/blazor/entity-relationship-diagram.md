---
layout: post
title: Entity Relationship Diagram in Blazor Diagram Component | Syncfusion®
description: Create entities with fields, keys, constraints, and relationships in the Blazor Diagram component.
platform: diagram-sdk
control: Blazor Diagram Component
documentation: ug
---

# Entity Relationship Diagram in Blazor Diagram Component

An Entity Relationship (ER) diagram visually represents database entities, their fields, and the relationships between them. The Blazor Diagram component provides built-in support for designing and editing ER diagrams using entities, fields, and Crow's Foot relationship notation. The [SfDiagramComponent](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.SfDiagramComponent.html) in the Syncfusion<sup style="font-size:70%">&reg;</sup> Blazor suite draws ER diagrams.

The component supports drawing, editing, selecting, and reordering entities, fields, and relationships.

>**Note:** ER diagrams are visual modeling elements only. The component does not generate database schemas, execute SQL, or connect to databases.

![Entity Relationship Diagram in Blazor Diagram](/images/ERDiagram.webp)

## ER diagram elements

An ER diagram is built using the following main elements:

* **Entities** - Represent database tables, such as Customer, Order, or Product.
* **Fields** - Represent columns or attributes inside an entity, such as CustomerID, Name, or Email.
* **Relationships** - Represent how one entity is associated with another entity.

### ER diagram object model

The following classes define the ER diagram object model:

| Class | Description |
|---|---|
| `ERShape` | Represents an entity. |
| `ERHeader` | Defines the entity header. |
| `ERField` | Defines a field row. |
| `ERConnectorShape` | Defines a relationship. |
| `ERMultiplicity` | Defines the relationship cardinality. |

## Create an entity

An entity is built from three parts: the header, the fields, and the node that holds them.

- The `ERHeader` holds the entity name. Set the name with `Header.Annotation.Content`. Use `Header.Height` (default **30**) to change the header height, and `Header.Style` to change its fill and stroke.
- Each `ERField` is one row. Fields are kept in the `Fields` collection of the `ERShape`, in display order.
- The [Node](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.Node.html) defines the entity position and identifier. Relationships reference entities through their node IDs.

### Field properties

#### Identity

| Property | Description |
|---|---|
| `ID` | The field identifier. It must be unique within the entity. If it is empty, the component generates one when the field is added or loaded. |

#### Data

| Property | Description |
|---|---|
| `Name` | The field name. It is shown as plain text. |
| `DataType` | The data type, such as `INT`. It is shown as plain text and is not validated. |

#### Keys

| Property | Description |
|---|---|
| `IsPrimaryKey` | When **true**, the key cell displays `PK`. |
| `IsForeignKey` | When **true**, the key cell displays `FK`. |

#### Constraints

| Property | Description |
|---|---|
| `Constraints` | An `ERFieldConstraints` value. `NotNull` displays `NN`, and `Unique` displays `UQ`. The default value is `None`. |

#### Appearance

| Property | Description |
|---|---|
| `Height` | The row height in pixels. The default value is **25**. A value that is zero, negative, or not finite is rendered as `25`. |
| `Style` | A `ShapeStyle` that controls the appearance of the row. |
| `TextStyle` | A `TextStyle` that controls the row text, such as its color, font size, and bold formatting. |

### Entity layout

- The entity height is calculated from the header height and the height of all field rows. The header is **30 px** by default. Any value set on `Node.Height` is ignored.
- The entity width is automatically calculated from its content. During rendering, the calculated width takes precedence over values assigned through `Node.Width`.
- Entity nodes can be resized only from their left and right edges. Vertical resizing is not supported.

### Create an entity in code

The following example creates a `Customer` entity with three fields. The `CustomerID` field is a primary key, and it has the `NN` constraint.

```cshtml
@using Syncfusion.Blazor.Diagram

<SfDiagramComponent @ref="diagram" Height="600px" Width="100%" Nodes="@nodes">
</SfDiagramComponent>

@code {
    private SfDiagramComponent? diagram;
    private DiagramObjectCollection<Node> nodes = new DiagramObjectCollection<Node>();

    protected override void OnInitialized()
    {
        nodes.Add(new Node()
        {
            ID = "Customer",
            OffsetX = 250,
            OffsetY = 200,
            Shape = new ERShape()
            {
                Header = new ERHeader()
                {
                    Annotation = new ShapeAnnotation() { Content = "Customer" }
                },
                Fields = new DiagramObjectCollection<ERField>()
                {
                    new ERField()
                    {
                        ID = "customerId",
                        Name = "CustomerID",
                        DataType = "INT",
                        IsPrimaryKey = true,
                        Constraints = ERFieldConstraints.NotNull
                    },
                    new ERField()
                    {
                        ID = "email",
                        Name = "Email",
                        DataType = "VARCHAR(255)",
                        Constraints = ERFieldConstraints.NotNull | ERFieldConstraints.Unique
                    },
                    new ERField()
                    {
                        ID = "name",
                        Name = "Name",
                        DataType = "VARCHAR(100)"
                    }
                }
            }
        });
    }
}
```

## Create relationships

A relationship is a [Connector](https://help.syncfusion.com/diagram-sdk/blazor/connectors/connectors) with an `ERConnectorShape`. Set `SourceID` and `TargetID` to the IDs of the two entities. Set the `RelationshipType` and the `Multiplicity` at each end on the shape.

| Property | Description |
|---|---|
| `RelationshipType` | The kind of relationship, as an `ERRelationshipType`. `ERRelationshipType.NonIdentifying` (the default) draws a dashed line. `ERRelationshipType.Identifying` draws a solid line. |
| `Multiplicity` | An `ERMultiplicity` that sets the symbol at each end. Its `Source` property sets the symbol at the source end, and its `Target` property sets the symbol at the target end. |

Each end is an `ERMultiplicityType`. The symbols use Crow's Foot notation. The two ends are independent, so any value can be used with any other value. The default type is `ERMultiplicityType.One`.

| Type | Meaning |
|---|---|
| `One` | Single instance |
| `OneAndOnlyOne` | Exactly one |
| `Many` | Multiple instances |
| `ZeroOrOne` | Optional single |
| `OneOrMany` | Required multiple |
| `ZeroOrMany` | Optional multiple |

An `ERConnectorShape` replaces the source and target decorators of the connector. Set `Connector.Type` to choose the route, such as `ConnectorSegmentType.Orthogonal`.

The following example creates a non-identifying relationship between Customer and Order, where a customer can have zero or more orders, and each order belongs to exactly one customer.

```cshtml
@using Syncfusion.Blazor.Diagram

<SfDiagramComponent Height="600px" Width="100%" Nodes="@nodes" Connectors="@connectors">
</SfDiagramComponent>

@code {
    private DiagramObjectCollection<Node> nodes = new DiagramObjectCollection<Node>();
    private DiagramObjectCollection<Connector> connectors = new DiagramObjectCollection<Connector>();

    protected override void OnInitialized()
    {
        nodes.Add(new Node()
        {
            ID = "Customer",
            OffsetX = 200,
            OffsetY = 200,
            Width = 240,
            Shape = new ERShape()
            {
                Header = new ERHeader() { Annotation = new ShapeAnnotation() { Content = "Customer" } },
                Fields = new DiagramObjectCollection<ERField>()
                {
                    new ERField() { ID = "customerId", Name = "CustomerID", DataType = "INT", IsPrimaryKey = true }
                }
            }
        });

        nodes.Add(new Node()
        {
            ID = "Order",
            OffsetX = 600,
            OffsetY = 350,
            Width = 240,
            Shape = new ERShape()
            {
                Header = new ERHeader() { Annotation = new ShapeAnnotation() { Content = "Order" } },
                Fields = new DiagramObjectCollection<ERField>()
                {
                    new ERField() { ID = "orderId", Name = "OrderID", DataType = "INT", IsPrimaryKey = true },
                    new ERField() { ID = "customerRef", Name = "CustomerID", DataType = "INT", IsForeignKey = true }
                }
            }
        });

        connectors.Add(new Connector()
        {
            ID = "customerOrder",
            SourceID = "Customer",
            TargetID = "Order",
            Type = ConnectorSegmentType.Orthogonal,
            Shape = new ERConnectorShape()
            {
                RelationshipType = ERRelationshipType.NonIdentifying,
                Multiplicity = new ERMultiplicity()
                {
                    Source = ERMultiplicityType.One,
                    Target = ERMultiplicityType.ZeroOrMany
                }
            }
        });
    }
}
```

You can update the relationship type or multiplicity at runtime by modifying the corresponding properties of the ERConnectorShape.

```csharp
ERConnectorShape relation = (ERConnectorShape)connectors[0].Shape;
relation.RelationshipType = ERRelationshipType.Identifying;
relation.Multiplicity.Target = ERMultiplicityType.OneOrMany;
```

## Edit an entity

Users can edit the text of an entity in place. Double-click a cell to open an editor over that cell. The editable cells are:

- The header (entity name).
- The key, name, data type, and constraints cells of each field.
- Empty field cells within an entity.

Press Enter, or move the focus out of the editor, to save the text. Press Escape to cancel.

To change a field in code, set its properties. The entity is redrawn and one undo step is recorded:

```csharp
ERShape shape = (ERShape)nodes[0].Shape;
ERField field = shape.Fields[1];
field.Name = "FullName";
field.IsForeignKey = true;
```

## Customize entity appearance

ER entities support the same `Style` and `TextStyle` customization options used throughout the Diagram component. You can apply styles at the entity, header, and field levels to control colors, borders, fonts, and text formatting.

| Part | Property |
|--------|----------|
| Entity outline and fill | `Node.Style` (`Fill`, `StrokeColor`, `StrokeWidth`) |
| Header background | `Header.Style.Fill` |
| Header border | `Header.Style.StrokeColor`, `StrokeWidth` | 
| Header text | `Header.Annotation.Style` (`TextStyle`) |
| Field row background | `Field.Style.Fill` |
| Field row border | `Field.Style.StrokeColor`, `StrokeWidth` |
| Field text (name, type, key indicator, constraints) | `Field.TextStyle` (`Color`, `FontSize`, `FontFamily`, `Bold`) |

The following example shows how to customize entity appearance:

```cshtml
@using Syncfusion.Blazor.Diagram

<SfDiagramComponent Height="500px" Width="100%" Nodes="@nodes">
</SfDiagramComponent>

@code {
    private DiagramObjectCollection<Node> nodes = new();

    protected override void OnInitialized()
    {
        nodes.Add(new Node()
        {
            ID = "Customer",
            OffsetX = 250,
            OffsetY = 200,
            Width = 240,
            Style = new ShapeStyle()
            {
                Fill = "#FFFFFF",
                StrokeColor = "#1F2937",
                StrokeWidth = 2
            },
            Shape = new ERShape()
            {
                Header = new ERHeader()
                {
                    Annotation = new ShapeAnnotation()
                    {
                        Content = "Customer",
                        Style = new TextStyle()
                        {
                            Color = "#FFFFFF",
                            FontSize = 14,
                            FontFamily = "Arial",
                            Bold = true
                        }
                    },
                    Style = new ShapeStyle()
                    {
                        Fill = "#1D4ED8",
                        StrokeColor = "#1F2937"
                    }
                },
                Fields = new DiagramObjectCollection<ERField>()
                {
                    new ERField()
                    {
                        ID = "customerId",
                        Name = "CustomerID",
                        DataType = "INT",
                        IsPrimaryKey = true,
                        Constraints = ERFieldConstraints.NotNull,
                        Style = new ShapeStyle()
                        {
                            Fill = "#EFF6FF"
                        },
                        TextStyle = new TextStyle()
                        {
                            Color = "#1E3A8A",
                            FontSize = 12
                        }
                    },
                    new ERField()
                    {
                        ID = "name",
                        Name = "Name",
                        DataType = "VARCHAR(100)",
                        Style = new ShapeStyle()
                        {
                            Fill = "#FFFFFF"
                        }
                    }
                }
            }
        });
    }
}
```

## Select entities and fields

- Click the entity header to select the entire entity.
- Click a field row to select that specific field.

## Reorder fields

Users can change the order of fields by dragging a field row or by using the `Move` method.

### Drag a field row

1. Select the field row.
2. Press a field row and move the pointer.
3. A line shows where the row will be dropped.
4. Release the pointer to move the field there.

### Reorder fields programmatically

Use the `Move` method to move a field from its current index to a new index.

The following example moves the last field of the CustomerShape entity to the first position:

```csharp
private void MoveLastFieldToTop()
{
    if (diagram.Nodes[0] is Node { Shape: ERShape shape })
    {
        shape.Fields.Move(shape.Fields.Count - 1, 0);
    }
}
```

## Add, insert, remove, and move fields

Change the fields with the collection methods of `DiagramObjectCollection<ERField>`:

- `Add` and `Insert` add a field.
- `Remove` and `RemoveAt` delete a field.
- `Move` changes the position of a field.

The entity layout is automatically updated after each change,while its relationships remain connected.

## Collection change events

The [CollectionChanging](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.SfDiagramComponent.html#Syncfusion_Blazor_Diagram_SfDiagramComponent_CollectionChanging) event occurs before an item is added to or removed from a `ERShape` node collection. Use this event to validate or customize the item before the change is applied. Set `args.Cancel` to **true** to cancel the change.

The [CollectionChanged](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.SfDiagramComponent.html#Syncfusion_Blazor_Diagram_SfDiagramComponent_CollectionChanged) event occurs after the collection has been updated.

```csharp
private void OnChanging(CollectionChangingEventArgs args)
{
    if (args.Element is Node { Shape: ERShape shape })
    {
        shape.Fields[shape.Fields.Count - 1].TextStyle = new TextStyle() { Color = "red", Bold = true };
    }
}

private void OnCollectionChanged(CollectionChangedEventArgs args)
{
    if (args.Element is Node { Shape: ERShape shape})
    {
        Console.WriteLine($"Collection action: {args.Action}, Field count: {shape.Fields.Count}");
    }
}
```

## Add entities from a symbol palette

A symbol palette can hold entity and relationship symbols. Drag a symbol onto the diagram to create a copy. The copy gets a new ID and its own fields. Changing the copy does not change the symbol in the palette. See the [symbol palette](./symbol-palette/symbol-palette.md) documentation for how to set up a palette.

## Limitations

- The component does not create database tables, SQL, or schemas, and it does not reverse engineer a database.
- The foreign key flag is descriptive. It does not create a relationship.
- A data type is free text. The component does not check it.
- An entity cannot be rotated.
- An entity height cannot be set. The height comes from the header and the field rows.
- An entity can be resized only from its left and right edges.
