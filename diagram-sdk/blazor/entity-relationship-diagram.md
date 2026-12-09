---
layout: post
title: Entity Relationship Diagram in Blazor Diagram Component | Syncfusion®
description: Draw entities with fields, keys and constraints, and connect them with Crow's Foot relationships in the Blazor Diagram Component.
platform: diagram-sdk
control: Blazor Diagram Component
documentation: ug
---

# Entity Relationship Diagram in Blazor Diagram Component

An Entity Relationship (ER) diagram is a visual representation of a database structure. It displays entities (such as tables), their attributes (such as columns), and the relationships between those entities. The [SfDiagramComponent](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.SfDiagramComponent.html) in the Syncfusion<sup style="font-size:70%">&reg;</sup> Blazor suite draws ER diagrams.

The component supports drawing, editing, selecting, and reordering entities, fields, and relationships. It does not generate SQL or database schemas, read a database, or connect to one. The `DataType` of a field is plain text, such as `INT` or `VARCHAR(100)`. No database checks it.

## ER diagram elements

An ER diagram is built using the following main elements:

* **Entities** - Represent database tables or objects, such as Customer, Order, or Product.
* **Fields** - Represent columns or attributes inside an entity, such as CustomerID, Name, or Email.
* **Relationships** - Represent how one entity is associated with another entity.

## Create an entity

An entity is built from three parts: the header, the fields, and the node that holds them.

- The `ERHeader` holds the entity name. Set the name with `Header.Annotation.Content`. Use `Header.Height` (default **30**) to change the header height, and `Header.Style` to change its fill and stroke.
- Each `ERField` is one row. Fields are kept in the `Fields` collection of the `ERShape`, in display order.
- The [Node](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.Node.html) sets the position and the width. Its [ID](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.NodeBase.html#Syncfusion_Blazor_Diagram_NodeBase_ID) is the entity ID that relationships refer to.

### Field properties

| Property | Description |
|---|---|
| `ID` | The field identifier. It must be unique within the entity. If it is empty, the component generates one when the field is added or loaded. |
| `Name` | The field name. It is shown as plain text. |
| `DataType` | The data type, such as `INT`. It is shown as plain text and is not checked. |
| `IsPrimaryKey` | When **true**, the key cell shows `PK`. |
| `IsForeignKey` | When **true**, the key cell shows `FK`. |
| `Constraints` | An `ERFieldConstraints` value. `NotNull` shows `NN`, and `Unique` shows `UQ`. The default is `None`. |
| `Height` | The height of the row in pixels. The default is **25**. A value that is zero, negative, or not a finite number is drawn as `25`. |
| `Style` | A `ShapeStyle` for the row. |
| `TextStyle` | A `TextStyle` for the text of the row, such as its color, font size, or bold setting. |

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

### Entity layout

- The entity height is calculated from the header height and the height of all field rows. The header is **30 px** by default. Any value set on `Node.Height` is ignored.
- The entity width is calculated from the content. ny value set on `Node.Width` is ignored.
- Entity nodes can be resized only from their left and right edges. Vertical resizing is not supported.

### Key and constraint indicators

The key cell and the constraints cell show short text. The table below lists each indicator.

| Field state | Key cell | Constraints cell |
|---|---|---|
| Primary key only | `PK` | |
| Foreign key only | `FK` | |
| Primary key and foreign key | `PK, FK` | |
| Not null | | `NN` |
| Unique | | `UQ` |
| Not null and unique | | `NN, UQ` |

## Add, insert, remove, and move fields

Change the fields with the collection methods of `DiagramObjectCollection<ERField>`:

- `Add` and `Insert` add a field.
- `Remove` and `RemoveAt` delete a field.
- `Move` changes the position of a field.

The diagram measures and redraws the entity after each change. The relationships of the entity stay attached.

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

### Complete sample

The sample below wires both events to [SfDiagramComponent](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.SfDiagramComponent.html). It adds, removes, and moves fields. Watch the log: `CollectionChanging` runs before each change, and `CollectionChanged` runs after it.

```cshtml
@using Syncfusion.Blazor.Diagram

<button class="e-btn" @onclick="AddField">Add field</button>
<button class="e-btn" @onclick="RemoveLastField">Remove last field</button>
<button class="e-btn" @onclick="MoveLastFieldToTop">Move last field to top</button>
<p>Last event: @log</p>

<SfDiagramComponent @ref="diagram" Height="560px" Width="100%" Nodes="@nodes"
                    CollectionChanging="OnChanging" CollectionChanged="OnChanged">
</SfDiagramComponent>

@code {
    private SfDiagramComponent? diagram;
    private DiagramObjectCollection<Node> nodes = new DiagramObjectCollection<Node>();
    private string log = "none";
    private int counter = 1;

    protected override void OnInitialized()
    {
        nodes.Add(new Node()
        {
            ID = "Customer",
            OffsetX = 250,
            OffsetY = 200,
            Width = 240,
            Shape = new ERShape()
            {
                Header = new ERHeader() { Annotation = new ShapeAnnotation() { Content = "Customer" } },
                Fields = new DiagramObjectCollection<ERField>()
                {
                    new ERField() { ID = "customerId", Name = "CustomerID", DataType = "INT", IsPrimaryKey = true },
                    new ERField() { ID = "name", Name = "Name", DataType = "VARCHAR(100)" }
                }
            }
        });
    }

    private ERShape? CustomerShape => nodes.FirstOrDefault(n => n.ID == "Customer")?.Shape as ERShape;

    private void AddField()
    {
        CustomerShape?.Fields.Add(new ERField() { Name = "Field" + counter++, DataType = "TEXT" });
    }

    private void RemoveLastField()
    {
        if (CustomerShape is { Fields.Count: > 0 } shape) shape.Fields.RemoveAt(shape.Fields.Count - 1);
    }

    private void MoveLastFieldToTop()
    {
        if (CustomerShape is { Fields.Count: > 1 } shape) shape.Fields.Move(shape.Fields.Count - 1, 0);
    }

    private void OnChanging(CollectionChangingEventArgs args)
    {
        if (args.Element is Node { Shape: ERShape shape } && shape.Fields.Count > 0)
        {
            // The latest field is the last item of Fields. For an Add, it is the new field.
            ERField latest = shape.Fields[shape.Fields.Count - 1];
            latest.TextStyle = new TextStyle() { Color = "red", Bold = true };
        }
    }

    private void OnChanged(CollectionChangedEventArgs args)
    {
        if (args.Element is Node { Shape: ERShape shape })
        {
            log = $"CollectionChanged: {args.Action} ({shape.Fields.Count} fields)";
        }
    }
}
```

## Edit an entity

Users can edit the text of an entity in place. Double-click a cell to open an editor over that cell. The editable cells are:

- The header (entity name).
- The key, name, data type, and constraints cells of each field.
- The empty cell of an entity.

Press Enter, or move the focus out of the editor, to save the text. Press Escape to cancel.

To change a field in code, set its properties. The entity is redrawn and one undo step is recorded:

```csharp
ERShape shape = (ERShape)nodes[0].Shape;
ERField field = shape.Fields[1];
field.Name = "FullName";
field.IsForeignKey = true;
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
## Create relationships

A relationship is a [Connector](https://help.syncfusion.com/diagram-sdk/blazor/connectors/connectors) with an `ERConnectorShape`. Set `SourceID` and `TargetID` to the IDs of the two entities. Set the `RelationshipType` and the `Multiplicity` at each end on the shape.

| Property | Description |
|---|---|
| `RelationshipType` | The kind of relationship, as an `ERRelationshipType`. `ERRelationshipType.NonIdentifying` (the default) draws a dashed line. `ERRelationshipType.Identifying` draws a solid line. |
| `Multiplicity` | An `ERMultiplicity` that sets the symbol at each end. Its `Source` property sets the symbol at the source end, and its `Target` property sets the symbol at the target end. |

Each end is an `ERMultiplicityType`. The symbols use Crow's Foot notation. The two ends are independent, so any value can be used with any other value. The default type is `ERMultiplicityType.One`.

| Type | Meaning | Example | Images |
|---|---|---|---|
| `One` | A single participation marker | A customer has one primary account | ![one](/images/one.webp) |
| `OneAndOnlyOne` | Mandatory, exactly one | A user has exactly one profile | ![OneAndOnlyOne](/images/one-and-only-one.webp) |
| `Many` | Multiple instances | A customer has many orders | ![Many](/images/Many.webp) |
| `ZeroOrOne` | Optional, at most one | An employee has zero or one badge | ![ZeroOrOne](/images/zero-or-one.webp) |
| `OneOrMany` | Mandatory, one or more | A department has one or more employees | ![OneOrMany](/images/one-or-many.webp) |
| `ZeroOrMany` | Optional, any number | A customer has zero or more wish-list items | ![ZeroOrMany](/images/zero-or-many.webp) |

An `ERConnectorShape` replaces the source and target decorators of the connector. Set `Connector.Type` to choose the route, such as `ConnectorSegmentType.Orthogonal`.

The following example connects `Customer` and `Order`. A customer has zero or more orders, and each order has exactly one customer. The `Source` end is the `Customer` entity, so it uses `ERMultiplicityType.One` and the `Target` end is the `Order` entity, so it uses `ERMultiplicityType.ZeroOrMany`.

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

Change the kind or a multiplicity by setting the property on the shape. The relationship is redrawn in place:

```csharp
ERConnectorShape relation = (ERConnectorShape)connectors[0].Shape;
relation.RelationshipType = ERRelationshipType.Identifying;
relation.Multiplicity.Target = ERMultiplicityType.OneOrMany;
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
