---
layout: post
title: Mind Map in MAUI Diagram | Syncfusion®
description: Build a Mind Map in the Syncfusion® .NET MAUI Diagram by setting the layout type to MindMap, with Horizontal or Vertical orientation options.
platform: diagram-sdk
control: SfDiagram
documentation: ug
appliesto: UI Component Suite, Diagram SDK
---

# Mind map in .NET MAUI Diagram

A mind map organizes information around a central concept. To create a mind map, set the layout `Type` to `MindMap`.

## Mind map orientation

Use `Orientation` to arrange the mind map in a specific direction. The default orientation is horizontal.

The following example creates a mind map layout.

{% tabs %}
{% highlight xaml %}
     <diagram:SfDiagram x:Name="diagram" />
{% endhighlight %}
{% highlight c# tabtitle="C#" %}
using System.Collections.ObjectModel;
using Syncfusion.Maui.Diagram;

namespace MindMap;

public partial class MainPage : ContentPage
{
	private sealed record MindMapNode(string Id, string? ParentId, string Label)
	{
		public BranchTypes? Branch { get; init; }
	}

	public MainPage()
	{
		InitializeComponent();
		CreateDiagram();
	}

	private void CreateDiagram()
	{	
		diagram.Layout = new DiagramLayout
		{
			Type = DiagramLayoutType.MindMap,
			Orientation = LayoutOrientation.Horizontal,
		};
		diagram.NodeDefaults = CreateNodeDefaults();
		diagram.ConnectorDefaults = CreateConnectorDefaults();
		diagram.GetConnectorDefaults = (connector, source, target) =>
		{
			connector.TargetDecorator.Style = new ShapeStyle { Fill = Color.FromArgb("#6BA5D7"), StrokeColor = Color.FromArgb("#6BA5D7") };
		};
		
		diagram.DataSourceSettings = CreateDataSourceSettings(CreateItems());
		diagram.Created += diagram_Created;
	}

	private static ObservableCollection<MindMapNode> CreateItems() =>
	[
		new("1", null, "StackPanel"),
		new("2", "1", "Label"),
		new("3", "1", "ListBox"),
		new("4", "2", "StackPanel"),
		new("5", "2", "Border"),
		new("6", "4", "Border"),
		new("7", "4", "Button"),
		new("8", "5", "ContentPresenter"),
		new("9", "5", "Text Block"),
	];

	private static NodeDefaults CreateNodeDefaults() => new()
	{
		Width = 140,
		Height = 60,
		Shape = NodeBasicShapes.Rectangle,
		Fill = Color.FromArgb("#6BA5D7"),
		Stroke = Colors.White,
		StrokeThickness = 1,
		CollapseIcon = new ExpandIcon(),
		ExpandIcon = new ExpandIcon(),
		Annotations =
		[
			new AnnotationMapping
			{
				TextPath = nameof(MindMapNode.Label),
				TextColor = Colors.White,
				FontSize = 14,
			},
		],
	};

	private static ConnectorDefaults CreateConnectorDefaults() => new()
	{
		Type = ConnectorSegmentType.Orthogonal,
		ShowTargetArrow = true,
		Stroke = Color.FromArgb("#6BA5D7"),
		StrokeThickness = 2,
	};

	private static DataSourceSettings CreateDataSourceSettings(
		ObservableCollection<MindMapNode> items) => new()
	{
		DataSource = items,
		Id = nameof(MindMapNode.Id),
		ParentId = nameof(MindMapNode.ParentId),
		Root = "1",
		LayoutInfoMapping = new LayoutInfoMapping { Branch = nameof(MindMapNode.Branch) },
	};

	private async void diagram_Created(object? sender, EventArgs e)
	{
		if (sender is SfDiagram diagram)
		{
			await diagram.DoLayoutAsync();
		}
	}
}

{% endhighlight %}
{% endtabs %}


The following table describes the available orientation types:

| Orientation | Description |
| --- | --- |
| Horizontal | Arranges the layout from left to right. |
| Vertical | Arranges the layout from top to bottom. |

## Mind map branch

Use `GetBranch` to assign a branch to each node. The following example assigns all branches to the left side of the mind map.

{% tabs %}
{% highlight xaml %}
     <diagram:SfDiagram x:Name="diagram" />
{% endhighlight %}
{% highlight c# tabtitle="C#" %}
using System.Collections.ObjectModel;
using Syncfusion.Maui.Diagram;

namespace MindMap;

public partial class MainPage : ContentPage
{
	private sealed record MindMapNode(string Id, string? ParentId, string Label)
	{
		public BranchTypes? Branch { get; init; }
	}

	public MainPage()
	{
		InitializeComponent();
		CreateDiagram();
	}

	private void CreateDiagram()
	{
		var layout = new DiagramLayout
		{
			Type = DiagramLayoutType.MindMap,
			Orientation = LayoutOrientation.Horizontal,
			GetBranch = node => BranchTypes.Left
		};

		diagram.Layout = layout;
		diagram.NodeDefaults = CreateNodeDefaults();
		diagram.ConnectorDefaults = CreateConnectorDefaults();
		diagram.GetConnectorDefaults = (connector, source, target) =>
		{
			connector.TargetDecorator.Style = new ShapeStyle { Fill = Color.FromArgb("#6BA5D7"), StrokeColor = Color.FromArgb("#6BA5D7") };
		};

		diagram.DataSourceSettings = CreateDataSourceSettings(CreateItems());
		diagram.Created += diagram_Created;
	}

	private static ObservableCollection<MindMapNode> CreateItems() =>
	[
		new("1", null, "StackPanel"),
		new("2", "1", "Label"),
		new("3", "1", "ListBox"),
		new("4", "2", "StackPanel"),
		new("5", "2", "Border"),
		new("6", "4", "Border"),
		new("7", "4", "Button"),
		new("8", "5", "ContentPresenter"),
		new("9", "5", "Text Block"),
	];

	private static NodeDefaults CreateNodeDefaults() => new()
	{
		Width = 140,
		Height = 60,
		Shape = NodeBasicShapes.Rectangle,
		Fill = Color.FromArgb("#6BA5D7"),
		Stroke = Colors.White,
		StrokeThickness = 1,
		CollapseIcon = new ExpandIcon(),
		ExpandIcon = new ExpandIcon(),
		Annotations =
		[
			new AnnotationMapping
			{
				TextPath = nameof(MindMapNode.Label),
				TextColor = Colors.White,
				FontSize = 14,
			},
		],
	};

	private static ConnectorDefaults CreateConnectorDefaults() => new()
	{
		Type = ConnectorSegmentType.Orthogonal,
		ShowTargetArrow = true,
		Stroke = Color.FromArgb("#6BA5D7"),
		StrokeThickness = 2,
	};

	private static DataSourceSettings CreateDataSourceSettings(
		ObservableCollection<MindMapNode> items) => new()
	{
		DataSource = items,
		Id = nameof(MindMapNode.Id),
		ParentId = nameof(MindMapNode.ParentId),
		Root = "1",
		LayoutInfoMapping = new LayoutInfoMapping { Branch = nameof(MindMapNode.Branch) },
	};

	private async void diagram_Created(object? sender, EventArgs e)
	{
		if (sender is SfDiagram diagram)
		{
			await diagram.DoLayoutAsync();
		}
	}
}

{% endhighlight %}
{% endtabs %}

![Mind map layout](../images/mindmap.png)