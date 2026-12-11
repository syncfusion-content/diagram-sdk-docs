---
layout: post
title: Import and Export BPMN 2.0 in Vue Diagram | Syncfusion®
description: Learn how to import BPMN 2.0 XML files into the Syncfusion® Vue Diagram and export diagrams as BPMN XML.
platform: diagram-sdk
control: BPMN Import and Export
documentation: ug
domainurl: https://help.syncfusion.com/diagram-sdk
---

# Import and Export BPMN 2.0 in Vue Diagram

The Vue Diagram control supports importing BPMN 2.0 XML documents and exporting a diagram as BPMN 2.0 XML. Import converts supported BPMN elements into editable Diagram objects. Export converts the current Diagram model into a BPMN XML document.

The importer and exporter report unsupported or approximated content through result diagnostics. Review these diagnostics when exchanging diagrams with other BPMN tools.

## Prerequisites

* Add the Vue Diagram component to your application. For setup instructions, see [Getting Started](./getting-started).
* Importing requires the Diagram to be rendered before calling `importFromBpmn`.

## Inject BPMN modules

Provide `BpmnDiagrams` to render BPMN shapes and `ImportAndExportBPMN` to enable BPMN import and export through the Diagram component. The following example uses Vue's Composition API:

```vue
<script setup>
import { provide } from 'vue';
import { BpmnDiagrams, ImportAndExportBPMN } from '@syncfusion/ej2-vue-diagrams';

provide('diagram', [BpmnDiagrams, ImportAndExportBPMN]);
</script>
```

With the Options API, add the same modules to the component's `provide` option:

```javascript
provide: {
    diagram: [BpmnDiagrams, ImportAndExportBPMN]
}
```

## Import a BPMN file

The [`importFromBpmn`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/index-default#importfrombpmn) method accepts BPMN XML as a string or `Blob`; a browser `File` object can be passed directly. It replaces the current Diagram content.

Pass the selected BPMN file to `importFromBpmn`:

**Options API**

```javascript
const file = event.target.files[0];
if (file) {
    const result = await this.$refs.diagramObj.ej2Instances.importFromBpmn(file);
    this.status = `Import status: ${result.status}`;
}
```

**Composition API**

```javascript
const result = await diagramObj.value.ej2Instances.importFromBpmn(file);
status.value = `Import status: ${result.status}`;
```

The import result status indicates whether the document was fully imported, partially imported, failed, cancelled, or rejected. A `Partial` result means the Diagram imported supported content but reported one or more diagnostics.

### Select a BPMN diagram

A BPMN document can contain more than one `BPMNDiagram`. Use the zero-based `diagramIndex` option to choose which diagram to import. The default is `0`, which selects the first diagram in document order.

```javascript
const result = await diagramObj.value.ej2Instances.importFromBpmn(bpmnXml, {
    diagramIndex: 1
});
```

### Preserve unsupported content

The `preserveUnsupportedContent` option defaults to `true`. When enabled, BPMN content that is not represented by a drawn Diagram object is retained in the Diagram's BPMN metadata where supported, so it can be written again during BPMN export. This content is not necessarily rendered or editable as a Diagram object.

```javascript
const result = await diagramObj.value.ej2Instances.importFromBpmn(bpmnXml, {
    preserveUnsupportedContent: false
});
```

## Export a BPMN file

The [`exportToBpmn`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/index-default#exporttobpmn) method converts the current Diagram into BPMN 2.0 XML. By default, it downloads `Diagram.bpmn`.

```javascript
const result = await this.$refs.diagramObj.ej2Instances.exportToBpmn({
    mode: 'Download',
    fileName: 'business-process.bpmn'
});

this.status = `Export status: ${result.status}`;
this.xml = result.xml || '';
```

Set `mode` to `Data` to return the BPMN XML without downloading a file:

```javascript
const result = await diagramObj.value.ej2Instances.exportToBpmn({ mode: 'Data' });
if (result.xml) {
    xml.value = result.xml;
}
```

`BpmnExportResult.status` can be `Success`, `SuccessWithWarnings`, `Cancelled`, `Failed`, or `Rejected`. A download failure is reported through a diagnostic and the `downloadFailed` property; the generated XML can still be available.

## Complete runnable example

The following Vue examples provide Options API and Composition API implementations. Both load sample BPMN when mounted, accept a BPMN file, and export the current Diagram.

{% tabs %}
{% highlight html tabtitle="Options API (app.vue)" %}
{% include code-snippet/diagram-sdk/vue/bpmnImportExport/bpmnImportExport-cs1/app.vue %}
{% endhighlight %}
{% highlight html tabtitle="Composition API (app-composition.vue)" %}
{% include code-snippet/diagram-sdk/vue/bpmnImportExport/bpmnImportExport-cs1/app-composition.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/diagram-sdk/vue/bpmnImportExport/bpmnImportExport-cs1" %}

## API reference

| API | Description |
| -------- | -------- |
| [`Diagram.importFromBpmn(source, options)`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/index-default#importfrombpmn) | Imports BPMN XML from a string or `Blob` and replaces the current Diagram content. Returns a `Promise<BpmnImportResult>`. |
| `BpmnImportOptions` | `diagramIndex` selects a BPMN diagram; `preserveUnsupportedContent` controls retention of content not drawn by the Diagram. |
| `BpmnImportResult` | Reports the import `status`, `diagnostics`, and whether the Diagram was modified by a failed commit. |
| [`Diagram.exportToBpmn(options)`](https://ej2.syncfusion.com/javascript/documentation/api/diagram/index-default#exporttobpmn) | Exports the current Diagram as BPMN XML and returns a `Promise<BpmnExportResult>`. |
| `BpmnExportOptions` | `mode` selects download or data output; `fileName` sets the downloaded file name. |
| `BpmnExportResult` | Reports the export `status`, generated `xml`, `diagnostics`, and optional `downloadFailed` flag. |
| [`diagramImporting` event](https://ej2.syncfusion.com/javascript/documentation/api/diagram/index-default#diagramimporting) | Reports import lifecycle status and format. To cancel an import before it is committed, set `args.cancel = true` in the event handler when `args.status` is `started`. |
| [`diagramExporting` event](https://ej2.syncfusion.com/javascript/documentation/api/diagram/index-default#diagramexporting) | Reports export lifecycle status and format. To cancel an export before it proceeds, set `args.cancel = true` in the event handler when `args.status` is `started`. |

## Notes and limitations

* The importer expects a BPMN 2.0 XML `definitions` root in the BPMN Model namespace and at least one BPMN Diagram Interchange (`BPMNDiagram`). Documents without diagram interchange cannot be imported as a visual diagram.
* Import requires a rendered Diagram and replaces its existing content. Use `diagramImporting` to cancel an import before the content is committed.
* Supported BPMN tasks, events, gateways, sequence/message flows, associations, data objects/stores, pools, lanes, groups, and text annotations are mapped to Diagram objects. Other BPMN constructs may be skipped from the visual model or reported as partial/unsupported.
* Import does not execute BPMN processes. The Diagram displays and edits the supported visual model.
* A DOCTYPE declaration is rejected. Malformed XML, invalid BPMN roots, missing BPMN DI, invalid diagram indexes, and unsupported elements/attributes/extensions are reported through diagnostics.
* Export mappings are not lossless for every BPMN construct. Some gateway, event, or condition details are approximated or omitted and reported as warnings. For example, a `None` gateway is exported as an exclusive gateway; multiple/parallel event definitions and condition bodies are not fully represented by the Diagram model.
* Diagram-only or otherwise unsupported nodes may not be written to BPMN XML. Check export diagnostics before using the output in another BPMN tool.
* Preserved unsupported content is metadata, not a fully modeled BPMN object. Changes to related Diagram elements may affect whether that content can be re-associated during export.

For detailed BPMN shape modeling, see [BPMN Shapes](./bpmn-shapes/bpmn-shapes). For Diagram JSON serialization, see [Serialization](./serialization). For image and SVG export, see [Exporting](./export).
