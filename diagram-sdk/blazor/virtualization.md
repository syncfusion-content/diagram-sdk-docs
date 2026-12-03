---
layout: post
title: Virtualization in Blazor Diagram Component | Syncfusion®
description: Enhance diagram performance with virtualization by rendering only visible nodes and connectors within the current viewport.
platform: diagram-sdk
control: Blazor Diagram Component
documentation: ug
---

# Virtualization in Blazor Diagram

Virtualization improves rendering performance in diagrams with thousands of nodes and connectors. The diagram creates and renders only the elements in the visible area (the viewport) plus a small buffer around it. Elements outside that region stay in the diagram model, so every API, layout, and save operation still works on the full diagram.

Virtualization is off by default. Enable it when initial load time, memory use, or scrolling performance suffers because of the number of elements.

## Enable virtualization

Add `DiagramConstraints.Virtualization` to the [Constraints](https://blazor.syncfusion.com/documentation/diagram/constraints) property. The flag is not part of `DiagramConstraints.Default`, so combine it with `Default` to keep the default behavior.

```cshtml
<SfDiagramComponent Width="100%"
                    Height="600px"
                    Constraints="DiagramConstraints.Default | DiagramConstraints.Virtualization">
</SfDiagramComponent>
```

Remove the flag to return to normal rendering. Enabling or disabling virtualization does not change how the diagram behaves, only how many elements are rendered.

## How virtualization works

The diagram decides which elements to render from their stored position and size, not from rendered output. Only elements that need to be shown get a wrapper, which is the internal object the diagram uses to render an element.

* **Viewport and buffer:** The diagram renders elements that intersect the viewport plus a buffer around it. The buffer lets elements appear before they scroll into view, which avoids visible pop-in during small pans.
* **Out-of-view elements:** Elements outside the buffer remain in the model but have no wrapper and no DOM output.
* **Connectors:** A connector is rendered when any part of its path crosses the viewport, even if both end nodes are off-screen.
* **On-demand creation:** Operations that need an element's wrapper, such as export or print, create it temporarily.

### Groups and containers

Groups, nested groups, swimlanes, and container nodes are treated as a single unit:

* When a container is visible, the diagram renders all of its children, even children outside the viewport.
* When a container is not visible, none of its children are rendered.

### Large diagrams

The number of wrappers grows with the number of elements shown, not with the size of the model. For example, a 10,000-node diagram with about 50 visible nodes creates wrappers for roughly those 50 nodes plus the buffer.

Because wrappers are kept, memory use and DOM size grow as you move to new regions of the diagram. They do not shrink when you scroll away.

The following example adds 5,000 nodes. Only the nodes near the viewport are rendered.

```cshtml
@using Syncfusion.Blazor.Diagram
@using System.Collections.ObjectModel

<SfDiagramComponent Width="100%"
                    Height="600px"
                    Nodes="@Nodes"
                    Constraints="DiagramConstraints.Default | DiagramConstraints.Virtualization">
</SfDiagramComponent>

@code {
    public ObservableCollection<Node> Nodes { get; set; } = new();

    protected override void OnInitialized()
    {
        for (int i = 0; i < 5000; i++)
        {
            Nodes.Add(new Node()
            {
                ID = $"node{i}",
                OffsetX = (i % 100) * 150,
                OffsetY = (i / 100) * 100,
                Width = 80,
                Height = 40
            });
        }
    }
}
```

## Work with virtualized elements

Virtualized elements behave the same as rendered elements:

* **API calls:** Selecting, moving, aligning, laying out, and routing work on elements that are not rendered.
* **Export and print:** The diagram temporarily creates wrappers for every element so the output is complete. It then restores virtualization.
* **Save and load:** Saved data contains only the model. When you load a diagram, only elements in the viewport and buffer are rendered. Position and size data remain available for the rest.
* **Templates:** State in Razor component templates is preserved when elements scroll out of and back into view.

## Virtualization in the Overview

When you use the [Overview](https://blazor.syncfusion.com/documentation/diagram/overview) component with virtualization, it shows both kinds of content:

* Rendered elements appear as they do in the diagram.
* Elements that are not rendered appear as simple outlines drawn from their stored position, size, and path. This keeps the whole diagram visible without creating wrappers.

Outlines approximate the element's position and size. They do not show its fill, text, or other styling. Without virtualization, the Overview works as usual and ignores the outline settings.

### Customize overview outlines

Use `OutlineSettings.OutlineStyle` to change how the outlines look. The style applies only to the Overview. It does not change how the diagram renders elements.

| Property | Description |
| --- | --- |
| `OutlineStyle` | A `ShapeStyle` that defines how non-rendered elements are drawn in the Overview. Supported properties are `StrokeColor`, `StrokeWidth`, `Opacity`, `StrokeDashArray`, and `Fill`. |

```cshtml
<SfDiagramComponent Constraints="DiagramConstraints.Default | DiagramConstraints.Virtualization">
    <OutlineSettings OutlineStyle="@OutlineStyle"></OutlineSettings>
</SfDiagramComponent>

@code {
    private ShapeStyle OutlineStyle = new ShapeStyle
    {
        StrokeColor = "#6BA5D7",
        StrokeWidth = 1,
        Fill = "transparent"
    };
}
```

## Best practices

* Enable virtualization for diagrams with hundreds or thousands of elements. Small diagrams gain little from it.
* Combine virtualization with data binding and layouts to reduce initial load time.
* Use simple outline styles, such as a thin stroke and a transparent fill, so the Overview draws quickly.
* Expect memory and DOM size to increase as users visit new regions, because wrappers are kept for reuse.

## Limitations

* Virtualization affects rendering only. It does not remove elements from the model.
* Wrappers are not released when elements scroll out of view.
* Elements that are not rendered appear in the Overview only as outlines, styled through `OutlineSettings`.
* Template content larger than its declared size can be measured late. An element may appear slightly late until the diagram measures it.
