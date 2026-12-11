---
layout: post
title: Import and Export BPMN 2.0 in JavaScript Diagram | Syncfusion®
description: Learn how to import BPMN 2.0 XML files into the Syncfusion® JavaScript Diagram and export diagrams as BPMN XML.
platform: diagram-sdk
control: BPMN Import and Export
documentation: ug
domainurl: https://help.syncfusion.com/diagram-sdk
---

# Import and Export BPMN 2.0 in JavaScript Diagram

The JavaScript Diagram control supports importing BPMN 2.0 XML documents and exporting a diagram as BPMN 2.0 XML. Import converts supported BPMN elements into editable Diagram objects. Export converts the current Diagram model into a BPMN XML document.

The importer and exporter report unsupported or approximated content through result diagnostics. Review these diagnostics when exchanging diagrams with other BPMN tools.

## Prerequisites

* Add the JavaScript Diagram component to your application. For setup instructions, see [Getting Started](./getting-started).
* Importing requires the Diagram to be rendered before calling `importFromBpmn`.

## Inject BPMN modules

Import and inject `BpmnDiagrams` to render BPMN shapes and `ImportAndExportBPMN` to enable BPMN import and export before creating the Diagram.

```javascript
import { Diagram, BpmnDiagrams, ImportAndExportBPMN } from '@syncfusion/ej2-diagrams';

Diagram.Inject(BpmnDiagrams, ImportAndExportBPMN);
```

## Import a BPMN file

The [`importFromBpmn`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/index-default#importfrombpmn) method accepts BPMN XML as a string or as a `Blob`. A browser `File` object can also be passed because it extends `Blob`. The method replaces the current Diagram content with the imported content.

The following example imports a BPMN file selected from an HTML file input and handles the result and diagnostics.

```html
<input id="bpmnFile" type="file" accept=".bpmn,.xml,application/xml,text/xml" />
<div id="diagram"></div>
<div id="importStatus" role="status"></div>
```

```javascript
import { Diagram, BpmnDiagrams, ImportAndExportBPMN } from '@syncfusion/ej2-diagrams';

Diagram.Inject(BpmnDiagrams, ImportAndExportBPMN);

const diagram = new Diagram({
    width: '100%',
    height: '600px'
});
diagram.appendTo('#diagram');

const fileInput = document.getElementById('bpmnFile');
const importStatus = document.getElementById('importStatus');

fileInput.addEventListener('change', async (event) => {
    const file = event.target.files[0];
    if (!file) {
        return;
    }

    const result = await diagram.importFromBpmn(file);
    importStatus.textContent = `Import status: ${result.status}`;

    if (result.diagnostics.length > 0) {
        result.diagnostics.forEach((diagnostic) => {
            console.warn(diagnostic.code, diagnostic.message, diagnostic.elementId);
        });
    }
});
```

The import result status indicates whether the document was fully imported, partially imported, failed, cancelled, or rejected. A `Partial` result means the Diagram imported supported content but reported one or more diagnostics. Check the `diagnostics` array for details.

### Select a BPMN diagram

A BPMN document can contain more than one `BPMNDiagram`. Use the zero-based `diagramIndex` option to choose which diagram to import. The default is `0`, which selects the first diagram in document order.

```javascript
const result = await diagram.importFromBpmn(bpmnXml, {
    diagramIndex: 1
});
```

### Preserve unsupported content

The `preserveUnsupportedContent` option defaults to `true`. When enabled, BPMN content that is not represented by a drawn Diagram object is retained in the Diagram's BPMN metadata where supported, so it can be written again during BPMN export. This content is not necessarily rendered or editable as a Diagram object.

Set this option to `false` to omit that preserved content:

```javascript
const result = await diagram.importFromBpmn(bpmnXml, {
    preserveUnsupportedContent: false
});
```

## Export a BPMN file

The [`exportToBpmn`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/index-default#exporttobpmn) method converts the current Diagram into BPMN 2.0 XML. By default, it downloads a file named `Diagram.bpmn`.

The following example exports and downloads the diagram with a custom file name. It also checks the result and reports warnings.

```javascript
const result = await diagram.exportToBpmn({
    mode: 'Download',
    fileName: 'business-process.bpmn'
});

if (result.status === 'Success' || result.status === 'SuccessWithWarnings') {
    console.log('BPMN XML:', result.xml);
}

if (result.diagnostics.length > 0) {
    result.diagnostics.forEach((diagnostic) => {
        console.warn(diagnostic.code, diagnostic.message, diagnostic.elementId);
    });
}
```

Set `mode` to `Data` to return the BPMN XML without downloading a file. The XML is available in the `xml` property when the export builds a document.

```javascript
const result = await diagram.exportToBpmn({ mode: 'Data' });

if (result.xml) {
    console.log(result.xml);
}
```

`BpmnExportResult.status` can be `Success`, `SuccessWithWarnings`, `Cancelled`, `Failed`, or `Rejected`. Review `diagnostics` for unsupported or approximated elements. A download failure is reported through a diagnostic and the `downloadFailed` property; the generated XML can still be available.

## Complete runnable example

The following JavaScript example provides a file input for importing BPMN XML and a button for exporting the current diagram. It assumes the JavaScript Diagram package is installed in an application that supports ES module imports. For application setup, see [Getting Started](./getting-started).

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/diagram-sdk/javascript/bpmnImportExport-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/diagram-sdk/javascript/bpmnImportExport-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/javascript/bpmnImportExport-cs1" %}

## API reference

| API | Description |
| -------- | -------- |
| [`Diagram.importFromBpmn(source, options)`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/index-default#importfrombpmn) | Imports BPMN XML from a string or `Blob` and replaces the current Diagram content. Returns a `Promise<BpmnImportResult>`. |
| `BpmnImportOptions` | `diagramIndex` selects a BPMN diagram; `preserveUnsupportedContent` controls retention of content not drawn by the Diagram. |
| `BpmnImportResult` | Reports the import `status`, `diagnostics`, and whether the Diagram was modified by a failed commit. Import diagnostics include a stable code, severity, and optional BPMN element ID and type. |
| [`Diagram.exportToBpmn(options)`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/index-default#exporttobpmn) | Exports the current Diagram as BPMN XML and returns a `Promise<BpmnExportResult>`. |
| `BpmnExportOptions` | `mode` selects download or data output; `fileName` sets the downloaded file name. |
| `BpmnExportResult` | Reports the export `status`, generated `xml`, `diagnostics`, and optional `downloadFailed` flag. |
| [`diagramImporting` event](https://ej2.syncfusion.com/javascript/documentation/api/diagram/index-default#diagramimporting) | Reports import lifecycle status and format. To cancel an import before it is committed, set `args.cancel = true` in the event handler when `args.status` is `started`. |
| [`diagramExporting` event](https://ej2.syncfusion.com/javascript/documentation/api/diagram/index-default#diagramexporting) | Reports export lifecycle status and format. To cancel an export before it proceeds, set `args.cancel = true` in the event handler when `args.status` is `started`. |

## Notes and limitations

* The importer expects a BPMN 2.0 XML `definitions` root in the BPMN Model namespace and at least one BPMN Diagram Interchange (`BPMNDiagram`). It imports the selected diagram's DI records; documents without diagram interchange cannot be imported as a visual diagram.
* Import requires a rendered Diagram and replaces its existing content. Use `diagramImporting` to cancel an import before the content is committed.
* The importer maps supported BPMN tasks, events, gateways, sequence/message flows, associations, data objects/stores, pools, lanes, groups, and text annotations to Diagram objects. BPMN constructs outside the supported mapping may be skipped from the visual model or reported as partial/unsupported.
* Import does not execute BPMN processes. The Diagram displays and edits the supported visual model.
* A DOCTYPE declaration is rejected. The importer reports malformed XML, invalid BPMN roots, missing BPMN DI, invalid diagram indexes, unsupported elements/attributes/extensions, and other import issues through diagnostics.
* Export mappings are not lossless for every BPMN construct. Some gateway, event, or condition details are approximated or omitted and reported as warnings. For example, a `None` gateway is exported as an exclusive gateway; multiple/parallel event definitions and condition bodies are not fully represented by the Diagram model.
* Diagram-only or otherwise unsupported nodes may not be written to BPMN XML. Check export diagnostics before using the output in another BPMN tool.
* Preserved unsupported content is metadata, not a fully modeled BPMN object. Changes to related Diagram elements may affect whether that content can be re-associated during export.

For detailed BPMN shape modeling, see [BPMN Shapes](./bpmn-shapes/bpmn-shapes). For Diagram JSON serialization, see [Serialization](./serialization). For image and SVG export, see [Exporting](./export).
