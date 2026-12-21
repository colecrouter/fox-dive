// Chosen from the assigned packages before inspecting detector implementations.
// Dependency identity is checked independently from emitted esbuild inputs.
const react = (lib, component) =>
  `import React from "react";import {createRoot} from "react-dom/client";import { ${component} } from "${lib}";createRoot(root).render(React.createElement(${component},null,"Save"))`;
const vue = (lib, component, plugin = "") =>
  `import {h,createApp} from 'vue';import {${component}} from '${lib}';const app=createApp({render:()=>h(${component},null,()=> 'Save')});${plugin}app.mount(root)`;
export const cases = [
  [
    "alpinejs",
    "alpinejs",
    '<div x-data="{n:1}"><button @click="n++" x-text="n"></button></div>',
    "import Alpine from 'alpinejs';Alpine.start()",
  ],
  [
    "htmx",
    "htmx.org",
    '<button hx-get="/example" hx-target="#root">Update</button>',
    "import 'htmx.org'",
  ],
  [
    "angularjs",
    "angular",
    '<div ng-bind="1+1"></div>',
    "import 'angular';window.angular.bootstrap(root,[])",
  ],
  [
    "turbo",
    "@hotwired/turbo",
    '<turbo-frame id="example">Hello</turbo-frame>',
    "import '@hotwired/turbo'",
  ],
  [
    "bootstrap",
    "bootstrap",
    '<button class="btn btn-primary" data-bs-toggle="collapse" data-bs-target="#info">Details</button><div class="collapse" id="info">Info</div>',
    "import Collapse from 'bootstrap/js/dist/collapse';new Collapse(document.querySelector('#info'))",
  ],
  [
    "uikit",
    "uikit",
    "<div uk-alert>Info</div>",
    "import UIkit from 'uikit';UIkit.update()",
  ],
  ["mui", "@mui/material", "", react("@mui/material", "Button")],
  ["ant-design", "antd", "", react("antd", "Button")],
  ["element-plus", "element-plus", "", vue("element-plus", "ElButton")],
  [
    "vuetify",
    "vuetify",
    "",
    vue(
      "vuetify/components",
      "VBtn",
      "import {createVuetify} from 'vuetify';app.use(createVuetify());",
    ),
  ],
  [
    "quasar",
    "quasar",
    "",
    vue("quasar", "QBtn", "import {Quasar} from 'quasar';app.use(Quasar);"),
  ],
  [
    "font-awesome",
    "@fortawesome/fontawesome-free",
    '<i class="fa-solid fa-user"></i>',
    "import '@fortawesome/fontawesome-free/js/all.js'",
  ],
  [
    "leaflet",
    "leaflet",
    "",
    "import L from 'leaflet';L.map(root).setView([0,0],2)",
  ],
  [
    "mapbox-gl-js",
    "mapbox-gl",
    "",
    "import mapboxgl from 'mapbox-gl';root.appendChild(new mapboxgl.Marker().getElement())",
  ],
  [
    "maplibre-gl-js",
    "maplibre-gl",
    "",
    "import * as maplibregl from 'maplibre-gl';root.appendChild(new maplibregl.Marker().getElement())",
  ],
  [
    "swiper",
    "swiper",
    '<div class="swiper"><div class="swiper-wrapper"><div class="swiper-slide">One</div></div></div>',
    "import Swiper from 'swiper';new Swiper('.swiper')",
  ],
  [
    "codemirror",
    "@codemirror/view",
    "",
    "import {EditorView} from '@codemirror/view';new EditorView({doc:'hello',parent:root})",
  ],
  [
    "monaco-editor",
    "monaco-editor",
    "",
    "import {editor} from 'monaco-editor/editor/editor.api.js';editor.create(root,{value:'Hello'})",
  ],
  ["quill", "quill", "", "import Quill from 'quill';new Quill(root)"],
  [
    "ace",
    "ace-builds",
    "",
    "import ace from 'ace-builds/src-noconflict/ace';ace.edit(root)",
  ],
  ["katex", "katex", "", "import katex from 'katex';katex.render('x^2',root)"],
  [
    "mathjax",
    "mathjax-full",
    "<math><mi>x</mi></math>",
    "import 'mathjax-full/es5/mml-svg.js'",
  ],
  [
    null,
    null,
    '<main class="container active card btn btn-primary"><div class="map editor slide"><i class="icon-star"></i>Save</div></main>',
    "",
  ],
  [
    null,
    null,
    '<p>Example</p><a href="https://leafletjs.com">Map</a><img src="/a.png?x=/wp-content/plugins/">',
    "",
  ],
  [
    null,
    null,
    '<div class="flex bg-white p-4"><button class="button is-primary">Submit</button></div>',
    "",
  ],

  [
    null,
    "element-ui",
    "",
    "import Vue from 'vue'; import Button from 'element-ui/lib/button';new Vue({render:h=>h(Button,'Save')}).$mount(root)",
  ],
  [
    "maplibre-gl-js",
    "oldmap",
    "",
    "import maplibre from 'oldmap';root.appendChild(new maplibre.Marker().getElement())",
  ],
];
