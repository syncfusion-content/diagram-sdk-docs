<template>
    <div id="app">
        <ejs-diagram id="diagram" :width='width' :height='height' :nodes='nodes'></ejs-diagram>
    </div>
</template>
<script>
import { DiagramComponent } from '@syncfusion/ej2-vue-diagrams';

// Two UML nodes. Drag any attribute or method and drop it within its own compartment to reorder it.
let nodes = [
    {
        id: "Patient",
        style: { fill: '#26A0DA' },
        offsetX: 250,
        offsetY: 250,
        shape: {
            type: "UmlClassifier",
            classifier: "Class",
            classShape: {
                name: "Patient",
                attributes: [
                    { name: "accepted", type: "Date" },
                    { name: "sickness", type: "History" },
                    { name: "prescriptions", type: "History[]" }
                ],
                methods: [
                    { name: "getHistory", type: "History" },
                    { name: "setHistory", type: "void" },
                    { name: "getName", type: "string" }
                ]
            }
        }
    },
    {
        id: "Person",
        style: { fill: '#26A0DA' },
        offsetX: 600,
        offsetY: 250,
        shape: {
            type: "UmlClassifier",
            classifier: "Interface",
            interfaceShape: {
                name: "Person",
                attributes: [
                    { name: "id", type: "number" },
                    { name: "name", type: "string" },
                    { name: "age", type: "number" }
                ],
                methods: [
                    { name: "getId", type: "number" },
                    { name: "getName", type: "string" },
                    { name: "getAge", type: "number" }
                ]
            }
        }
    }
]

export default {
    name: "App",
    components: {
        "ejs-diagram": DiagramComponent
    },
    data() {
        return {
            width: "100%",
            height: "600px",
            nodes: nodes
        }
    }
}
</script>
<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/diagram/index.css";
</style>
