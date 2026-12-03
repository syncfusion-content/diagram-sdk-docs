---
layout: post
title: Entity Relationship Diagram in Blazor Diagram Component | Syncfusion®
description: Draw entities with fields, keys and constraints, and connect them with Crow's Foot relationships in the Blazor Diagram Component.
platform: diagram-sdk
control: Blazor Diagram Component
documentation: ug
---

# Entity Relationship Diagram in Blazor Diagram Component

An entity relationship (ER) diagram shows the tables of a database, their columns, and how the tables relate to each other. The [SfDiagramComponent](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.SfDiagramComponent.html) in the Syncfusion<sup style="font-size:70%">&reg;</sup> Blazor suite draws ER diagrams with Crow's Foot notation. The component draws the model it receives. It does not check that the model is a correct database design.

ER support covers drawing, editing, selecting and reordering entities, fields and relationships. The component does not generate SQL or database schemas, read a database, or connect to one. The `DataType` of a field is plain text, such as `INT` or `VARCHAR(100)`, and no database checks it.

## ER Elements

An ER diagram uses two kinds of elements.

- **Entity**: a table. An entity is a `Node` whose `Shape` is an [ErShape](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.ErShape.html). It has a header with the entity name and one row for each field.
- **Relationship**: a link between two entities. A relationship is a `Connector` whose `Shape` is an [ErConnectorShape](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.ErConnectorShape.html). It has a source entity, a target entity, a kind, and a multiplicity at each end.

## Create an Entity

An entity is built from three parts: the header, the fields, and the node that holds them.

- The [ErHeader](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.ErHeader.html) holds the entity name. Set the name with `Header.Annotation.Content`. Use `Header.Height` (default `30`) to change the header height, and `Header.Style` to change its style.
- Each [ErField](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.ErField.html) is one row. Fields are kept in the `Fields` collection, in display order.
- The `Node` sets the position and width. Its `ID` is the entity ID that relationships refer to.

### Field Properties

| Property | Description |
|---|---|
| `ID` | The field identifier. It must be unique within the entity. If it is empty, the component generates one when the field is added or loaded. |
| `Name` | The field name. It is shown as plain text. |
| `DataType` | The data type, such as `INT`. It is shown as plain text and is not checked. |
| `IsPrimaryKey` | When `true`, the key cell shows `PK`. An entity can have several primary keys (a composite key). |
| `IsForeignKey` | When `true`, the key cell shows `FK`. This flag is descriptive only. It does not create or require a relationship. |
| `Constraints` | An [ErFieldConstraints](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.ErFieldConstraints.html) value. `NotNull` shows `NN`, and `Unique` shows `UQ`. The default is `None`. |
| `Height` | The height of the row in pixels. The default is `25`. A value that is zero, negative or not a finite number is drawn as `25`. |
| `Style` | The row style. Its `Fill` sets the row background. If it is not set, the entity style is used. |
| `Annotation` | The text style of the row. Only `Annotation.Style` is used. The content is ignored. |

Use the `Style` property of each field to make a banded look. There is no setting that colors alternate rows for the whole entity.

### Create an Entity in Code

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
            Width = 240,
            Shape = new ErShape()
            {
                Header = new ErHeader()
                {
                    Annotation = new ShapeAnnotation() { Content = "Customer" }
                },
                Fields = new DiagramObjectCollection<ErField>()
                {
                    new ErField()
                    {
                        ID = "customerId",
                        Name = "CustomerID",
                        DataType = "INT",
                        IsPrimaryKey = true,
                        Constraints = ErFieldConstraints.NotNull
                    },
                    new ErField()
                    {
                        ID = "email",
                        Name = "Email",
                        DataType = "VARCHAR(255)",
                        Constraints = ErFieldConstraints.NotNull | ErFieldConstraints.Unique
                    },
                    new ErField()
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

### Entity Layout

- The entity height is the header height plus the height of every field row. The default header height is `30`. Do not set `Node.Height` for an entity. The component computes it, and an explicit height is ignored.
- The entity width starts from `Node.Width`. It grows when the text needs more room, and it never gets smaller than the minimum content width.
- The used columns share any extra width in proportion to their content. A column that no field uses takes no width.
- Long text is cut with an ellipsis (`...`). The full text is still available in the accessibility name.
- An entity cannot be rotated. It can be resized only from its left and right edges.

### Empty Entity

An entity with no fields still shows one row, so the body is never empty. That row shows the placeholder name `Attribute` and has no data type, key, or constraint. The header of an entity without a name shows `Entity`.

### Key and Constraint Indicators

The key cell and the constraints cell show short text. The table below lists each indicator.

| Field state | Key cell | Constraints cell |
|---|---|---|
| Primary key only | `PK` | |
| Foreign key only | `FK` | |
| Primary key and foreign key | `PK, FK` | |
| Not null | | `NN` |
| Unique | | `UQ` |
| Not null and unique | | `NN, UQ` |

The indicators are plain text, not bold. Each column is separated from the next by a vertical line, so the indicators can be read without color.

## Add, Insert, Remove and Move Fields

Change the fields with the normal collection methods of `DiagramObjectCollection<ErField>`:

- `Add` adds a field at the end.
- `Insert` adds a field at a position.
- `Remove` and `RemoveAt` delete a field.
- `Move` changes the position of a field.

The diagram redraws the entity after each change. The relationships of the entity stay attached. You do not need to recreate the diagram.

Each change is reported through the `CollectionChanging` and `CollectionChanged` events of `SfDiagramComponent`. The `Element` of the event arguments is the entity node. The `CollectionChanging` event runs before the change. Set `Cancel` to `true` in that event to stop the change. A cancelled change leaves the fields, the display and the undo history as they were.

Each change is one undo step. Use `Undo` and `Redo` on the component to reverse it.

```cshtml
@using Syncfusion.Blazor.Diagram

<button class="e-btn" @onclick="AddField">Add field</button>
<button class="e-btn" @onclick="RemoveLastField">Remove last field</button>
<button class="e-btn" @onclick="MoveLastFieldToTop">Move last field to top</button>
<button class="e-btn" @onclick="Undo">Undo</button>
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
            Shape = new ErShape()
            {
                Header = new ErHeader() { Annotation = new ShapeAnnotation() { Content = "Customer" } },
                Fields = new DiagramObjectCollection<ErField>()
                {
                    new ErField() { ID = "customerId", Name = "CustomerID", DataType = "INT", IsPrimaryKey = true },
                    new ErField() { ID = "name", Name = "Name", DataType = "VARCHAR(100)" }
                }
            }
        });
    }

    private ErShape? CustomerShape => nodes.FirstOrDefault(n => n.ID == "Customer")?.Shape as ErShape;

    private void AddField()
    {
        CustomerShape?.Fields.Add(new ErField() { Name = "Field" + counter++, DataType = "TEXT" });
    }

    private void RemoveLastField()
    {
        if (CustomerShape is { Fields.Count: > 0 } shape) shape.Fields.RemoveAt(shape.Fields.Count - 1);
    }

    private void MoveLastFieldToTop()
    {
        if (CustomerShape is { Fields.Count: > 1 } shape) shape.Fields.Move(shape.Fields.Count - 1, 0);
    }

    private void Undo() => diagram?.Undo();

    private void OnChanging(CollectionChangingEventArgs args)
    {
        if (args.Element is not Node { Shape: ErShape }) return;
        log = $"CollectionChanging: {args.Action}";
    }

    private void OnChanged(CollectionChangedEventArgs args)
    {
        if (args.Element is Node { Shape: ErShape shape }) log = $"CollectionChanged: {args.Action} ({shape.Fields.Count} fields)";
    }
}
```

To cancel a change, set `args.Cancel = true` in the `CollectionChanging` handler. The sample above only logs the change. A cancelled change is reverted, and no event or undo step is recorded for it.

## Edit an Entity

Users can edit the text of an entity in place. Double-click a cell to open an editor over that cell. The editable cells are:

- The header (entity name).
- The key, name, data type, and constraints cells of each field.
- The empty cell of an entity without fields. Entering text there adds the first field.

Press Enter, or move the focus out of the editor, to save the text. Press Escape to cancel. Each saved edit is one undo step.

The key and constraints cells accept these words:

- In the key cell, `PK` and `FK` set the flags. Text that is not `PK` or `FK` is kept as the cell text. It is saved, copied and undone with the field.
- In the constraints cell, `NN` or `NOT NULL` sets the Not Null constraint, and `UQ` sets the Unique constraint. Other text is kept as the cell text.

To change a field in code, set its properties. The entity is redrawn and one undo step is recorded.

```csharp
ErShape shape = (ErShape)nodes[0].Shape;
ErField field = shape.Fields[1];
field.Name = "FullName";
field.IsForeignKey = true;
```

## Select Entities and Fields

- Click the header of an entity to select the whole entity.
- When an entity is selected, click one of its field rows to select that row. The row gets a border. The entity is still the selected object, so commands and events work as before.
- Selecting an entity or a row changes only the selection display. It does not add, remove, or resize columns, and it does not change the data.

## Reorder Fields

Users can change the order of fields in two ways. Both ways are one undo step.

### Drag a Field Row

1. Select the entity.
2. Press a field row and move the pointer more than 4 pixels.
3. A line shows where the row will be dropped. Release the pointer to move the field there.

Release the pointer on the same position, outside the rows, or press Escape to cancel the drag. Nothing changes when the drag is cancelled.

### Use the Keyboard

1. Select the entity.
2. Press Alt+Down, Alt+Up, Home, or End to move the focus between field rows.
3. Press Space to pick up the focused row.
4. Press Up or Down to choose the new position.
5. Press Enter or Space to drop the row. Press Escape to cancel.

A keyboard command that the application registers for the same key takes precedence over the entity shortcuts. The entity shortcuts work only while an entity is selected.

## Create Relationships

A relationship is a `Connector` with an `ErConnectorShape`. Set `SourceID` and `TargetID` to the IDs of the two entities. Set the kind and the multiplicity at each end on the shape.

| Property | Description |
|---|---|
| `Relationship` | The kind of relationship. `ErRelationshipType.NonIdentifying` (the default) draws a dashed line. `ErRelationshipType.Identifying` draws a solid line. |
| `SourceMultiplicity` | The multiplicity at the source end. |
| `TargetMultiplicity` | The multiplicity at the target end. |

Each multiplicity is an [ErMultiplicity](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.ErMultiplicity.html) with a `Type`. The symbols use Crow's Foot notation. The two ends are independent, so any value can be used with any other value. The default type is `ErMultiplicityType.One`.

| Type | Meaning | Example |
|---|---|---|
| `One` | A single participation marker | A customer has one primary account |
| `OneAndOnlyOne` | Mandatory, exactly one | A user has exactly one profile |
| `Many` | Multiple instances | A customer has many orders |
| `ZeroOrOne` | Optional, at most one | An employee has zero or one badge |
| `OneOrMany` | Mandatory, one or more | A department has one or more employees |
| `ZeroOrMany` | Optional, any number | A customer has zero or more wish-list items |

The following example connects `Customer` and `Order`. A customer has zero or more orders, and each order has exactly one customer.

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
            Shape = new ErShape()
            {
                Header = new ErHeader() { Annotation = new ShapeAnnotation() { Content = "Customer" } },
                Fields = new DiagramObjectCollection<ErField>()
                {
                    new ErField() { ID = "customerId", Name = "CustomerID", DataType = "INT", IsPrimaryKey = true }
                }
            }
        });

        nodes.Add(new Node()
        {
            ID = "Order",
            OffsetX = 600,
            OffsetY = 200,
            Width = 240,
            Shape = new ErShape()
            {
                Header = new ErHeader() { Annotation = new ShapeAnnotation() { Content = "Order" } },
                Fields = new DiagramObjectCollection<ErField>()
                {
                    new ErField() { ID = "orderId", Name = "OrderID", DataType = "INT", IsPrimaryKey = true },
                    new ErField() { ID = "customerRef", Name = "CustomerID", DataType = "INT", IsForeignKey = true }
                }
            }
        });

        connectors.Add(new Connector()
        {
            ID = "customerOrder",
            SourceID = "Customer",
            TargetID = "Order",
            Type = ConnectorSegmentType.Orthogonal,
            Shape = new ErConnectorShape()
            {
                Relationship = ErRelationshipType.NonIdentifying,
                SourceMultiplicity = new ErMultiplicity() { Type = ErMultiplicityType.One },
                TargetMultiplicity = new ErMultiplicity() { Type = ErMultiplicityType.ZeroOrMany }
            }
        });
    }
}
```

Change the kind or a multiplicity by setting the property on the shape. The relationship is redrawn in place:

```csharp
ErConnectorShape relation = (ErConnectorShape)connectors[0].Shape;
relation.Relationship = ErRelationshipType.Identifying;
relation.TargetMultiplicity = new ErMultiplicity() { Type = ErMultiplicityType.OneOrMany };
```

Relationships follow the rules of other connectors. They stay attached when an entity moves, is resized, or is laid out.

## Save and Load an ER Diagram

The entity header, all fields with their keys and constraints, and the relationships with their kinds and multiplicities are part of the saved model. Load the model again to get the same entities and relationships. For the saving and loading methods, see [Serialization](./serialization.md).

## Add Entities from a Symbol Palette

A symbol palette can hold entity and relationship symbols. Drag a symbol onto the diagram to create a copy. The copy gets a new ID and its own fields. Changing the copy does not change the symbol in the palette. See the [symbol palette](./symbol-palette/symbol-palette.md) documentation for how to set up a palette.

## Limitations

- The component does not create database tables, SQL, or schemas, and it does not reverse engineer a database.
- The foreign key flag is descriptive. It does not create a relationship.
- A data type is free text. The component does not check it.
- An entity cannot be rotated.
- An entity height cannot be set. The height comes from the header and the field rows.
- An entity can be resized only from its left and right edges.
