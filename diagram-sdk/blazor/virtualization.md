---
layout: post
title: Virtualization in Blazor Diagram Component | Syncfusion®
description: Enhance diagram performance with virtualization by rendering only visible nodes and connectors within the current viewport.
platform: diagram-sdk
control: Blazor Diagram Component
documentation: ug
---

# Virtualization in Blazor Diagram

Virtualization improves rendering performance in large diagrams by rendering only the nodes and connectors visible within the current viewport, along with a small buffer region. Elements outside this region remain in the diagram model, allowing all diagram operations, such as API interactions, layouts, and serialization to continue working on the complete diagram.

Virtualization is disabled by default. Enable it for diagrams containing a large number of elements when rendering performance, initial load time, memory consumption, or viewport navigation responsiveness become concerns.

## Enable virtualization

Add `DiagramConstraints.Virtualization` to the [Constraints](https://blazor.syncfusion.com/documentation/diagram/constraints) property. Since virtualization is not included in `DiagramConstraints.Default`, combine it with Default to preserve the default diagram behavior.

```cshtml
<SfDiagramComponent Width="100%"
                    Height="600px"
                    Constraints="DiagramConstraints.Default | DiagramConstraints.Virtualization">
</SfDiagramComponent>
```

Remove the Virtualization flag to disable virtualization and restore normal rendering. Virtualization affects only element rendering and does not change diagram behavior or functionality.

The diagram decides which elements to render from their stored position and size, not from rendered output. Only elements that need to be shown get a wrapper, which is the internal object the diagram uses to render an element.

* **Viewport and buffer:** The diagram renders elements that intersect the viewport plus a buffer around it. The buffer lets elements appear before they scroll into view, which avoids visible pop-in during small pans.
* **Out-of-view elements:** Elements outside the buffer remain in the model but have no wrapper and no DOM output.
* **Connectors:** A connector is rendered when either its source or target node intersects the viewport, even if the other end node is outside the viewport.
* **On-demand creation:** Operations that need an element's wrapper, such as export or print, create it temporarily.

### Groups and containers

Groups, nested groups, swimlanes, and container nodes are treated as a single unit during virtualization.

* When a container is visible, all of its child elements are rendered, even if some children extend beyond the viewport.
* When a container is outside the viewport, neither the container nor its child elements are rendered.

### Large diagrams

Virtualization helps improve performance in large diagrams by rendering only the elements within the viewport and a small buffer region. This reduces the number of elements rendered at a given time, enabling smoother navigation and faster initial loading.

The following example creates 5,000 nodes. Even though all nodes are part of the diagram model, only the nodes near the viewport are rendered.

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

![Virtualization diagram interactions](images/Virtualization/Virtualization.webp)

## Work with virtualized elements

Virtualization affects only rendering. All diagram operations continue to work on the complete diagram model, including elements that are not currently rendered.

* **Diagram operations:** Selection, movement, alignment, layout execution, and routing work for all elements.
* **Export and print:** All diagram elements are included in the generated output.
* **Save and load:** The complete diagram model is saved and restored. After loading, only elements within the viewport and buffer are rendered.
* **Templates:** Template state is preserved when elements move in and out of the viewport.

## Virtualization in the Overview

When you use the [Overview](https://blazor.syncfusion.com/documentation/diagram/overview) component with virtualization, it shows both kinds of content:

* Rendered elements appear as they do in the diagram.
* Elements that are not rendered appear as simple outlines drawn from their stored position, size, and path. This keeps the whole diagram visible without creating wrappers.

Outlines approximate the element's position and size. They do not show its fill, text, or other styling. Without virtualization, the Overview works as usual.

![Virtualization with overview panel](images/Virtualization/Virtualization_With_Overview.webp)

## Best practices

* Enable virtualization for diagrams containing hundreds or thousands of elements.
* Combine virtualization with data binding and automatic layouts to improve loading performance.
* Use appropriate node dimensions when working with templates to ensure accurate rendering.

## Limitations

* Virtualization affects rendering only and does not remove elements from the diagram model.
* Rendered elements that move out of the viewport are retained internally for performance.
* Template content that exceeds its declared size may be measured after rendering, causing a slight delay before the element appears.
