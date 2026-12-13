var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// package-external:@wordpress/api-fetch
var require_api_fetch = __commonJS({
  "package-external:@wordpress/api-fetch"(exports, module) {
    module.exports = window.wp.apiFetch;
  }
});

// package-external:@wordpress/components
var require_components = __commonJS({
  "package-external:@wordpress/components"(exports, module) {
    module.exports = window.wp.components;
  }
});

// package-external:@wordpress/commands
var require_commands = __commonJS({
  "package-external:@wordpress/commands"(exports, module) {
    module.exports = window.wp.commands;
  }
});

// package-external:@wordpress/data
var require_data = __commonJS({
  "package-external:@wordpress/data"(exports, module) {
    module.exports = window.wp.data;
  }
});

// package-external:@wordpress/element
var require_element = __commonJS({
  "package-external:@wordpress/element"(exports, module) {
    module.exports = window.wp.element;
  }
});

// package-external:@wordpress/primitives
var require_primitives = __commonJS({
  "package-external:@wordpress/primitives"(exports, module) {
    module.exports = window.wp.primitives;
  }
});

// vendor-external:react/jsx-runtime
var require_jsx_runtime = __commonJS({
  "vendor-external:react/jsx-runtime"(exports, module) {
    module.exports = window.ReactJSXRuntime;
  }
});

// package-external:@wordpress/i18n
var require_i18n = __commonJS({
  "package-external:@wordpress/i18n"(exports, module) {
    module.exports = window.wp.i18n;
  }
});

// package-external:@wordpress/block-editor
var require_block_editor = __commonJS({
  "package-external:@wordpress/block-editor"(exports, module) {
    module.exports = window.wp.blockEditor;
  }
});

// package-external:@wordpress/compose
var require_compose = __commonJS({
  "package-external:@wordpress/compose"(exports, module) {
    module.exports = window.wp.compose;
  }
});

// package-external:@wordpress/blocks
var require_blocks = __commonJS({
  "package-external:@wordpress/blocks"(exports, module) {
    module.exports = window.wp.blocks;
  }
});

// package-external:@wordpress/url
var require_url = __commonJS({
  "package-external:@wordpress/url"(exports, module) {
    module.exports = window.wp.url;
  }
});

// src/editor/darkMode.ts
function darkEnabled() {
  const config = typeof window !== "undefined" ? window.evcertEditor : void 0;
  return config?.darkMode !== false;
}
function declarationEnabled() {
  const config = typeof window !== "undefined" ? window.evcertEditor : void 0;
  return config?.declaration === true;
}

// src/editor/Editor.tsx
var import_api_fetch2 = __toESM(require_api_fetch());
var import_components38 = __toESM(require_components());
var import_commands = __toESM(require_commands());
var import_data3 = __toESM(require_data());

// node_modules/@wordpress/icons/build-module/icon/index.mjs
var import_element = __toESM(require_element(), 1);
var icon_default = (0, import_element.forwardRef)(
  ({ icon: icon2, size = 24, ...props }, ref) => {
    return (0, import_element.cloneElement)(icon2, {
      width: size,
      height: size,
      ...props,
      ref
    });
  }
);

// node_modules/@wordpress/icons/build-module/library/align-center.mjs
var import_primitives = __toESM(require_primitives(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var align_center_default = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.Path, { d: "M7.5 5.5h9V4h-9v1.5Zm-3.5 7h16V11H4v1.5Zm3.5 7h9V18h-9v1.5Z" }) });

// node_modules/@wordpress/icons/build-module/library/align-left.mjs
var import_primitives2 = __toESM(require_primitives(), 1);
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var align_left_default = /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_primitives2.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_primitives2.Path, { d: "M13 5.5H4V4h9v1.5Zm7 7H4V11h16v1.5Zm-7 7H4V18h9v1.5Z" }) });

// node_modules/@wordpress/icons/build-module/library/align-right.mjs
var import_primitives3 = __toESM(require_primitives(), 1);
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var align_right_default = /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_primitives3.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_primitives3.Path, { d: "M11.111 5.5H20V4h-8.889v1.5ZM4 12.5h16V11H4v1.5Zm7.111 7H20V18h-8.889v1.5Z" }) });

// node_modules/@wordpress/icons/build-module/library/arrow-down.mjs
var import_primitives4 = __toESM(require_primitives(), 1);
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
var arrow_down_default = /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_primitives4.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_primitives4.Path, { d: "m16.5 13.5-3.7 3.7V4h-1.5v13.2l-3.8-3.7-1 1 5.5 5.6 5.5-5.6z" }) });

// node_modules/@wordpress/icons/build-module/library/arrow-right.mjs
var import_primitives5 = __toESM(require_primitives(), 1);
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
var arrow_right_default = /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_primitives5.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_primitives5.Path, { d: "m14.5 6.5-1 1 3.7 3.7H4v1.6h13.2l-3.7 3.7 1 1 5.6-5.5z" }) });

// node_modules/@wordpress/icons/build-module/library/arrow-up.mjs
var import_primitives6 = __toESM(require_primitives(), 1);
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
var arrow_up_default = /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_primitives6.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_primitives6.Path, { d: "M12 3.9 6.5 9.5l1 1 3.8-3.7V20h1.5V6.8l3.7 3.7 1-1z" }) });

// node_modules/@wordpress/icons/build-module/library/aspect-ratio.mjs
var import_primitives7 = __toESM(require_primitives(), 1);
var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
var aspect_ratio_default = /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_primitives7.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_primitives7.Path, { d: "M18.5 5.5h-13c-1.1 0-2 .9-2 2v9c0 1.1.9 2 2 2h13c1.1 0 2-.9 2-2v-9c0-1.1-.9-2-2-2zm.5 11c0 .3-.2.5-.5.5h-13c-.3 0-.5-.2-.5-.5v-9c0-.3.2-.5.5-.5h13c.3 0 .5.2.5.5v9zM6.5 12H8v-2h2V8.5H6.5V12zm9.5 2h-2v1.5h3.5V12H16v2z" }) });

// node_modules/@wordpress/icons/build-module/library/calendar.mjs
var import_primitives8 = __toESM(require_primitives(), 1);
var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);
var calendar_default = /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_primitives8.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_primitives8.Path, { d: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm.5 16c0 .3-.2.5-.5.5H5c-.3 0-.5-.2-.5-.5V7h15v12zM9 10H7v2h2v-2zm0 4H7v2h2v-2zm4-4h-2v2h2v-2zm4 0h-2v2h2v-2zm-4 4h-2v2h2v-2zm4 0h-2v2h2v-2z" }) });

// node_modules/@wordpress/icons/build-module/library/check.mjs
var import_primitives9 = __toESM(require_primitives(), 1);
var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);
var check_default = /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_primitives9.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_primitives9.Path, { d: "M16.5 7.5 10 13.9l-2.5-2.4-1 1 3.5 3.6 7.5-7.6z" }) });

// node_modules/@wordpress/icons/build-module/library/chevron-down.mjs
var import_primitives10 = __toESM(require_primitives(), 1);
var import_jsx_runtime10 = __toESM(require_jsx_runtime(), 1);
var chevron_down_default = /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_primitives10.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_primitives10.Path, { d: "M17.5 11.6L12 16l-5.5-4.4.9-1.2L12 14l4.5-3.6 1 1.2z" }) });

// node_modules/@wordpress/icons/build-module/library/chevron-left.mjs
var import_primitives11 = __toESM(require_primitives(), 1);
var import_jsx_runtime11 = __toESM(require_jsx_runtime(), 1);
var chevron_left_default = /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_primitives11.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_primitives11.Path, { d: "M14.6 7l-1.2-1L8 12l5.4 6 1.2-1-4.6-5z" }) });

// node_modules/@wordpress/icons/build-module/library/chevron-right.mjs
var import_primitives12 = __toESM(require_primitives(), 1);
var import_jsx_runtime12 = __toESM(require_jsx_runtime(), 1);
var chevron_right_default = /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_primitives12.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_primitives12.Path, { d: "M10.6 6L9.4 7l4.6 5-4.6 5 1.2 1 5.4-6z" }) });

// node_modules/@wordpress/icons/build-module/library/chevron-up.mjs
var import_primitives13 = __toESM(require_primitives(), 1);
var import_jsx_runtime13 = __toESM(require_jsx_runtime(), 1);
var chevron_up_default = /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_primitives13.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_primitives13.Path, { d: "M6.5 12.4L12 8l5.5 4.4-.9 1.2L12 10l-4.5 3.6-1-1.2z" }) });

// node_modules/@wordpress/icons/build-module/library/close-small.mjs
var import_primitives14 = __toESM(require_primitives(), 1);
var import_jsx_runtime14 = __toESM(require_jsx_runtime(), 1);
var close_small_default = /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_primitives14.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_primitives14.Path, { d: "M12 13.06l3.712 3.713 1.061-1.06L13.061 12l3.712-3.712-1.06-1.06L12 10.938 8.288 7.227l-1.061 1.06L10.939 12l-3.712 3.712 1.06 1.061L12 13.061z" }) });

// node_modules/@wordpress/icons/build-module/library/cloud.mjs
var import_primitives15 = __toESM(require_primitives(), 1);
var import_jsx_runtime15 = __toESM(require_jsx_runtime(), 1);
var cloud_default = /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_primitives15.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_primitives15.Path, { d: "M17.3 10.1c0-2.5-2.1-4.4-4.8-4.4-2.2 0-4.1 1.4-4.6 3.3h-.2C5.7 9 4 10.7 4 12.8c0 2.1 1.7 3.8 3.7 3.8h9c1.8 0 3.2-1.5 3.2-3.3.1-1.6-1.1-2.9-2.6-3.2zm-.5 5.1h-9c-1.2 0-2.2-1.1-2.2-2.3s1-2.4 2.2-2.4h1.3l.3-1.1c.4-1.3 1.7-2.2 3.2-2.2 1.8 0 3.3 1.3 3.3 2.9v1.3l1.3.2c.8.1 1.4.9 1.4 1.8-.1 1-.9 1.8-1.8 1.8z" }) });

// node_modules/@wordpress/icons/build-module/library/code.mjs
var import_primitives16 = __toESM(require_primitives(), 1);
var import_jsx_runtime16 = __toESM(require_jsx_runtime(), 1);
var code_default = /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_primitives16.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_primitives16.Path, { d: "M20.8 10.7l-4.3-4.3-1.1 1.1 4.3 4.3c.1.1.1.3 0 .4l-4.3 4.3 1.1 1.1 4.3-4.3c.7-.8.7-1.9 0-2.6zM4.2 11.8l4.3-4.3-1-1-4.3 4.3c-.7.7-.7 1.8 0 2.5l4.3 4.3 1.1-1.1-4.3-4.3c-.2-.1-.2-.3-.1-.4z" }) });

// node_modules/@wordpress/icons/build-module/library/copy.mjs
var import_primitives17 = __toESM(require_primitives(), 1);
var import_jsx_runtime17 = __toESM(require_jsx_runtime(), 1);
var copy_default = /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_primitives17.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_primitives17.Path, { fillRule: "evenodd", clipRule: "evenodd", d: "M5 4.5h11a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5H5a.5.5 0 0 1-.5-.5V5a.5.5 0 0 1 .5-.5ZM3 5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5Zm17 3v10.75c0 .69-.56 1.25-1.25 1.25H6v1.5h12.75a2.75 2.75 0 0 0 2.75-2.75V8H20Z" }) });

// node_modules/@wordpress/icons/build-module/library/corner-all.mjs
var import_primitives18 = __toESM(require_primitives(), 1);
var import_jsx_runtime18 = __toESM(require_jsx_runtime(), 1);
var corner_all_default = /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_primitives18.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_primitives18.Path, { fillRule: "evenodd", clipRule: "evenodd", d: "M5.75 6A.25.25 0 0 1 6 5.75h3v-1.5H6A1.75 1.75 0 0 0 4.25 6v3h1.5V6ZM18 18.25h-3v1.5h3A1.75 1.75 0 0 0 19.75 18v-3h-1.5v3a.25.25 0 0 1-.25.25ZM18.25 9V6a.25.25 0 0 0-.25-.25h-3v-1.5h3c.966 0 1.75.784 1.75 1.75v3h-1.5Zm-12.5 9v-3h-1.5v3c0 .966.784 1.75 1.75 1.75h3v-1.5H6a.25.25 0 0 1-.25-.25Z" }) });

// node_modules/@wordpress/icons/build-module/library/corner-bottom-left.mjs
var import_primitives19 = __toESM(require_primitives(), 1);
var import_jsx_runtime19 = __toESM(require_jsx_runtime(), 1);
var corner_bottom_left_default = /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(import_primitives19.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: [
  /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_primitives19.G, { opacity: ".25", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_primitives19.Path, { d: "M5.75 6A.25.25 0 0 1 6 5.75h3v-1.5H6A1.75 1.75 0 0 0 4.25 6v3h1.5V6ZM18 18.25h-3v1.5h3A1.75 1.75 0 0 0 19.75 18v-3h-1.5v3a.25.25 0 0 1-.25.25ZM18.25 9V6a.25.25 0 0 0-.25-.25h-3v-1.5h3c.966 0 1.75.784 1.75 1.75v3h-1.5ZM5.75 18v-3h-1.5v3c0 .966.784 1.75 1.75 1.75h3v-1.5H6a.25.25 0 0 1-.25-.25Z" }) }),
  /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_primitives19.Path, { fillRule: "evenodd", clipRule: "evenodd", d: "M5.75 15v3c0 .138.112.25.25.25h3v1.5H6A1.75 1.75 0 0 1 4.25 18v-3h1.5Z" })
] });

// node_modules/@wordpress/icons/build-module/library/corner-bottom-right.mjs
var import_primitives20 = __toESM(require_primitives(), 1);
var import_jsx_runtime20 = __toESM(require_jsx_runtime(), 1);
var corner_bottom_right_default = /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_primitives20.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: [
  /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_primitives20.G, { opacity: ".25", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_primitives20.Path, { d: "M5.75 6A.25.25 0 0 1 6 5.75h3v-1.5H6A1.75 1.75 0 0 0 4.25 6v3h1.5V6ZM18 18.25h-3v1.5h3A1.75 1.75 0 0 0 19.75 18v-3h-1.5v3a.25.25 0 0 1-.25.25ZM18.25 9V6a.25.25 0 0 0-.25-.25h-3v-1.5h3c.966 0 1.75.784 1.75 1.75v3h-1.5ZM5.75 18v-3h-1.5v3c0 .966.784 1.75 1.75 1.75h3v-1.5H6a.25.25 0 0 1-.25-.25Z" }) }),
  /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_primitives20.Path, { fillRule: "evenodd", clipRule: "evenodd", d: "M15 18.25h3a.25.25 0 0 0 .25-.25v-3h1.5v3A1.75 1.75 0 0 1 18 19.75h-3v-1.5Z" })
] });

// node_modules/@wordpress/icons/build-module/library/corner-top-left.mjs
var import_primitives21 = __toESM(require_primitives(), 1);
var import_jsx_runtime21 = __toESM(require_jsx_runtime(), 1);
var corner_top_left_default = /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_primitives21.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: [
  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_primitives21.G, { opacity: ".25", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_primitives21.Path, { d: "M5.75 6A.25.25 0 0 1 6 5.75h3v-1.5H6A1.75 1.75 0 0 0 4.25 6v3h1.5V6ZM18 18.25h-3v1.5h3A1.75 1.75 0 0 0 19.75 18v-3h-1.5v3a.25.25 0 0 1-.25.25ZM18.25 9V6a.25.25 0 0 0-.25-.25h-3v-1.5h3c.966 0 1.75.784 1.75 1.75v3h-1.5ZM5.75 18v-3h-1.5v3c0 .966.784 1.75 1.75 1.75h3v-1.5H6a.25.25 0 0 1-.25-.25Z" }) }),
  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_primitives21.Path, { fillRule: "evenodd", clipRule: "evenodd", d: "M6 5.75a.25.25 0 0 0-.25.25v3h-1.5V6c0-.966.784-1.75 1.75-1.75h3v1.5H6Z" })
] });

// node_modules/@wordpress/icons/build-module/library/corner-top-right.mjs
var import_primitives22 = __toESM(require_primitives(), 1);
var import_jsx_runtime22 = __toESM(require_jsx_runtime(), 1);
var corner_top_right_default = /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_primitives22.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: [
  /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_primitives22.G, { opacity: ".25", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_primitives22.Path, { d: "M5.75 6A.25.25 0 0 1 6 5.75h3v-1.5H6A1.75 1.75 0 0 0 4.25 6v3h1.5V6ZM18 18.25h-3v1.5h3A1.75 1.75 0 0 0 19.75 18v-3h-1.5v3a.25.25 0 0 1-.25.25ZM18.25 9V6a.25.25 0 0 0-.25-.25h-3v-1.5h3c.966 0 1.75.784 1.75 1.75v3h-1.5ZM5.75 18v-3h-1.5v3c0 .966.784 1.75 1.75 1.75h3v-1.5H6a.25.25 0 0 1-.25-.25Z" }) }),
  /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_primitives22.Path, { fillRule: "evenodd", clipRule: "evenodd", d: "M18.25 9V6a.25.25 0 0 0-.25-.25h-3v-1.5h3c.966 0 1.75.784 1.75 1.75v3h-1.5Z" })
] });

// node_modules/@wordpress/icons/build-module/library/desktop.mjs
var import_primitives23 = __toESM(require_primitives(), 1);
var import_jsx_runtime23 = __toESM(require_jsx_runtime(), 1);
var desktop_default = /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_primitives23.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_primitives23.Path, { d: "M20.5 16h-.7V8c0-1.1-.9-2-2-2H6.2c-1.1 0-2 .9-2 2v8h-.7c-.8 0-1.5.7-1.5 1.5h20c0-.8-.7-1.5-1.5-1.5zM5.7 8c0-.3.2-.5.5-.5h11.6c.3 0 .5.2.5.5v7.6H5.7V8z" }) });

// node_modules/@wordpress/icons/build-module/library/download.mjs
var import_primitives24 = __toESM(require_primitives(), 1);
var import_jsx_runtime24 = __toESM(require_jsx_runtime(), 1);
var download_default = /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_primitives24.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_primitives24.Path, { d: "M18 11.3l-1-1.1-4 4V3h-1.5v11.3L7 10.2l-1 1.1 6.2 5.8 5.8-5.8zm.5 3.7v3.5h-13V15H4v5h16v-5h-1.5z" }) });

// node_modules/@wordpress/icons/build-module/library/drawer-right.mjs
var import_primitives25 = __toESM(require_primitives(), 1);
var import_jsx_runtime25 = __toESM(require_jsx_runtime(), 1);
var drawer_right_default = /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_primitives25.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_primitives25.Path, { fillRule: "evenodd", clipRule: "evenodd", d: "M18 4H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-4 14.5H6c-.3 0-.5-.2-.5-.5V6c0-.3.2-.5.5-.5h8v13zm4.5-.5c0 .3-.2.5-.5.5h-2.5v-13H18c.3 0 .5.2.5.5v12z" }) });

// node_modules/@wordpress/icons/build-module/library/external.mjs
var import_primitives26 = __toESM(require_primitives(), 1);
var import_jsx_runtime26 = __toESM(require_jsx_runtime(), 1);
var external_default = /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_primitives26.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_primitives26.Path, { d: "M19.5 4.5h-7V6h4.44l-5.97 5.97 1.06 1.06L18 7.06v4.44h1.5v-7Zm-13 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3H17v3a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h3V5.5h-3Z" }) });

// node_modules/@wordpress/icons/build-module/library/format-bold.mjs
var import_primitives27 = __toESM(require_primitives(), 1);
var import_jsx_runtime27 = __toESM(require_jsx_runtime(), 1);
var format_bold_default = /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_primitives27.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_primitives27.Path, { d: "M14.7 11.3c1-.6 1.5-1.6 1.5-3 0-2.3-1.3-3.4-4-3.4H7v14h5.8c1.4 0 2.5-.3 3.3-1 .8-.7 1.2-1.7 1.2-2.9.1-1.9-.8-3.1-2.6-3.7zm-5.1-4h2.3c.6 0 1.1.1 1.4.4.3.3.5.7.5 1.2s-.2 1-.5 1.2c-.3.3-.8.4-1.4.4H9.6V7.3zm4.6 9c-.4.3-1 .4-1.7.4H9.6v-3.9h2.9c.7 0 1.3.2 1.7.5.4.3.6.8.6 1.5s-.2 1.2-.6 1.5z" }) });

// node_modules/@wordpress/icons/build-module/library/format-italic.mjs
var import_primitives28 = __toESM(require_primitives(), 1);
var import_jsx_runtime28 = __toESM(require_jsx_runtime(), 1);
var format_italic_default = /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_primitives28.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_primitives28.Path, { d: "M12.5 5L10 19h1.9l2.5-14z" }) });

// node_modules/@wordpress/icons/build-module/library/format-uppercase.mjs
var import_primitives29 = __toESM(require_primitives(), 1);
var import_jsx_runtime29 = __toESM(require_jsx_runtime(), 1);
var format_uppercase_default = /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_primitives29.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_primitives29.Path, { d: "M6.1 6.8L2.1 18h1.6l1.1-3h4.3l1.1 3h1.6l-4-11.2H6.1zm-.8 6.8L7 8.9l1.7 4.7H5.3zm15.1-.7c-.4-.5-.9-.8-1.6-1 .4-.2.7-.5.8-.9.2-.4.3-.9.3-1.4 0-.9-.3-1.6-.8-2-.6-.5-1.3-.7-2.4-.7h-3.5V18h4.2c1.1 0 2-.3 2.6-.8.6-.6 1-1.4 1-2.4-.1-.8-.3-1.4-.6-1.9zm-5.7-4.7h1.8c.6 0 1.1.1 1.4.4.3.2.5.7.5 1.3 0 .6-.2 1.1-.5 1.3-.3.2-.8.4-1.4.4h-1.8V8.2zm4 8c-.4.3-.9.5-1.5.5h-2.6v-3.8h2.6c1.4 0 2 .6 2 1.9.1.6-.1 1-.5 1.4z" }) });

// node_modules/@wordpress/icons/build-module/library/globe.mjs
var import_primitives30 = __toESM(require_primitives(), 1);
var import_jsx_runtime30 = __toESM(require_jsx_runtime(), 1);
var globe_default = /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_primitives30.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_primitives30.Path, { d: "M12 4c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8Zm6.5 8c0 .6 0 1.2-.2 1.8h-2.7c0-.6.2-1.1.2-1.8s0-1.2-.2-1.8h2.7c.2.6.2 1.1.2 1.8Zm-.9-3.2h-2.4c-.3-.9-.7-1.8-1.1-2.4-.1-.2-.2-.4-.3-.5 1.6.5 3 1.6 3.8 3ZM12.8 17c-.3.5-.6 1-.8 1.3-.2-.3-.5-.8-.8-1.3-.3-.5-.6-1.1-.8-1.7h3.3c-.2.6-.5 1.2-.8 1.7Zm-2.9-3.2c-.1-.6-.2-1.1-.2-1.8s0-1.2.2-1.8H14c.1.6.2 1.1.2 1.8s0 1.2-.2 1.8H9.9ZM11.2 7c.3-.5.6-1 .8-1.3.2.3.5.8.8 1.3.3.5.6 1.1.8 1.7h-3.3c.2-.6.5-1.2.8-1.7Zm-1-1.2c-.1.2-.2.3-.3.5-.4.7-.8 1.5-1.1 2.4H6.4c.8-1.4 2.2-2.5 3.8-3Zm-1.8 8H5.7c-.2-.6-.2-1.1-.2-1.8s0-1.2.2-1.8h2.7c0 .6-.2 1.1-.2 1.8s0 1.2.2 1.8Zm-2 1.4h2.4c.3.9.7 1.8 1.1 2.4.1.2.2.4.3.5-1.6-.5-3-1.6-3.8-3Zm7.4 3c.1-.2.2-.3.3-.5.4-.7.8-1.5 1.1-2.4h2.4c-.8 1.4-2.2 2.5-3.8 3Z" }) });

// node_modules/@wordpress/icons/build-module/library/grid.mjs
var import_primitives31 = __toESM(require_primitives(), 1);
var import_jsx_runtime31 = __toESM(require_jsx_runtime(), 1);
var grid_default = /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_primitives31.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_primitives31.Path, { fillRule: "evenodd", clipRule: "evenodd", d: "m3 5c0-1.10457.89543-2 2-2h13.5c1.1046 0 2 .89543 2 2v13.5c0 1.1046-.8954 2-2 2h-13.5c-1.10457 0-2-.8954-2-2zm2-.5h6v6.5h-6.5v-6c0-.27614.22386-.5.5-.5zm-.5 8v6c0 .2761.22386.5.5.5h6v-6.5zm8 0v6.5h6c.2761 0 .5-.2239.5-.5v-6zm0-8v6.5h6.5v-6c0-.27614-.2239-.5-.5-.5z" }) });

// node_modules/@wordpress/icons/build-module/library/group.mjs
var import_primitives32 = __toESM(require_primitives(), 1);
var import_jsx_runtime32 = __toESM(require_jsx_runtime(), 1);
var group_default = /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_primitives32.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_primitives32.Path, { d: "M18 4h-7c-1.1 0-2 .9-2 2v3H6c-1.1 0-2 .9-2 2v7c0 1.1.9 2 2 2h7c1.1 0 2-.9 2-2v-3h3c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-4.5 14c0 .3-.2.5-.5.5H6c-.3 0-.5-.2-.5-.5v-7c0-.3.2-.5.5-.5h3V13c0 1.1.9 2 2 2h2.5v3zm0-4.5H11c-.3 0-.5-.2-.5-.5v-2.5H13c.3 0 .5.2.5.5v2.5zm5-.5c0 .3-.2.5-.5.5h-3V11c0-1.1-.9-2-2-2h-2.5V6c0-.3.2-.5.5-.5h7c.3 0 .5.2.5.5v7z" }) });

// node_modules/@wordpress/icons/build-module/library/image.mjs
var import_primitives33 = __toESM(require_primitives(), 1);
var import_jsx_runtime33 = __toESM(require_jsx_runtime(), 1);
var image_default = /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(import_primitives33.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(import_primitives33.Path, { d: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM5 4.5h14c.3 0 .5.2.5.5v8.4l-3-2.9c-.3-.3-.8-.3-1 0L11.9 14 9 12c-.3-.2-.6-.2-.8 0l-3.6 2.6V5c-.1-.3.1-.5.4-.5zm14 15H5c-.3 0-.5-.2-.5-.5v-2.4l4.1-3 3 1.9c.3.2.7.2.9-.1L16 12l3.5 3.4V19c0 .3-.2.5-.5.5z" }) });

// node_modules/@wordpress/icons/build-module/library/justify-bottom.mjs
var import_primitives34 = __toESM(require_primitives(), 1);
var import_jsx_runtime34 = __toESM(require_jsx_runtime(), 1);
var justify_bottom_default = /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_primitives34.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_primitives34.Path, { d: "M15 4H9v11h6V4zM4 18.5V20h16v-1.5H4z" }) });

// node_modules/@wordpress/icons/build-module/library/justify-center-vertical.mjs
var import_primitives35 = __toESM(require_primitives(), 1);
var import_jsx_runtime35 = __toESM(require_jsx_runtime(), 1);
var justify_center_vertical_default = /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(import_primitives35.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(import_primitives35.Path, { d: "M20 11h-5V4H9v7H4v1.5h5V20h6v-7.5h5z" }) });

// node_modules/@wordpress/icons/build-module/library/justify-center.mjs
var import_primitives36 = __toESM(require_primitives(), 1);
var import_jsx_runtime36 = __toESM(require_jsx_runtime(), 1);
var justify_center_default = /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_primitives36.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_primitives36.Path, { d: "M12.5 15v5H11v-5H4V9h7V4h1.5v5h7v6h-7Z" }) });

// node_modules/@wordpress/icons/build-module/library/justify-left.mjs
var import_primitives37 = __toESM(require_primitives(), 1);
var import_jsx_runtime37 = __toESM(require_jsx_runtime(), 1);
var justify_left_default = /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_primitives37.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_primitives37.Path, { d: "M9 9v6h11V9H9zM4 20h1.5V4H4v16z" }) });

// node_modules/@wordpress/icons/build-module/library/justify-right.mjs
var import_primitives38 = __toESM(require_primitives(), 1);
var import_jsx_runtime38 = __toESM(require_jsx_runtime(), 1);
var justify_right_default = /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_primitives38.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_primitives38.Path, { d: "M4 15h11V9H4v6zM18.5 4v16H20V4h-1.5z" }) });

// node_modules/@wordpress/icons/build-module/library/justify-space-between-vertical.mjs
var import_primitives39 = __toESM(require_primitives(), 1);
var import_jsx_runtime39 = __toESM(require_jsx_runtime(), 1);
var justify_space_between_vertical_default = /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_primitives39.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_primitives39.Path, { d: "M7 4H17V8L7 8V4ZM7 16L17 16V20L7 20V16ZM20 11.25H4V12.75H20V11.25Z" }) });

// node_modules/@wordpress/icons/build-module/library/justify-space-between.mjs
var import_primitives40 = __toESM(require_primitives(), 1);
var import_jsx_runtime40 = __toESM(require_jsx_runtime(), 1);
var justify_space_between_default = /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(import_primitives40.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(import_primitives40.Path, { d: "M9 15h6V9H9v6zm-5 5h1.5V4H4v16zM18.5 4v16H20V4h-1.5z" }) });

// node_modules/@wordpress/icons/build-module/library/justify-stretch-vertical.mjs
var import_primitives41 = __toESM(require_primitives(), 1);
var import_jsx_runtime41 = __toESM(require_jsx_runtime(), 1);
var justify_stretch_vertical_default = /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(import_primitives41.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(import_primitives41.Path, { d: "M4 4L20 4L20 5.5L4 5.5L4 4ZM10 7L14 7L14 17L10 17L10 7ZM20 18.5L4 18.5L4 20L20 20L20 18.5Z" }) });

// node_modules/@wordpress/icons/build-module/library/justify-stretch.mjs
var import_primitives42 = __toESM(require_primitives(), 1);
var import_jsx_runtime42 = __toESM(require_jsx_runtime(), 1);
var justify_stretch_default = /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(import_primitives42.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(import_primitives42.Path, { d: "M4 4H5.5V20H4V4ZM7 10L17 10V14L7 14V10ZM20 4H18.5V20H20V4Z" }) });

// node_modules/@wordpress/icons/build-module/library/justify-top.mjs
var import_primitives43 = __toESM(require_primitives(), 1);
var import_jsx_runtime43 = __toESM(require_jsx_runtime(), 1);
var justify_top_default = /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(import_primitives43.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(import_primitives43.Path, { d: "M9 20h6V9H9v11zM4 4v1.5h16V4H4z" }) });

// node_modules/@wordpress/icons/build-module/library/keyboard-return.mjs
var import_primitives44 = __toESM(require_primitives(), 1);
var import_jsx_runtime44 = __toESM(require_jsx_runtime(), 1);
var keyboard_return_default = /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_primitives44.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_primitives44.Path, { d: "m6.734 16.106 2.176-2.38-1.093-1.028-3.846 4.158 3.846 4.158 1.093-1.028-2.176-2.38h2.811c1.125 0 2.25.03 3.374 0 1.428-.001 3.362-.25 4.963-1.277 1.66-1.065 2.868-2.906 2.868-5.859 0-2.479-1.327-4.896-3.65-5.93-1.82-.813-3.044-.8-4.806-.788l-.567.002v1.5c.184 0 .368 0 .553-.002 1.82-.007 2.704-.014 4.21.657 1.854.827 2.76 2.657 2.76 4.561 0 2.472-.973 3.824-2.178 4.596-1.258.807-2.864 1.04-4.163 1.04h-.02c-1.115.03-2.229 0-3.344 0H6.734Z" }) });

// node_modules/@wordpress/icons/build-module/library/line-solid.mjs
var import_primitives45 = __toESM(require_primitives(), 1);
var import_jsx_runtime45 = __toESM(require_jsx_runtime(), 1);
var line_solid_default = /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(import_primitives45.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(import_primitives45.Path, { d: "M5 11.25h14v1.5H5z" }) });

// node_modules/@wordpress/icons/build-module/library/link-off.mjs
var import_primitives46 = __toESM(require_primitives(), 1);
var import_jsx_runtime46 = __toESM(require_jsx_runtime(), 1);
var link_off_default = /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(import_primitives46.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(import_primitives46.Path, { d: "M17.031 4.703 15.576 4l-1.56 3H14v.03l-2.324 4.47H9.5V13h1.396l-1.502 2.889h-.95a3.694 3.694 0 0 1 0-7.389H10V7H8.444a5.194 5.194 0 1 0 0 10.389h.17L7.5 19.53l1.416.719L15.049 8.5h.507a3.694 3.694 0 0 1 0 7.39H14v1.5h1.556a5.194 5.194 0 0 0 .273-10.383l1.202-2.304Z" }) });

// node_modules/@wordpress/icons/build-module/library/link.mjs
var import_primitives47 = __toESM(require_primitives(), 1);
var import_jsx_runtime47 = __toESM(require_jsx_runtime(), 1);
var link_default = /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(import_primitives47.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(import_primitives47.Path, { d: "M10 17.389H8.444A5.194 5.194 0 1 1 8.444 7H10v1.5H8.444a3.694 3.694 0 0 0 0 7.389H10v1.5ZM14 7h1.556a5.194 5.194 0 0 1 0 10.39H14v-1.5h1.556a3.694 3.694 0 0 0 0-7.39H14V7Zm-4.5 6h5v-1.5h-5V13Z" }) });

// node_modules/@wordpress/icons/build-module/library/list-view.mjs
var import_primitives48 = __toESM(require_primitives(), 1);
var import_jsx_runtime48 = __toESM(require_jsx_runtime(), 1);
var list_view_default = /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_primitives48.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_primitives48.Path, { d: "M3 6h11v1.5H3V6Zm3.5 5.5h11V13h-11v-1.5ZM21 17H10v1.5h11V17Z" }) });

// node_modules/@wordpress/icons/build-module/library/lock.mjs
var import_primitives49 = __toESM(require_primitives(), 1);
var import_jsx_runtime49 = __toESM(require_jsx_runtime(), 1);
var lock_default = /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_primitives49.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_primitives49.Path, { d: "M17 10h-1.2V7c0-2.1-1.7-3.8-3.8-3.8-2.1 0-3.8 1.7-3.8 3.8v3H7c-.6 0-1 .4-1 1v8c0 .6.4 1 1 1h10c.6 0 1-.4 1-1v-8c0-.6-.4-1-1-1zm-2.8 0H9.8V7c0-1.2 1-2.2 2.2-2.2s2.2 1 2.2 2.2v3z" }) });

// node_modules/@wordpress/icons/build-module/library/media.mjs
var import_primitives50 = __toESM(require_primitives(), 1);
var import_jsx_runtime50 = __toESM(require_jsx_runtime(), 1);
var media_default = /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)(import_primitives50.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: [
  /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(import_primitives50.Path, { d: "m7 6.5 4 2.5-4 2.5z" }),
  /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(import_primitives50.Path, { fillRule: "evenodd", clipRule: "evenodd", d: "m5 3c-1.10457 0-2 .89543-2 2v14c0 1.1046.89543 2 2 2h14c1.1046 0 2-.8954 2-2v-14c0-1.10457-.8954-2-2-2zm14 1.5h-14c-.27614 0-.5.22386-.5.5v10.7072l3.62953-2.6465c.25108-.1831.58905-.1924.84981-.0234l2.92666 1.8969 3.5712-3.4719c.2911-.2831.7545-.2831 1.0456 0l2.9772 2.8945v-9.3568c0-.27614-.2239-.5-.5-.5zm-14.5 14.5v-1.4364l4.09643-2.987 2.99567 1.9417c.2936.1903.6798.1523.9307-.0917l3.4772-3.3806 3.4772 3.3806.0228-.0234v2.5968c0 .2761-.2239.5-.5.5h-14c-.27614 0-.5-.2239-.5-.5z" })
] });

// node_modules/@wordpress/icons/build-module/library/mobile.mjs
var import_primitives51 = __toESM(require_primitives(), 1);
var import_jsx_runtime51 = __toESM(require_jsx_runtime(), 1);
var mobile_default = /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(import_primitives51.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(import_primitives51.Path, { d: "M15 4H9c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm.5 14c0 .3-.2.5-.5.5H9c-.3 0-.5-.2-.5-.5V6c0-.3.2-.5.5-.5h6c.3 0 .5.2.5.5v12zm-4.5-.5h2V16h-2v1.5z" }) });

// node_modules/@wordpress/icons/build-module/library/more-vertical.mjs
var import_primitives52 = __toESM(require_primitives(), 1);
var import_jsx_runtime52 = __toESM(require_jsx_runtime(), 1);
var more_vertical_default = /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(import_primitives52.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(import_primitives52.Path, { d: "M13 19h-2v-2h2v2zm0-6h-2v-2h2v2zm0-6h-2V5h2v2z" }) });

// node_modules/@wordpress/icons/build-module/library/page.mjs
var import_primitives53 = __toESM(require_primitives(), 1);
var import_jsx_runtime53 = __toESM(require_jsx_runtime(), 1);
var page_default = /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)(import_primitives53.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: [
  /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(import_primitives53.Path, { d: "M15.5 7.5h-7V9h7V7.5Zm-7 3.5h7v1.5h-7V11Zm7 3.5h-7V16h7v-1.5Z" }),
  /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(import_primitives53.Path, { d: "M17 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2ZM7 5.5h10a.5.5 0 0 1 .5.5v12a.5.5 0 0 1-.5.5H7a.5.5 0 0 1-.5-.5V6a.5.5 0 0 1 .5-.5Z" })
] });

// node_modules/@wordpress/icons/build-module/library/pages.mjs
var import_primitives54 = __toESM(require_primitives(), 1);
var import_jsx_runtime54 = __toESM(require_jsx_runtime(), 1);
var pages_default = /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(import_primitives54.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: [
  /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_primitives54.Path, { d: "M14.5 5.5h-7V7h7V5.5ZM7.5 9h7v1.5h-7V9Zm7 3.5h-7V14h7v-1.5Z" }),
  /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_primitives54.Path, { d: "M16 2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2ZM6 3.5h10a.5.5 0 0 1 .5.5v12a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5Z" }),
  /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_primitives54.Path, { d: "M20 8v11c0 .69-.31 1-.999 1H6v1.5h13.001c1.52 0 2.499-.982 2.499-2.5V8H20Z" })
] });

// node_modules/@wordpress/icons/build-module/library/paragraph.mjs
var import_primitives55 = __toESM(require_primitives(), 1);
var import_jsx_runtime55 = __toESM(require_jsx_runtime(), 1);
var paragraph_default = /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(import_primitives55.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(import_primitives55.Path, { d: "m9.99609 14v-.2251l.00391.0001v6.225h1.5v-14.5h2.5v14.5h1.5v-14.5h3v-1.5h-8.50391c-2.76142 0-5 2.23858-5 5 0 2.7614 2.23858 5 5 5z" }) });

// node_modules/@wordpress/icons/build-module/library/pencil.mjs
var import_primitives56 = __toESM(require_primitives(), 1);
var import_jsx_runtime56 = __toESM(require_jsx_runtime(), 1);
var pencil_default = /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(import_primitives56.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(import_primitives56.Path, { d: "m19 7-3-3-8.5 8.5-1 4 4-1L19 7Zm-7 11.5H5V20h7v-1.5Z" }) });

// node_modules/@wordpress/icons/build-module/library/plus.mjs
var import_primitives57 = __toESM(require_primitives(), 1);
var import_jsx_runtime57 = __toESM(require_jsx_runtime(), 1);
var plus_default = /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(import_primitives57.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(import_primitives57.Path, { d: "M11 12.5V17.5H12.5V12.5H17.5V11H12.5V6H11V11H6V12.5H11Z" }) });

// node_modules/@wordpress/icons/build-module/library/redo.mjs
var import_primitives58 = __toESM(require_primitives(), 1);
var import_jsx_runtime58 = __toESM(require_jsx_runtime(), 1);
var redo_default = /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(import_primitives58.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(import_primitives58.Path, { d: "M15.6 6.5l-1.1 1 2.9 3.3H8c-.9 0-1.7.3-2.3.9-1.4 1.5-1.4 4.2-1.4 5.6v.2h1.5v-.3c0-1.1 0-3.5 1-4.5.3-.3.7-.5 1.3-.5h9.2L14.5 15l1.1 1.1 4.6-4.6-4.6-5z" }) });

// node_modules/@wordpress/icons/build-module/library/reset.mjs
var import_primitives59 = __toESM(require_primitives(), 1);
var import_jsx_runtime59 = __toESM(require_jsx_runtime(), 1);
var reset_default = /* @__PURE__ */ (0, import_jsx_runtime59.jsx)(import_primitives59.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime59.jsx)(import_primitives59.Path, { d: "M7 11.5h10V13H7z" }) });

// node_modules/@wordpress/icons/build-module/library/row.mjs
var import_primitives60 = __toESM(require_primitives(), 1);
var import_jsx_runtime60 = __toESM(require_jsx_runtime(), 1);
var row_default = /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(import_primitives60.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(import_primitives60.Path, { d: "M4 6.5h5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4V16h5a.5.5 0 0 0 .5-.5v-7A.5.5 0 0 0 9 8H4V6.5Zm16 0h-5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h5V16h-5a.5.5 0 0 1-.5-.5v-7A.5.5 0 0 1 15 8h5V6.5Z" }) });

// node_modules/@wordpress/icons/build-module/library/seen.mjs
var import_primitives61 = __toESM(require_primitives(), 1);
var import_jsx_runtime61 = __toESM(require_jsx_runtime(), 1);
var seen_default = /* @__PURE__ */ (0, import_jsx_runtime61.jsx)(import_primitives61.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime61.jsx)(import_primitives61.Path, { d: "M3.99961 13C4.67043 13.3354 4.6703 13.3357 4.67017 13.3359L4.67298 13.3305C4.67621 13.3242 4.68184 13.3135 4.68988 13.2985C4.70595 13.2686 4.7316 13.2218 4.76695 13.1608C4.8377 13.0385 4.94692 12.8592 5.09541 12.6419C5.39312 12.2062 5.84436 11.624 6.45435 11.0431C7.67308 9.88241 9.49719 8.75 11.9996 8.75C14.502 8.75 16.3261 9.88241 17.5449 11.0431C18.1549 11.624 18.6061 12.2062 18.9038 12.6419C19.0523 12.8592 19.1615 13.0385 19.2323 13.1608C19.2676 13.2218 19.2933 13.2686 19.3093 13.2985C19.3174 13.3135 19.323 13.3242 19.3262 13.3305L19.3291 13.3359C19.3289 13.3357 19.3288 13.3354 19.9996 13C20.6704 12.6646 20.6703 12.6643 20.6701 12.664L20.6697 12.6632L20.6688 12.6614L20.6662 12.6563L20.6583 12.6408C20.6517 12.6282 20.6427 12.6108 20.631 12.5892C20.6078 12.5459 20.5744 12.4852 20.5306 12.4096C20.4432 12.2584 20.3141 12.0471 20.1423 11.7956C19.7994 11.2938 19.2819 10.626 18.5794 9.9569C17.1731 8.61759 14.9972 7.25 11.9996 7.25C9.00203 7.25 6.82614 8.61759 5.41987 9.9569C4.71736 10.626 4.19984 11.2938 3.85694 11.7956C3.68511 12.0471 3.55605 12.2584 3.4686 12.4096C3.42484 12.4852 3.39142 12.5459 3.36818 12.5892C3.35656 12.6108 3.34748 12.6282 3.34092 12.6408L3.33297 12.6563L3.33041 12.6614L3.32948 12.6632L3.32911 12.664C3.32894 12.6643 3.32879 12.6646 3.99961 13ZM11.9996 16C13.9326 16 15.4996 14.433 15.4996 12.5C15.4996 10.567 13.9326 9 11.9996 9C10.0666 9 8.49961 10.567 8.49961 12.5C8.49961 14.433 10.0666 16 11.9996 16Z" }) });

// node_modules/@wordpress/icons/build-module/library/separator.mjs
var import_primitives62 = __toESM(require_primitives(), 1);
var import_jsx_runtime62 = __toESM(require_jsx_runtime(), 1);
var separator_default = /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(import_primitives62.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(import_primitives62.Path, { d: "M4.5 12.5v4H3V7h1.5v3.987h15V7H21v9.5h-1.5v-4h-15Z" }) });

// node_modules/@wordpress/icons/build-module/library/settings.mjs
var import_primitives63 = __toESM(require_primitives(), 1);
var import_jsx_runtime63 = __toESM(require_jsx_runtime(), 1);
var settings_default = /* @__PURE__ */ (0, import_jsx_runtime63.jsxs)(import_primitives63.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: [
  /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(import_primitives63.Path, { d: "m19 7.5h-7.628c-.3089-.87389-1.1423-1.5-2.122-1.5-.97966 0-1.81309.62611-2.12197 1.5h-2.12803v1.5h2.12803c.30888.87389 1.14231 1.5 2.12197 1.5.9797 0 1.8131-.62611 2.122-1.5h7.628z" }),
  /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(import_primitives63.Path, { d: "m19 15h-2.128c-.3089-.8739-1.1423-1.5-2.122-1.5s-1.8131.6261-2.122 1.5h-7.628v1.5h7.628c.3089.8739 1.1423 1.5 2.122 1.5s1.8131-.6261 2.122-1.5h2.128z" })
] });

// node_modules/@wordpress/icons/build-module/library/site-logo.mjs
var import_primitives64 = __toESM(require_primitives(), 1);
var import_jsx_runtime64 = __toESM(require_jsx_runtime(), 1);
var site_logo_default = /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(import_primitives64.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(import_primitives64.Path, { d: "M12 4c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8Zm0 1.5c3.4 0 6.2 2.7 6.5 6l-1.2-.6-.8-.4c-.1 0-.2 0-.3-.1H16c-.1-.2-.4-.2-.7 0l-2.9 2.1L9 11.3h-.7L5.5 13v-1.1c0-3.6 2.9-6.5 6.5-6.5Zm0 13c-2.7 0-5-1.7-6-4l2.8-1.7 3.5 1.2h.4s.2 0 .4-.2l2.9-2.1.4.2c.6.3 1.4.7 2.1 1.1-.5 3.1-3.2 5.4-6.4 5.4Z" }) });

// node_modules/@wordpress/icons/build-module/library/square.mjs
var import_primitives65 = __toESM(require_primitives(), 1);
var import_jsx_runtime65 = __toESM(require_jsx_runtime(), 1);
var square_default = /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(import_primitives65.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(import_primitives65.Path, { fill: "none", d: "M5.75 12.75V18.25H11.25M12.75 5.75H18.25V11.25", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "square" }) });

// node_modules/@wordpress/icons/build-module/library/stack.mjs
var import_primitives66 = __toESM(require_primitives(), 1);
var import_jsx_runtime66 = __toESM(require_jsx_runtime(), 1);
var stack_default = /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(import_primitives66.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(import_primitives66.Path, { d: "M17.5 4v5a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2V4H8v5a.5.5 0 0 0 .5.5h7A.5.5 0 0 0 16 9V4h1.5Zm0 16v-5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v5H8v-5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 .5.5v5h1.5Z" }) });

// node_modules/@wordpress/icons/build-module/library/tablet.mjs
var import_primitives67 = __toESM(require_primitives(), 1);
var import_jsx_runtime67 = __toESM(require_jsx_runtime(), 1);
var tablet_default = /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(import_primitives67.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(import_primitives67.Path, { d: "M17 4H7c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm.5 14c0 .3-.2.5-.5.5H7c-.3 0-.5-.2-.5-.5V6c0-.3.2-.5.5-.5h10c.3 0 .5.2.5.5v12zm-7.5-.5h4V16h-4v1.5z" }) });

// node_modules/@wordpress/icons/build-module/library/trash.mjs
var import_primitives68 = __toESM(require_primitives(), 1);
var import_jsx_runtime68 = __toESM(require_jsx_runtime(), 1);
var trash_default = /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(import_primitives68.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(import_primitives68.Path, { fillRule: "evenodd", clipRule: "evenodd", d: "M12 5.5A2.25 2.25 0 0 0 9.878 7h4.244A2.251 2.251 0 0 0 12 5.5ZM12 4a3.751 3.751 0 0 0-3.675 3H5v1.5h1.27l.818 8.997a2.75 2.75 0 0 0 2.739 2.501h4.347a2.75 2.75 0 0 0 2.738-2.5L17.73 8.5H19V7h-3.325A3.751 3.751 0 0 0 12 4Zm4.224 4.5H7.776l.806 8.861a1.25 1.25 0 0 0 1.245 1.137h4.347a1.25 1.25 0 0 0 1.245-1.137l.805-8.861Z" }) });

// node_modules/@wordpress/icons/build-module/library/undo.mjs
var import_primitives69 = __toESM(require_primitives(), 1);
var import_jsx_runtime69 = __toESM(require_jsx_runtime(), 1);
var undo_default = /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_primitives69.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_primitives69.Path, { d: "M18.3 11.7c-.6-.6-1.4-.9-2.3-.9H6.7l2.9-3.3-1.1-1-4.5 5L8.5 16l1-1-2.7-2.7H16c.5 0 .9.2 1.3.5 1 1 1 3.4 1 4.5v.3h1.5v-.2c0-1.5 0-4.3-1.5-5.7z" }) });

// node_modules/@wordpress/icons/build-module/library/unlock.mjs
var import_primitives70 = __toESM(require_primitives(), 1);
var import_jsx_runtime70 = __toESM(require_jsx_runtime(), 1);
var unlock_default = /* @__PURE__ */ (0, import_jsx_runtime70.jsx)(import_primitives70.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime70.jsx)(import_primitives70.Path, { d: "M17 10h-1.2V7c0-2.1-1.7-3.8-3.8-3.8-2.1 0-3.8 1.7-3.8 3.8h1.5c0-1.2 1-2.2 2.2-2.2s2.2 1 2.2 2.2v3H7c-.6 0-1 .4-1 1v8c0 .6.4 1 1 1h10c.6 0 1-.4 1-1v-8c0-.6-.4-1-1-1z" }) });

// node_modules/@wordpress/icons/build-module/library/unseen.mjs
var import_primitives71 = __toESM(require_primitives(), 1);
var import_jsx_runtime71 = __toESM(require_jsx_runtime(), 1);
var unseen_default = /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(import_primitives71.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(import_primitives71.Path, { d: "M20.7 12.7s0-.1-.1-.2c0-.2-.2-.4-.4-.6-.3-.5-.9-1.2-1.6-1.8-.7-.6-1.5-1.3-2.6-1.8l-.6 1.4c.9.4 1.6 1 2.1 1.5.6.6 1.1 1.2 1.4 1.6.1.2.3.4.3.5v.1l.7-.3.7-.3Zm-5.2-9.3-1.8 4c-.5-.1-1.1-.2-1.7-.2-3 0-5.2 1.4-6.6 2.7-.7.7-1.2 1.3-1.6 1.8-.2.3-.3.5-.4.6 0 0 0 .1-.1.2s0 0 .7.3l.7.3V13c0-.1.2-.3.3-.5.3-.4.7-1 1.4-1.6 1.2-1.2 3-2.3 5.5-2.3H13v.3c-.4 0-.8-.1-1.1-.1-1.9 0-3.5 1.6-3.5 3.5s.6 2.3 1.6 2.9l-2 4.4.9.4 7.6-16.2-.9-.4Zm-3 12.6c1.7-.2 3-1.7 3-3.5s-.2-1.4-.6-1.9L12.4 16Z" }) });

// node_modules/@wordpress/icons/build-module/library/upload.mjs
var import_primitives72 = __toESM(require_primitives(), 1);
var import_jsx_runtime72 = __toESM(require_jsx_runtime(), 1);
var upload_default = /* @__PURE__ */ (0, import_jsx_runtime72.jsx)(import_primitives72.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime72.jsx)(import_primitives72.Path, { d: "M18.5 15v3.5H13V6.7l4.5 4.1 1-1.1-6.2-5.8-5.8 5.8 1 1.1 4-4v11.7h-6V15H4v5h16v-5z" }) });

// src/editor/commands.ts
var import_i18n2 = __toESM(require_i18n());

// src/editor/inserter-items.ts
var import_i18n = __toESM(require_i18n());
function insertItems() {
  return [
    { type: "text", title: (0, import_i18n.__)("Text", "evcert"), keywords: "paragraph heading title" },
    { type: "line", title: (0, import_i18n.__)("Line", "evcert"), keywords: "separator rule divider" },
    { type: "rect", title: (0, import_i18n.__)("Rectangle", "evcert"), keywords: "square shape box frame" },
    { type: "ellipse", title: (0, import_i18n.__)("Ellipse", "evcert"), keywords: "circle shape ring" },
    { type: "group", title: (0, import_i18n.__)("Group", "evcert"), keywords: "container row stack grid layout wrapper section" },
    { type: "image", title: (0, import_i18n.__)("Image", "evcert"), keywords: "logo picture png jpg" },
    { type: "svg", title: (0, import_i18n.__)("SVG", "evcert"), keywords: "icon logo ornament vector path" },
    { type: "logo", title: (0, import_i18n.__)("Logo", "evcert"), keywords: "logo picture community brand badge" },
    { type: "date-of-emission", title: (0, import_i18n.__)("Date of emission", "evcert"), keywords: "date issue issued emission calendar" },
    { type: "signature", title: (0, import_i18n.__)("Signature", "evcert"), keywords: "signer autograph sign name" },
    { type: "verification", title: (0, import_i18n.__)("Verification", "evcert"), keywords: "qr code verify authenticity hint" }
  ];
}

// src/editor/commands.ts
function editorCommands(s) {
  const some = s.selection.ids.length > 0;
  const several = s.selection.ids.length > 1;
  const make = (name, label, icon2, action, disabled = false) => ({ name: `evcert/editor-${name}`, label, icon: icon2, disabled, action });
  const out = [
    make("save", (0, import_i18n2.__)("Save", "evcert"), "check", { do: "save" }, s.status !== "dirty" && s.status !== "error"),
    make("undo", (0, import_i18n2.__)("Undo", "evcert"), "undo", { do: "undo" }, !s.canUndo),
    make("redo", (0, import_i18n2.__)("Redo", "evcert"), "redo", { do: "redo" }, !s.canRedo),
    make("add", (0, import_i18n2.__)("Add a block", "evcert"), "plus", { do: "open-inserter" }),
    ...insertItems().map((item) => make(`add-${item.type}`, (0, import_i18n2.sprintf)(
      /* translators: %s: the name of an element (Text, Line, Rectangle…). */
      (0, import_i18n2.__)("Add %s", "evcert"),
      item.title
    ), "plus", { do: "insert", type: item.type })),
    make("layers", s.panel === "layers" ? (0, import_i18n2.__)("Close List View", "evcert") : (0, import_i18n2.__)("Open List View", "evcert"), "listView", { do: "toggle-list" }),
    make("sidebar", (0, import_i18n2.__)("Show or hide the Settings panel", "evcert"), "drawerRight", { do: "toggle-settings" }),
    make("tab-design", (0, import_i18n2.__)("Open the Certificate tab", "evcert"), "drawerRight", { do: "tab-design" }),
    make("tab-block", (0, import_i18n2.__)("Open the Block tab", "evcert"), "drawerRight", { do: "tab-block" }, !some),
    ...s.declaration ? [make("side", s.side === "back" ? (0, import_i18n2.__)("Show the certificate", "evcert") : (0, import_i18n2.__)("Show the declaration", "evcert"), "pages", { do: "toggle-side" })] : [],
    make("preview", (0, import_i18n2.__)("Preview in a new tab", "evcert"), "external", { do: "preview" }),
    ...s.darkEnabled ? [make("dark", s.dark ? (0, import_i18n2.__)("Switch to light colors", "evcert") : (0, import_i18n2.__)("Switch to dark colors", "evcert"), "seen", { do: "toggle-dark" })] : [],
    ...s.languages.length > 1 ? s.languages.filter((l) => l.value !== s.language).map((l) => make(`language-${l.value}`, (0, import_i18n2.sprintf)(
      /* translators: %s: the name of a language. */
      (0, import_i18n2.__)("Edit the texts in %s", "evcert"),
      l.label
    ), "globe", { do: "language", language: l.value })) : [],
    make("fit-horizontal", (0, import_i18n2.__)("Fit horizontal", "evcert"), "seen", { do: "fit", mode: "horizontal" }),
    make("fit-vertical", (0, import_i18n2.__)("Fit vertical", "evcert"), "seen", { do: "fit", mode: "vertical" }),
    make("fit-view", (0, import_i18n2.__)("Fit view", "evcert"), "seen", { do: "fit", mode: "view" }),
    make("zoom-in", (0, import_i18n2.__)("Zoom in", "evcert"), "seen", { do: "zoom-in" }),
    make("zoom-out", (0, import_i18n2.__)("Zoom out", "evcert"), "seen", { do: "zoom-out" }),
    make("zoom-100", (0, import_i18n2.__)("Zoom to 100%", "evcert"), "seen", { do: "zoom-100" }),
    make("select-all", (0, import_i18n2.__)("Select all", "evcert"), "check", { do: "select-all" }, s.elementCount === 0),
    make("duplicate", (0, import_i18n2.__)("Duplicate", "evcert"), "copy", { do: "duplicate" }, !some),
    make("delete", (0, import_i18n2.__)("Delete", "evcert"), "trash", { do: "delete" }, !some || !s.selection.canDelete),
    make("group", (0, import_i18n2.__)("Group", "evcert"), "group", { do: "group" }, !some),
    make("ungroup", (0, import_i18n2.__)("Ungroup", "evcert"), "group", { do: "ungroup" }, !(s.selection.oneGroup && s.selection.ids.length === 1)),
    make("lock", s.selection.allLocked && some ? (0, import_i18n2.__)("Unlock", "evcert") : (0, import_i18n2.__)("Lock", "evcert"), "lock", { do: "toggle-lock" }, !some),
    make("hide", s.selection.allHidden && some ? (0, import_i18n2.__)("Show", "evcert") : (0, import_i18n2.__)("Hide", "evcert"), "seen", { do: "toggle-hide" }, !some),
    make("rename", (0, import_i18n2.__)("Rename", "evcert"), "pencil", { do: "rename" }, s.selection.ids.length !== 1),
    make("rename-template", (0, import_i18n2.__)("Rename template", "evcert"), "pencil", { do: "rename-template" }),
    make("add-before", (0, import_i18n2.__)("Add before", "evcert"), "plus", { do: "add-beside", where: "before" }, s.selection.ids.length !== 1),
    make("add-after", (0, import_i18n2.__)("Add after", "evcert"), "plus", { do: "add-beside", where: "after" }, s.selection.ids.length !== 1),
    make("front", (0, import_i18n2.__)("Bring to front", "evcert"), "arrowUp", { do: "order", to: "top" }, !some),
    make("forward", (0, import_i18n2.__)("Bring forward", "evcert"), "arrowUp", { do: "order", to: "up" }, !some),
    make("backward", (0, import_i18n2.__)("Send backward", "evcert"), "arrowDown", { do: "order", to: "down" }, !some),
    make("back", (0, import_i18n2.__)("Send to back", "evcert"), "arrowDown", { do: "order", to: "bottom" }, !some),
    ...[
      ["left", (0, import_i18n2.__)("Align left", "evcert")],
      ["center", (0, import_i18n2.__)("Align center", "evcert")],
      ["right", (0, import_i18n2.__)("Align right", "evcert")],
      ["top", (0, import_i18n2.__)("Align top", "evcert")],
      ["middle", (0, import_i18n2.__)("Align middle", "evcert")],
      ["bottom", (0, import_i18n2.__)("Align bottom", "evcert")]
    ].map(([side, label]) => make(`align-${side}`, label, `align-${side}`, { do: "align", side }, !several)),
    make("export", (0, import_i18n2.__)("Export", "evcert"), "download", { do: "export" }),
    make("export-zip", (0, import_i18n2.__)("Export with its files (.zip)", "evcert"), "download", { do: "export-zip" }, !s.hasFiles),
    make("import", (0, import_i18n2.__)("Import\u2026", "evcert"), "upload", { do: "import" }),
    make("clear", (0, import_i18n2.__)("Clear the design", "evcert"), "trash", { do: "clear" }),
    make("restore", (0, import_i18n2.__)("Restore", "evcert"), "upload", { do: "restore" }),
    make("go-templates", (0, import_i18n2.__)("Go to Templates", "evcert"), "chevronLeft", { do: "go", where: "templates" }, !s.hasUrl.templates),
    make("go-certificates", (0, import_i18n2.__)("Go to Certificates", "evcert"), "chevronLeft", { do: "go", where: "certificates" }, !s.hasUrl.certificates),
    make("go-events", (0, import_i18n2.__)("Go to Events", "evcert"), "chevronLeft", { do: "go", where: "events" }, !s.hasUrl.events),
    make("go-quick", (0, import_i18n2.__)("Go to Quick generator", "evcert"), "chevronLeft", { do: "go", where: "quick" }, !s.hasUrl.quick),
    make("go-settings", (0, import_i18n2.__)("Go to Settings", "evcert"), "chevronLeft", { do: "go", where: "settings" }, !s.hasUrl.settings)
  ];
  return out;
}

// src/editor/view-menu.ts
var WHEN_ONLY_PREVIEW = "button";
var normalizeLocale = (locale) => locale.replace("-", "_");
function languageChoices(locales, siteLocale) {
  const site = normalizeLocale(siteLocale);
  const seen = /* @__PURE__ */ new Set();
  const list = locales.map((l) => ({ value: normalizeLocale(l.locale), label: l.name })).filter((l) => !seen.has(l.value) && !!seen.add(l.value)).map((l) => ({ ...l, isDefault: l.value === site }));
  return [...list.filter((l) => l.isDefault), ...list.filter((l) => !l.isDefault)];
}
function viewMenu(input) {
  const languages = languageChoices(input.locales, input.siteLocale).length > 1;
  const groups = [
    ...input.screenViews ? ["devices", "orientation"] : [],
    ...languages ? ["languages"] : [],
    ...input.darkEnabled ? ["dark"] : [],
    "preview"
  ];
  const onlyPreview = groups.length === 1;
  const mode = input.whenOnlyPreview || WHEN_ONLY_PREVIEW;
  const icon2 = input.screenViews && input.device !== "page" ? input.device : languages ? "globe" : "view";
  return {
    show: !onlyPreview || mode === "menu",
    icon: icon2,
    groups,
    previewDisabled: !input.previewAvailable,
    ...onlyPreview && mode === "button" ? { button: true } : {}
  };
}

// src/editor/Editor.tsx
var import_element28 = __toESM(require_element());
var import_i18n46 = __toESM(require_i18n());

// src/editor/shortcuts.ts
var isMac = (platform) => /Mac|iP(hone|ad)/.test(platform);
var display = (mac) => {
  const upper = (key) => key.toUpperCase();
  return {
    /** Cmd (Mac) or Ctrl. */
    primary: (key) => mac ? `\u2318${upper(key)}` : `Ctrl+${upper(key)}`,
    /** Shift + Cmd (Mac) or Ctrl + Shift. */
    primaryShift: (key) => mac ? `\u21E7\u2318${upper(key)}` : `Ctrl+Shift+${upper(key)}`,
    /** Option + Cmd (Mac) or Ctrl + Alt: the core's "primaryAlt" modifier. */
    primaryAlt: (key) => mac ? `\u2325\u2318${upper(key)}` : `Ctrl+Alt+${upper(key)}`,
    /** Ctrl + Option (Mac) or Shift + Alt: the core's "access" modifier. */
    access: (key) => mac ? `\u2303\u2325${upper(key)}` : `Shift+Alt+${upper(key)}`
  };
};
var redoShortcut = (mac) => mac ? display(true).primaryShift("z") : display(false).primary("y");
var headerKey = (event, mac) => {
  const mod = event.metaKey || event.ctrlKey;
  const letter = event.key.toLowerCase();
  if (mod && event.shiftKey && !event.altKey && event.code === "Comma") {
    return "toggle-settings";
  }
  if (event.code === "KeyO" && event.altKey && (mac ? event.ctrlKey && !event.metaKey && !event.shiftKey : event.shiftKey && !event.ctrlKey && !event.metaKey)) {
    return "toggle-list";
  }
  if (mod && !event.altKey && letter === "z") {
    return event.shiftKey ? "redo" : "undo";
  }
  if (!mac && event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey && letter === "y") {
    return "redo";
  }
  if (mod && !event.altKey && letter === "s") {
    return "save";
  }
  return null;
};
var blockKey = (event, mac) => {
  const primary = mac ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey;
  const letter = event.key.toLowerCase();
  if (primary && !event.altKey) {
    if (event.shiftKey && letter === "d") {
      return "duplicate";
    }
    if (event.shiftKey && letter === "h") {
      return "toggle-visibility";
    }
    if (letter === "g") {
      return event.shiftKey ? "ungroup" : "group";
    }
    return null;
  }
  if (primary && event.altKey && !event.shiftKey) {
    return { KeyT: "insert-before", KeyY: "insert-after", KeyR: "rename" }[event.code] ?? null;
  }
  const access = mac ? event.ctrlKey && event.altKey && !event.metaKey && !event.shiftKey : event.shiftKey && event.altKey && !event.ctrlKey && !event.metaKey;
  if (access && event.code === "KeyZ") {
    return "remove";
  }
  return null;
};

// src/editor/icons.tsx
var import_components = __toESM(require_components());
var import_jsx_runtime73 = __toESM(require_jsx_runtime());
var stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinejoin: "round" };
var solid = { fill: "currentColor" };
var icon = (...children) => /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", children });
var certificateTemplate = icon(
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M12.25 17.25H5c-.69 0-1.25-.56-1.25-1.25V7c0-.69.56-1.25 1.25-1.25h14c.69 0 1.25.56 1.25 1.25v6.25", ...stroke }, "a"),
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M7 9.25h10M7 12.25h4.5", ...stroke }, "b"),
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M14.75 17.25 14.25 20 16 19l1.75 1-.5-2.75", ...stroke }, "c"),
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M13.5 14.75a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0z", ...solid }, "d")
);
var ellipse = icon(/* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M4.75 12a7.25 5.25 0 1 0 14.5 0 7.25 5.25 0 1 0-14.5 0z", ...stroke }, "a"));
var shape = icon(
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M6 16.5c0-6.5 5.5-9 12-9", ...stroke }, "a"),
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Rect, { x: "3.75", y: "15", width: "3", height: "3", ...solid }, "b"),
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Rect, { x: "17.25", y: "6", width: "3", height: "3", ...solid }, "c")
);
var drawing = icon(
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M8 7l-4.25 5L8 17M16 7l4.25 5L16 17", ...stroke }, "a"),
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M12 8.25l3 3.75-3 3.75L9 12z", ...solid }, "b")
);
var signature = icon(
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M4 19.25h16", ...stroke }, "a"),
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M4.5 15c1.6-3.4 2.9-8.5 4.2-8.5.9 0 .3 3.7-.2 6.2-.3 1.5.4 1.6 1.2.4 1-1.5 1.8-3.4 2.9-3.4.8 0 .1 2.3.9 2.3 1.2 0 1.8-1.9 3.3-1.9 1 0 .6 1.5 1.5 1.5.9 0 1.5-1 2.2-1.6", ...stroke }, "b")
);
var qr = icon(
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Rect, { x: "4.75", y: "4.75", width: "5.5", height: "5.5", rx: ".75", ...stroke }, "a"),
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Rect, { x: "13.75", y: "4.75", width: "5.5", height: "5.5", rx: ".75", ...stroke }, "b"),
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Rect, { x: "4.75", y: "13.75", width: "5.5", height: "5.5", rx: ".75", ...stroke }, "c"),
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M7 7h1.25v1.25H7zM16 7h1.25v1.25H16zM7 16h1.25v1.25H7zM13.75 13.75H16v2.25h-2.25zM17.5 13.75h1.75V15.5H17.5zM13.75 17.5h1.75v1.75h-1.75zM17.25 17.25h2v2h-2z", ...solid }, "d")
);
var verification = icon(
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Rect, { x: "4.75", y: "6.75", width: "6.5", height: "6.5", rx: ".75", ...stroke }, "a"),
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M7.25 9.25h1.5v1.5h-1.5z", ...solid }, "b"),
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M14 8h5.25M14 12h5.25M4.75 17h14.5", ...stroke }, "c")
);
var logo = site_logo_default;
var groupIconOf = (arrange) => ({ row: row_default, stack: stack_default, grid: grid_default })[arrange || ""] ?? group_default;
function elementIcon(type, slot, arrange) {
  if (type === "logo" || type === "image" && slot === "logo") {
    return logo;
  }
  if (type === "date-of-emission" || type === "text" && slot === "date-of-emission") {
    return calendar_default;
  }
  return {
    // The icons of the core blocks that are the same thing (Paragraph, Separator, Image); the others are ours.
    text: paragraph_default,
    line: separator_default,
    rect: square_default,
    ellipse,
    path: shape,
    image: image_default,
    svg: drawing,
    // The icon of the core's Group block, or of its Row, Stack or Grid variation.
    group: groupIconOf(arrange),
    signature,
    qr,
    verification
  }[type];
}
var cut = icon(
  /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M7.5 15.25a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5zM7.5 4.25a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5zM9.4 8.4l9.1 9.6M9.4 15.6l9.1-9.6", ...stroke }, "a")
);
var alignEdge = {
  left: icon(/* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M4 3.5h1.5v17H4z", ...solid }, "a"), /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M7.5 6h12v4h-12z", ...solid }, "b"), /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M7.5 14h7v4h-7z", ...solid }, "c")),
  centerH: icon(/* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M11.25 3.5h1.5v17h-1.5z", ...solid }, "a"), /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M6 6h12v4H6z", ...solid }, "b"), /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M8.5 14h7v4h-7z", ...solid }, "c")),
  right: icon(/* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M18.5 3.5H20v17h-1.5z", ...solid }, "a"), /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M4.5 6h12v4h-12z", ...solid }, "b"), /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M9.5 14h7v4h-7z", ...solid }, "c")),
  top: icon(/* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M3.5 4h17v1.5h-17z", ...solid }, "a"), /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M6 7.5h4v12H6z", ...solid }, "b"), /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M14 7.5h4v7h-4z", ...solid }, "c")),
  middleV: icon(/* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M3.5 11.25h17v1.5h-17z", ...solid }, "a"), /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M6 6h4v12H6z", ...solid }, "b"), /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M14 8.5h4v7h-4z", ...solid }, "c")),
  bottom: icon(/* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M3.5 18.5h17V20h-17z", ...solid }, "a"), /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M6 4.5h4v12H6z", ...solid }, "b"), /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M14 9.5h4v7h-4z", ...solid }, "c"))
};
var heightMode = {
  auto: icon(/* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M5 4.75h14M5 19.25h14M12 8v3.5M10 10l2 2 2-2M12 16v-3.5M10 14l2-2 2 2", ...stroke }, "a")),
  fixed: icon(/* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M5 4.75h14M5 19.25h14M12 8.5v7M10 10.5l2-2 2 2M10 13.5l2 2 2-2", ...stroke }, "a"))
};
var cornerShapeIcons = {
  round: icon(/* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M5 19v-7a7 7 0 0 1 7-7h7", ...stroke }, "a")),
  scoop: icon(/* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M5 19v-7a7 7 0 0 0 7-7h7", ...stroke }, "a")),
  bevel: icon(/* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M5 19v-7l7-7h7", ...stroke }, "a")),
  notch: icon(/* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M5 19v-7h7V5h7", ...stroke }, "a")),
  squircle: icon(/* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_components.Path, { d: "M5 19v-5c0-6.5 2.5-9 9-9h5", ...stroke }, "a"))
};
var anchorIcons = {
  h: { start: justify_left_default, center: justify_center_default, end: justify_right_default, inset: justify_stretch_default },
  v: { start: justify_top_default, center: justify_center_vertical_default, end: justify_bottom_default, inset: justify_stretch_vertical_default }
};

// vendor/camaleaun/draw/packages/js/src/markup.ts
var MAX_BYTES = 4194304;
var MAX_DEPTH = 12;
var TOKEN = /<!--\s+(\/)?wp:([a-z][a-z0-9_-]*\/)?([a-z][a-z0-9_-]*)\s+(?:(\{(?:(?!\}\s+\/?-->)[\s\S])*\})\s+)?(\/)?-->/g;
function parse(markup) {
  if (typeof markup !== "string" || markup.length > MAX_BYTES) {
    return null;
  }
  const root = { name: "", attrs: {}, children: [] };
  const stack = [root];
  for (const token of markup.matchAll(TOKEN)) {
    const name = (token[2] || "core/") + token[3];
    if (token[1]) {
      const top = stack.pop();
      if (!top || stack.length < 1 || top.name !== name) {
        return null;
      }
      continue;
    }
    let attrs = {};
    if (token[4]) {
      try {
        const decoded = JSON.parse(token[4]);
        if (!decoded || typeof decoded !== "object" || Array.isArray(decoded)) {
          return null;
        }
        attrs = decoded;
      } catch (e) {
        return null;
      }
    }
    const block = { name, attrs, children: [] };
    stack[stack.length - 1].children.push(block);
    if (!token[5]) {
      if (stack.length > MAX_DEPTH) {
        return null;
      }
      stack.push(block);
    }
  }
  return stack.length === 1 ? root.children : null;
}
var sorted = (value) => {
  if (Array.isArray(value)) {
    return value.map(sorted);
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value).sort((a, b) => a < b ? -1 : a > b ? 1 : 0).map((key) => [key, sorted(value[key])])
    );
  }
  return value;
};
var attributes = (attrs) => {
  if (!Object.keys(attrs).length) {
    return "";
  }
  const json = JSON.stringify(sorted(attrs)).replace(/--/g, "\\u002d\\u002d").replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
  return " " + json;
};
function serialize(blocks2, level = 0) {
  let out = "";
  for (const block of blocks2) {
    const pad = "	".repeat(level);
    const name = block.name.startsWith("core/") ? block.name.slice(5) : block.name;
    const attrs = attributes(block.attrs || {});
    if (!block.children?.length) {
      out += `${pad}<!-- wp:${name}${attrs} /-->
`;
      continue;
    }
    out += `${pad}<!-- wp:${name}${attrs} -->
${serialize(block.children, level + 1)}${pad}<!-- /wp:${name} -->
`;
  }
  return out;
}

// vendor/camaleaun/draw/packages/js/src/typography.ts
var PARSE = /^\s*(-?\d*\.?\d+)\s*(lh|em|%|px|pt|mm|cm|in)?\s*$/i;
function parseTextLength(value) {
  const m = typeof value === "string" ? PARSE.exec(value) : null;
  return m ? { n: Number(m[1]), unit: (m[2] || "").toLowerCase() } : null;
}
var FONT_SIZE = /^\s*(\d*\.?\d+)\s*(px|pt|mm|cm|in)?\s*$/i;
var DEFAULT_FONT_SIZE = 16;
var DEFAULT_LINE_HEIGHT = 1.5;
var DEFAULT_FONT_WEIGHT = 400;
function fontSizePt(value, fallback = DEFAULT_FONT_SIZE) {
  if (typeof value === "number") {
    return value > 0 ? value : fallback;
  }
  const m = typeof value === "string" ? FONT_SIZE.exec(value) : null;
  const n = m ? Number(m[1]) : 0;
  return m && n > 0 ? Math.round(n * (UNITS[(m[2] || "pt").toLowerCase()] || 1) * 1e8) / 1e8 : fallback;
}
function lineHeightFactor(value, size, fallback = DEFAULT_LINE_HEIGHT) {
  if (typeof value === "number") {
    return value > 0 ? value : fallback;
  }
  const p = parseTextLength(value);
  if (!p || p.n <= 0 || size <= 0) {
    return fallback;
  }
  if (p.unit === "%") {
    return p.n / 100;
  }
  if (p.unit === "" || p.unit === "lh" || p.unit === "em") {
    return p.n;
  }
  return p.n * (UNITS[p.unit] || 1) / size;
}
function letterSpacingPt(value, size) {
  if (typeof value === "number") {
    return value;
  }
  const p = parseTextLength(value);
  if (!p) {
    return 0;
  }
  if (p.unit === "%" || p.unit === "" || p.unit === "lh") {
    return p.n / 100 * size;
  }
  return p.unit === "em" ? p.n * size : p.n * (UNITS[p.unit] || 1);
}
var round8 = (n) => Math.round(n * 1e8) / 1e8;
function textLineBox(size, lh) {
  const s = fontSizePt(size);
  return round8(s * lineHeightFactor(lh, s));
}
function textLines(el) {
  if (el.fit) {
    return 1;
  }
  const words = Array.isArray(el.runs) ? el.runs.map((run) => run.text ?? "").join("") : typeof el.text === "string" ? el.text : "";
  return 1 + (words.match(/\n/g) || []).length;
}
function textAutoHeight(el) {
  return round8(textLines(el) * textLineBox(el.size, el.lh));
}
function textAlignOf(el, fallback = "left") {
  const ok = (a) => a === "left" || a === "center" || a === "right";
  return ok(el.align) ? el.align : ok(fallback) ? fallback : "left";
}

// vendor/camaleaun/draw/packages/js/src/geometry.ts
var CORNER_NAMES = ["topLeft", "topRight", "bottomRight", "bottomLeft"];
var cornerShapeAt = (shape2, i) => typeof shape2 === "string" ? shape2 : shape2?.[CORNER_NAMES[i]] ?? "round";
var UNITS = { pt: 1, px: 1, mm: 2.83465, cm: 28.3465, in: 72 };
function pageSize(w, h) {
  const round = (n, d) => Math.round(n * 10 ** d) / 10 ** d;
  const text2 = (n) => String(round(n, 2));
  let best = null;
  for (const unit of ["in", "mm"]) {
    const factor = UNITS[unit];
    const parts = [];
    let digits = 0;
    let ok = true;
    for (const points of [w, h]) {
      let found = null;
      for (let d = 0; d <= 2; d++) {
        const value = round(points / factor, d);
        if (Math.abs(value * factor - points) < 6e-3) {
          found = [d, value];
          break;
        }
      }
      if (!found) {
        ok = false;
        break;
      }
      digits = Math.max(digits, found[0]);
      parts.push(text2(found[1]) + unit);
    }
    if (ok && (!best || digits < best.digits)) {
      best = { digits, parts };
    }
  }
  return best ? best.parts : [`${text2(w)}px`, `${text2(h)}px`];
}
function parseLen(value, total) {
  if (value === void 0 || value === "") {
    return 0;
  }
  if (typeof value === "number") {
    return value;
  }
  let expr = value.trim().toLowerCase();
  const calc = /^calc\((.*)\)$/.exec(expr);
  if (calc) {
    expr = calc[1];
  }
  let sum = 0;
  const re = /([+-]?)\s*(-?\d*\.?\d+)\s*(pt|px|mm|cm|in|%)?/g;
  let m;
  let matched = false;
  while (m = re.exec(expr)) {
    matched = true;
    const n = parseFloat(m[2]) * (m[1] === "-" ? -1 : 1);
    sum += m[3] === "%" ? n * total / 100 : n * (UNITS[m[3] || "pt"] || 1);
  }
  return matched ? sum : 0;
}
function isLen(value) {
  const v = value.trim().toLowerCase();
  return /^-?\d*\.?\d+\s*(pt|px|mm|cm|in|%)?$/.test(v) || /^calc\(\s*-?\d*\.?\d+\s*(pt|px|mm|cm|in|%)?(\s*[+-]\s*\d*\.?\d+\s*(pt|px|mm|cm|in|%)?)*\s*\)$/.test(v);
}
function refBox(page, ref, parent) {
  if (ref === "parent" && parent) {
    return { x: 0, y: 0, w: parent.w, h: parent.h };
  }
  return ref === "safe" ? { x: page.safe, y: page.safe, w: page.w - page.safe * 2, h: page.h - page.safe * 2 } : { x: 0, y: 0, w: page.w, h: page.h };
}
function resolveAxis(axis, origin, total, forced) {
  const start = parseLen(axis.start, total);
  const size = forced !== void 0 ? forced : parseLen(axis.size, total);
  return [origin + start, size];
}
function axisOffset(axis, size, total) {
  const start = parseLen(axis.start, total);
  return axis.mode === "center" ? start + size / 2 - total / 2 : axis.mode === "end" ? total - start - size : start;
}
var round2 = (n) => Math.round(n * 100) / 100;
function insetAxis(v, total) {
  const d = Math.min(Math.max(0, v), Math.max(0, (total - 1) / 2));
  return { mode: "inset", start: `${round2(d)}px`, size: d === 0 ? "100%" : `${round2(total - d * 2)}px` };
}
function insetValid(axis, size, total) {
  return axis.mode === "inset" && Math.abs(size - (total - 2 * parseLen(axis.start, total))) < 0.01;
}
function shownMode(axis, size, total) {
  return axis.mode === "inset" && !insetValid(axis, size, total) ? "start" : axis.mode;
}
function axisWithOffset(axis, offset, size, total) {
  if (axis.mode === "inset") {
    return insetAxis(offset, total);
  }
  const start = axis.mode === "center" ? offset + (total - size) / 2 : axis.mode === "end" ? total - size - offset : offset;
  return { ...axis, start: lenLike(axis.start, start, total) };
}
function reanchored(axis, oldSize, newSize, oldTotal, newTotal) {
  return axisWithOffset(axis, axisOffset(axis, oldSize, oldTotal), newSize, newTotal);
}
function resolve(el, page, parent) {
  const layout = el.layout;
  if (!layout || el.type === "line") {
    const placedAt = el.type === "line" || Number.isFinite(el.x) && Number.isFinite(el.y) ? el : { ...el, x: Number.isFinite(el.x) ? el.x : 0, y: Number.isFinite(el.y) ? el.y : 0 };
    return !layout && placedAt.type === "text" && placedAt.h === void 0 ? { ...placedAt, h: textAutoHeight(placedAt) } : placedAt;
  }
  const r = refBox(page, layout.ref, parent);
  const own = (axis, size) => el.type === "svg" && axis.size === void 0 && size ? size : void 0;
  let [x, w] = resolveAxis(layout.h, r.x, r.w, own(layout.h, el.vw ?? 100));
  const ownV = el.type === "text" && layout.v.size === void 0 ? textAutoHeight(el) : own(layout.v, el.vh ?? 100);
  let [y, h] = resolveAxis(layout.v, r.y, r.h, ownV);
  const ratio = lockedRatio(el);
  const side = ratio ? lockedSide(layout) : null;
  if (ratio && side === "w") {
    [x, w] = resolveAxis(layout.h, r.x, r.w, h * ratio);
  } else if (ratio && side === "h") {
    [y, h] = resolveAxis(layout.v, r.y, r.h, w / ratio);
  }
  return { ...el, x, y, w, h };
}
function lockedRatio(el) {
  if (el.type === "image") {
    const parts = (el.ratio || "auto").split("/").map(Number);
    return parts.length === 2 && parts[0] > 0 && parts[1] > 0 ? parts[0] / parts[1] : void 0;
  }
  const lock2 = el.lock;
  return lock2 && lock2 > 0 ? lock2 : void 0;
}
var fills = (axis) => axis.mode === "inset" || /^\s*100(\.0+)?\s*%\s*$/.test(axis.size ?? "");
function lockedSide(layout) {
  const h = fills(layout.h);
  const v = fills(layout.v);
  if (h && v) {
    return null;
  }
  return v ? "w" : "h";
}
function lenLike(previous, pt2, total) {
  const unit = previous && !/calc/i.test(previous) ? /(pt|px|mm|cm|in|%)\s*$/i.exec(previous)?.[1].toLowerCase() : void 0;
  const round = (n, digits = 2) => Math.round(n * 10 ** digits) / 10 ** digits;
  if (unit === "%") {
    return `${round(pt2 / total * 100)}%`;
  }
  if (unit && unit !== "pt" && unit !== "px" && UNITS[unit]) {
    return `${round(pt2 / UNITS[unit], unit === "in" ? 3 : 2)}${unit}`;
  }
  return `${round(pt2)}px`;
}
function axisFrom(axis, pos, size, origin, total) {
  if (axis.mode === "inset") {
    const at = pos - origin;
    return Math.abs(at - (total - size - at)) < 0.01 ? insetAxis(at, total) : { mode: "start", start: `${round2(at)}px`, size: `${round2(size)}px` };
  }
  return { ...axis, start: lenLike(axis.start, pos - origin, total), size: lenLike(axis.size, size, total) };
}
function layoutFrom(layout, b, page, parent) {
  const r = refBox(page, layout.ref, parent);
  return { ...layout, h: axisFrom(layout.h, b.x, b.w, r.x, r.w), v: axisFrom(layout.v, b.y, b.h, r.y, r.h) };
}
function placed(stored, b, page, parent) {
  const layout = stored.layout;
  if (stored.type === "line") {
    return stored;
  }
  if (!layout) {
    if (stored.type === "text" && stored.h === void 0 && Math.abs(b.h - textAutoHeight(stored)) < 5e-3) {
      return { ...stored, x: b.x, y: b.y, w: b.w };
    }
    return { ...stored, x: b.x, y: b.y, w: b.w, h: b.h };
  }
  const next = layoutFrom(layout, b, page, parent);
  if (stored.type === "text" && layout.v.size === void 0 && Math.abs(b.h - textAutoHeight(stored)) < 5e-3) {
    delete next.v.size;
  }
  if (stored.type === "svg") {
    [["h", "w", stored.vw], ["v", "h", stored.vh]].forEach(([axis, side, own]) => {
      if (layout[axis].size === void 0 && own && Math.abs(b[side] - own) < 5e-3) {
        delete next[axis].size;
      }
    });
  }
  return { ...stored, layout: next };
}
var REM = 16;
function radiusPt(value, w, h) {
  if (typeof value === "string") {
    const m = /^\s*(-?\d*\.?\d+)\s*(%|rem)\s*$/i.exec(value);
    if (!m) {
      return 0;
    }
    return m[2] === "%" ? Math.max(0, Math.min(Number(m[1]), 50)) / 100 * Math.min(w, h) : Math.max(0, Number(m[1])) * REM;
  }
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}
function rectPath(x, y, w, h, radius = [], shape2 = "round") {
  const r = [0, 1, 2, 3].map((i) => Math.max(0, Math.min(radiusPt(radius[i], w, h), w / 2, h / 2)));
  const f = (n) => Math.round(n * 100) / 100;
  const corners = [
    { c: [x, y], in: [0, 1], out: [1, 0] },
    // top-left: coming up the left edge, leaving right.
    { c: [x + w, y], in: [-1, 0], out: [0, 1] },
    { c: [x + w, y + h], in: [0, -1], out: [-1, 0] },
    { c: [x, y + h], in: [1, 0], out: [0, -1] }
  ];
  let d = "";
  corners.forEach(({ c, in: din, out }, i) => {
    const rr = r[i];
    const start = [c[0] + din[0] * rr, c[1] + din[1] * rr];
    const end = [c[0] + out[0] * rr, c[1] + out[1] * rr];
    d += (i === 0 ? "M" : "L") + `${f(start[0])} ${f(start[1])}`;
    if (!rr) {
      return;
    }
    switch (cornerShapeAt(shape2, i)) {
      case "scoop":
        d += `A${f(rr)} ${f(rr)} 0 0 0 ${f(end[0])} ${f(end[1])}`;
        break;
      case "bevel":
        d += `L${f(end[0])} ${f(end[1])}`;
        break;
      case "notch": {
        const inner = [start[0] + end[0] - c[0], start[1] + end[1] - c[1]];
        d += `L${f(inner[0])} ${f(inner[1])}L${f(end[0])} ${f(end[1])}`;
        break;
      }
      case "squircle": {
        const k = 0.18;
        const c1 = [c[0] + (start[0] - c[0]) * k, c[1] + (start[1] - c[1]) * k];
        const c2 = [c[0] + (end[0] - c[0]) * k, c[1] + (end[1] - c[1]) * k];
        d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(end[0])} ${f(end[1])}`;
        break;
      }
      default:
        d += `A${f(rr)} ${f(rr)} 0 0 1 ${f(end[0])} ${f(end[1])}`;
    }
  });
  return d + "Z";
}
var SVG_LIMITS = { bytes: 524288, paths: 50, pathData: 1e5, viewBox: 5e3 };
var PICTURE_PATH_DATA = 2e4;
function pathVerdict(d, limit = SVG_LIMITS.pathData) {
  if (!d) {
    return "empty";
  }
  return d.length > limit ? "too-long" : isPathData(d) ? "ok" : "not-data";
}
function svgCodeAllowed(code) {
  return code.length <= SVG_LIMITS.bytes && !/<!(DOCTYPE|ENTITY)|<\?xml-stylesheet|<\s*script|\son[a-z]+\s*=/i.test(code);
}
function isPathData(d) {
  return /^[MmLlHhVvCcSsQqTtAaZz0-9eE.,\s+-]*$/.test(d) && /^\s*[Mm]/.test(d);
}
function isFill(value) {
  return /^(none|currentcolor|#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|\$[a-z0-9_-]+)$/i.test(value.trim());
}
function shownSize(width, height, vw, vh) {
  const size = (value) => {
    const given = /^\s*(\d*\.?\d+)\s*(px|pt|mm|cm|in)?\s*$/i.exec(value || "");
    return given ? Math.round(Number(given[1]) * (UNITS[(given[2] || "px").toLowerCase()] ?? 1) * 1e8) / 1e8 : 0;
  };
  const w = size(width);
  const h = size(height);
  return w > 0 && h > 0 && w <= SVG_LIMITS.viewBox && h <= SVG_LIMITS.viewBox && vw > 0 && vh > 0 ? { w, h } : null;
}
function fillWithOpacity(fill, opacity) {
  const given = /^\s*(\d*\.?\d+)\s*(%)?\s*$/.exec(opacity || "");
  const hex = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(fill.trim());
  if (!given || !hex) {
    return fill;
  }
  const alpha = Math.min(1, Number(given[1]) / (given[2] ? 100 : 1));
  let digits = hex[1];
  if (digits.length <= 4) {
    digits = digits.replace(/./g, (c) => c + c);
  }
  const own = digits.length === 8 ? parseInt(digits.slice(6), 16) / 255 : 1;
  const value = Math.round(alpha * own * 255);
  if (value >= 255) {
    return "#" + digits.slice(0, 6);
  }
  const text2 = value.toString(16).padStart(2, "0");
  return "#" + digits.slice(0, 6) + (/[A-F]/.test(digits) ? text2.toUpperCase() : text2);
}
function sizeLengths(width, height) {
  const side = (value) => {
    const given = /^\s*(\d*\.?\d+)\s*(px|pt|mm|cm|in|%)?\s*$/i.exec(value || "");
    if (!given || !(Number(given[1]) > 0)) {
      return void 0;
    }
    const number = String(Math.round(Number(given[1]) * 1e8) / 1e8);
    return number + (given[2] || "px").toLowerCase();
  };
  const w = side(width);
  const h = side(height);
  return { ...w ? { width: w } : {}, ...h ? { height: h } : {} };
}
function sanitizeSvg(code, options = {}) {
  const text2 = code.trim();
  if (!svgCodeAllowed(text2)) {
    return null;
  }
  const doc = new DOMParser().parseFromString(/^<svg[\s>]/i.test(text2) ? text2 : `<svg xmlns="http://www.w3.org/2000/svg">${text2}</svg>`, "image/svg+xml");
  const root = doc.documentElement;
  if (!root || root.nodeName.toLowerCase() !== "svg" || doc.querySelector("parsererror")) {
    return null;
  }
  const inherited = (node, name) => {
    for (let n = node; n; n = n.parentElement) {
      if (n.getAttribute(name)) {
        return n.getAttribute(name);
      }
    }
    return null;
  };
  const paths = [];
  let skipped = 0;
  for (const node of Array.from(root.getElementsByTagName("path"))) {
    const d = (node.getAttribute("d") || "").trim().replace(/\s+/g, " ");
    const verdict = pathVerdict(d, options.pathData ?? SVG_LIMITS.pathData);
    if (verdict === "empty") {
      continue;
    }
    if (verdict !== "ok" || paths.length >= SVG_LIMITS.paths) {
      skipped++;
      continue;
    }
    const colour = inherited(node, "fill");
    const fill = colour ? fillWithOpacity(colour, inherited(node, "fill-opacity")) : colour;
    const rule = inherited(node, "fill-rule");
    paths.push({ d, ...fill && isFill(fill) && fill.toLowerCase() !== "currentcolor" ? { fill } : {}, ...rule === "evenodd" ? { rule: "evenodd" } : {} });
  }
  if (!paths.length) {
    return null;
  }
  const box2 = (root.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
  const vw = box2.length === 4 && box2[2] > 0 ? box2[2] : Number(root.getAttribute("width")) || 100;
  const vh = box2.length === 4 && box2[3] > 0 ? box2[3] : Number(root.getAttribute("height")) || 100;
  if (!(vw > 0 && vh > 0 && vw <= SVG_LIMITS.viewBox && vh <= SVG_LIMITS.viewBox)) {
    return null;
  }
  const shown3 = shownSize(root.getAttribute("width"), root.getAttribute("height"), vw, vh);
  const vx = box2.length === 4 && Number.isFinite(box2[0]) && Math.abs(box2[0]) <= SVG_LIMITS.viewBox ? box2[0] : 0;
  const vy = box2.length === 4 && Number.isFinite(box2[1]) && Math.abs(box2[1]) <= SVG_LIMITS.viewBox ? box2[1] : 0;
  return { ...vx ? { vx } : {}, ...vy ? { vy } : {}, vw, vh, ...shown3 ?? {}, ...sizeLengths(root.getAttribute("width"), root.getAttribute("height")), paths, ...skipped ? { skipped } : {} };
}
function snap(moving, page, others, threshold) {
  const { w, h, safe } = page;
  const xs = [0, safe, w / 2, w - safe, w];
  const ys = [0, safe, h / 2, h - safe, h];
  for (const b of others) {
    xs.push(b.x, b.x + b.w / 2, b.x + b.w);
    ys.push(b.y, b.y + b.h / 2, b.y + b.h);
  }
  const best = (targets, edges) => {
    let found = null;
    for (const edge of edges) {
      for (const t of targets) {
        const delta = t - edge;
        if (Math.abs(delta) <= threshold && (!found || Math.abs(delta) < Math.abs(found.delta))) {
          found = { delta, at: t };
        }
      }
    }
    return found;
  };
  const spacing = (axis) => {
    const pos = axis === "x" ? "x" : "y";
    const size = axis === "x" ? "w" : "h";
    const cpos = axis === "x" ? "y" : "x";
    const csize = axis === "x" ? "h" : "w";
    const overlaps = (b) => b[cpos] < moving[cpos] + moving[csize] && b[cpos] + b[csize] > moving[cpos];
    const row = others.filter(overlaps);
    const before = row.filter((b) => b[pos] + b[size] <= moving[pos] + threshold).sort((a, b) => b[pos] + b[size] - (a[pos] + a[size]));
    const after = row.filter((b) => b[pos] >= moving[pos] + moving[size] - threshold).sort((a, b) => a[pos] - b[pos]);
    const cross = (b) => (Math.max(b[cpos], moving[cpos]) + Math.min(b[cpos] + b[csize], moving[cpos] + moving[csize])) / 2;
    const candidates = [];
    const L = before[0];
    const R = after[0];
    if (L && R) {
      const target = (L[pos] + L[size] + R[pos] - moving[size]) / 2;
      candidates.push({
        delta: target - moving[pos],
        gaps: [
          { axis, kind: "gap", from: L[pos] + L[size], to: target, cross: cross(L) },
          { axis, kind: "gap", from: target + moving[size], to: R[pos], cross: cross(R) }
        ]
      });
    }
    if (L && before[1]) {
      const gap = L[pos] - (before[1][pos] + before[1][size]);
      const target = L[pos] + L[size] + gap;
      candidates.push({
        delta: target - moving[pos],
        gaps: [
          { axis, kind: "gap", from: before[1][pos] + before[1][size], to: L[pos], cross: cross(before[1]) },
          { axis, kind: "gap", from: L[pos] + L[size], to: target, cross: cross(L) }
        ]
      });
    }
    if (R && after[1]) {
      const gap = after[1][pos] - (R[pos] + R[size]);
      const target = R[pos] - gap - moving[size];
      candidates.push({
        delta: target - moving[pos],
        gaps: [
          { axis, kind: "gap", from: target + moving[size], to: R[pos], cross: cross(R) },
          { axis, kind: "gap", from: R[pos] + R[size], to: after[1][pos], cross: cross(after[1]) }
        ]
      });
    }
    return candidates.filter((c) => Math.abs(c.delta) <= threshold && c.gaps.every((g) => "to" in g && g.to - g.from >= 2)).sort((a, b) => Math.abs(a.delta) - Math.abs(b.delta))[0] || null;
  };
  const fx = best(xs, [moving.x, moving.x + moving.w / 2, moving.x + moving.w]);
  const fy = best(ys, [moving.y, moving.y + moving.h / 2, moving.y + moving.h]);
  const sx = spacing("x");
  const sy = spacing("y");
  const guides = [];
  let dx = 0;
  let dy = 0;
  if (sx && (!fx || Math.abs(sx.delta) <= Math.abs(fx.delta))) {
    dx = sx.delta;
    guides.push(...sx.gaps);
  } else if (fx) {
    dx = fx.delta;
    guides.push({ axis: "x", at: fx.at });
  }
  if (sy && (!fy || Math.abs(sy.delta) <= Math.abs(fy.delta))) {
    dy = sy.delta;
    guides.push(...sy.gaps);
  } else if (fy) {
    dy = fy.delta;
    guides.push({ axis: "y", at: fy.at });
  }
  return { dx, dy, guides };
}
function resizeBox(origin, handle, dx, dy, keepRatio, fromCenter = false) {
  const k = fromCenter ? 2 : 1;
  let { x, y, w, h } = origin;
  if (handle.includes("e")) {
    w = Math.max(4, w + dx * k);
  }
  if (handle.includes("s")) {
    h = Math.max(4, h + dy * k);
  }
  if (handle.includes("w")) {
    const nw = Math.max(4, w - dx * k);
    x += w - nw;
    w = nw;
  }
  if (handle.includes("n")) {
    const nh = Math.max(4, h - dy * k);
    y += h - nh;
    h = nh;
  }
  if (keepRatio && origin.w && origin.h) {
    const ratio = origin.w / origin.h;
    if (handle === "n" || handle === "s") {
      w = h * ratio;
    } else {
      h = w / ratio;
    }
    if (handle.includes("n")) {
      y = origin.y + origin.h - h;
    }
    if (handle.includes("w")) {
      x = origin.x + origin.w - w;
    }
    if (handle === "n" || handle === "s") {
      x = origin.x + (origin.w - w) / 2;
    } else if (handle === "e" || handle === "w") {
      y = origin.y + (origin.h - h) / 2;
    }
  }
  if (fromCenter) {
    x = origin.x + (origin.w - w) / 2;
    y = origin.y + (origin.h - h) / 2;
  }
  return { x, y, w, h };
}
function paddingSides(padding) {
  const side = (n2) => typeof n2 === "number" && Number.isFinite(n2) ? Math.max(0, n2) : 0;
  if (padding && typeof padding === "object") {
    return { top: side(padding.top), right: side(padding.right), bottom: side(padding.bottom), left: side(padding.left) };
  }
  const n = side(padding);
  return { top: n, right: n, bottom: n, left: n };
}
function flowBoxes(group, items) {
  const pad = paddingSides(group.padding);
  const gap = Math.max(0, group.gap || 0);
  if (group.arrange === "grid") {
    const columns = Math.max(1, Math.floor(group.columns || 2));
    const cell = Math.max(0, (group.w - pad.left - pad.right - gap * (columns - 1)) / columns);
    const out = [];
    let y = pad.top;
    for (let start = 0; start < items.length; start += columns) {
      const row2 = items.slice(start, start + columns);
      const high = Math.max(0, ...row2.map((it) => it.h));
      row2.forEach((it, i) => out.push({ x: pad.left + i * (cell + gap), y, w: cell, h: group.align === "stretch" ? high : it.h }));
      y += high + gap;
    }
    return out;
  }
  const row = group.arrange !== "stack";
  const [mainStart, mainEnd, crossStart, crossEnd] = row ? [pad.left, pad.right, pad.top, pad.bottom] : [pad.top, pad.bottom, pad.left, pad.right];
  const main = Math.max(0, (row ? group.w : group.h) - mainStart - mainEnd);
  const cross = Math.max(0, (row ? group.h : group.w) - crossStart - crossEnd);
  const along = (it) => row ? it.w : it.h;
  const across = (it) => row ? it.h : it.w;
  const sum = items.reduce((n, it) => n + along(it), 0) + gap * Math.max(0, items.length - 1);
  const left = main - sum;
  const grows = items.reduce((n, it) => n + Math.max(0, it.grow || 0), 0);
  const room = left > 0 && grows > 0 ? left : 0;
  const free = grows > 0 && left > 0 ? 0 : Math.max(0, left);
  let at = group.justify === "center" ? free / 2 : group.justify === "end" ? free : 0;
  const between = group.justify === "between" && items.length > 1 ? free / (items.length - 1) : 0;
  return items.map((it) => {
    const length = along(it) + (room ? room * Math.max(0, it.grow || 0) / grows : 0);
    const thick = group.align === "stretch" ? cross : across(it);
    const place = group.align === "center" ? (cross - thick) / 2 : group.align === "end" ? cross - thick : 0;
    const m = mainStart + at;
    const c = crossStart + place;
    at += length + gap + between;
    return row ? { x: m, y: c, w: length, h: thick } : { x: c, y: m, w: thick, h: length };
  });
}
var INHERITED = ["font", "weight", "size", "color", "lh", "ls", "upper"];
function inheritText(group, children) {
  const given = INHERITED.filter((key) => group[key] !== void 0);
  if (!given.length && group.textAlign === void 0) {
    return children;
  }
  return children.map((el) => {
    if (el.type === "svg" || el.type === "signature") {
      const own2 = el.color;
      const unset = own2 === void 0 || own2 === null || own2 === "" || /^currentcolor$/i.test(own2);
      return group.color !== void 0 && unset ? { ...el, color: group.color } : el;
    }
    if (el.type !== "text" && el.type !== "group") {
      return el;
    }
    const own = el;
    const next = { ...own };
    for (const key of given) {
      if (own[key] === void 0) {
        next[key] = group[key];
      }
    }
    const alignKey = el.type === "text" ? "align" : "textAlign";
    if (group.textAlign !== void 0 && own[alignKey] === void 0) {
      next[alignKey] = group.textAlign;
    }
    return next;
  });
}
function placeChildren(group, children) {
  children = inheritText(group, children);
  if (group.arrange === "row" || group.arrange === "stack" || group.arrange === "grid") {
    const shown3 = children.filter((el) => el.hidden !== true);
    const inner2 = { w: group.w, h: group.h, safe: 0 };
    const sized2 = (el) => el.layout ? resolve(el, inner2, { x: 0, y: 0, w: group.w, h: group.h }) : el;
    const boxes = flowBoxes(group, shown3.map((el) => {
      const own = sized2(el);
      return { w: own.w || 0, h: own.h || (own.type === "text" ? textAutoHeight(own) : 0), grow: el.grow };
    }));
    return children.map((el) => {
      const at = shown3.indexOf(el);
      return at < 0 ? el : { ...el, ...boxes[at] };
    });
  }
  const inner = { w: group.w, h: group.h, safe: 0 };
  return children.map((el) => resolve(el, inner, { x: 0, y: 0, w: group.w, h: group.h }));
}

// vendor/camaleaun/draw/packages/js/src/core.ts
var isObject = (value) => !!value && typeof value === "object" && !Array.isArray(value);
var round82 = (n) => Math.round(n * 1e8) / 1e8;
var LENGTH = /^\s*(-?\d*\.?\d+)\s*(px|pt|mm|cm|in)?\s*$/i;
var slug = (name) => name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
function lengthPt(value) {
  const m = typeof value === "string" ? LENGTH.exec(value) : null;
  return m ? round82(Number(m[1]) * (UNITS[(m[2] || "pt").toLowerCase()] || 1)) : value;
}
function sizeFrom(value) {
  const m = typeof value === "string" ? LENGTH.exec(value) : null;
  return m && (!m[2] || ["pt", "px"].includes(m[2].toLowerCase())) ? Number(m[1]) : value;
}
var numeric = (value) => typeof value === "string" && /^\s*-?\d*\.?\d+\s*$/.test(value) ? Number(value) : value;
var spacingFrom = (value) => sizeFrom(value);
function paddingFrom(value) {
  if (!isObject(value)) {
    return lengthPt(value);
  }
  const sides = Object.fromEntries(["top", "right", "bottom", "left"].filter((side) => value[side] !== void 0).map((side) => [side, lengthPt(value[side])]));
  const all = ["top", "right", "bottom", "left"].map((side) => sides[side]);
  return all.every((n) => n !== void 0 && n === all[0]) ? all[0] : sides;
}
function paddingTo(value) {
  if (!isObject(value)) {
    return pt(value);
  }
  const sides = ["top", "right", "bottom", "left"].map((side) => typeof value[side] === "number" ? value[side] : 0);
  if (sides.every((n) => n === sides[0])) {
    return pt(sides[0]);
  }
  return Object.fromEntries(["top", "right", "bottom", "left"].map((side, i) => [side, sides[i]]).filter(([, n]) => n !== 0).map(([side, n]) => [side, pt(n)]));
}
function radiusFrom(value) {
  if (isObject(value)) {
    return ["topLeft", "topRight", "bottomRight", "bottomLeft"].map((corner) => lengthPt(value[corner] ?? 0));
  }
  return typeof value === "string" || typeof value === "number" ? [0, 1, 2, 3].map(() => lengthPt(value)) : value;
}
var HORIZONTAL = { left: "start", center: "center", right: "end", "space-between": "between" };
var VERTICAL = { top: "start", center: "center", bottom: "end", "space-between": "between" };
function arrangeFrom(layout) {
  const out = {};
  {
    const grid = layout.type === "grid";
    const vertical = layout.orientation === "vertical";
    out.arrange = grid ? "grid" : vertical ? "stack" : "row";
    if (grid && layout.columnCount !== void 0) {
      out.columns = layout.columnCount;
    }
    const across = layout.justifyContent !== void 0 ? HORIZONTAL[String(layout.justifyContent)] ?? layout.justifyContent : void 0;
    const along = layout.verticalAlignment !== void 0 ? VERTICAL[String(layout.verticalAlignment)] ?? layout.verticalAlignment : void 0;
    const [justify, align] = vertical && !grid ? [along, across] : [across, along];
    if (justify !== void 0) {
      out.justify = justify;
    }
    if (align !== void 0) {
      out.align = align;
    }
  }
  return out;
}
function partFrom(value) {
  if (!isObject(value) || !isObject(value.typography) && !isObject(value.color)) {
    return value;
  }
  const typography = isObject(value.typography) ? value.typography : {};
  const out = {};
  if (typography.fontSize !== void 0) {
    out.size = sizeFrom(typography.fontSize);
  }
  if (typography.fontWeight !== void 0) {
    out.weight = numeric(typography.fontWeight);
  }
  if (isObject(value.color) && value.color.text !== void 0) {
    out.color = value.color.text;
  }
  if (typography.lineHeight !== void 0) {
    out.lineHeight = numeric(typography.lineHeight);
  }
  return out;
}
function familyFrom(value, fonts) {
  return typeof value === "string" && fonts ? fonts.find((name) => slug(name) === value) ?? value : value;
}
var LINE_NAMES = { x: "inlineStart", y: "blockStart", x1: "inline1", y1: "block1", x2: "inline2", y2: "block2" };
var FILE_NAMES = Object.fromEntries(Object.entries(LINE_NAMES).map(([model, file]) => [file, model]));
var isLength = (value) => typeof value === "number" || typeof value === "string" && LENGTH.test(value);
function axesFrom(attrs) {
  if (!isObject(attrs.inline) && !isObject(attrs.block) && attrs.reference === void 0) {
    return attrs;
  }
  const { inline, block, reference, ...rest } = attrs;
  const axes = [[isObject(inline) ? inline : {}, "inlineStart", "width", "horizontal"], [isObject(block) ? block : {}, "blockStart", "height", "vertical"]];
  const out = { ...rest };
  const anchored = reference !== void 0 || axes.some(([axis, , size]) => axis.mode !== void 0 || axis[size] !== void 0 && !isLength(axis[size]));
  const layout = {};
  for (const [axis, start, size, name] of axes) {
    if (!anchored && axis.start !== void 0) {
      out[start] = axis.start;
    }
    if (!anchored && axis[size] !== void 0 && isLength(axis[size])) {
      out[size] = axis[size];
    }
    if (anchored) {
      const one = { mode: typeof axis.mode === "string" && ["center", "end", "inset"].includes(axis.mode) ? axis.mode : "start", start: axis.start ?? "0px" };
      if (axis[size] !== void 0) {
        one.size = axis[size];
      }
      layout[name] = one;
    }
  }
  if (anchored) {
    layout.reference = typeof reference === "string" ? reference : "page";
    out.layout = layout;
  }
  return out;
}
function fromCore(blockAttrs, type, fonts) {
  const attrs = axesFrom(blockAttrs);
  const out = Object.fromEntries(
    Object.entries(attrs).filter(([key]) => key !== "x" && key !== "y").map(([key, value]) => [FILE_NAMES[key] ?? key, value])
  );
  const set = (key, value) => {
    if (value !== void 0) {
      out[key] = value;
    }
  };
  const style = isObject(out.style) ? out.style : {};
  delete out.style;
  const typography = isObject(style.typography) ? style.typography : {};
  const color3 = isObject(style.color) ? style.color : {};
  const border = isObject(style.border) ? style.border : {};
  const spacing = isObject(style.spacing) ? style.spacing : {};
  const dimensions = isObject(style.dimensions) ? style.dimensions : {};
  if (type === "image" && typeof out.id === "number") {
    out.attachment = out.id;
    delete out.id;
  }
  if (isObject(out.lock)) {
    const lock2 = out.lock;
    delete out.lock;
    if (lock2.move || lock2.remove) {
      out.locked = { ...lock2.move ? { move: true } : {}, ...lock2.remove ? { remove: true } : {} };
    }
  }
  if (dimensions.aspectRatio !== void 0) {
    set("lock", numeric(dimensions.aspectRatio));
  }
  if (isObject(out.metadata)) {
    const metadata = out.metadata;
    delete out.metadata;
    set("name", metadata.name);
    const visibility = metadata.blockVisibility;
    if (visibility === false) {
      out.hidden = true;
    } else if (isObject(visibility)) {
      const edit = visibility.editor === false;
      const view = visibility.published === false;
      if (edit && view) {
        out.hidden = true;
      } else if (edit || view) {
        out.hidden = edit ? { edit: true } : { view: true };
      }
    }
  }
  if (out.anchor !== void 0) {
    set("id", out.anchor);
    delete out.anchor;
  }
  for (const key of ["x", "y", "width", "height", "x1", "y1", "x2", "y2", "qr"]) {
    if (out[key] !== void 0) {
      out[key] = lengthPt(out[key]);
    }
  }
  if (isObject(out.layout) && out.layout.reference !== void 0) {
    const { reference, ...rest } = out.layout;
    out.layout = { ...rest, ref: reference };
  }
  if (Array.isArray(out.textVariants)) {
    const variants = {};
    for (const group of out.textVariants) {
      Object.assign(variants, isObject(group) ? group : {});
    }
    delete out.textVariants;
    out.variants = variants;
  }
  if (out.fontFamily !== void 0) {
    out.font = familyFrom(out.fontFamily, fonts);
    delete out.fontFamily;
  }
  set("weight", numeric(typography.fontWeight));
  set("size", sizeFrom(typography.fontSize));
  set("lineHeight", numeric(typography.lineHeight));
  set("letterSpacing", spacingFrom(typography.letterSpacing));
  const alignment = isObject(typography.align) ? typography.align : {};
  if (type === "group") {
    set("textAlign", alignment.text);
  } else {
    set("align", alignment.text);
    set("verticalAlign", alignment.vertical);
  }
  if (typography.textTransform === "uppercase") {
    out.upper = true;
  }
  set("color", color3.text);
  if (out.fitText !== void 0) {
    set("fit", out.fitText);
    delete out.fitText;
  }
  if (out.minFontSize !== void 0) {
    out.min = sizeFrom(out.minFontSize);
    delete out.minFontSize;
  }
  set("fill", color3.background);
  set("stroke", border.color);
  if (border.width !== void 0) {
    out.strokeWidth = lengthPt(border.width);
  }
  set("dash", border.style);
  if (border.radius !== void 0) {
    out.radius = radiusFrom(border.radius);
  }
  if (isObject(out.arrange)) {
    const layout = out.arrange;
    delete out.arrange;
    Object.assign(out, arrangeFrom(layout));
  }
  if (type === "verification" && isObject(typography.align) && typography.align.text !== void 0) {
    out.align = typography.align.text;
  }
  if (spacing.blockGap !== void 0) {
    out.gap = lengthPt(spacing.blockGap);
  }
  if (spacing.padding !== void 0) {
    out.padding = paddingFrom(spacing.padding);
  }
  for (const key of ["code", "hint"]) {
    if (out[key] !== void 0) {
      out[key] = partFrom(out[key]);
    }
  }
  if (type === "image") {
    if (out.url !== void 0) {
      out.src = out.url;
      delete out.url;
    }
    if (out.scale !== void 0) {
      out.fit = out.scale;
      delete out.scale;
    }
    if (out.aspectRatio !== void 0) {
      out.ratio = out.aspectRatio;
      delete out.aspectRatio;
    }
  }
  return out;
}
var lineHeightTo = (value) => {
  if (typeof value === "number") {
    return String(round82(value));
  }
  const m = typeof value === "string" ? /^\s*(-?\d*\.?\d+)\s*lh\s*$/i.exec(value) : null;
  return m ? String(round82(Number(m[1]))) : value;
};
var NUMBER_WITH_UNIT = /^(\s*-?\d*\.?\d+(?:e[+-]?\d+)?)\s*(px|pt|mm|cm|in|%|em)\s*$/i;
var roundLength = (value) => {
  const m = typeof value === "string" ? NUMBER_WITH_UNIT.exec(value) : null;
  if (m) {
    const unit = m[2].toLowerCase();
    return `${round82(Number(m[1]))}${unit === "pt" ? "px" : unit}`;
  }
  return typeof value === "string" && /^\s*calc\(/i.test(value) ? value.replace(/(\d)pt\b/gi, "$1px") : value;
};
var pt = (value) => typeof value === "number" ? `${round82(value)}px` : roundLength(value);
var roundLayout = (value) => {
  if (!isObject(value)) {
    return value;
  }
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, isObject(v) ? Object.fromEntries(Object.entries(v).map(([axis, item]) => [axis, ["start", "end", "size"].includes(axis) ? roundLength(item) : item])) : v]));
};
var WRITE_HORIZONTAL = { start: "left", center: "center", end: "right", between: "space-between" };
var WRITE_VERTICAL = { start: "top", center: "center", end: "bottom", between: "space-between" };
function arrangeTo(arrange, justify, align, columns) {
  const out = { type: arrange === "grid" ? "grid" : "flex" };
  const vertical = arrange === "stack";
  if (arrange === "row" || vertical) {
    out.orientation = vertical ? "vertical" : "horizontal";
  }
  if (arrange === "grid" && columns !== void 0) {
    out.columnCount = columns;
  }
  const [across, along] = vertical ? [align, justify] : [justify, align];
  if (across !== void 0) {
    out.justifyContent = WRITE_HORIZONTAL[String(across)] ?? across;
  }
  if (along !== void 0) {
    out.verticalAlignment = WRITE_VERTICAL[String(along)] ?? along;
  }
  return out;
}
function partTo(value) {
  if (!isObject(value)) {
    return value;
  }
  const typography = {};
  const out = {};
  for (const [key, item] of Object.entries(value)) {
    if (key === "size") {
      typography.fontSize = pt(item);
    } else if (key === "weight") {
      typography.fontWeight = String(item);
    } else if (key === "lineHeight") {
      typography.lineHeight = lineHeightTo(item);
    } else if (key === "color") {
      out.color = { text: item };
    } else {
      out[key] = item;
    }
  }
  return { ...Object.keys(typography).length ? { typography } : {}, ...out };
}
function toCore(attrs, type, fonts, defaultFont) {
  const out = {};
  const typography = {};
  const color3 = {};
  const border = {};
  const spacing = {};
  const dimensions = {};
  const metadata = {};
  const group = type === "group";
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "id") {
      out.anchor = value;
    } else if (key === "attachment") {
      out.id = value;
    } else if (key === "locked") {
      if (isObject(value) && (value.move || value.remove)) {
        out.lock = { ...value.move ? { move: true } : {}, ...value.remove ? { remove: true } : {} };
      }
    } else if (key === "lock") {
      dimensions.aspectRatio = typeof value === "number" ? String(round82(value)) : String(value);
    } else if (key === "name") {
      metadata.name = value;
    } else if (key === "hidden") {
      const edit = isObject(value) && !!value.edit;
      const view = isObject(value) && !!value.view;
      if (value === true || edit && view) {
        metadata.blockVisibility = false;
      } else if (edit || view) {
        metadata.blockVisibility = edit ? { editor: false } : { published: false };
      } else if (value && !isObject(value)) {
        metadata.blockVisibility = false;
      }
    } else if (["x", "y", "width", "height", "x1", "y1", "x2", "y2", "qr", "minFontSize"].includes(key)) {
      out[LINE_NAMES[key] ?? key] = pt(value);
    } else if (key === "min") {
      out.minFontSize = pt(value);
    } else if (key === "layout" && isObject(value)) {
      out.layout = Object.fromEntries(Object.entries(roundLayout(value)).map(([k, v]) => [k === "ref" ? "reference" : k, v]));
    } else if (key === "variants" && isObject(value)) {
      out.textVariants = [value];
    } else if (key === "font") {
      if (value !== "" && (value !== defaultFont || defaultFont === void 0)) {
        out.fontFamily = typeof value === "string" && fonts?.includes(value) ? slug(value) : value;
      }
    } else if (key === "weight") {
      if (Number(value) !== DEFAULT_FONT_WEIGHT) {
        typography.fontWeight = String(value);
      }
    } else if (key === "size") {
      if (lengthPt(value) !== DEFAULT_FONT_SIZE) {
        typography.fontSize = pt(value);
      }
    } else if (key === "lineHeight") {
      if (lineHeightTo(value) !== String(DEFAULT_LINE_HEIGHT)) {
        typography.lineHeight = lineHeightTo(value);
      }
    } else if (key === "letterSpacing") {
      typography.letterSpacing = pt(value);
    } else if (key === "align" && !group) {
      typography.align = { text: value, ...isObject(typography.align) && typography.align.vertical !== void 0 ? { vertical: typography.align.vertical } : {} };
    } else if (key === "verticalAlign" && !group) {
      if (value === "center" || value === "bottom") {
        typography.align = { ...isObject(typography.align) && typography.align.text !== void 0 ? { text: typography.align.text } : {}, vertical: value };
      }
    } else if (key === "textAlign" && group) {
      typography.align = { text: value };
    } else if (key === "upper") {
      if (value) {
        typography.textTransform = "uppercase";
      }
    } else if (key === "color") {
      color3.text = value;
    } else if (key === "fit" && type !== "image") {
      out.fitText = value;
    } else if (key === "fill") {
      color3.background = value;
    } else if (key === "stroke") {
      border.color = value;
    } else if (key === "strokeWidth") {
      border.width = pt(value);
    } else if (key === "dash") {
      border.style = value;
    } else if (key === "opacity" && Number(value) === 1 || key === "rotation" && Number(value) === 0 || key === "radius" && Array.isArray(value) && value.length === 4 && value.every((corner) => Number.parseFloat(String(corner)) === 0)) {
      continue;
    } else if (key === "radius" && Array.isArray(value) && value.length === 4) {
      border.radius = value.every((corner) => corner === value[0]) ? pt(value[0]) : Object.fromEntries(["topLeft", "topRight", "bottomRight", "bottomLeft"].map((name, i) => [name, pt(value[i])]));
    } else if (key === "arrange" && group) {
      if (value !== void 0) {
        out.arrange = arrangeTo(value, attrs.justify, attrs.align, attrs.columns);
      }
    } else if ((key === "justify" || key === "columns" || key === "align") && group) {
      continue;
    } else if (key === "gap") {
      spacing.blockGap = pt(value);
    } else if (key === "padding") {
      spacing.padding = paddingTo(value);
    } else if (key === "src" && type === "image") {
      out.url = value;
    } else if (key === "ratio" && type === "image") {
      out.aspectRatio = value;
    } else if (key === "fit") {
      out.scale = value;
    } else if (key === "code" || key === "hint") {
      out[key] = partTo(value);
    } else {
      out[key] = value;
    }
  }
  const style = {};
  for (const [name, part] of [["typography", typography], ["color", color3], ["border", border], ["spacing", spacing], ["dimensions", dimensions]]) {
    if (Object.keys(part).length) {
      style[name] = part;
    }
  }
  return {
    ...axesTo(out),
    ...Object.keys(metadata).length ? { metadata } : {},
    ...Object.keys(style).length ? { style } : {}
  };
}
function axesTo(out) {
  const { inlineStart, blockStart, width, height, layout, ...rest } = out;
  const anchor = isObject(layout) ? layout : null;
  const axisOf = (start, size, from) => {
    const axis = {};
    const at = isObject(from) ? from : {};
    if (typeof at.mode === "string" && at.mode !== "start") {
      axis.mode = at.mode;
    }
    const edge = isObject(from) ? at.start : start;
    if (edge !== void 0) {
      axis.start = edge;
    }
    return { axis, size: isObject(from) ? at.size : size };
  };
  const result = { ...rest };
  const axes = [["inline", inlineStart, width, anchor?.horizontal, "width"], ["block", blockStart, height, anchor?.vertical, "height"]];
  for (const [name, start, size, from, sizeKey] of axes) {
    const { axis, size: wide } = axisOf(start, size, from);
    if (wide !== void 0) {
      axis[sizeKey] = wide;
    }
    if (Object.keys(axis).length) {
      result[name] = axis;
    }
  }
  if (anchor && anchor.reference !== void 0 && anchor.reference !== "page") {
    result.reference = anchor.reference;
  }
  return result;
}

// vendor/camaleaun/draw/packages/js/src/runs.ts
var MAX_TEXT = 16e3;
var KEY = /^[A-Za-z0-9_-]{1,40}$/;
var ESCAPABLE = "\\*_[]{";
var known = (key, fields2) => KEY.test(key) && (!fields2 || fields2.includes(key));
function tokens(source, fields2) {
  const chars = Array.from(source.slice(0, MAX_TEXT));
  const out = [];
  const push = (text2) => {
    const last = out[out.length - 1];
    if (last && last.kind === "text") {
      last.text += text2;
    } else {
      out.push({ kind: "text", text: text2 });
    }
  };
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    if (c === "\\" && i + 1 < chars.length && ESCAPABLE.includes(chars[i + 1])) {
      push(chars[++i]);
    } else if (c === "*") {
      let n = i;
      while (chars[n + 1] === "*") {
        n++;
      }
      const count = n - i + 1;
      if (count > 3) {
        push(chars.slice(i, n + 1).join(""));
      } else {
        if (count !== 1) {
          out.push({ kind: "b", raw: "**" });
        }
        if (count !== 2) {
          out.push({ kind: "i", raw: "*" });
        }
      }
      i = n;
    } else if (c === "[" && chars[i + 1] === "[") {
      let end = -1;
      for (let n = i + 2; n < chars.length && end < 0; n++) {
        if (chars[n] === "]" && chars[n + 1] === "]") {
          end = n;
        }
      }
      const body = end > i ? chars.slice(i + 2, end).join("") : "";
      const [key, format, ...rest] = body.split(":");
      if (end > i && !rest.length && known(key, fields2) && (format === void 0 || KEY.test(format))) {
        out.push({ kind: "field", field: key, ...format && format !== "site" ? { format } : {}, raw: chars.slice(i, end + 2).join("") });
        i = end + 1;
      } else {
        push(c);
      }
    } else {
      push(c);
    }
  }
  return out;
}
function pair(list) {
  for (const kind of ["b", "i"]) {
    let open = -1;
    list.forEach((t, index) => {
      if (t.kind !== kind) {
        return;
      }
      if (open < 0) {
        open = index;
      } else {
        list[open].on = true;
        t.on = true;
        open = -1;
      }
    });
  }
}
function parseRuns(source, options = {}) {
  const list = tokens(String(source ?? ""), options.fields);
  pair(list);
  const runs = [];
  let b = false;
  let i = false;
  const add = (run) => {
    const last = runs[runs.length - 1];
    if ("text" in run && last && "text" in last && !!last.b === !!run.b && !!last.i === !!run.i) {
      last.text += run.text;
      return;
    }
    runs.push(run);
  };
  for (const t of list) {
    if ((t.kind === "b" || t.kind === "i") && t.on) {
      if (t.kind === "b") {
        b = !b;
      } else {
        i = !i;
      }
      continue;
    }
    const marks = { ...b ? { b: true } : {}, ...i ? { i: true } : {} };
    if (t.kind === "field") {
      add({ field: t.field, ...t.format ? { format: t.format } : {}, ...marks });
    } else {
      add({ text: t.kind === "text" ? t.text : t.raw, ...marks });
    }
  }
  return runs.filter((run) => !("text" in run) || run.text !== "");
}
function normalizeRuns(runs) {
  const out = [];
  for (const run of runs) {
    const r = run;
    const marks = { ...r.b ? { b: true } : {}, ...r.i ? { i: true } : {} };
    const next = typeof r.field === "string" && r.field !== "" ? { field: r.field, ...r.format && r.format !== "site" ? { format: r.format } : {}, ...marks } : typeof r.text === "string" && r.text !== "" ? { text: r.text, ...marks } : null;
    if (!next) {
      continue;
    }
    const last = out[out.length - 1];
    if ("text" in next && last && "text" in last && !!last.b === !!next.b && !!last.i === !!next.i) {
      last.text += next.text;
    } else {
      out.push(next);
    }
  }
  return out;
}
function runsToText(runs) {
  let out = "";
  let b = false;
  let i = false;
  for (const run of normalizeRuns(runs)) {
    const nb = !!run.b;
    const ni = !!run.i;
    if (i && !ni) {
      out += "*";
    }
    if (b && !nb) {
      out += "**";
    }
    if (!b && nb) {
      out += "**";
    }
    if (!i && ni) {
      out += "*";
    }
    b = nb;
    i = ni;
    if ("field" in run) {
      out += `[[${run.field}${run.format ? ":" + run.format : ""}]]`;
    } else {
      out += run.text.replace(/[\\*{]|\[(?=\[)/g, (c) => `\\${c}`);
    }
  }
  return out + (i ? "*" : "") + (b ? "**" : "");
}

// vendor/camaleaun/draw/packages/js/src/names.ts
var GENERATED_ID = /^(?:[a-z]+-(?:[a-z0-9]{6,9}-)?\d+-)*[a-z]+-(?:[a-z0-9]{6,9}-)?\d+$/;
var TEXT = { lh: "lineHeight", ls: "letterSpacing" };
var AXES = { h: "horizontal", v: "vertical" };
var MARKS = { b: "bold", i: "italic" };
var flip = (map, full) => full ? map : Object.fromEntries(Object.entries(map).map(([k, v]) => [v, k]));
var rename = (value, map, full) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return value;
  }
  const names2 = flip(map, full);
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [names2[k] ?? k, v]));
};
function writeText(element2) {
  let out = element2;
  if (out.variants && typeof out.variants === "object") {
    out = { ...out, variants: Object.fromEntries(Object.entries(out.variants).map(([locale, runs]) => [locale, Array.isArray(runs) ? runsToText(runs) : runs])) };
  }
  if (!Array.isArray(out.runs)) {
    return out;
  }
  const written = {};
  for (const [key, value] of Object.entries(out)) {
    if (key === "runs") {
      written.text = runsToText(value);
    } else if (key !== "text") {
      written[key] = value;
    }
  }
  return written;
}
function readText(element2, fields2, isText) {
  let out = element2;
  if (out.variants && typeof out.variants === "object") {
    out = { ...out, variants: Object.fromEntries(Object.entries(out.variants).map(([locale, runs]) => [locale, typeof runs === "string" ? parseRuns(runs, { fields: fields2 }) : Array.isArray(runs) ? runs.map((run) => rename(run, MARKS, false)) : runs])) };
  }
  if (!isText || typeof out.text !== "string" || out.runs !== void 0) {
    return out;
  }
  return Object.fromEntries(Object.entries(out).map(([key, value]) => key === "text" ? ["runs", parseRuns(value, { fields: fields2 })] : [key, value]));
}
function names(element2, full, fields2, isText = false) {
  let out = rename(element2, TEXT, full);
  out = full ? writeText(out) : readText(out, fields2, isText);
  for (const key of ["hint", "code"]) {
    if (out[key]) {
      out[key] = rename(out[key], TEXT, full);
    }
  }
  if (out.layout) {
    out.layout = rename(out.layout, AXES, full);
  }
  if (Array.isArray(out.runs)) {
    out.runs = out.runs.map((run) => rename(run, MARKS, full));
  }
  return out;
}
var DEFAULT_NAMES = { text: "Text", rect: "Rectangle", ellipse: "Ellipse", line: "Line", image: "Image", svg: "SVG", group: "Group", "group:row": "Row", "group:stack": "Stack", "group:grid": "Grid", qr: "Authenticity", verification: "Verification" };
function defaultName(element2, hostNames = {}) {
  const all = { ...DEFAULT_NAMES, ...hostNames };
  const type = String(element2.type ?? "");
  return all[`${type}:${String(element2.slot ?? "")}`] ?? (type === "group" ? all[`group:${String(element2.arrange ?? "")}`] : void 0) ?? all[type] ?? "";
}
function toAttrs(element2, hostNames = {}, fields2, fonts, defaultFont) {
  const fallback = defaultName(element2, hostNames);
  const el = names(element2, true, fields2);
  const out = {};
  for (const [key, value] of Object.entries(el)) {
    if (key === "name" && fallback !== "" && value === fallback) {
      continue;
    }
    if (key === "id" && typeof value === "string" && (GENERATED_ID.test(value) || element2.type === "group")) {
      continue;
    }
    if (key === "w") {
      out.width = value;
    } else if (key === "h") {
      out.height = value;
    } else if (key === "vw" && el.vh !== void 0) {
      out.viewBox = `${Number(el.vx) || 0} ${Number(el.vy) || 0} ${value} ${el.vh}`;
    } else if ((key === "vx" || key === "vy") && el.vw !== void 0 && el.vh !== void 0) {
      continue;
    } else if (key !== "vh" || el.vw === void 0) {
      out[key] = value;
    }
  }
  return toCore(out, String(element2.type ?? ""), fonts, defaultFont);
}
function fromAttrs(attrs, fields2, isText = false, type = "", fonts) {
  const out = {};
  for (const [key, value] of Object.entries(names(fromCore(attrs, type || (isText ? "text" : ""), fonts), false, fields2, isText))) {
    const box2 = typeof value === "string" ? /^\s*(-?[\d.]+)[\s,]+(-?[\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*$/.exec(value) : null;
    if (key === "width") {
      out.w = value;
    } else if (key === "height") {
      out.h = value;
    } else if (key === "viewBox" && box2) {
      if (Number(box2[1]) !== 0) {
        out.vx = Number(box2[1]);
      }
      if (Number(box2[2]) !== 0) {
        out.vy = Number(box2[2]);
      }
      out.vw = Number(box2[3]);
      out.vh = Number(box2[4]);
    } else {
      out[key] = value;
    }
  }
  return out;
}
function withIds(elements, prefix = "") {
  const taken2 = new Set(elements.map((el) => el.id).filter(Boolean));
  return elements.map((el, i) => {
    let out = el;
    if (!el.id) {
      const type = String(el.type || "element");
      let n = i + 1;
      while (taken2.has(`${prefix}${type}-${n}`)) {
        n++;
      }
      taken2.add(`${prefix}${type}-${n}`);
      out = { ...el, id: `${prefix}${type}-${n}` };
    }
    return Array.isArray(out.children) ? { ...out, children: withIds(out.children, `${out.id}-`) } : out;
  });
}

// vendor/camaleaun/draw/packages/js/src/design.ts
var ROOT = "evcert/certificate";
var BACK = "evcert/certificate-back";
var PATH = "draw/svg-path";
var FALLBACK = "draw/element";
var BLOCKS = {
  text: "draw/text",
  rect: "draw/rect",
  ellipse: "draw/ellipse",
  path: "draw/path",
  line: "draw/line",
  image: "draw/image",
  svg: "draw/svg",
  group: "draw/group",
  qr: "evcert/certificate-qr",
  verification: "evcert/certificate-verification"
};
var resolve2 = (options = {}) => ({
  fields: Array.isArray(options.fields) ? options.fields.map(String) : void 0,
  fonts: Array.isArray(options.fonts) ? options.fonts.map(String) : void 0,
  defaultFont: typeof options.defaultFont === "string" && options.defaultFont !== "" ? options.defaultFont : void 0,
  blocks: { ...BLOCKS, ...options.blocks || {} },
  fallback: options.fallback || FALLBACK,
  paths: options.paths === "attribute" ? "attribute" : "inner",
  names: options.names || {}
});
var isObject2 = (value) => !!value && typeof value === "object" && !Array.isArray(value);
var pathAttrs = (path) => Object.fromEntries(["d", "fill", "rule"].filter((key) => path[key] !== void 0 && path[key] !== null).map((key) => [key, path[key]]));
function blocks(elements, o) {
  const out = [];
  for (const element2 of Array.isArray(elements) ? elements : []) {
    if (!isObject2(element2)) {
      continue;
    }
    const { type, ...attrs } = toAttrs(element2, o.names, o.fields, o.fonts, o.defaultFont);
    const kind = String(element2.type ?? "");
    const special = element2.slot !== void 0 && o.blocks[`${kind}:${String(element2.slot)}`] ? `${kind}:${String(element2.slot)}` : kind;
    if (special !== kind) {
      delete attrs.slot;
    }
    let children = [];
    if (kind === "group") {
      delete attrs.children;
      children = blocks(element2.children, o);
    }
    if (kind === "svg" && o.paths === "inner" && Array.isArray(element2.paths)) {
      delete attrs.paths;
      children = element2.paths.map((path) => ({ name: o.blocks["svg-path"] ?? PATH, attrs: pathAttrs(isObject2(path) ? path : {}), children: [] }));
    }
    if (!o.blocks[special]) {
      out.push({ name: o.fallback, attrs: { type: kind, ...attrs }, children: [] });
      continue;
    }
    out.push({ name: o.blocks[special], attrs, children });
  }
  return out;
}
function element(block, o) {
  if (block.name === o.fallback) {
    return fromAttrs(block.attrs, o.fields, false, String(block.attrs.type ?? ""), o.fonts);
  }
  const key = Object.keys(o.blocks).find((name) => o.blocks[name] === block.name) ?? "";
  const [type, ...slot] = key.split(":");
  const out = { type, ...fromAttrs(block.attrs, o.fields, type === "text", type, o.fonts), ...slot.length ? { slot: slot.join(":") } : {} };
  if (type === "group") {
    out.children = block.children.map((child) => element(child, o));
  }
  if (type === "svg" && o.paths === "inner" && out.markup === void 0) {
    out.paths = block.children.filter((child) => child.name === (o.blocks["svg-path"] ?? PATH)).map((child) => pathAttrs(child.attrs));
  }
  return out;
}
function toMarkup(design, options) {
  const o = resolve2(options);
  const { elements, back, ...root } = design;
  const children = blocks(elements, o);
  if (isObject2(back)) {
    const { elements: backElements, ...rest } = back;
    children.push({ name: BACK, attrs: rest, children: blocks(backElements, o) });
  }
  return serialize([{ name: ROOT, attrs: root, children }]);
}
function fromMarkup(markup, options) {
  const o = resolve2(options);
  const parsed = parse(markup);
  if (!parsed || parsed.length !== 1 || parsed[0].name !== ROOT) {
    return null;
  }
  const design = { ...parsed[0].attrs };
  const elements = [];
  for (const child of parsed[0].children) {
    if (child.name === BACK) {
      design.back = { ...child.attrs, elements: withIds(child.children.map((c) => element(c, o))) };
      continue;
    }
    elements.push(element(child, o));
  }
  design.elements = withIds(elements);
  return design;
}
function elementsToMarkup(elements, options) {
  return serialize(blocks(elements, resolve2(options)));
}
function elementsFromMarkup(markup, options) {
  const o = resolve2(options);
  const parsed = parse(markup);
  if (!parsed) {
    return null;
  }
  const list = parsed.length === 1 && parsed[0].name === ROOT ? parsed[0].children.filter((block) => block.name !== BACK) : parsed;
  const known2 = [...Object.values(o.blocks), o.fallback];
  const ours = list.filter((block) => known2.includes(block.name));
  return ours.length ? withIds(ours.map((block) => element(block, o))) : null;
}
var isMarkup = (text2) => typeof text2 === "string" && new RegExp(`^\\s*<!--\\s+wp:${ROOT.replace("/", "\\/")}[\\s>/]`).test(text2);

// vendor/camaleaun/draw/packages/js/src/visibility.ts
function hiddenIn(el, place) {
  const hidden = el.hidden;
  if (hidden === true) {
    return true;
  }
  return !!hidden && typeof hidden === "object" && hidden[place] === true;
}
function inContext(elements, place) {
  return elements.map((el) => {
    const { hidden, ...rest } = el;
    const next = { ...rest, ...hiddenIn(el, place) ? { hidden: true } : {} };
    if (Array.isArray(el.children)) {
      next.children = inContext(el.children, place);
    }
    return next;
  });
}

// src/editor/svg-draft.ts
var INFO_ICON = "M5.5 12a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0ZM12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm.75 4v1.5h-1.5V8h1.5Zm0 8v-5h-1.5v5h1.5Z";
var INFO_VIEWBOX = 24;
var INFO_SIZE = 96;
var infoSvg = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${INFO_VIEWBOX} ${INFO_VIEWBOX}">
  <path d="${INFO_ICON}"/>
</svg>`;
var defaultDrawing = () => ({ title: "", vw: INFO_VIEWBOX, vh: INFO_VIEWBOX, w: INFO_SIZE, h: INFO_SIZE, paths: [{ d: INFO_ICON }] });
var emptiedElement = () => ({ vx: void 0, vy: void 0, vw: INFO_VIEWBOX, vh: INFO_VIEWBOX, paths: [{ d: INFO_ICON }] });
function refilled(draft, element2) {
  if (element2) {
    const { vx, vy, vw, vh, paths } = emptiedElement();
    return { ...draft, vx, vy, vw, vh, paths };
  }
  return { ...defaultDrawing(), title: draft.title };
}
var taken = (pasted, base, element2) => {
  if (!element2) {
    return pasted;
  }
  const { w: _w, h: _h, ...rest } = pasted;
  return { ...rest, title: base.title };
};

// src/editor/model.ts
var import_i18n3 = __toESM(require_i18n());

// src/editor/dates.ts
function phpDate(format, d, locale) {
  const ordinal = (n) => n % 100 >= 11 && n % 100 <= 13 ? "th" : { 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th";
  const pad = (n) => String(n).padStart(2, "0");
  const name = (options) => new Intl.DateTimeFormat(locale, options).format(d);
  const hours12 = d.getHours() % 12 || 12;
  const period = () => {
    const part = new Intl.DateTimeFormat(locale, { hour: "numeric", hour12: true }).formatToParts(d).find((p) => "dayPeriod" === p.type);
    return part ? part.value : d.getHours() < 12 ? "AM" : "PM";
  };
  let out = "";
  for (let i = 0; i < format.length; i++) {
    const c = format[i];
    switch (c) {
      case "\\":
        out += format[++i] || "";
        break;
      case "d":
        out += pad(d.getDate());
        break;
      case "j":
        out += d.getDate();
        break;
      case "D":
        out += name({ weekday: "short" });
        break;
      case "l":
        out += name({ weekday: "long" });
        break;
      case "m":
        out += pad(d.getMonth() + 1);
        break;
      case "n":
        out += d.getMonth() + 1;
        break;
      case "M":
        out += name({ month: "short" });
        break;
      case "F":
        out += name({ month: "long" });
        break;
      case "Y":
        out += d.getFullYear();
        break;
      case "y":
        out += pad(d.getFullYear() % 100);
        break;
      case "H":
        out += pad(d.getHours());
        break;
      case "G":
        out += d.getHours();
        break;
      case "h":
        out += pad(hours12);
        break;
      case "g":
        out += hours12;
        break;
      case "i":
        out += pad(d.getMinutes());
        break;
      case "s":
        out += pad(d.getSeconds());
        break;
      case "a":
        out += period().toLowerCase();
        break;
      case "A":
        out += period().toUpperCase();
        break;
      case "S":
        out += ordinal(d.getDate());
        break;
      case "N":
        out += d.getDay() || 7;
        break;
      case "w":
        out += d.getDay();
        break;
      case "z":
        out += Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 1)) / 864e5);
        break;
      case "t":
        out += new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
        break;
      case "L":
        out += new Date(d.getFullYear(), 1, 29).getMonth() === 1 ? 1 : 0;
        break;
      case "U":
        out += Math.floor(d.getTime() / 1e3);
        break;
      default:
        out += c;
    }
  }
  return out;
}

// src/editor/model.ts
var resolve3 = (el, page) => resolve(el, page);
var placed2 = (stored, b, page) => placed(stored, b, page);
function starterSwatches() {
  return [{ slug: "base", color: "#ffffff" }, { slug: "contrast", color: "#000000" }];
}
function swatchName(s) {
  if (s.name) {
    return s.name;
  }
  if (s.slug === "base") {
    return (0, import_i18n3.__)("Base", "evcert");
  }
  if (s.slug === "contrast") {
    return (0, import_i18n3.__)("Contrast", "evcert");
  }
  return s.color;
}
function nextSwatchSlug(palette, colors = {}) {
  const used = palette.map((s) => Number(/^custom-(\d+)$/.exec(s.slug || "")?.[1]) || 0);
  let n = Math.max(0, ...used) + 1;
  while (`custom-${n}` in colors) {
    n++;
  }
  return `custom-${n}`;
}
var heightOf = (el) => el.h ?? (el.type === "text" ? textAutoHeight(el) : 0);
function toSide(design, side) {
  return side === "back" ? { ...design, elements: design.back?.elements || [] } : design;
}
function fromSide(stored, edited, side) {
  return side === "back" ? { ...edited, elements: stored.elements, back: { elements: edited.elements } } : edited;
}
function baseBack(design) {
  const { w, h } = design.page;
  const pad = Math.max(36, (design.page.safe || 0) + 24);
  const muted = design.colors.muted ? "$muted" : "$text";
  const inner = w - 2 * pad;
  const text2 = (id, name, y, height, runs, more = {}) => ({ id, name, type: "text", x: pad, y, w: inner, h: height, runs, font: "Sans-serif", size: 9.5, color: "$text", align: "left", lh: 1.38, ...more });
  const qr2 = 52;
  const bottom = h - pad;
  const signature2 = design.elements.find((el) => el.type === "signature");
  return [
    text2("back-title", (0, import_i18n3.__)("Declaration title", "evcert"), pad, 24, [{ field: "declaration_title" }], { font: "Serif", weight: 400, size: 17, lh: 1.2 }),
    text2("back-statement", (0, import_i18n3.__)("Statement", "evcert"), pad + 34, 40, [{ field: "declaration_statement" }]),
    text2("back-activities", (0, import_i18n3.__)("Activities", "evcert"), pad + 84, bottom - 150 - (pad + 84), [{ field: "activities" }], { size: 9, lh: 1.4 }),
    text2("back-place", (0, import_i18n3.__)("Place and date", "evcert"), bottom - 132, 14, [{ field: "location" }, { text: ", " }, { field: "issued_date", format: "long" }]),
    // Always a signature place: it draws the signer's signature.
    { ...signature2 || { type: "signature", color: "$text" }, id: "back-signature", name: (0, import_i18n3.__)("Signature", "evcert"), x: pad, y: bottom - 124, w: 120, h: 40, rotation: 0, layout: void 0, views: void 0 },
    text2("back-signer", (0, import_i18n3.__)("Signer name", "evcert"), bottom - 68, 13, [{ field: "signer_name", b: true }]),
    text2("back-signer-role", (0, import_i18n3.__)("Signer role", "evcert"), bottom - 55, 13, [{ field: "signer_role" }], { color: muted }),
    // The QR code, the code and the hint as one element: a row aligned right, on the right of the sheet.
    { id: "back-verification", name: (0, import_i18n3.__)("Verification", "evcert"), type: "verification", slot: "verification", arrange: "row", align: "right", x: w - pad - 260, y: bottom - 30 - qr2, w: 260, h: qr2, qr: qr2, gap: 2, font: "Sans-serif", code: { size: 8, weight: 600, color: "$text" }, hint: { size: 7, weight: 400, color: muted, lh: 1.35 } },
    text2("back-note", (0, import_i18n3.__)("Self-declaration note", "evcert"), bottom - 18, 18, [{ field: "declaration_note" }], { size: 6.5, color: muted, lh: 1.35 })
  ];
}
function box(el) {
  if (el.type === "line") {
    const x = Math.min(el.x1, el.x2);
    const y = Math.min(el.y1, el.y2);
    return { x, y, w: Math.abs(el.x2 - el.x1), h: Math.abs(el.y2 - el.y1) };
  }
  return { x: el.x, y: el.y, w: el.w, h: heightOf(el) };
}
function moved(el, dx, dy) {
  if (el.type === "line") {
    return { ...el, x1: el.x1 + dx, y1: el.y1 + dy, x2: el.x2 + dx, y2: el.y2 + dy };
  }
  return { ...el, x: el.x + dx, y: el.y + dy };
}
function colorOf(v, mode) {
  return mode === "dark" && v.dark ? v.dark : v.light;
}
function builtinColor(key, mode) {
  const dark = mode === "dark";
  switch (key) {
    case "text":
    case "muted":
    case "line":
      return dark ? "#ffffff" : "#000000";
    case "background":
      return "transparent";
    case "primary":
      return "#3858e9";
  }
  return "";
}
function colorGroups(design) {
  const keys = Object.keys(design.colors).filter((k) => design.colors[k].light && design.colors[k].light !== "none");
  return keys.length ? [{ name: "elements", keys }] : [];
}
var CLEAR_HEX = /^#(?:[0-9a-f]{3}0|[0-9a-f]{6}00)$/i;
function color(design, value, mode, depth = 0) {
  const out = resolveColor(design, value, mode, depth);
  return CLEAR_HEX.test(out) ? "none" : out;
}
function resolveColor(design, value, mode, depth) {
  if (!value) {
    return "none";
  }
  if (value.toLowerCase() === "currentcolor") {
    return depth < 5 ? color(design, "$text", mode, depth + 1) : "none";
  }
  if (value.startsWith("$")) {
    const key = value.slice(1);
    const v = design.colors[key];
    if (v) {
      const own = colorOf(v, mode);
      if (own.startsWith("$")) {
        return depth < 5 ? color(design, own, mode, depth + 1) : "none";
      }
      return own || "none";
    }
    const swatch = (design.palette || []).find((s) => s.slug === key);
    return swatch ? swatch.color : builtinColor(key, mode) || "none";
  }
  return value;
}
function colorIn(design, v, mode) {
  return color(design, colorOf(v, mode), mode);
}
function pageColor(design, mode) {
  const bg = color(design, pageBg(design.page, mode), mode);
  return bg === "none" || bg === "transparent" ? mode === "dark" ? "#000000" : "#ffffff" : bg;
}
var REQUIRED_SLOTS = [];
function isRequired(el, elements) {
  return !!el.slot && REQUIRED_SLOTS.includes(el.slot) && elements.filter((e) => e.slot === el.slot).length < 2;
}
function runsOf(el) {
  return el.runs || [];
}
function editedLanguagePatch(original, runs, language, siteLocale) {
  const norm2 = (l) => l.replace("-", "_");
  const lang = norm2(language);
  const same3 = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const blank = runs.every((run) => "text" in run && !run.text.trim());
  const fallback = runsOf(original);
  const others = Object.fromEntries(Object.entries(original.variants || {}).filter(([key]) => norm2(key) !== lang));
  const leftover = Object.keys(original.variants || {}).some((key) => norm2(key) === lang);
  const variantsOf = (rest) => Object.keys(rest).length ? rest : void 0;
  if (lang === norm2(siteLocale)) {
    if (same3(fallback, runs) && !leftover) {
      return null;
    }
    if (blank && !fallback.length && !leftover && original.text === void 0) {
      return null;
    }
    return { runs: blank ? void 0 : runs, text: void 0, ...leftover ? { variants: variantsOf(others) } : {} };
  }
  if (!fallback.length && !blank) {
    return { runs, text: void 0 };
  }
  if (blank || same3(fallback, runs)) {
    return leftover ? { variants: variantsOf(others) } : null;
  }
  if (same3(runsIn(original, lang), runs)) {
    return null;
  }
  return { variants: { ...others, [lang]: runs } };
}
function runsIn(el, locale) {
  const variant = (el.variants || {})[locale.replace("-", "_")];
  return variant && variant.length ? variant : runsOf(el);
}
var esc = (v) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
function fieldValue(field, format, sample, locale) {
  if (field === "issued_date" || field === "event_date") {
    if (!format || format === "site") {
      return sample.date_site || sample.date_iso;
    }
    const date = new Date(sample.date_local || sample.date_iso || Date.now());
    if (!["site", "iso", "long", "medium", "short", "month"].includes(format)) {
      return phpDate(format, date, locale);
    }
    const options = {
      long: { day: "numeric", month: "long", year: "numeric" },
      medium: { day: "numeric", month: "short", year: "numeric" },
      short: { day: "2-digit", month: "2-digit", year: "numeric" },
      month: { month: "long", year: "numeric" }
    };
    if (format === "iso") {
      return date.toISOString().slice(0, 10);
    }
    return new Intl.DateTimeFormat(locale, options[format || "long"] || options.long).format(date);
  }
  if (field === "hours") {
    const hours = sample.hours || "8";
    if (format === "short") {
      return `${hours}h`;
    }
    const pattern = (Number(hours) === 1 ? sample.hours_one : sample.hours_other) || "%s h";
    return pattern.replace("%s", hours);
  }
  return sample[field] !== void 0 ? sample[field] : field;
}
function datedRuns(el, runs) {
  if (el.type !== "text" || el.slot !== "date-of-emission") {
    return runs;
  }
  if (runs.every((run) => "text" in run && !run.text.trim())) {
    return [{ field: "issued_date" }];
  }
  return runs.map((run) => "text" in run && run.text.trim() ? { field: "issued_date", format: run.text, ...run.b ? { b: true } : {}, ...run.i ? { i: true } : {} } : run);
}
function runsHtml(runs, sample, locale, upper) {
  return runs.map((run) => {
    let html = esc("field" in run ? fieldValue(run.field, run.format, sample, locale) : run.text);
    if (upper) {
      html = html.toUpperCase();
    }
    if (run.i) {
      html = `<em>${html}</em>`;
    }
    if (run.b) {
      html = `<strong>${html}</strong>`;
    }
    return html;
  }).join("");
}
var counter = 0;
function newId(type) {
  counter++;
  return `${type}-${Date.now().toString(36)}-${counter}`;
}
function centered(el, box2, ref) {
  if (el.type === "line") {
    return el;
  }
  const w = el.w ?? 0;
  const h = heightOf(el);
  const at = (total, size) => `${round22((total - size) / 2)}px`;
  const layout = {
    ref,
    h: { mode: "center", start: at(box2.w, w), size: `${round22(w)}px` },
    v: { mode: "center", start: at(box2.h, h), ...el.type === "text" && el.h === void 0 ? {} : { size: `${round22(h)}px` } }
  };
  return { ...el, x: round22((box2.w - w) / 2), y: round22((box2.h - h) / 2), layout };
}
function create(type, design, paint, where) {
  const el = createBox(type, design, paint);
  if (where?.flowed || where?.bare) {
    return el;
  }
  return centered(el, { w: design.page.w, h: design.page.h }, where?.inGroup ? "parent" : "page");
}
function createBox(type, design, paint) {
  const cx = design.page.w / 2;
  const cy = design.page.h / 2;
  const first = ("logo" === type || "signature" === type) && !design.elements.some((el) => el.id === type);
  const id = first ? type : newId("logo" === type ? "image" : "date-of-emission" === type ? "text" : type);
  switch (type) {
    case "date-of-emission":
      return { id, type: "text", name: "Date of emission", slot: "date-of-emission", x: cx - 100, y: cy - 8, w: 200, size: 11, color: "$text" };
    case "logo": {
      const right = design.page.w - (design.page.safe || 28);
      return { id, type: "image", name: "Logo", slot: "logo", x: right - 120, y: 20, w: 120, h: 36, src: "", fit: "contain", alt: "" };
    }
    case "text":
      return { id, type, name: "Text", x: cx - 120, y: cy - 10, w: 240 };
    case "rect":
      return { id, type, name: "Rectangle", x: cx - 60, y: cy - 40, w: 120, h: 80, fill: paint?.fill ?? "#000000", stroke: paint?.stroke ?? "", ...paint?.stroke ? { strokeWidth: 1 } : {}, radius: [0, 0, 0, 0] };
    case "group":
      return { id, type, x: cx - 140, y: cy - 70, w: 280, h: 140, fill: "", stroke: "", radius: [0, 0, 0, 0], children: [] };
    case "ellipse":
      return { id, type, name: "Ellipse", x: cx - 40, y: cy - 40, w: 80, h: 80, fill: paint?.fill ?? "#000000", stroke: paint?.stroke ?? "", ...paint?.stroke ? { strokeWidth: 1 } : {} };
    case "line":
      return { id, type, name: "Line", x1: cx - 100, y1: cy, x2: cx + 100, y2: cy, stroke: "$line", strokeWidth: 1, dash: "solid" };
    case "signature":
      return { id, type, name: "Signature", x: cx - 60, y: cy - 20, w: 120, h: 40 };
    case "qr":
      return { id, type, name: "Authenticity", slot: "authenticity", x: cx - 24, y: cy - 24, w: 48, h: 48 };
    case "verification":
      return { id, type, name: "Verification", slot: "verification", x: cx - 110, y: cy - 40, w: 220, h: 80, arrange: "stack", align: "center", qr: 44, gap: 2, font: "Sans-serif", code: { size: 6.5, weight: 600, color: "$muted" }, hint: { size: 6, weight: 400, color: "$muted", lh: 1.3 } };
    case "svg":
      return { id, type, name: "SVG", x: cx - 48, y: cy - 48, w: 96, h: 96, vw: 24, vh: 24, lock: 1, paths: [{ d: INFO_ICON }] };
    default:
      return { id, type: "image", name: "Image", x: cx - 130, y: cy - 90, w: 260, h: 180, src: "", fit: "cover", alt: "" };
  }
}
function pathFill(path, el) {
  const asked = (v) => v && v.toLowerCase() !== "currentcolor" ? v : void 0;
  return asked(path.fill) ?? asked(el.color) ?? "$text";
}
function svgPaths(el) {
  return el.paths || [];
}
function pageBg(page, mode) {
  return typeof page.bg === "string" ? page.bg : page.bg?.[mode] || "";
}
function replaceRefs(value, from, to) {
  if (typeof value === "string") {
    return value === "$" + from ? to : value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => replaceRefs(item, from, to));
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, replaceRefs(v, from, to)]));
  }
  return value;
}
function usesColor(design, key) {
  return JSON.stringify([design.elements, design.back?.elements]).includes(JSON.stringify("$" + key));
}
var SWATCH_VALUE = /^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\))$/i;
function defaultPalette(colors) {
  const list = starterSwatches();
  const seen = new Set(list.map((swatch) => swatch.color));
  let n = 0;
  for (const v of Object.values(colors)) {
    const color3 = (v.light || "").trim();
    if (SWATCH_VALUE.test(color3) && !seen.has(color3.toLowerCase())) {
      seen.add(color3.toLowerCase());
      list.push({ slug: `custom-${++n}`, name: v.name, color: color3 });
    }
  }
  return list;
}
function cleanPalette(palette) {
  const valid = palette.filter((s) => !!s && typeof s.color === "string" && SWATCH_VALUE.test(s.color.trim()));
  const taken2 = /* @__PURE__ */ new Set();
  const out = valid.map((s) => {
    const slug2 = s.slug || "";
    const ok = /^[a-z0-9][a-z0-9-]*$/.test(slug2) && !taken2.has(slug2);
    if (ok) {
      taken2.add(slug2);
    }
    return { slug: ok ? slug2 : "", name: typeof s.name === "string" ? s.name.trim() : "", color: s.color.trim() };
  });
  return out.map((s) => {
    const slug2 = s.slug || nextSwatchSlug([...taken2].map((t) => ({ slug: t })));
    taken2.add(slug2);
    const named2 = s.name || (slug2 === "base" || slug2 === "contrast" ? "" : s.color);
    return { slug: slug2, ...named2 ? { name: named2 } : {}, color: s.color };
  });
}
function themeOptions(palette) {
  return [{ name: (0, import_i18n3.__)("Theme", "evcert"), colors: palette.map((s) => ({ name: swatchName(s), color: s.color, slug: s.slug })) }];
}
function setRoleValue(v, which, color3) {
  if (which === "dark") {
    if (!color3) {
      const { dark, ...rest } = v;
      return rest;
    }
    return { ...v, dark: color3 };
  }
  return { ...v, light: color3 || "" };
}
function slugify(name) {
  const slug2 = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return slug2 && !/^[a-z]/.test(slug2) ? `color-${slug2}` : slug2;
}
function uniqueSlug(base, taken2) {
  let slug2 = base;
  for (let n = 2; taken2.includes(slug2); n++) {
    slug2 = `${base}-${n}`;
  }
  return slug2;
}
var slugsOf = (design) => [...Object.keys(design.colors), ...(design.palette || []).map((s) => s.slug)];
function retarget(design, from, to) {
  const ref = `$${to}`;
  const bg = design.page.bg;
  return {
    ...design,
    colors: replaceRefs(design.colors, from, ref),
    page: { ...design.page, bg: replaceRefs(bg, from, ref) },
    elements: replaceRefs(design.elements, from, ref),
    ...design.back ? { back: { ...design.back, elements: replaceRefs(design.back.elements, from, ref) } } : {}
  };
}
function renameColor(design, key, name) {
  const v = design.colors[key];
  if (!v) {
    return design;
  }
  const base = slugify(name);
  const next = base ? uniqueSlug(base, slugsOf(design).filter((k, i, all) => k !== key || all.indexOf(k) !== i)) : key;
  const colors = Object.fromEntries(Object.entries(design.colors).map(([k, c]) => k === key ? [next, { ...c, name }] : [k, c]));
  const renamed = { ...design, colors };
  return next === key ? renamed : retarget(renamed, key, next);
}
function renameSwatch(design, slug2, name) {
  const palette = design.palette || [];
  if (!palette.some((s) => s.slug === slug2)) {
    return design;
  }
  const base = slugify(name);
  const next = base ? uniqueSlug(base, [...Object.keys(design.colors), ...palette.filter((s) => s.slug !== slug2).map((s) => s.slug)]) : slug2;
  const renamed = { ...design, palette: palette.map((s) => s.slug === slug2 ? { ...s, slug: next, name } : s) };
  return next === slug2 ? renamed : retarget(renamed, slug2, next);
}
function nextSwatch(palette, name, colors = {}) {
  let n = 1;
  while (palette.some((s) => s.name === name(n))) {
    n++;
  }
  const base = slugify(name(n)) || "color";
  return { slug: uniqueSlug(base, [...palette.map((s) => s.slug), ...Object.keys(colors)]), name: name(n), color: "#000000" };
}
function nextColor(colors, name, palette = []) {
  let n = 1;
  while (Object.values(colors).some((c) => c.name === name(n))) {
    n++;
  }
  const base = slugify(name(n)) || "color";
  return [uniqueSlug(base, [...Object.keys(colors), ...palette.map((s) => s.slug)]), { name: name(n), light: "" }];
}
function normalizeColors(design) {
  const colors = { ...design.colors || {} };
  let palette = Array.isArray(design.palette) ? cleanPalette(design.palette) : defaultPalette(colors);
  const kept = [];
  for (const s of palette) {
    if (!(s.slug in colors)) {
      kept.push(s);
      continue;
    }
    const next = nextSwatchSlug([...kept, ...palette], colors);
    kept.push({ ...s, slug: next });
    const own = colors[s.slug];
    const follow = (value) => value === "$" + s.slug ? "$" + next : value;
    if (own && (follow(own.light) !== own.light || follow(own.dark) !== own.dark)) {
      colors[s.slug] = { ...own, light: follow(own.light), ...own.dark === void 0 ? {} : { dark: follow(own.dark) } };
    }
  }
  palette = kept;
  return { ...design, page: { ...design.page, bg: pageBg(design.page, "light") ? design.page.bg : "$background" }, colors, palette };
}
var round22 = (n) => Math.round(n * 100) / 100;
var TEXT_ALIGN = "center";
var unitIn = (text2) => {
  const m = typeof text2 === "string" ? /(pt|px|mm|cm|in)\s*$/i.exec(text2) : null;
  return m ? m[1].toLowerCase() === "pt" ? "px" : m[1].toLowerCase() : void 0;
};
var keepIn = (pt2, unit) => `${Math.round(pt2 / (UNITS[unit] || 1) * (unit === "in" ? 1e3 : 100)) / (unit === "in" ? 1e3 : 100)}${unit}`;
function toStored(design) {
  const { w, h, bg, safe, safeUnit, ...rest } = design.page;
  const [width, height] = pageSize(w, h);
  const page = { width, height, backgroundColor: bg, ...rest };
  if (safe) {
    page.safe = keepIn(safe, safeUnit || "mm");
  }
  return { ...design, page };
}
function snapPaper(w, h) {
  const [a, b] = [841.89, 595.28];
  if (Math.abs(w - a) <= 0.5 && Math.abs(h - b) <= 0.5) {
    return [a, b];
  }
  if (Math.abs(w - b) <= 0.5 && Math.abs(h - a) <= 0.5) {
    return [b, a];
  }
  return [w, h];
}
function fromStored(design) {
  const page = design.page;
  if (!page || page.width === void 0) {
    return design;
  }
  const { width, height, backgroundColor, safe, bleed: _bleed, ...rest } = page;
  const [w, h] = snapPaper(round22(parseLen(width, 0)) || 841.89, round22(parseLen(height, 0)) || 595.28);
  return { ...design, page: { ...rest, w, h, bg: backgroundColor ?? "$background", safe: parseLen(safe, 0), ...unitIn(safe) && unitIn(safe) !== "mm" ? { safeUnit: unitIn(safe) } : {} } };
}
function readDesign(input) {
  return normalizeColors(fromStored(input));
}
var SCREENS = {
  desktop: [1280, 800],
  tablet: [1024, 768],
  mobile: [844, 390]
};
function viewPage(page, view) {
  if (view.device === "page") {
    return page;
  }
  const [w, h] = SCREENS[view.device];
  const portrait = view.orientation === "portrait";
  return { ...page, w: portrait ? h : w, h: portrait ? w : h, safe: Math.min(page.safe, view.device === "mobile" ? 16 : 32) };
}
var pct = (n) => `${Math.round(n * 1e4) / 100}%`;
function scaled(el, from, to) {
  const b = box(el);
  const cx = (b.x + b.w / 2) / from.w;
  const cy = (b.y + b.h / 2) / from.h;
  const sx = to.w / from.w;
  const sy = to.h / from.h;
  const uniform = el.type === "qr" || el.type === "svg" || el.type === "image" || el.type === "ellipse";
  const k = Math.min(sx, sy);
  const w = Math.round(b.w * (uniform ? k : sx) * 100) / 100;
  const h = Math.round(b.h * (uniform ? k : sy) * 100) / 100;
  return {
    ref: "page",
    h: { mode: "start", start: `calc(${pct(cx)} - ${w / 2}px)`, size: `${w}px` },
    v: { mode: "start", start: `calc(${pct(cy)} - ${h / 2}px)`, size: `${h}px` }
  };
}
function inView(el, design, device, page) {
  const v = el.views?.[device];
  const hidden = v?.hidden === void 0 ? el.hidden : v.hidden ? true : void 0;
  if (el.type === "line") {
    const sx = page.w / design.page.w;
    const sy = page.h / design.page.h;
    const line = v?.line || { x1: el.x1 * sx, y1: el.y1 * sy, x2: el.x2 * sx, y2: el.y2 * sy };
    return { ...el, ...line, hidden };
  }
  return { ...el, layout: v?.layout || el.layout || scaled(el, design.page, page), hidden };
}
function toView(design, view) {
  if (view.device === "page") {
    return design;
  }
  const device = view.device;
  const page = viewPage(design.page, view);
  return { ...design, page, elements: design.elements.map((el) => inView(el, design, device, page)) };
}
function fromView(stored, edited, view) {
  if (view.device === "page") {
    return edited;
  }
  const device = view.device;
  const page = viewPage(stored.page, view);
  const byId = new Map(stored.elements.map((el) => [el.id, el]));
  const elements = edited.elements.map((next) => {
    const orig = byId.get(next.id);
    if (!orig) {
      return next;
    }
    const shown3 = inView(orig, stored, device, page);
    const views = { ...orig.views || {} };
    const v = { ...views[device] || {} };
    let shared;
    if (next.type === "line" && orig.type === "line" && shown3.type === "line") {
      const { x1, y1, x2, y2, hidden, views: _v, ...rest } = next;
      if (x1 !== shown3.x1 || y1 !== shown3.y1 || x2 !== shown3.x2 || y2 !== shown3.y2) {
        v.line = { x1, y1, x2, y2 };
      }
      shared = { ...orig, ...rest };
    } else {
      const { x, y, w, h, layout, hidden, views: _v, ...rest } = next;
      if (JSON.stringify(layout) !== JSON.stringify(shown3.layout)) {
        v.layout = layout;
      }
      shared = { ...orig, ...rest };
    }
    if (!!next.hidden !== !!shown3.hidden) {
      v.hidden = !!next.hidden;
    }
    if (Object.keys(v).length) {
      views[device] = v;
    }
    return { ...shared, ...Object.keys(views).length ? { views } : {} };
  });
  return { ...edited, page: stored.page, elements };
}

// src/editor/hidden.ts
var hiddenIn2 = (el, place) => hiddenIn(el, place);
var hiddenAnywhere = (el) => hiddenIn2(el, "edit") || hiddenIn2(el, "view");
function hiddenState(els, place) {
  const some = els.some((el) => hiddenIn2(el, place));
  const all = els.length > 0 && els.every((el) => hiddenIn2(el, place));
  return all ? "on" : some ? "mixed" : "off";
}
var placesOf = (el) => ({ edit: hiddenIn2(el, "edit"), view: hiddenIn2(el, "view") });
function hiddenValue(places) {
  if (places.edit && places.view) {
    return true;
  }
  if (places.edit) {
    return { edit: true };
  }
  if (places.view) {
    return { view: true };
  }
  return void 0;
}
var inEdit = (list) => inContext(list, "edit");
var viewOnly = (el) => hiddenIn2(el, "view") && !hiddenIn2(el, "edit");

// src/editor/tree.ts
var MAX_DEPTH2 = 3;
var MAX_ELEMENTS = 300;
var isGroup = (el) => !!el && el.type === "group";
var childrenOf = (el) => isGroup(el) ? el.children || [] : [];
function findEl(list, id) {
  for (const el of list) {
    if (el.id === id) {
      return el;
    }
    const inner = findEl(childrenOf(el), id);
    if (inner) {
      return inner;
    }
  }
  return void 0;
}
function mapEl(list, id, change) {
  let any = false;
  const out = list.map((el) => {
    if (el.id === id) {
      any = true;
      return change(el);
    }
    if (isGroup(el)) {
      const children = mapEl(el.children || [], id, change);
      if (children !== el.children) {
        any = true;
        return { ...el, children };
      }
    }
    return el;
  });
  return any ? out : list;
}
function removeEl(list, id) {
  return list.filter((el) => el.id !== id).map((el) => isGroup(el) ? { ...el, children: removeEl(el.children || [], id) } : el);
}
function flatten(list) {
  return list.flatMap((el) => [el, ...flatten(childrenOf(el))]);
}
function parentOf(list, id) {
  for (const el of list) {
    if (isGroup(el)) {
      if ((el.children || []).some((child) => child.id === id)) {
        return el;
      }
      const inner = parentOf(el.children || [], id);
      if (inner) {
        return inner;
      }
    }
  }
  return null;
}
function depthOf(list, id) {
  const group = parentOf(list, id);
  return group ? 1 + depthOf(list, group.id) : 0;
}
function groupsDeep(el) {
  return isGroup(el) ? 1 + Math.max(0, ...(el.children || []).map(groupsDeep)) : 0;
}
var innerPage = (group) => ({ w: group.w, h: group.h, safe: 0 });
function resolveTree(list, page, ox = 0, oy = 0, group) {
  const placedList = group ? placeChildren(group, list) : list.map((el) => resolve3(el, page));
  return placedList.map((r) => {
    const out = ox || oy ? { ...r, ox, oy } : r;
    if (isGroup(r)) {
      return { ...out, children: resolveTree(r.children || [], page, ox + r.x, oy + r.y, r) };
    }
    return out;
  });
}
function pageBox(el) {
  const b = box(el);
  return { ...b, x: b.x + (el.ox || 0), y: b.y + (el.oy || 0) };
}
function cornerOf(resolved, id) {
  const g = id ? findEl(resolved, id) : void 0;
  return g ? { x: (g.ox || 0) + g.x, y: (g.oy || 0) + g.y } : { x: 0, y: 0 };
}
var canHold = (el) => !flatten([el]).some((e) => e.type === "qr" || e.type === "verification" || e.slot === "signature");
var TYPE_KEYS = ["font", "weight", "size", "color", "lh", "ls", "upper"];
function keepLook(el, was, into) {
  if (el.type === "svg" || el.type === "signature") {
    const own = el.color;
    if (own && own.toLowerCase() !== "currentcolor") {
      return el;
    }
    const had = was.color;
    const next2 = into ? inheritText(into, [el])[0] : el;
    return had !== void 0 && next2.color !== had ? { ...el, color: had } : el;
  }
  if (el.type !== "text" && el.type !== "group") {
    return el;
  }
  const alignKey = el.type === "text" ? "align" : "textAlign";
  const next = into ? inheritText(into, [el])[0] : el;
  const out = { ...el };
  for (const key of [...TYPE_KEYS, alignKey]) {
    const want = was[key];
    if (want !== void 0 && next[key] !== want) {
      out[key] = want;
    }
  }
  return out;
}
function moveEl(list, page, id, to, index) {
  const el = findEl(list, id);
  const resolved = resolveTree(list, page);
  const now = findEl(resolved, id);
  if (!el || !now) {
    return list;
  }
  const target = to ? findEl(list, to) : void 0;
  if (to && !isGroup(target)) {
    return list;
  }
  if (target && (target.id === id || findEl(childrenOf(el), target.id) || !canHold(el) || depthOf(list, target.id) + 1 + groupsDeep(el) > MAX_DEPTH2)) {
    return list;
  }
  const origin = cornerOf(resolved, to);
  const before = cornerOf(resolved, parentOf(list, id)?.id ?? null);
  const was = pageBox(now);
  const local = { x: was.x - origin.x, y: was.y - origin.y, w: was.w, h: was.h };
  const targetAt = to ? findEl(resolved, to) : null;
  let next;
  if (el.type === "line") {
    next = moved(el, before.x - origin.x, before.y - origin.y);
  } else if (el.layout) {
    const layout = { ...el.layout, ref: to ? "parent" : el.layout.ref === "parent" ? "page" : el.layout.ref };
    next = placed2({ ...el, layout }, local, targetAt ? innerPage(targetAt) : page);
  } else {
    next = { ...el, x: local.x, y: local.y };
  }
  next = keepLook(next, now, targetAt);
  const without = removeEl(list, id);
  const put = (items) => {
    const at = index === void 0 ? items.length : Math.max(0, Math.min(index, items.length));
    return [...items.slice(0, at), next, ...items.slice(at)];
  };
  return to ? mapEl(without, to, (g) => ({ ...g, children: put(g.children || []) })) : put(without);
}
function groupEls(list, page, ids, group) {
  const parent = parentOf(list, ids[0]);
  const siblings = parent ? parent.children || [] : list;
  const picked = siblings.filter((el) => ids.includes(el.id));
  if (!picked.length || picked.length !== ids.length || !picked.every(canHold) || depthOf(list, ids[0]) + 1 + Math.max(...picked.map(groupsDeep)) > MAX_DEPTH2) {
    return null;
  }
  const resolved = resolveTree(list, page);
  const boxes = picked.map((el) => pageBox(findEl(resolved, el.id)));
  const x = Math.min(...boxes.map((b) => b.x));
  const y = Math.min(...boxes.map((b) => b.y));
  const w = Math.max(...boxes.map((b) => b.x + b.w)) - x;
  const h = Math.max(...boxes.map((b) => b.y + b.h)) - y;
  const at = siblings.findIndex((el) => el.id === picked[0].id);
  const base = cornerOf(resolved, parent ? parent.id : null);
  const made = { ...group, x: x - base.x, y: y - base.y, w, h, children: [] };
  const holder = (items) => [...items.slice(0, at), made, ...items.slice(at)];
  let tree = parent ? mapEl(list, parent.id, (g) => ({ ...g, children: holder(g.children || []) })) : holder(list);
  for (const el of picked) {
    tree = moveEl(tree, page, el.id, made.id);
  }
  return tree;
}
function ungroupEl(list, page, id) {
  const group = findEl(list, id);
  if (!isGroup(group)) {
    return list;
  }
  const parent = parentOf(list, id);
  const at = (parent ? parent.children || [] : list).findIndex((el) => el.id === id);
  let tree = list;
  let n = 0;
  for (const child of group.children || []) {
    tree = moveEl(tree, page, child.id, parent ? parent.id : null, at + n++);
  }
  return removeEl(tree, id);
}
function insertAfter(list, id, el) {
  const at = list.findIndex((e) => e.id === id);
  if (at >= 0) {
    return [...list.slice(0, at + 1), el, ...list.slice(at + 1)];
  }
  let found = false;
  const out = list.map((e) => {
    if (found || !isGroup(e)) {
      return e;
    }
    const children = insertAfter(e.children || [], id, el);
    if (children.length !== (e.children || []).length) {
      found = true;
      return { ...e, children };
    }
    return e;
  });
  return found ? out : [...list, el];
}
var KIND_SLOTS = ["date-of-emission"];
function cloneEl(el, name) {
  const copy2 = { ...el, id: newId(el.type), slot: el.slot && KIND_SLOTS.includes(el.slot) ? el.slot : void 0, ...name ? { name } : {} };
  return isGroup(copy2) ? { ...copy2, children: (copy2.children || []).map((child) => cloneEl(child, child.name)) } : copy2;
}
function reorderEl(list, id, to) {
  const i = list.findIndex((e) => e.id === id);
  if (i >= 0) {
    const out = [...list];
    const [el] = out.splice(i, 1);
    const j = to === "top" ? out.length : to === "bottom" ? 0 : to === "up" ? Math.min(out.length, i + 1) : Math.max(0, i - 1);
    out.splice(j, 0, el);
    return out;
  }
  return list.map((e) => isGroup(e) ? { ...e, children: reorderEl(e.children || [], id, to) } : e);
}
function removeEls(list, ids, keep2 = () => false) {
  const kept = [];
  let out = list;
  for (const id of ids) {
    const el = findEl(out, id);
    if (!el) {
      continue;
    }
    if (keep2(el)) {
      kept.push(id);
      continue;
    }
    out = removeEl(out, id);
  }
  return { list: out, kept };
}
function duplicateEls(list, ids, shift, max) {
  const order = flatten(list).map((el) => el.id);
  const picked = ids.filter((id) => order.includes(id)).sort((a, b) => order.indexOf(a) - order.indexOf(b));
  const after = /* @__PURE__ */ new Map();
  for (const id of picked) {
    after.set(parentOf(list, id)?.id ?? "", id);
  }
  let out = list;
  const made = [];
  for (const id of picked) {
    const el = findEl(out, id);
    if (!el || flatten(out).length + flatten([el]).length > max) {
      continue;
    }
    const key = parentOf(list, id)?.id ?? "";
    const copy2 = shift(cloneEl(el, !el.name && isGroup(el) ? void 0 : `${el.name || el.type} copy`), 10, 10, el);
    out = insertAfter(out, after.get(key), copy2);
    after.set(key, copy2.id);
    made.push(copy2.id);
  }
  return { list: out, ids: made };
}
function patchEls(list, ids, patch) {
  const picked = new Set(ids);
  const walk = (items) => items.map((el) => {
    const next = picked.has(el.id) ? { ...el, ...patch } : el;
    return isGroup(next) ? { ...next, children: walk(next.children || []) } : next;
  });
  return walk(list);
}
function reorderEls(list, ids, to) {
  const picked = new Set(ids);
  const apply = (items) => {
    let out = items;
    if (items.some((el) => picked.has(el.id))) {
      const sel = (el) => picked.has(el.id);
      if (to === "top") {
        out = [...items.filter((el) => !sel(el)), ...items.filter(sel)];
      } else if (to === "bottom") {
        out = [...items.filter(sel), ...items.filter((el) => !sel(el))];
      } else if (to === "up") {
        out = [...items];
        for (let i = out.length - 2; i >= 0; i--) {
          if (sel(out[i]) && !sel(out[i + 1])) {
            [out[i], out[i + 1]] = [out[i + 1], out[i]];
          }
        }
      } else {
        out = [...items];
        for (let i = 1; i < out.length; i++) {
          if (sel(out[i]) && !sel(out[i - 1])) {
            [out[i], out[i - 1]] = [out[i - 1], out[i]];
          }
        }
      }
    }
    return out.map((el) => isGroup(el) ? { ...el, children: apply(el.children || []) } : el);
  };
  return apply(list);
}
function canReorder(list, ids, to) {
  const picked = new Set(ids);
  const check = (items) => items.some((el, i) => {
    const next = to === "up" ? items[i + 1] : items[i - 1];
    return picked.has(el.id) && !!next && !picked.has(next.id) || isGroup(el) && check(el.children || []);
  });
  return check(list);
}
var lockOf = (el) => ({ move: !!el.locked?.move, remove: !!el.locked?.remove });
var isMoveLocked = (el) => lockOf(el).move;
var isRemoveLocked = (el) => lockOf(el).remove;
var isLocked = (el) => isMoveLocked(el) || isRemoveLocked(el);
function setLock(list, ids, lock2, deep = false) {
  const locked = lock2.move || lock2.remove ? { ...lock2.move ? { move: true } : {}, ...lock2.remove ? { remove: true } : {} } : void 0;
  const apply = (el) => ({ ...el, locked, ...deep && isGroup(el) ? { children: (el.children || []).map(apply) } : {} });
  return ids.reduce((out, id) => mapEl(out, id, apply), list);
}
function setHidden(list, ids, change) {
  return ids.reduce(
    (out, id) => mapEl(out, id, (el) => {
      const now = placesOf(el);
      return { ...el, hidden: hiddenValue({ edit: change.edit ?? now.edit, view: change.view ?? now.view }) };
    }),
    list
  );
}
function nudgeEls(list, ids, dx, dy, shift, canMove) {
  return ids.reduce((out, id) => mapEl(out, id, (el) => canMove(el) ? shift(el, dx, dy) : el), list);
}
function alignEls(list, page, ids, side, shift, canMove) {
  const resolved = resolveTree(list, page);
  const boxes = ids.map((id) => ({ id, el: findEl(resolved, id) })).filter((item) => !!item.el).map((item) => ({ id: item.id, b: pageBox(item.el) }));
  if (boxes.length < 2) {
    return list;
  }
  const left = Math.min(...boxes.map(({ b }) => b.x));
  const right = Math.max(...boxes.map(({ b }) => b.x + b.w));
  const top = Math.min(...boxes.map(({ b }) => b.y));
  const bottom = Math.max(...boxes.map(({ b }) => b.y + b.h));
  const delta = (b) => {
    switch (side) {
      case "left":
        return { dx: left - b.x, dy: 0 };
      case "center":
        return { dx: (left + right) / 2 - (b.x + b.w / 2), dy: 0 };
      case "right":
        return { dx: right - (b.x + b.w), dy: 0 };
      case "top":
        return { dx: 0, dy: top - b.y };
      case "middle":
        return { dx: 0, dy: (top + bottom) / 2 - (b.y + b.h / 2) };
      default:
        return { dx: 0, dy: bottom - (b.y + b.h) };
    }
  };
  return boxes.reduce((out, { id, b }) => {
    const { dx, dy } = delta(b);
    return Math.abs(dx) < 5e-3 && Math.abs(dy) < 5e-3 ? out : mapEl(out, id, (el) => canMove(el) ? shift(el, dx, dy) : el);
  }, list);
}
function bakeChildren(stored, resolved) {
  return stored.map((el, i) => {
    const r = resolved.find((x) => x.id === el.id) ?? resolved[i] ?? el;
    if (el.type === "line") {
      return el;
    }
    return { ...el, x: r.x, y: r.y, w: r.w, h: r.h, layout: void 0 };
  });
}
function holderFor(list, selected, el) {
  const target = selected ? findEl(list, selected) : void 0;
  const holder = target ? isGroup(target) ? target : parentOf(list, target.id) : null;
  if (!holder || !canHold(el) || depthOf(list, holder.id) + 1 + groupsDeep(el) > MAX_DEPTH2 || flatten(list).length + 1 > MAX_ELEMENTS) {
    return null;
  }
  return holder;
}
function insertBeside(list, id, el, where) {
  const at = list.findIndex((item) => item.id === id);
  if (at >= 0) {
    const next = [...list];
    next.splice(where === "before" ? at : at + 1, 0, el);
    return next;
  }
  return list.map((item) => isGroup(item) && findEl(item.children || [], id) ? { ...item, children: insertBeside(item.children || [], id, el, where) } : item);
}
function insertInto(list, holderId, el) {
  return mapEl(list, holderId, (g) => ({ ...g, children: [...g.children || [], el] }));
}
function reanchorAxis(axis, oldSize, oldTotal, newTotal) {
  if (axis.mode === "start") {
    return axis;
  }
  const newSize = axis.size === void 0 ? oldSize : parseLen(axis.size, newTotal);
  return reanchored(axis, oldSize, newSize, oldTotal, newTotal);
}
function reanchorLayout(layout, oldBox, oldRef, newRef) {
  return { ...layout, h: reanchorAxis(layout.h, oldBox.w, oldRef.w, newRef.w), v: reanchorAxis(layout.v, oldBox.h, oldRef.h, newRef.h) };
}
var flows = (el) => ["row", "stack", "grid"].includes(el.arrange || "");
function reanchorChildren(children, oldBox, newBox) {
  if (oldBox.w === newBox.w && oldBox.h === newBox.h) {
    return children;
  }
  return children.map((child) => {
    const layout = child.layout;
    if (!layout || layout.ref !== "parent") {
      return child;
    }
    const was = resolve3(child, innerPage(oldBox));
    const next = { ...child, layout: reanchorLayout(layout, was, oldBox, newBox) };
    if (isGroup(next) && !flows(next)) {
      const now = resolve3(next, innerPage(newBox));
      return { ...next, children: reanchorChildren(next.children || [], was, now) };
    }
    return next;
  });
}
function reanchorTree(list, oldPage, newPage) {
  if (oldPage.w === newPage.w && oldPage.h === newPage.h && oldPage.safe === newPage.safe) {
    return list;
  }
  const box2 = (page, ref) => ref === "safe" ? { w: page.w - page.safe * 2, h: page.h - page.safe * 2 } : { w: page.w, h: page.h };
  return list.map((el) => {
    const layout = el.layout;
    if (!layout || layout.ref === "parent") {
      return el;
    }
    const was = resolve3(el, oldPage);
    const next = { ...el, layout: reanchorLayout(layout, was, box2(oldPage, layout.ref), box2(newPage, layout.ref)) };
    if (isGroup(next) && !flows(next)) {
      const now = resolve3(next, newPage);
      return { ...next, children: reanchorChildren(next.children || [], was, now) };
    }
    return next;
  });
}
function reanchorGroup(before, after, space) {
  if (!isGroup(before) || !isGroup(after) || flows(after)) {
    return after;
  }
  const was = resolve3(before, space);
  const now = resolve3(after, space);
  return { ...after, children: reanchorChildren(after.children || [], was, now) };
}
function seenWith(el, alpha) {
  return alpha === 1 ? el : { ...el, opacity: (el.opacity ?? 1) * alpha };
}
function turnsOf(tree, id) {
  const chain = [];
  for (let up = parentOf(tree, id); up; up = parentOf(tree, up.id)) {
    chain.unshift(up);
  }
  return chain.filter((g) => !!g.rotation).map((g) => {
    const b = pageBox(g);
    return { turn: g.rotation, cx: b.x + b.w / 2, cy: b.y + b.h / 2 };
  });
}
var turnOf = (tree, id) => turnsOf(tree, id).reduce((sum, t) => sum + t.turn, 0);
function unturn(dx, dy, degrees) {
  const a = -degrees * Math.PI / 180;
  return { x: dx * Math.cos(a) - dy * Math.sin(a), y: dx * Math.sin(a) + dy * Math.cos(a) };
}

// src/editor/DesignPanel.tsx
var import_components5 = __toESM(require_components());
var import_i18n10 = __toESM(require_i18n());

// src/editor/TemplateCard.tsx
var import_components2 = __toESM(require_components());
var import_i18n5 = __toESM(require_i18n());

// src/editor/template-name.ts
var import_i18n4 = __toESM(require_i18n());
var templateTitle = (title) => (title ?? "").trim() || (0, import_i18n4.__)("Certificate", "evcert");
function renamedTitle(value, current) {
  const title = value.trim();
  return { title, changed: title !== current.trim() };
}

// src/editor/TemplateCard.tsx
var import_jsx_runtime74 = __toESM(require_jsx_runtime());
function TemplateCard({ title, onRename }) {
  return /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(import_components2.__experimentalVStack, { spacing: 1, className: "evcert-template-card", children: /* @__PURE__ */ (0, import_jsx_runtime74.jsxs)(import_components2.__experimentalHStack, { spacing: 2, alignment: "flex-start", className: "evcert-template-card__header", children: [
    /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(import_components2.Icon, { className: "evcert-template-card__icon", icon: certificateTemplate }),
    /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(import_components2.__experimentalText, { className: "evcert-template-card__title", as: "h2", children: /* @__PURE__ */ (0, import_jsx_runtime74.jsx)("span", { className: "evcert-template-card__title-name", children: templateTitle(title) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(import_components2.DropdownMenu, { className: "evcert-template-card__actions", icon: more_vertical_default, label: (0, import_i18n5.__)("Actions", "evcert"), toggleProps: { size: "small" }, popoverProps: { placement: "bottom-end" }, children: ({ onClose }) => /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(import_components2.MenuGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(
      import_components2.MenuItem,
      {
        onClick: () => {
          const opener = document.querySelector(".evcert-template-card__actions button");
          onClose();
          onRename(opener);
        },
        children: (0, import_i18n5.__)("Rename", "evcert")
      }
    ) }) })
  ] }) });
}

// src/editor/ColorsSection.tsx
var import_components3 = __toESM(require_components());
var import_element2 = __toESM(require_element());
var import_i18n8 = __toESM(require_i18n());

// src/editor/base.ts
var import_i18n6 = __toESM(require_i18n());
var EMPTY = { page: { width: "297mm", height: "210mm" }, colors: {}, elements: [] };
function strings() {
  return {
    // Texts.
    "took part in ": (0, import_i18n6.__)("took part in ", "evcert"),
    ", with a workload of ": (0, import_i18n6.__)(", with a workload of ", "evcert"),
    // Element names.
    Authenticity: (0, import_i18n6.__)("Authenticity", "evcert"),
    Code: (0, import_i18n6.__)("Code", "evcert"),
    "Background frame": (0, import_i18n6.__)("Background frame", "evcert"),
    "Background rings": (0, import_i18n6.__)("Background rings", "evcert"),
    Logo: (0, import_i18n6.__)("Logo", "evcert"),
    "Date of emission": (0, import_i18n6.__)("Date of emission", "evcert"),
    Date: (0, import_i18n6.__)("Date", "evcert"),
    "Date label": (0, import_i18n6.__)("Date label", "evcert"),
    "Date line": (0, import_i18n6.__)("Date line", "evcert"),
    "Event title": (0, import_i18n6.__)("Event title", "evcert"),
    Hours: (0, import_i18n6.__)("Hours", "evcert"),
    "Issued on": (0, import_i18n6.__)("Issued on", "evcert"),
    Intro: (0, import_i18n6.__)("Intro", "evcert"),
    Name: (0, import_i18n6.__)("Name", "evcert"),
    "Name band": (0, import_i18n6.__)("Name band", "evcert"),
    "Name line": (0, import_i18n6.__)("Name line", "evcert"),
    Signature: (0, import_i18n6.__)("Signature", "evcert"),
    Signer: (0, import_i18n6.__)("Signer", "evcert"),
    "Signature line": (0, import_i18n6.__)("Signature line", "evcert"),
    "Signer name": (0, import_i18n6.__)("Signer name", "evcert"),
    "Signer role": (0, import_i18n6.__)("Signer role", "evcert"),
    Text: (0, import_i18n6.__)("Text", "evcert"),
    // What a new element is called (create() in model.ts).
    Rectangle: (0, import_i18n6.__)("Rectangle", "evcert"),
    Ellipse: (0, import_i18n6.__)("Ellipse", "evcert"),
    Line: (0, import_i18n6.__)("Line", "evcert"),
    Image: (0, import_i18n6.__)("Image", "evcert"),
    SVG: (0, import_i18n6.__)("SVG", "evcert"),
    Group: (0, import_i18n6.__)("Group", "evcert"),
    Row: (0, import_i18n6.__)("Row", "evcert"),
    Stack: (0, import_i18n6.__)("Stack", "evcert"),
    Grid: (0, import_i18n6.__)("Grid", "evcert"),
    "Took part": (0, import_i18n6.__)("Took part", "evcert"),
    Verification: (0, import_i18n6.__)("Verification", "evcert"),
    Title: (0, import_i18n6.__)("Title", "evcert"),
    "Verification hint": (0, import_i18n6.__)("Verification hint", "evcert"),
    // Color names.
    Primary: (0, import_i18n6.__)("Primary", "evcert"),
    "Soft text": (0, import_i18n6.__)("Soft text", "evcert"),
    Brand: (0, import_i18n6.__)("Brand", "evcert"),
    Band: (0, import_i18n6.__)("Band", "evcert"),
    Lines: (0, import_i18n6.__)("Lines", "evcert"),
    Background: (0, import_i18n6.__)("Background", "evcert"),
    "On primary": (0, import_i18n6.__)("On primary", "evcert")
  };
}
function stockName(name) {
  const t = strings();
  return t[name] !== void 0 ? t[name] : name;
}
function baseDesign() {
  const t = strings();
  const tr = (s) => s !== void 0 && t[s] !== void 0 ? t[s] : s;
  const served = typeof window !== "undefined" ? window.evcertEditor?.base : void 0;
  const design = fromStored(JSON.parse(JSON.stringify(served && served.elements ? served : EMPTY)));
  design.elements = design.elements.map((el) => {
    const next = { ...el, name: tr(el.name) };
    if (next.type === "text" && next.runs) {
      next.runs = next.runs.map((r) => "text" in r ? { ...r, text: tr(r.text) } : r);
    }
    return next;
  });
  design.colors = Object.fromEntries(Object.entries(design.colors).map(([k, v]) => [k, { ...v, name: tr(v.name) }]));
  design.palette = (design.palette || []).map((s) => s.name ? { ...s, name: tr(s.name) } : s);
  return design;
}
function blankDesign() {
  const base = baseDesign();
  const { back, sample, ...rest } = base;
  return readDesign({
    ...rest,
    // Nothing on it: no safe margin to keep (and none drawn).
    page: { ...rest.page, safe: 0 },
    // No colors and no theme: nothing is fixed, so an empty design has none (the + of each group brings the first ones back; Designs\blank() on the server).
    colors: {},
    palette: [],
    elements: []
  });
}
var KEPT_SLOTS = Array.from(new Set(REQUIRED_SLOTS));
function withRequired(design) {
  const missing = KEPT_SLOTS.filter((slot) => !design.elements.some((el) => el.slot === slot));
  if (!missing.length) {
    return design;
  }
  const from = baseDesign();
  const elements = [...design.elements];
  const find = (slot) => elements.find((el) => el.slot === slot);
  for (const slot of missing) {
    const source = from.elements.find((el2) => el2.slot === slot);
    if (!source) {
      continue;
    }
    const resolved = box(resolve3(source, from.page));
    const above = slot === "verify" ? find("code") || find("authenticity") : slot === "code" ? find("authenticity") : null;
    let el;
    if (above) {
      const a = box(resolve3(above, design.page));
      const qr2 = find("authenticity");
      const cx = qr2 ? box(resolve3(qr2, design.page)).x + box(resolve3(qr2, design.page)).w / 2 : a.x + a.w / 2;
      const { layout, ...rest } = source;
      el = { ...rest, x: Math.round((cx - resolved.w / 2) * 100) / 100, y: Math.round((a.y + a.h + 2) * 100) / 100, w: resolved.w, h: resolved.h };
    } else {
      el = source;
    }
    if (elements.some((e) => e.id === el.id)) {
      el = { ...el, id: `${el.id}-${Date.now().toString(36)}` };
    }
    elements.push(el);
  }
  return { ...design, elements };
}

// src/editor/color-selection.ts
var import_i18n7 = __toESM(require_i18n());
var NO_SWATCH = "-";
var text = (value) => typeof value === "string" ? value : "";
function selectedSwatch(design, value) {
  const v = text(value);
  if (!v.startsWith("$")) {
    return null;
  }
  const slug2 = v.slice(1);
  if (colorGroups(design).some((group) => group.keys.includes(slug2))) {
    return { group: "elements", slug: slug2 };
  }
  return (design.palette || []).some((s) => s.slug === slug2) ? { group: "theme", slug: slug2 } : null;
}
var swatchKey = (choice) => choice ? `${choice.group === "theme" ? "t" : "e"}:${choice.slug}` : NO_SWATCH;
function paletteSwatch(palette, value) {
  const v = text(value);
  const slug2 = v.startsWith("$") ? v.slice(1) : "";
  return slug2 && palette.some((s) => s.slug === slug2) ? slug2 : NO_SWATCH;
}
function swatchPicked(picked, slug2, _value, raw = false) {
  if (slug2) {
    return `$${raw ? slug2 : slug2.slice(2)}`;
  }
  return picked === void 0 ? null : picked;
}
function isEmptyColor(design, value, mode) {
  const v = text(value);
  if (!v || v.toLowerCase() === "currentcolor" || v.toLowerCase() === "transparent") {
    return true;
  }
  const shown3 = color(design, v, mode);
  return shown3 === "none" || shown3 === "transparent";
}
var ownColor = (value) => {
  const v = text(value);
  return v && v.toLowerCase() !== "currentcolor" ? v : void 0;
};
var canClear = (value, clearTo = "") => text(value) !== clearTo;
function pickerValue(design, value, mode) {
  const v = text(value);
  if (!v) {
    return void 0;
  }
  if (v.toLowerCase() === "transparent") {
    return "#00000000";
  }
  const shown3 = color(design, v, mode);
  return shown3 === "none" ? "#00000000" : shown3;
}
function colorLabel(design, value, emptyLabel) {
  const v = text(value);
  const key = v.startsWith("$") ? v.slice(1) : "";
  const variable = key ? design.colors[key] : null;
  const swatch = key && !variable ? (design.palette || []).find((s) => s.slug === key) : null;
  if (v.toLowerCase() === "transparent" || /^#(?:[0-9a-f]{3}0|[0-9a-f]{6}00)$/i.test(v)) {
    return (0, import_i18n7.__)("Transparent", "evcert");
  }
  if (emptyLabel && (!v || v.toLowerCase() === "currentcolor")) {
    return emptyLabel;
  }
  if (v.toLowerCase() === "currentcolor") {
    return (0, import_i18n7.__)("Current color", "evcert");
  }
  return variable ? stockName(variable.name) : swatch ? stockName(swatchName(swatch)) : key === "background" ? (0, import_i18n7.__)("Transparent", "evcert") : key ? (0, import_i18n7.__)("Default", "evcert") : v || (0, import_i18n7.__)("None", "evcert");
}

// src/editor/ratio.ts
var round23 = (n) => Math.round(n * 100) / 100;
function ratioPatch(box2, patch, ratio) {
  const next = { ...box2, ...patch };
  if (!(ratio && Number.isFinite(ratio) && ratio > 0)) {
    return next;
  }
  if ("w" in patch) {
    next.h = round23(next.w / ratio);
  } else if ("h" in patch) {
    next.w = round23(next.h * ratio);
  }
  return next;
}
function sizeDisabled({ fills: fills2, locked, textAuto }) {
  return { w: fills2.w || locked && fills2.h, h: fills2.h || locked && fills2.w || textAuto };
}
var canLockRatio = (type) => ["rect", "ellipse", "qr", "svg", "signature"].includes(type);
function lockPatch(el, box2) {
  if (el.lock) {
    return { lock: void 0 };
  }
  const lock2 = el.type === "svg" && el.vw && el.vh ? el.vw / el.vh : box2.w / box2.h;
  return el.layout ? { lock: lock2 } : { lock: lock2, h: round23(box2.w / lock2) };
}

// src/editor/size.ts
var round24 = (n) => Math.round(n * 100) / 100;
function sizePatch(el, w, h, page) {
  if (!w || !h || round24(el.w) === w && round24(el.h) === h) {
    return {};
  }
  return { w, h, ...el.layout ? { layout: resizedLayout(el.layout, el, w, h, page) } : {} };
}
function resizedLayout(layout, el, w, h, page) {
  const axis = (a, side, size) => {
    const was = side === "w" ? el.w : el.h;
    if (round24(was) === size) {
      return a;
    }
    const total = boxTotal(layout.ref, side, page);
    if (a.mode === "inset") {
      return insetAxis((total - size) / 2, total);
    }
    const next = { ...a, size: lengthIn(size, unitOf(a.size ?? a.start), total) };
    return { ...next, start: reanchored(a, was, size, total, total).start };
  };
  return { ...layout, h: axis(layout.h, "w", w), v: axis(layout.v, "h", h) };
}
function drawnLengthsPatch(el, width, height, page) {
  const free = { ...el, lock: void 0 };
  const side = (now, which, text2) => text2 ? keepEmpty(now, resizeSideLen(now, which, text2, page), which) : clearSizePatch(now, which, page);
  const first = side(free, "w", width);
  const both = { ...first, ...side({ ...free, ...first }, "h", height) };
  if (!el.lock) {
    return both;
  }
  const box2 = el;
  if (width && height) {
    return { ...both, lock: (both.w ?? el.w) / (both.h ?? el.h) };
  }
  return { ...both, lock: height ? void 0 : (box2.vw || 24) / (box2.vh || 24) };
}
function resizeSide(el, side, value, page) {
  if (!(value > 0)) {
    return {};
  }
  const { w, h } = ratioPatch({ x: el.x, y: el.y, w: el.w, h: el.h }, { [side]: value }, el.lock);
  return sizePatch(el, round24(w), round24(h), page);
}
function unitOf(length) {
  const m = length && !/calc/i.test(length) ? /(pt|px|mm|cm|in|%)\s*$/i.exec(length) : null;
  const unit = m ? m[1].toLowerCase() : "px";
  return unit === "pt" ? "px" : unit;
}
var asPx = (length) => length.replace(/(\d)\s*pt\b/gi, "$1px");
function lengthIn(pt2, unit, total = 0, digits) {
  const round = (n, d) => Math.round(n * 10 ** d) / 10 ** d;
  if (unit === "%") {
    return `${round(total ? pt2 / total * 100 : 0, digits ?? 2)}%`;
  }
  return `${round(pt2 / (UNITS[unit] || 1), digits ?? (unit === "in" ? 3 : 2))}${unit}`;
}
function axisAt(mode, pos, sizePt, previous, origin, total) {
  const unit = unitOf(previous?.size ?? previous?.start);
  const len = (pt2) => lengthIn(pt2, unit, total);
  const noSize = !!previous && previous.size === void 0;
  return { mode, start: len(pos - origin), ...noSize ? {} : { size: len(sizePt) } };
}
function anchorAxis(mode, pos, sizePt, previous, origin, total) {
  if (mode === "inset") {
    return insetAxis((total - sizePt) / 2, total);
  }
  return axisAt(mode, pos, sizePt, previous, origin, total);
}
function decimalSeparator(locale) {
  try {
    return new Intl.NumberFormat(locale).formatToParts(1.1).find((part) => part.type === "decimal")?.value ?? ".";
  } catch {
    return ".";
  }
}
function localizedNumbers(text2, locale) {
  const separator = decimalSeparator(locale);
  return separator === "." ? text2 : text2.replace(/(\d)\.(?=\d)/g, `$1${separator}`);
}
var FONT_SIZES = [8, 10, 12, 14, 16, 18, 24, 32, 42];
var FONT_SIZE_UNITS = ["px", "mm", "cm", "in"];
var FONT_SIZE_CHOICES = ["px"];
var round83 = (n) => Math.round(n * 1e8) / 1e8;
function fontSizePt2(text2, unit = "px") {
  const m = /^\s*(\d*[.,]?\d+)\s*([a-z]*)\s*$/i.exec(text2);
  if (!m) {
    return void 0;
  }
  const typed2 = m[2].toLowerCase();
  const factor = UNITS[typed2 || unit];
  if (!factor) {
    return void 0;
  }
  const pt2 = round83(round83(Number.parseFloat(m[1].replace(",", "."))) * factor);
  return Math.min(1e3, Math.max(1, pt2));
}
function fontSizeText(pt2, unit = "px") {
  return `${Number((pt2 / (UNITS[unit] || 1)).toFixed(8))}${unit}`;
}
function fontSizeUnit(size) {
  const unit = typeof size === "string" ? /([a-z]+)\s*$/i.exec(size)?.[1].toLowerCase() : void 0;
  return unit === "mm" || unit === "cm" || unit === "in" ? unit : "px";
}
function fontSizeShown(size) {
  const written = typeof size === "string" ? /^\s*(\d*\.?\d+)/.exec(size)?.[1] : void 0;
  return written !== void 0 ? `${Number(written)}${fontSizeUnit(size)}` : fontSizeText(fontSizePt(size), "px");
}
function isCustomSize(size) {
  return fontSizeUnit(size) !== "px" || !FONT_SIZES.includes(fontSizePt(size));
}
function fontSizeOptions(size, labels) {
  const custom = size !== void 0 && isCustomSize(size);
  return {
    options: [
      { key: "default", name: labels.default },
      ...custom ? [{ key: "custom", name: labels.custom }] : [],
      ...FONT_SIZES.map((s) => ({ key: String(s), name: `${s} px` }))
    ],
    selected: size === void 0 ? "default" : custom ? "custom" : String(fontSizePt(size))
  };
}
var sizeValue = (n, unit) => unit === "px" ? n : `${n}${unit}`;
function fontSizeChange(text2, size, unit) {
  const pt2 = fontSizePt(size);
  const typed2 = /^\s*\d*[.,]?\d+\s*([a-z]*)\s*$/i.exec(text2)?.[1].toLowerCase();
  let next;
  if (typed2 && typed2 !== unit && FONT_SIZE_UNITS.includes(typed2)) {
    const f = UNITS[typed2];
    const n = Number.parseFloat((/^\s*(\d*[.,]?\d+)/.exec(text2)?.[1] ?? "").replace(",", "."));
    if (!Number.isFinite(n)) {
      return void 0;
    }
    next = sizeValue(round83(Math.max(1 / f, Math.min(1e3 / f, n))), typed2);
  } else {
    const points = fontSizePt2(text2, unit);
    const f = UNITS[unit] || 1;
    const n = /^\s*(\d*[.,]?\d+)/.exec(text2)?.[1];
    if (points === void 0 || n === void 0) {
      return void 0;
    }
    const typedNumber = round83(Number.parseFloat(n.replace(",", ".")));
    const inRange = typedNumber * f >= 1 && typedNumber * f <= 1e3 ? typedNumber : round83(points / f);
    next = sizeValue(inRange, unit);
  }
  return next === size ? void 0 : next;
}
function fontSizeSlider(unit) {
  const f = UNITS[unit] || 1;
  const two = (n) => Math.round(n * 100) / 100;
  return { min: two(1 / f), max: two(100 / f), step: f >= 28 ? 0.01 : 0.1 };
}
function layoutOf(el, page) {
  return el.layout || layoutFrom({ h: { mode: "start" }, v: { mode: "start" }, ref: "page" }, { x: el.x, y: el.y, w: el.w, h: el.h }, page);
}
function sizeIn(el, side, page) {
  const axis = side === "w" ? el.layout?.h : el.layout?.v;
  const unit = unitOf(axis?.size);
  const pt2 = side === "w" ? el.w : el.h;
  const digits = unit === "in" ? 3 : 2;
  const share = unit === "%" && page ? boxTotal(el.layout?.ref, side, page) : 0;
  return { value: Math.round(pt2 / (unit === "%" ? (share || 1) / 100 : UNITS[unit] || 1) * 10 ** digits) / 10 ** digits, unit };
}
function boxTotal(ref, side, page) {
  const total = side === "w" ? page.w : page.h;
  return ref === "safe" ? total - page.safe * 2 : total;
}
function resizeSideLen(el, side, text2, page) {
  const unit = unitOf(text2);
  const axisKey = side === "w" ? "h" : "v";
  const base = layoutOf(el, page);
  const total = boxTotal(base.ref, side, page);
  const pt2 = unit === "%" ? (Number.parseFloat(text2) || 0) / 100 * total : parseLen(text2, 0);
  const writtenIn = { ...base, [axisKey]: { ...base[axisKey], size: `0${unit}` } };
  const current = side === "w" ? el.w : el.h;
  if (!(pt2 > 0) || Number.parseFloat(lengthIn(current, unit, total)) === Number.parseFloat(text2)) {
    return { layout: layoutFrom(writtenIn, { x: el.x, y: el.y, w: el.w, h: el.h }, page) };
  }
  const patch = resizeSide({ ...el, layout: writtenIn }, side, pt2, page);
  return patch.layout || !Object.keys(patch).length ? patch : { ...patch, layout: layoutFrom(writtenIn, { x: el.x, y: el.y, w: patch.w ?? el.w, h: patch.h ?? el.h }, page) };
}
var radiusUnit = (v) => typeof v === "string" ? /%\s*$/.test(v) ? "%" : /rem\s*$/i.test(v) ? "rem" : "px" : "px";
var radiusNumber = (v) => typeof v === "string" ? Number.parseFloat(v) || 0 : v || 0;
function radiusFrom2(n, unit) {
  if (unit === "rem") {
    return `${Math.max(0, n)}rem`;
  }
  return unit === "%" ? `${Math.max(0, Math.min(n, 50))}%` : Math.max(0, n);
}
function axisAtZero(hasLayout, layout, axis, at, sizePt, total) {
  if (!hasLayout) {
    return Math.abs(at) < 5e-3;
  }
  return Math.abs(axisOffset(layout[axis], sizePt, total)) < 5e-3;
}
function axisResetPatch(hasLayout, layout, axis, ref, sizePt, total) {
  if (!hasLayout) {
    return { move: positionFrom(axis === "h" ? { x: 0 } : { y: 0 }, ref) };
  }
  return { layout: { ...layout, [axis]: axisWithOffset(layout[axis], 0, sizePt, total) } };
}
var paddingSidesOf = (padding) => paddingSides(padding);
function paddingPatch(padding, at, n) {
  const value = Math.max(0, Number.isFinite(n) ? n : 0);
  const sides = { ...paddingSides(padding) };
  if (at === "all") {
    return value > 0 ? value : void 0;
  }
  if (at === "inline") {
    sides.left = value;
    sides.right = value;
  } else if (at === "block") {
    sides.top = value;
    sides.bottom = value;
  } else {
    sides[at] = value;
  }
  const all = [sides.top, sides.right, sides.bottom, sides.left];
  if (all.every((v) => v === all[0])) {
    return all[0] > 0 ? all[0] : void 0;
  }
  return Object.fromEntries(Object.entries(sides).filter(([, v]) => v > 0));
}
var cornerShapeOf = (corner, i) => cornerShapeAt(corner, i);
function cornerPatch(corner, at, shape2) {
  const names2 = ["topLeft", "topRight", "bottomRight", "bottomLeft"];
  const shapes = names2.map((_, i) => at === "all" || at === i ? shape2 : cornerShapeAt(corner, i));
  if (shapes.every((s) => s === shapes[0])) {
    return shapes[0] === "round" ? void 0 : shapes[0];
  }
  return Object.fromEntries(names2.map((name, i) => [name, shapes[i]]).filter(([, s]) => s !== "round"));
}
function lineBoxPatch(el, key, value) {
  const x = Math.min(el.x1, el.x2);
  const y = Math.min(el.y1, el.y2);
  const v = Math.max(0, value);
  switch (key) {
    case "x":
      return { x1: el.x1 + (v - x), x2: el.x2 + (v - x) };
    case "y":
      return { y1: el.y1 + (v - y), y2: el.y2 + (v - y) };
    case "w":
      return el.x2 >= el.x1 ? { x2: el.x1 + v } : { x1: el.x2 + v };
    default:
      return el.y2 >= el.y1 ? { y2: el.y1 + v } : { y1: el.y2 + v };
  }
}
function sizeEmpty(el, side) {
  const axis = side === "w" ? el.layout?.h : el.layout?.v;
  return el.type === "svg" && !!axis && axis.size === void 0;
}
function clearSizePatch(el, side, page) {
  const key = side === "w" ? "h" : "v";
  const base = layoutOf(el, page);
  const { size: _said, ...rest } = base[key];
  return { layout: { ...base, [key]: rest } };
}
function keepEmpty(el, patch, typed2) {
  if (!patch.layout) {
    return patch;
  }
  const layout = { ...patch.layout, h: { ...patch.layout.h }, v: { ...patch.layout.v } };
  [["w", "h"], ["h", "v"]].forEach(([side, key]) => {
    if (side !== typed2 && sizeEmpty(el, side)) {
      delete layout[key].size;
    }
  });
  return { ...patch, layout };
}
var positionFrom = (typed2, ref) => ({
  ...typed2.x !== void 0 ? { x: Math.round((typed2.x + ref.x) * 100) / 100 } : {},
  ...typed2.y !== void 0 ? { y: Math.round((typed2.y + ref.y) * 100) / 100 } : {}
});
function typedPatch(hasLayout, layout, axis, text2, ref, sizePt, total) {
  const n = Number.parseFloat(text2.replace(",", "."));
  if (!Number.isFinite(n) || !/^\s*-?\d*[.,]?\d+\s*(px|pt)?\s*$/i.test(text2)) {
    return null;
  }
  if (!hasLayout && layout[axis].mode === "start") {
    return { move: positionFrom(axis === "h" ? { x: n } : { y: n }, ref) };
  }
  return { layout: { ...layout, [axis]: axisWithOffset(layout[axis], n, sizePt, total) } };
}
function fillAxis(previous) {
  return { mode: previous?.mode ?? "start", start: "0px", size: "100%" };
}

// src/editor/panels.ts
var strokeWidthSet = (el) => el.type === "line" ? (el.strokeWidth ?? 1) !== 1 : !!el.strokeWidth;
var radiusSet = (el) => (el.radius || []).some((r) => radiusNumber(r) !== 0);
var weightSet = (el) => (el.weight ?? 400) !== 400;
var textColorSet = (el) => el.color !== void 0;
var alignState = (align) => ({ icon: align ?? "center", active: align });
var detailsOpen = (open, count) => open && count > 0;
function commonAlign(els) {
  const first = els[0]?.align;
  return first && els.every((el) => el.align === first) ? first : void 0;
}
var PANEL_MENU = { popoverProps: { placement: "left-start", offset: 259 } };
var rotationSet = (el) => ((el.rotation ?? 0) % 360 + 360) % 360 !== 0;
var opacitySet = (el) => (el.opacity ?? 1) !== 1;
var appearanceItems = (el) => ({
  rotation: el.type !== "line",
  opacity: true
});
var drawingColorSet = (el) => !!el.color && el.color.toLowerCase() !== "currentcolor";

// src/editor/ColorsSection.tsx
var import_jsx_runtime75 = __toESM(require_jsx_runtime());
var labelOf = (s) => stockName(swatchName(s));
var nameOf = (v) => stockName(v.name);
var colorName = (n) => (0, import_i18n8.sprintf)(
  /* translators: %d: a number. */
  (0, import_i18n8.__)("Color %d", "evcert"),
  n
);
var shown = (value) => value && value !== "transparent" && value !== "none" ? value : void 0;
function ColorPair({ v, design }) {
  const seen = (value, mode) => shown(value ? color(design, value, mode) : void 0);
  return /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(import_components3.__experimentalZStack, { isLayered: false, offset: -8, className: "evcert-colors__pair", children: [
    /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.ColorIndicator, { colorValue: seen(v.light, "light") }),
    darkEnabled() && /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.ColorIndicator, { colorValue: seen(v.dark, "dark") })
  ] });
}
var optionsOf = (palette) => themeOptions(palette).map((group) => ({ ...group, colors: group.colors.map((option) => ({ ...option, name: stockName(option.name) })) }));
function ColorPopover({ v, design, mode, onChange }) {
  const palette = design.palette || [];
  const body = (tab) => {
    const which = tab.name;
    const own = which === "dark" ? v.dark : v.light;
    const dark = which === "dark";
    return /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(import_jsx_runtime75.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
        import_components3.ColorPalette,
        {
          colors: optionsOf(palette),
          value: pickerValue(design, own, which),
          selectedSlug: paletteSwatch(palette, own),
          enableAlpha: true,
          clearable: false,
          onChange: (color3, _index, slug2) => {
            const next = swatchPicked(color3, slug2, own, true);
            if (next !== null) {
              onChange(setRoleValue(v, which, next));
            }
          }
        }
      ),
      !dark && /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("div", { className: "evcert-color-popover__footer", children: /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.Button, { variant: "tertiary", size: "small", disabled: !canClear(own), accessibleWhenDisabled: true, onClick: () => onChange(setRoleValue(v, "light")), children: (0, import_i18n8.__)("Clear", "evcert") }) }),
      dark && /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("div", { className: "evcert-colors__dark-note", children: own ? /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.Button, { variant: "tertiary", onClick: () => onChange(setRoleValue(v, "dark")), children: (0, import_i18n8.__)("Use the Light color", "evcert") }) : /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("p", { className: "evcert-meta", children: (0, import_i18n8.__)("No color of its own in the dark mode: it uses the Light one.", "evcert") }) })
    ] });
  };
  if (!darkEnabled()) {
    return /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("div", { className: "evcert-colors__plain", children: body({ name: "light" }) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
    import_components3.TabPanel,
    {
      className: "evcert-colors__tabs",
      initialTabName: mode,
      tabs: [
        { name: "light", title: (0, import_i18n8.__)("Light", "evcert") },
        { name: "dark", title: (0, import_i18n8.__)("Dark", "evcert") }
      ],
      children: body
    }
  );
}
function ColorToggle({ v, design, mode, onChange }) {
  return /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
    import_components3.Dropdown,
    {
      className: "evcert-colors__dropdown",
      popoverProps: { placement: "left-start", offset: 36, shift: true, className: "evcert-colors__popover-wrap" },
      renderToggle: ({ isOpen, onToggle }) => /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.Button, { className: `evcert-colors__toggle${isOpen ? " is-open" : ""}`, onClick: onToggle, "aria-expanded": isOpen, children: /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(import_components3.__experimentalHStack, { justify: "flex-start", spacing: 2, children: [
        /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(ColorPair, { v, design }),
        /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("span", { className: "evcert-colors__name", children: nameOf(v) })
      ] }) }),
      renderContent: () => /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("div", { className: "evcert-colors__popover", children: /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(ColorPopover, { v, design, mode, onChange }) })
    }
  );
}
function GroupHeader({ title, details, onDone, onAdd, addLabel, afterTitle, menu }) {
  return /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(import_components3.__experimentalHStack, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(import_components3.__experimentalHStack, { justify: "flex-start", spacing: 1, expanded: false, children: [
      /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("h3", { className: "evcert-colors__subtitle", children: title }),
      afterTitle
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(import_components3.__experimentalHStack, { justify: "flex-end", spacing: 0, expanded: false, children: [
      details && onDone && /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.Button, { size: "small", className: "evcert-colors__done", onClick: onDone, children: (0, import_i18n8.__)("Done", "evcert") }),
      onAdd && /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.Button, { size: "small", icon: plus_default, label: addLabel, onClick: onAdd }),
      menu && /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.DropdownMenu, { icon: more_vertical_default, toggleProps: { size: "small" }, label: (0, import_i18n8.sprintf)(
        /* translators: %s: the name of a group of colors. */
        (0, import_i18n8.__)("%s options", "evcert"),
        title
      ), popoverProps: { placement: "bottom-end" }, children: ({ onClose }) => menu(onClose) })
    ] })
  ] });
}
function ThemeGroup({ palette, colors, onPalette, onRename, extra }) {
  const [detailsOn, setDetails] = (0, import_element2.useState)(false);
  const details = detailsOpen(detailsOn, palette.length);
  const set = (slug2, patch) => onPalette(palette.map((s) => s.slug === slug2 ? { ...s, ...patch } : s));
  const picker = (s) => /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
    import_components3.Dropdown,
    {
      popoverProps: { placement: "left-start", offset: 36, shift: true },
      renderToggle: ({ isOpen, onToggle }) => /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.Button, { className: "evcert-colors__swatch", onClick: onToggle, "aria-expanded": isOpen, label: (0, import_i18n8.sprintf)(
        /* translators: %s: color name. */
        (0, import_i18n8.__)("Edit %s", "evcert"),
        labelOf(s)
      ), showTooltip: true, children: /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.ColorIndicator, { colorValue: s.color }) }),
      renderContent: () => /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("div", { className: "evcert-colors__popover", children: /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.ColorPicker, { enableAlpha: true, color: s.color, onChange: (color3) => set(s.slug, { color: color3 }) }) })
    }
  );
  const circle = (s) => /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
    import_components3.Dropdown,
    {
      popoverProps: { placement: "left-start", offset: 36, shift: true },
      renderToggle: ({ isOpen, onToggle }) => /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
        import_components3.Button,
        {
          className: "components-circular-option-picker__option evcert-colors__option",
          style: { backgroundColor: s.color, color: s.color },
          onClick: onToggle,
          "aria-expanded": isOpen,
          label: (0, import_i18n8.sprintf)(
            /* translators: %s: color name. */
            (0, import_i18n8.__)("Edit %s", "evcert"),
            labelOf(s)
          ),
          showTooltip: true
        }
      ),
      renderContent: () => /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("div", { className: "evcert-colors__popover", children: /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.ColorPicker, { enableAlpha: true, color: s.color, onChange: (color3) => set(s.slug, { color: color3 }) }) })
    }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(import_components3.__experimentalVStack, { spacing: 2, children: [
    /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
      GroupHeader,
      {
        title: (0, import_i18n8.__)("Theme", "evcert"),
        details,
        onDone: () => setDetails(false),
        onAdd: () => {
          onPalette([...palette, nextSwatch(palette, colorName, colors)]);
          setDetails(true);
        },
        addLabel: (0, import_i18n8.__)("Add color", "evcert"),
        afterTitle: extra,
        menu: palette.length ? (close) => /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(import_components3.MenuGroup, { children: [
          !details && /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
            import_components3.MenuItem,
            {
              onClick: () => {
                setDetails(true);
                close();
              },
              children: (0, import_i18n8.__)("Show details", "evcert")
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
            import_components3.MenuItem,
            {
              className: "evcert-colors__remove",
              onClick: () => {
                onPalette([]);
                close();
              },
              children: (0, import_i18n8.__)("Remove all colors", "evcert")
            }
          )
        ] }) : void 0
      }
    ),
    details ? /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.__experimentalItemGroup, { isRounded: true, isBordered: true, isSeparated: true, children: palette.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.__experimentalItem, { size: "small", className: "evcert-colors__swatch-row", children: /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(import_components3.__experimentalHStack, { justify: "flex-start", spacing: 2, children: [
      picker(s),
      /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("div", { className: "evcert-colors__swatch-name", children: /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.TextControl, { __nextHasNoMarginBottom: true, hideLabelFromVision: true, label: (0, import_i18n8.sprintf)(
        /* translators: %s: color name. */
        (0, import_i18n8.__)("Name of %s", "evcert"),
        labelOf(s)
      ), value: labelOf(s), onChange: (name) => onRename(s.slug, name) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.Button, { size: "small", icon: line_solid_default, label: (0, import_i18n8.sprintf)(
        /* translators: %s: color name. */
        (0, import_i18n8.__)("Remove color: %s", "evcert"),
        labelOf(s)
      ), onClick: () => onPalette(palette.filter((o) => o.slug !== s.slug)) })
    ] }) }, i)) }) : /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("div", { className: "components-circular-option-picker__swatches evcert-colors__swatches", children: palette.map((s) => /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("div", { className: "components-circular-option-picker__option-wrapper", children: circle(s) }, s.slug)) })
  ] });
}
function ColorsSection({ design, mode, onChange }) {
  const [notice, setNotice] = (0, import_element2.useState)("");
  const [detailsOn, setDetails] = (0, import_element2.useState)(false);
  const palette = design.palette || [];
  const entries = Object.entries(design.colors);
  const details = detailsOpen(detailsOn, entries.length);
  const setPalette = (next) => {
    const gone = palette.filter((s) => !next.some((n) => n.slug === s.slug));
    let kept = { ...design, palette: next };
    for (const s of gone) {
      kept = { ...kept, colors: replaceRefs(kept.colors, s.slug, s.color), page: { ...kept.page, bg: replaceRefs(kept.page.bg, s.slug, s.color) } };
    }
    onChange(kept);
  };
  const setColor = (key, v) => onChange({ ...design, colors: { ...design.colors, [key]: v } });
  const remove = (keys) => {
    let next = design;
    const used = [];
    for (const key of keys) {
      const v = next.colors[key];
      if (!v) {
        continue;
      }
      if (next.page.bg === `$${key}`) {
        next = { ...next, page: { ...next.page, bg: v.light } };
      }
      if (usesColor(next, key)) {
        used.push(v.name);
        next = {
          ...next,
          elements: replaceRefs(next.elements, key, v.light),
          ...next.back ? { back: { ...next.back, elements: replaceRefs(next.back.elements, key, v.light) } } : {}
        };
      }
      const { [key]: gone, ...rest } = next.colors;
      next = { ...next, colors: rest };
    }
    onChange(next);
    setNotice(used.length ? (0, import_i18n8.sprintf)(
      /* translators: %s: color names. */
      (0, import_i18n8.__)("Elements that used %s now use its Light color.", "evcert"),
      used.join(", ")
    ) : "");
  };
  const add = () => {
    const [key, v] = nextColor(design.colors, colorName, palette);
    setColor(key, v);
    setDetails(true);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(import_components3.PanelBody, { className: "evcert-panel", children: [
    /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("h2", { className: "evcert-panel__title", children: (0, import_i18n8.__)("Colors", "evcert") }),
    /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(import_components3.__experimentalVStack, { spacing: 4, className: "evcert-colors", children: [
      notice && /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.Notice, { status: "info", onRemove: () => setNotice(""), children: notice }),
      /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(ThemeGroup, { palette, colors: design.colors, onPalette: setPalette, onRename: (slug2, name) => onChange(renameSwatch(design, slug2, name)) }),
      /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(import_components3.__experimentalVStack, { spacing: 2, children: [
        /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
          GroupHeader,
          {
            title: (0, import_i18n8.__)("Elements", "evcert"),
            details,
            onDone: () => setDetails(false),
            onAdd: add,
            addLabel: (0, import_i18n8.__)("Add color", "evcert"),
            menu: entries.length ? (close) => /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(import_components3.MenuGroup, { children: [
              !details && /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
                import_components3.MenuItem,
                {
                  onClick: () => {
                    setDetails(true);
                    close();
                  },
                  children: (0, import_i18n8.__)("Show details", "evcert")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
                import_components3.MenuItem,
                {
                  className: "evcert-colors__remove",
                  onClick: () => {
                    remove(entries.map(([k]) => k));
                    close();
                  },
                  children: (0, import_i18n8.__)("Remove all colors", "evcert")
                }
              )
            ] }) : void 0
          }
        ),
        entries.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.__experimentalItemGroup, { isRounded: true, isBordered: true, isSeparated: true, children: entries.map(([key, v], i) => /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.__experimentalItem, { className: `evcert-colors__row${details ? " is-details" : ""}${details ? " has-field" : ""}`, children: /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(import_components3.__experimentalHStack, { justify: "flex-start", spacing: 1, children: [
          /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(ColorToggle, { v, design, mode, onChange: (next) => setColor(key, next) }),
          details && /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(import_jsx_runtime75.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("div", { className: "evcert-colors__swatch-name", children: /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.TextControl, { __nextHasNoMarginBottom: true, hideLabelFromVision: true, label: (0, import_i18n8.sprintf)(
              /* translators: %s: color name. */
              (0, import_i18n8.__)("Name of %s", "evcert"),
              nameOf(v)
            ), value: nameOf(v), onChange: (name) => onChange(renameColor(design, key, name)) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_components3.Button, { size: "small", icon: line_solid_default, label: (0, import_i18n8.sprintf)(
              /* translators: %s: color name. */
              (0, import_i18n8.__)("Remove color: %s", "evcert"),
              nameOf(v)
            ), onClick: () => remove([key]) })
          ] })
        ] }) }, i)) })
      ] })
    ] })
  ] });
}

// src/editor/ColorChoices.tsx
var import_components4 = __toESM(require_components());
var import_i18n9 = __toESM(require_i18n());
var import_jsx_runtime76 = __toESM(require_jsx_runtime());
function ColorChoices({ value, design, mode, onChange, clearTo = "", drawing: drawing2 = false }) {
  const hex = (c) => c === "transparent" ? "#ffffff00" : c;
  const groups = [
    ...design.palette?.length ? [{ name: "theme", items: design.palette.map((s) => ({ slug: s.slug, name: stockName(swatchName(s)), color: s.color })) }] : [],
    ...colorGroups(design).map((group) => ({ name: group.name, items: group.keys.map((k) => ({ slug: k, name: stockName(design.colors[k].name), color: hex(colorIn(design, design.colors[k], mode)) })) }))
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime76.jsxs)("div", { className: "evcert-colors__plain", children: [
    /* @__PURE__ */ (0, import_jsx_runtime76.jsx)(
      import_components4.ColorPalette,
      {
        colors: groups.map((group) => ({ name: group.name === "theme" ? (0, import_i18n9.__)("Theme", "evcert") : (0, import_i18n9.__)("Elements", "evcert"), colors: group.items.map((i) => ({ ...i, slug: `${group.name === "theme" ? "t" : "e"}:${i.slug}` })) })),
        value: pickerValue(design, value, mode),
        selectedSlug: swatchKey(selectedSwatch(design, value)),
        enableAlpha: true,
        clearable: false,
        onChange: (picked, _group, slug2) => {
          const next = swatchPicked(picked, slug2, value);
          if (next !== null) {
            onChange(next);
          }
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime76.jsx)("div", { className: "evcert-color-popover__footer", children: /* @__PURE__ */ (0, import_jsx_runtime76.jsx)(import_components4.Button, { variant: "tertiary", size: "small", disabled: !canClear(drawing2 ? ownColor(value) : value, clearTo), accessibleWhenDisabled: true, onClick: () => onChange(clearTo), children: (0, import_i18n9.__)("Clear", "evcert") }) })
  ] });
}
function ColorItem({ label, value, design, mode, onChange, clearTo = "", compact = false, emptyLabel, drawing: drawing2 = false }) {
  const shown3 = color(design, value, mode);
  return /* @__PURE__ */ (0, import_jsx_runtime76.jsx)(
    import_components4.Dropdown,
    {
      className: "evcert-color-item",
      popoverProps: { placement: "left-start", offset: 36, shift: true, className: "evcert-colors__popover-wrap" },
      renderToggle: ({ isOpen, onToggle }) => (
        // As the core's color row: the indicator and the label, nothing at the end; the color's name is the tooltip and the accessible name.
        /* @__PURE__ */ (0, import_jsx_runtime76.jsx)(
          import_components4.Button,
          {
            __next40pxDefaultSize: true,
            className: `evcert-color-item__toggle${isOpen ? " is-open" : ""}${compact ? " is-compact" : ""}`,
            onClick: onToggle,
            "aria-expanded": isOpen,
            label: (0, import_i18n9.sprintf)(
              /* translators: 1: what the color is for (Text, Fill…), 2: the color's name. */
              (0, import_i18n9.__)("%1$s: %2$s", "evcert"),
              label,
              colorLabel(design, value, emptyLabel)
            ),
            showTooltip: true,
            children: /* @__PURE__ */ (0, import_jsx_runtime76.jsxs)(import_components4.__experimentalHStack, { justify: "flex-start", children: [
              /* @__PURE__ */ (0, import_jsx_runtime76.jsx)(import_components4.ColorIndicator, { colorValue: isEmptyColor(design, value, mode) ? void 0 : shown3 }),
              !compact && /* @__PURE__ */ (0, import_jsx_runtime76.jsx)("span", { className: "evcert-color-item__name", children: label })
            ] })
          }
        )
      ),
      renderContent: () => /* @__PURE__ */ (0, import_jsx_runtime76.jsx)(ColorChoices, { value, design, mode, onChange, clearTo, drawing: drawing2 })
    }
  );
}

// src/editor/size-units.ts
var SIZE_UNITS = [
  { value: "px", label: "px", step: 0.01 },
  { value: "%", label: "%", step: 0.1 }
];

// src/editor/DesignPanel.tsx
var import_jsx_runtime77 = __toESM(require_jsx_runtime());
var MM = 2.83465;
var POINTS = { px: 1, mm: MM, cm: MM * 10, in: 72 };
function Margin({ label, pt: pt2, unit, onChange }) {
  return /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
    import_components5.__experimentalUnitControl,
    {
      step: "any",
      spinFactor: 1,
      __next40pxDefaultSize: true,
      label,
      min: 0,
      units: SIZE_UNITS.filter((u) => u.value !== "%"),
      value: lengthIn(pt2, unit),
      onChange: (v) => {
        if (v === void 0 || v === "") {
          onChange(0, unit);
          return;
        }
        const next = unitOf(v);
        onChange(next !== unit ? pt2 : (Number.parseFloat(v) || 0) * POINTS[unit], next);
      }
    },
    unit
  );
}
var PREVIEW_FIELDS = () => Object.entries(window.evcertEditor?.previewFields || {}).map(([key, f]) => [key, f.label, f.title || f.label]);
var SIZES = {
  a4: { w: 841.89, h: 595.28 },
  letter: { w: 792, h: 612 }
};
var paperName = (key) => key === "letter" ? (0, import_i18n10.__)("Letter", "evcert") : "A4";
function sizeText(w, h) {
  const [width, height] = pageSize(w, h);
  const unit = height.replace(/^[\d.]+/, "");
  return (0, import_i18n10.sprintf)(
    /* translators: 1: width, 2: height, 3: unit (mm, in or px). */
    (0, import_i18n10.__)("%1$s \xD7 %2$s %3$s", "evcert"),
    width.replace(unit, ""),
    height.replace(unit, ""),
    unit
  );
}
function Row({ label, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)(import_components5.__experimentalHStack, { className: "evcert-panel-row", children: [
    /* @__PURE__ */ (0, import_jsx_runtime77.jsx)("div", { className: "evcert-panel-row__label", children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime77.jsx)("div", { className: "evcert-panel-row__control", children })
  ] });
}
var shownLength = (pt2, unit) => localizedNumbers(lengthIn(pt2, unit), document.documentElement.lang || "en");
function DropdownRow({ label, value, children, plain = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(Row, { label, children: /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
    import_components5.Dropdown,
    {
      popoverProps: { placement: "left-start", offset: 36, shift: true, ...plain ? { className: "evcert-colors__popover-wrap" } : {} },
      renderToggle: ({ isOpen, onToggle }) => /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(import_components5.Button, { size: "compact", variant: "tertiary", onClick: onToggle, "aria-expanded": isOpen, children: value }),
      renderContent: ({ onClose }) => plain ? /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(import_jsx_runtime77.Fragment, { children: children(onClose) }) : /* @__PURE__ */ (0, import_jsx_runtime77.jsx)("div", { className: "evcert-row-popover", children: children(onClose) })
    }
  ) });
}
function DesignPanel({ design, mode, title, roles, roleLabels, isDefault, onRoles, sample, defaults, onRename, onChange }) {
  const { page } = design;
  const landscape = page.w >= page.h;
  const sizeKey = Object.keys(SIZES).find((k) => [SIZES[k].w, SIZES[k].h].sort().join() === [page.w, page.h].sort().join()) || "a4";
  const setPage = (patch) => {
    const next = { ...page, ...patch };
    onChange({ ...design, page: next, elements: reanchorTree(design.elements, page, next) });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)("div", { className: "evcert-design-panel", children: [
    /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(TemplateCard, { title, onRename }),
    /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)("div", { className: "evcert-inspector__section", children: [
      /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
        DropdownRow,
        {
          label: (0, import_i18n10.__)("Verification", "evcert"),
          value: design.verifyFirstPage === "without-declaration" ? (0, import_i18n10.__)("On the declaration page", "evcert") : (0, import_i18n10.__)("On the first page", "evcert"),
          children: () => /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
            import_components5.RadioControl,
            {
              label: (0, import_i18n10.__)("QR code, code and hint", "evcert"),
              selected: design.verifyFirstPage === "without-declaration" ? "without-declaration" : "always",
              options: [
                { label: (0, import_i18n10.__)("Always on the first page", "evcert"), value: "always" },
                { label: (0, import_i18n10.__)("On the declaration page when there is one", "evcert"), value: "without-declaration" }
              ],
              onChange: (v) => onChange({ ...design, verifyFirstPage: v === "without-declaration" ? "without-declaration" : void 0 })
            }
          )
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
        DropdownRow,
        {
          label: (0, import_i18n10.__)("Applies to", "evcert"),
          value: isDefault ? (0, import_i18n10.__)("Everyone else", "evcert") : roles.map((r) => roleLabels[r]).filter(Boolean).join(", ") || (0, import_i18n10.__)("Nobody yet", "evcert"),
          children: () => isDefault ? /* @__PURE__ */ (0, import_jsx_runtime77.jsx)("p", { className: "evcert-meta", children: (0, import_i18n10.__)("The default template: certificates no other template applies to.", "evcert") }) : /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(import_components5.__experimentalVStack, { spacing: 2, children: Object.entries(roleLabels).map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
            import_components5.CheckboxControl,
            {
              __nextHasNoMarginBottom: true,
              label,
              checked: roles.includes(key),
              onChange: (on) => onRoles(on ? [...roles, key].filter((r, i, all) => all.indexOf(r) === i) : roles.filter((r) => r !== key))
            },
            key
          )) })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(DropdownRow, { label: (0, import_i18n10.__)("Size", "evcert"), value: `${paperName(sizeKey)} \xB7 ${landscape ? (0, import_i18n10.__)("Landscape", "evcert") : (0, import_i18n10.__)("Portrait", "evcert")}`, children: () => /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)(import_jsx_runtime77.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
          import_components5.SelectControl,
          {
            __next40pxDefaultSize: true,
            __nextHasNoMarginBottom: true,
            label: (0, import_i18n10.__)("Paper", "evcert"),
            value: sizeKey,
            options: Object.keys(SIZES).map((k) => ({ label: paperName(k), value: k })),
            onChange: (k) => {
              const s = SIZES[k];
              setPage(landscape ? { w: s.w, h: s.h } : { w: s.h, h: s.w });
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)(import_components5.__experimentalToggleGroupControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, isBlock: true, label: (0, import_i18n10.__)("Orientation", "evcert"), value: landscape ? "landscape" : "portrait", onChange: (v) => v === "landscape" !== landscape ? setPage({ w: page.h, h: page.w }) : null, children: [
          /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(import_components5.__experimentalToggleGroupControlOption, { value: "landscape", label: (0, import_i18n10.__)("Landscape", "evcert") }),
          /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(import_components5.__experimentalToggleGroupControlOption, { value: "portrait", label: (0, import_i18n10.__)("Portrait", "evcert") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime77.jsx)("p", { className: "evcert-meta", children: sizeText(page.w, page.h) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(DropdownRow, { label: (0, import_i18n10.__)("Safe margin", "evcert"), value: shownLength(page.safe, "px"), children: () => /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(Margin, { label: (0, import_i18n10.__)("Safe margin", "evcert"), pt: page.safe, unit: "px", onChange: (safe, safeUnit) => setPage({ safe, safeUnit }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(DropdownRow, { plain: true, label: (0, import_i18n10.__)("Background", "evcert"), value: colorLabel(design, pageBg(page, mode) || "$background"), children: () => /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(ColorChoices, { value: pageBg(page, mode) || "$background", clearTo: "$background", design, mode, onChange: (bg) => setPage({ bg }) }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(ColorsSection, { design, mode, onChange }),
    /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)(import_components5.PanelBody, { className: "evcert-panel", children: [
      /* @__PURE__ */ (0, import_jsx_runtime77.jsx)("h2", { className: "evcert-panel__title", children: (0, import_i18n10.__)("Preview data", "evcert") }),
      PREVIEW_FIELDS().map(([key, label, title2]) => /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(DropdownRow, { label, value: sample[key] || "\u2014", children: () => /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
        import_components5.TextControl,
        {
          __next40pxDefaultSize: true,
          __nextHasNoMarginBottom: true,
          label: title2,
          value: design.sample?.[key] || "",
          placeholder: defaults[key] || "",
          onChange: (v) => onChange({ ...design, sample: setSample(design.sample, key, v) })
        }
      ) }, key)),
      design.sample && Object.values(design.sample).some((v) => v !== "") && /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(import_components5.Button, { variant: "link", onClick: () => onChange({ ...design, sample: void 0 }), children: (0, import_i18n10.__)("Reset preview data", "evcert") })
    ] })
  ] });
}
function setSample(current, key, value) {
  const next = { ...current || {}, [key]: value };
  if (!value) {
    delete next[key];
  }
  return Object.keys(next).length ? next : void 0;
}

// src/editor/VisibilityModal.tsx
var import_components6 = __toESM(require_components());
var import_element3 = __toESM(require_element());
var import_i18n11 = __toESM(require_i18n());
var import_jsx_runtime78 = __toESM(require_jsx_runtime());
function VisibilityModal({ count, initial, onApply, onClose }) {
  const [state, setState] = (0, import_element3.useState)(initial);
  const change = (place) => state[place] !== initial[place] ? { [place]: state[place] === "on" } : {};
  const dirty = state.edit !== initial.edit || state.view !== initial.view;
  const item = (place, label) => /* @__PURE__ */ (0, import_jsx_runtime78.jsx)("li", { className: "evcert-visibility-modal__item", children: /* @__PURE__ */ (0, import_jsx_runtime78.jsx)(
    import_components6.CheckboxControl,
    {
      __nextHasNoMarginBottom: true,
      label,
      checked: state[place] === "on",
      indeterminate: state[place] === "mixed",
      onChange: (on) => setState({ ...state, [place]: on ? "on" : "off" })
    }
  ) });
  return /* @__PURE__ */ (0, import_jsx_runtime78.jsx)(import_components6.Modal, { title: count > 1 ? (0, import_i18n11.__)("Hide blocks", "evcert") : (0, import_i18n11.__)("Hide block", "evcert"), onRequestClose: onClose, overlayClassName: "block-editor-block-visibility-modal", size: "small", children: /* @__PURE__ */ (0, import_jsx_runtime78.jsxs)(
    "form",
    {
      onSubmit: (event) => {
        event.preventDefault();
        if (dirty) {
          onApply({ ...change("edit"), ...change("view") });
        }
        onClose();
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime78.jsxs)("fieldset", { className: "evcert-visibility-modal__options", children: [
          /* @__PURE__ */ (0, import_jsx_runtime78.jsx)("legend", { children: count > 1 ? (0, import_i18n11.__)("Select where you want to hide the blocks. Changes will apply to all selected blocks.", "evcert") : (0, import_i18n11.__)("Select where you want to hide the block.", "evcert") }),
          /* @__PURE__ */ (0, import_jsx_runtime78.jsxs)("ul", { role: "list", className: "evcert-visibility-modal__list", children: [
            item("edit", (0, import_i18n11.__)("Hide in the editor", "evcert")),
            item("view", (0, import_i18n11.__)("Omit from the certificate", "evcert"))
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime78.jsxs)(import_components6.Flex, { className: "block-editor-block-lock-modal__actions", justify: "flex-end", expanded: false, children: [
          /* @__PURE__ */ (0, import_jsx_runtime78.jsx)(import_components6.FlexItem, { children: /* @__PURE__ */ (0, import_jsx_runtime78.jsx)(import_components6.Button, { variant: "tertiary", onClick: onClose, __next40pxDefaultSize: true, children: (0, import_i18n11.__)("Cancel", "evcert") }) }),
          /* @__PURE__ */ (0, import_jsx_runtime78.jsx)(import_components6.FlexItem, { children: /* @__PURE__ */ (0, import_jsx_runtime78.jsx)(import_components6.Button, { variant: "primary", type: "submit", accessibleWhenDisabled: true, disabled: !dirty, __next40pxDefaultSize: true, children: (0, import_i18n11.__)("Apply", "evcert") }) })
        ] })
      ]
    }
  ) });
}

// src/editor/RenameModal.tsx
var import_components7 = __toESM(require_components());
var import_element4 = __toESM(require_element());
var import_i18n12 = __toESM(require_i18n());
var import_jsx_runtime79 = __toESM(require_jsx_runtime());
import { speak } from "@wordpress/a11y";
function RenameModal({ name, original, onSave, onClose }) {
  const [edited, setEdited] = (0, import_element4.useState)();
  const shown3 = edited ?? name;
  const changed = edited !== void 0 && edited !== name;
  const reset = edited === original || (edited ?? "").trim() === "";
  const valid = changed || edited === original;
  const submit = () => {
    const next = reset ? void 0 : edited.trim();
    speak((0, import_i18n12.sprintf)(next === void 0 ? (
      /* translators: %s: the block's name. */
      (0, import_i18n12.__)('Block name reset to: "%s".', "evcert")
    ) : (
      /* translators: %s: the block's name. */
      (0, import_i18n12.__)('Block name changed to: "%s".', "evcert")
    ), next ?? original), "assertive");
    onSave(next);
    onClose();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime79.jsx)(import_components7.Modal, { title: (0, import_i18n12.__)("Rename", "evcert"), onRequestClose: onClose, overlayClassName: "block-editor-block-rename-modal", focusOnMount: "firstContentElement", size: "small", children: /* @__PURE__ */ (0, import_jsx_runtime79.jsx)(
    "form",
    {
      onSubmit: (event) => {
        event.preventDefault();
        if (valid) {
          submit();
        }
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime79.jsxs)(import_components7.__experimentalVStack, { spacing: "3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime79.jsx)(import_components7.TextControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, value: shown3, label: (0, import_i18n12.__)("Name", "evcert"), placeholder: original, onChange: setEdited, onFocus: (event) => event.target.select() }),
        /* @__PURE__ */ (0, import_jsx_runtime79.jsxs)(import_components7.__experimentalHStack, { justify: "right", children: [
          /* @__PURE__ */ (0, import_jsx_runtime79.jsx)(import_components7.Button, { __next40pxDefaultSize: true, variant: "tertiary", onClick: onClose, children: (0, import_i18n12.__)("Cancel", "evcert") }),
          /* @__PURE__ */ (0, import_jsx_runtime79.jsx)(import_components7.Button, { __next40pxDefaultSize: true, accessibleWhenDisabled: true, disabled: !valid, variant: "primary", type: "submit", children: (0, import_i18n12.__)("Save", "evcert") })
        ] })
      ] })
    }
  ) });
}

// src/editor/TemplateRenameModal.tsx
var import_components8 = __toESM(require_components());
var import_element5 = __toESM(require_element());
var import_i18n13 = __toESM(require_i18n());
import { speak as speak2 } from "@wordpress/a11y";
var import_jsx_runtime80 = __toESM(require_jsx_runtime());
function TemplateRenameModal({ title, onSave, onClose }) {
  const [value, setValue] = (0, import_element5.useState)(title);
  const submit = () => {
    const next = renamedTitle(value, title);
    if (next.changed) {
      onSave(next.title);
      speak2((0, import_i18n13.sprintf)(
        /* translators: %s: the name of the template. */
        (0, import_i18n13.__)('Template name changed to: "%s".', "evcert"),
        templateTitle(next.title)
      ), "assertive");
    }
    onClose();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime80.jsx)(import_components8.Modal, { title: (0, import_i18n13.__)("Rename", "evcert"), onRequestClose: onClose, overlayClassName: "evcert-template-rename", focusOnMount: "firstContentElement", size: "medium", children: /* @__PURE__ */ (0, import_jsx_runtime80.jsx)(
    "form",
    {
      onSubmit: (event) => {
        event.preventDefault();
        submit();
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime80.jsxs)(import_components8.__experimentalVStack, { spacing: "5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime80.jsx)(import_components8.TextControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, value, label: (0, import_i18n13.__)("Name", "evcert"), placeholder: templateTitle(""), onChange: setValue, onFocus: (event) => event.target.select() }),
        /* @__PURE__ */ (0, import_jsx_runtime80.jsxs)(import_components8.__experimentalHStack, { justify: "right", children: [
          /* @__PURE__ */ (0, import_jsx_runtime80.jsx)(import_components8.Button, { __next40pxDefaultSize: true, variant: "tertiary", onClick: onClose, children: (0, import_i18n13.__)("Cancel", "evcert") }),
          /* @__PURE__ */ (0, import_jsx_runtime80.jsx)(import_components8.Button, { __next40pxDefaultSize: true, variant: "primary", type: "submit", children: (0, import_i18n13.__)("Save", "evcert") })
        ] })
      ] })
    }
  ) });
}

// src/editor/default-text.ts
var KEPT_KEYS = /* @__PURE__ */ new Set(["id", "type", "name", "x", "y", "w", "h", "layout", "runs", "views"]);
function isUnmodifiedDefault(el) {
  if (el.type !== "text") {
    return false;
  }
  const text2 = el;
  if (text2.name !== void 0 && text2.name !== "Text") {
    return false;
  }
  const runs = Array.isArray(text2.runs) ? text2.runs : [];
  if (runs.some((run) => (run.text || "").trim() !== "")) {
    return false;
  }
  return Object.entries(text2).every(([key, value]) => KEPT_KEYS.has(key) || value === void 0);
}
function seedBlank(design, make) {
  return design.elements.length === 0 ? { ...design, elements: [make(design)] } : design;
}
function withoutLoneDefault(design) {
  const front = design.elements.length === 1 && isUnmodifiedDefault(design.elements[0]);
  const back = !!design.back && design.back.elements.length === 1 && isUnmodifiedDefault(design.back.elements[0]);
  if (!front && !back) {
    return design;
  }
  return { ...design, ...front ? { elements: [] } : {}, ...back ? { back: { ...design.back, elements: [] } } : {} };
}
function afterRemove(before, after, make) {
  if (!before.elements.length || after.elements.length) {
    return { design: after, seeded: null };
  }
  const design = seedBlank(after, make);
  return { design, seeded: design.elements[0].id };
}

// src/editor/edit-mode.ts
var blankRuns = (list) => list.every((run) => "text" in run && !run.text.trim());
var norm = (locale) => locale.replace("-", "_");
function blankEverywhere(original, runs, language, siteLocale) {
  return blankRuns(runs) && Object.entries(original.variants || {}).every(([key, value]) => norm(key) === norm(language) || blankRuns(value)) && (norm(language) === norm(siteLocale) || blankRuns(runsOf(original)));
}
function opensInEdit(el, language) {
  if (!el || el.type !== "text" || el.hidden === true) {
    return false;
  }
  const text2 = el;
  return text2.slot !== "date-of-emission" && blankRuns(runsIn(text2, language));
}
var opensOnSelect = (ids, el, language) => ids.length === 1 && opensInEdit(el, language);

// src/editor/slash.ts
var import_i18n14 = __toESM(require_i18n());
var textPlaceholder = () => (
  /* translators: The hint of an empty text in the editor: "/" opens the list of blocks and "[[" the list of fields. Keep "/" and "[[" as they are: they are the keys. */
  (0, import_i18n14.__)("Block / and Field [[", "evcert")
);
function slashAt(before) {
  const start = before.lastIndexOf("/");
  if (start < 0) {
    return null;
  }
  const query = before.slice(start + 1);
  if (/\s/.test(query) || start > 0 && !/\s/.test(before[start - 1])) {
    return null;
  }
  return { start, query };
}
function fieldsAt(before) {
  const found = /\[\[([A-Za-z0-9_-]*)$/.exec(before);
  return found ? { start: found.index, query: found[1] } : null;
}
function matchFields(entries, query) {
  const wanted = query.trim().toLowerCase();
  const found = entries.filter(([key, field]) => !wanted || field.label.toLowerCase().includes(wanted) || key.toLowerCase().includes(wanted));
  return [...found.filter(([, field]) => field.group !== "text"), ...found.filter(([, field]) => field.group === "text")].map(([key]) => key);
}
function matchBlocks(items, query) {
  const wanted = query.trim().toLowerCase();
  if (!wanted) {
    return items;
  }
  const starts = items.filter((item) => item.title.toLowerCase().startsWith(wanted));
  const contains = items.filter((item) => !starts.includes(item) && item.title.toLowerCase().includes(wanted));
  const words = items.filter((item) => !starts.includes(item) && !contains.includes(item) && `${item.type} ${item.keywords || ""}`.toLowerCase().includes(wanted));
  return [...starts, ...contains, ...words];
}
function withoutTrigger(text2, start, end) {
  const before = text2.slice(0, start);
  const after = text2.slice(end);
  if (/\s$/.test(before) && (after === "" || /^\s/.test(after))) {
    return before.replace(/\s+$/, "") + after;
  }
  return before + after;
}
function slashOutcome({ blankEverywhere: blankEverywhere2, required, removeLocked }) {
  return blankEverywhere2 && !required && !removeLocked ? "replace" : "after";
}
var SHOWN_BLOCKS = 9;
function shownBlocks(items, query) {
  return query.trim() ? matchBlocks(items, query) : items.slice(0, SHOWN_BLOCKS);
}
var optionId = (listId, key) => `${listId}-${key.replace(/\s+/g, "-")}`;
var resultsMessage = (count) => count ? (0, import_i18n14.sprintf)(
  /* translators: %d: the number of results. */
  (0, import_i18n14._n)("%d result found, use up and down arrow keys to navigate.", "%d results found, use up and down arrow keys to navigate.", count, "evcert"),
  count
) : (0, import_i18n14.__)("No results.", "evcert");

// src/editor/TextAlignControl.tsx
var import_components9 = __toESM(require_components());
var import_i18n15 = __toESM(require_i18n());
var import_jsx_runtime81 = __toESM(require_jsx_runtime());
var ICONS = { left: align_left_default, center: align_center_default, right: align_right_default };
function TextAlignControl({ value, onChange }) {
  const { icon: icon2, active } = alignState(value);
  const options = [
    ["left", (0, import_i18n15.__)("Align text left", "evcert")],
    ["center", (0, import_i18n15.__)("Align text center", "evcert")],
    ["right", (0, import_i18n15.__)("Align text right", "evcert")]
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
    import_components9.ToolbarDropdownMenu,
    {
      icon: ICONS[icon2],
      label: (0, import_i18n15.__)("Align text", "evcert"),
      popoverProps: { placement: "bottom-start" },
      controls: options.map(([align, title]) => ({ title, icon: ICONS[align], isActive: active === align, role: "menuitemradio", onClick: () => onChange(active === align ? void 0 : align) }))
    }
  );
}

// src/editor/ElementToolbar.tsx
var import_components18 = __toESM(require_components());
var import_i18n24 = __toESM(require_i18n());

// src/editor/FieldText.tsx
var import_components11 = __toESM(require_components());
var import_element6 = __toESM(require_element());
var import_i18n16 = __toESM(require_i18n());

// src/editor/rich.ts
var runsFromText = (text2, keys) => parseRuns(text2.replace(/\r\n?/g, "\n"), { fields: keys });
var textFromRuns = (runs) => runsToText(runs);
function fieldsInRuns(runs, keys) {
  const out = [];
  const push = (run) => {
    const last = out[out.length - 1];
    if (last && "text" in last && "text" in run && !!last.b === !!run.b && !!last.i === !!run.i) {
      last.text += run.text;
      return;
    }
    out.push(run);
  };
  for (const run of runs) {
    if (!("text" in run)) {
      push(run);
      continue;
    }
    const marks = { ...run.b ? { b: true } : {}, ...run.i ? { i: true } : {} };
    let rest = run.text;
    for (let m = /\[\[([A-Za-z0-9_-]{1,40})(?::([A-Za-z0-9_-]{1,40}))?\]\]/.exec(rest); m; m = /\[\[([A-Za-z0-9_-]{1,40})(?::([A-Za-z0-9_-]{1,40}))?\]\]/.exec(rest)) {
      if (keys.includes(m[1])) {
        if (m.index) {
          push({ text: rest.slice(0, m.index), ...marks });
        }
        push({ field: m[1], ...m[2] && m[2] !== "site" ? { format: m[2] } : {}, ...marks });
      } else {
        push({ text: rest.slice(0, m.index + m[0].length), ...marks });
      }
      rest = rest.slice(m.index + m[0].length);
    }
    if (rest) {
      push({ text: rest, ...marks });
    }
  }
  return out;
}
var BLOCKS2 = ["DIV", "P", "LI", "H1", "H2", "H3", "H4", "H5", "H6"];

// src/editor/autocomplete.tsx
var import_components10 = __toESM(require_components());
var import_block_editor = __toESM(require_block_editor());
var import_jsx_runtime82 = __toESM(require_jsx_runtime());
function SlashList({ rect, listId, options, index, kind, onChoose, onHover }) {
  return /* @__PURE__ */ (0, import_jsx_runtime82.jsx)(
    import_components10.Popover,
    {
      anchor: { getBoundingClientRect: () => rect, ownerDocument: document },
      placement: "bottom-start",
      offset: 8,
      focusOnMount: false,
      animate: false,
      className: "components-autocomplete__popover evcert-slash-menu",
      children: /* @__PURE__ */ (0, import_jsx_runtime82.jsx)("div", { id: listId, role: "listbox", className: "components-autocomplete__results", children: options.map((option, i) => /* @__PURE__ */ (0, import_jsx_runtime82.jsxs)(
        import_components10.Button,
        {
          id: optionId(listId, option.key),
          role: "option",
          title: kind === "fields" ? option.label : void 0,
          "aria-selected": i === index,
          __next40pxDefaultSize: true,
          variant: i === index ? "primary" : void 0,
          className: ["components-autocomplete__result", kind === "blocks" ? "block-editor-autocompleters__block" : "evcert-autocompleters__field", i === index ? "is-selected" : ""].filter(Boolean).join(" "),
          onMouseDown: (event) => event.preventDefault(),
          onMouseMove: () => onHover(i),
          onClick: () => onChoose(option.key),
          children: [
            option.icon && /* @__PURE__ */ (0, import_jsx_runtime82.jsx)(import_block_editor.BlockIcon, { icon: option.icon, showColors: true }),
            kind === "fields" ? /* @__PURE__ */ (0, import_jsx_runtime82.jsx)("span", { className: "evcert-autocompleters__label", children: option.label }) : option.label
          ]
        },
        option.key
      )) })
    }
  );
}

// src/editor/FieldText.tsx
import { speak as speak3 } from "@wordpress/a11y";
var import_jsx_runtime83 = __toESM(require_jsx_runtime());
var PREVIEW_KEYS = ["name", "event", "location", "hours", "role", "details", "signer_name", "signer_role"];
function fields() {
  const dateFormats = [
    { key: "site", label: (0, import_i18n16.__)("Site default", "evcert") },
    { key: "long", label: (0, import_i18n16.__)("Long (5 November 2026)", "evcert") },
    { key: "medium", label: (0, import_i18n16.__)("Medium (5 Nov 2026)", "evcert") },
    { key: "short", label: (0, import_i18n16.__)("Short (05/11/2026)", "evcert") },
    { key: "month", label: (0, import_i18n16.__)("Month and year", "evcert") },
    { key: "iso", label: (0, import_i18n16.__)("ISO (2026-11-05)", "evcert") }
  ];
  return {
    name: { label: (0, import_i18n16.__)("Participant name", "evcert") },
    event: { label: (0, import_i18n16.__)("Event", "evcert") },
    community: { label: (0, import_i18n16.__)("Community", "evcert") },
    speakers: { label: (0, import_i18n16.__)("Speakers", "evcert") },
    event_time: { label: (0, import_i18n16.__)("Event time", "evcert") },
    event_link: { label: (0, import_i18n16.__)("Event link", "evcert") },
    issued_on: { label: (0, import_i18n16.__)("Issued on (date)", "evcert") },
    location: { label: (0, import_i18n16.__)("Location", "evcert") },
    event_date: { label: (0, import_i18n16.__)("Event date", "evcert"), formats: dateFormats },
    issued_date: { label: (0, import_i18n16.__)("Date of issue", "evcert"), formats: dateFormats },
    hours: {
      label: (0, import_i18n16.__)("Workload", "evcert"),
      formats: [
        { key: "long", label: (0, import_i18n16.__)("8 hours", "evcert") },
        { key: "short", label: (0, import_i18n16.__)("8h", "evcert") }
      ]
    },
    role: { label: (0, import_i18n16.__)("Role", "evcert") },
    details: { label: (0, import_i18n16.__)("Details (talk title)", "evcert") },
    signer_name: { label: (0, import_i18n16.__)("Signer name", "evcert") },
    signer_role: { label: (0, import_i18n16.__)("Signer role", "evcert") },
    code: { label: (0, import_i18n16.__)("Certificate code", "evcert") },
    verify_url: { label: (0, import_i18n16.__)("Verification address", "evcert") },
    document: { label: (0, import_i18n16.__)("Document (masked)", "evcert") },
    day: { label: (0, import_i18n16.__)("Days", "evcert") },
    table: { label: (0, import_i18n16.__)("Table", "evcert") },
    sessions: { label: (0, import_i18n16.__)("Talks attended", "evcert") },
    declaration_statement: { label: (0, import_i18n16.__)("Declaration statement", "evcert") },
    activities: { label: (0, import_i18n16.__)("Activities", "evcert") },
    declaration_title: { label: (0, import_i18n16.__)("Declaration of participation", "evcert"), group: "text" },
    declaration_note: { label: (0, import_i18n16.__)("Activities and workload declared by the participant. The event confirms only their presence on each day; sessions are chosen freely and are not checked one by one.", "evcert"), group: "text" },
    band_text: { label: (0, import_i18n16.__)("Band text", "evcert"), group: "text" },
    took_part_text: { label: (0, import_i18n16.__)("took part in", "evcert"), group: "text" },
    hours_label: { label: (0, import_i18n16.__)("Workload", "evcert"), group: "text" },
    date_label: { label: (0, import_i18n16.__)("DATE", "evcert"), group: "text" },
    time_label: { label: (0, import_i18n16.__)("TIME", "evcert"), group: "text" },
    venue_label: { label: (0, import_i18n16.__)("VENUE", "evcert"), group: "text" },
    speakers_label: { label: (0, import_i18n16.__)("SPEAKER", "evcert") },
    title_text: { label: (0, import_i18n16.__)("Certificate of participation", "evcert"), group: "text" },
    title_plain: { label: (0, import_i18n16.__)("Certificate", "evcert"), group: "text" },
    intro_text: { label: (0, import_i18n16.__)("This is to certify that", "evcert"), group: "text" },
    issued_label: { label: (0, import_i18n16.__)("Date of emission", "evcert"), group: "text" },
    place_date_label: { label: (0, import_i18n16.__)("Place and date", "evcert"), group: "text" },
    verify_hint: { label: (0, import_i18n16.__)("Use the code above to verify at:", "evcert"), group: "text" }
  };
}
var MARKS2 = { b: "strong, b", i: "em, i" };
function hasMark(chip, root, mark) {
  const anc = chip.parentElement?.closest(MARKS2[mark]);
  return !!anc && !!root?.contains(anc);
}
function toggleMark(chip, root, mark) {
  const anc = chip.parentElement?.closest(MARKS2[mark]);
  if (!anc || !root?.contains(anc)) {
    const wrap = document.createElement(mark === "b" ? "strong" : "em");
    chip.replaceWith(wrap);
    wrap.appendChild(chip);
    return;
  }
  const range = document.createRange();
  if (anc.lastChild && chip !== anc.lastChild && !chip.contains(anc.lastChild)) {
    range.setStartAfter(chip);
    range.setEndAfter(anc.lastChild);
    const tail = anc.cloneNode(false);
    tail.append(range.extractContents());
    anc.after(tail);
  }
  range.setStartBefore(chip);
  range.setEndAfter(anc.lastChild);
  anc.after(range.extractContents());
  if (!anc.textContent && !anc.querySelector(".evcert-chip")) {
    anc.remove();
  }
}
var esc2 = (v) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
function tokenOnly(runs) {
  return runs.some((r) => "field" in r) && runs.every((r) => "field" in r || !r.text.trim()) ? runs : null;
}
var isBlank = (runs) => runs.every((r) => "text" in r && !r.text.trim());
function toHtml(runs, info) {
  return runs.map((run, index) => {
    let html = "field" in run ? `<span class="evcert-chip" contenteditable="false" data-field="${esc2(run.field)}" data-format="${esc2(run.format || "")}" data-index="${index}">${esc2(info[run.field]?.label || run.field)}</span>` : esc2(run.text).replace(/\n/g, "<br>");
    if (run.i) {
      html = `<em>${html}</em>`;
    }
    if (run.b) {
      html = `<strong>${html}</strong>`;
    }
    return html;
  }).join("");
}
function fromDom(root) {
  const runs = [];
  const push = (run) => {
    const last = runs[runs.length - 1];
    if (last && "text" in last && "text" in run && !!last.b === !!run.b && !!last.i === !!run.i) {
      last.text += run.text;
      return;
    }
    runs.push(run);
  };
  const walk = (node, b, i) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text2 = (node.textContent || "").replace(/ /g, " ");
      if (text2) {
        push({ text: text2, ...b ? { b } : {}, ...i ? { i } : {} });
      }
      return;
    }
    if (!(node instanceof HTMLElement)) {
      return;
    }
    if (node.dataset.field) {
      push({ field: node.dataset.field, ...node.dataset.format ? { format: node.dataset.format } : {}, ...b ? { b } : {}, ...i ? { i } : {} });
      return;
    }
    if (node.tagName === "BR") {
      if (node.parentElement && BLOCKS2.includes(node.parentElement.tagName) && node.parentElement.childNodes.length === 1) {
        return;
      }
      push({ text: "\n", ...b ? { b } : {}, ...i ? { i } : {} });
      return;
    }
    if (BLOCKS2.includes(node.tagName) && (node.previousSibling || runs.length) && !runs[runs.length - 1]?.text?.endsWith("\n")) {
      push({ text: "\n", ...b ? { b } : {}, ...i ? { i } : {} });
    }
    const weight = node.style.fontWeight;
    const nb = b || node.tagName === "B" || node.tagName === "STRONG" || weight === "bold" || Number(weight) >= 600;
    const ni = i || node.tagName === "I" || node.tagName === "EM" || node.style.fontStyle === "italic";
    node.childNodes.forEach((child) => walk(child, nb, ni));
  };
  root.childNodes.forEach((child) => walk(child, false, false));
  return runs;
}
function FieldText({ label, runs, onChange, sample, locale, inline, style, commands, onDone, onMarks, preview, emptyText, plain, blocks: blocks2 }) {
  const info = fields();
  const ref = (0, import_element6.useRef)(null);
  const last = (0, import_element6.useRef)("");
  const [chip, setChip] = (0, import_element6.useState)(null);
  const placeholder = tokenOnly(runs);
  const tokens2 = (0, import_element6.useRef)(placeholder);
  if (placeholder) {
    tokens2.current = placeholder;
  }
  const blankText = emptyText !== void 0 && !placeholder && isBlank(runs);
  const placeholderText = blankText ? emptyText : tokens2.current ? tokens2.current.map((r) => "field" in r ? fieldValue(r.field, r.format, sample, locale) : r.text).join("") : "";
  const firstField = placeholder?.find((r) => "field" in r);
  (0, import_element6.useLayoutEffect)(() => {
    const html = placeholder ? "" : toHtml(runs, info);
    if (ref.current && html !== last.current && (placeholder ? !isBlank(fromDom(ref.current)) : toHtml(fromDom(ref.current), info) !== html)) {
      ref.current.innerHTML = html;
    }
    last.current = html;
  }, [runs]);
  (0, import_element6.useLayoutEffect)(() => {
    const root = ref.current;
    if (root && (blankText || placeholder) && !root.firstChild) {
      root.innerHTML = "<br>";
      if (document.activeElement === root) {
        window.getSelection()?.collapse(root, 0);
      }
    }
  });
  const emit = () => {
    if (ref.current) {
      const next = fromDom(ref.current);
      if (isBlank(next) && tokens2.current) {
        last.current = "";
        onChange(tokens2.current);
        return;
      }
      last.current = toHtml(next, info);
      onChange(next);
    }
  };
  const selectedRuns = () => {
    const root = ref.current;
    const selection = window.getSelection();
    if (!root || !selection || selection.isCollapsed || !selection.rangeCount || !root.contains(selection.anchorNode)) {
      return null;
    }
    const range = selection.getRangeAt(0);
    let holder = document.createElement("div");
    holder.appendChild(range.cloneContents());
    for (let node = range.commonAncestorContainer; node && node !== root; node = node.parentNode) {
      if (node instanceof HTMLElement && /^(STRONG|B|EM|I)$/.test(node.tagName)) {
        const wrap = document.createElement(node.tagName);
        wrap.appendChild(holder);
        const outer = document.createElement("div");
        outer.appendChild(wrap);
        holder = outer;
      }
    }
    return fromDom(holder);
  };
  const onCopy = (event, cut4 = false) => {
    const runs2 = selectedRuns();
    if (!runs2) {
      return;
    }
    event.preventDefault();
    event.clipboardData.setData("text/plain", textFromRuns(runs2));
    if (cut4) {
      document.execCommand("delete");
    }
  };
  const onPaste = (event) => {
    event.preventDefault();
    const keys = plain ? [] : Object.keys(info);
    const html = event.clipboardData.getData("text/html");
    let runs2;
    if (html) {
      const body = new DOMParser().parseFromString(html, "text/html").body;
      runs2 = fieldsInRuns(fromDom(body), keys);
    } else {
      runs2 = runsFromText(event.clipboardData.getData("text/plain"), keys);
    }
    if (runs2.length) {
      document.execCommand("insertHTML", false, toHtml(runs2, info));
    }
  };
  const editableClass = (base) => [base, (placeholder || blankText) && "is-placeholder", firstField?.b && "is-placeholder-b", firstField?.i && "is-placeholder-i"].filter(Boolean).join(" ");
  const insertField = (field) => {
    const root = ref.current;
    if (!root) {
      return;
    }
    root.focus();
    const selection = window.getSelection();
    let range = selection && selection.rangeCount ? selection.getRangeAt(0) : null;
    if (!range || !root.contains(range.commonAncestorContainer)) {
      range = document.createRange();
      range.selectNodeContents(root);
      range.collapse(false);
    }
    const span = document.createElement("span");
    span.className = "evcert-chip";
    span.contentEditable = "false";
    span.dataset.field = field;
    span.textContent = info[field]?.label || field;
    range.deleteContents();
    range.insertNode(span);
    const space = document.createTextNode("\xA0");
    span.after(space);
    range.setStartAfter(space);
    range.collapse(true);
    selection?.removeAllRanges();
    selection?.addRange(range);
    emit();
  };
  const [menu, setMenu] = (0, import_element6.useState)(null);
  const dismissed = (0, import_element6.useRef)(null);
  const trigger = () => {
    const root = ref.current;
    const selection = window.getSelection();
    if (plain || !root || !selection || !selection.isCollapsed || !selection.anchorNode || !root.contains(selection.anchorNode) || selection.anchorNode.nodeType !== Node.TEXT_NODE) {
      return null;
    }
    const node = selection.anchorNode;
    const offset = selection.anchorOffset;
    const before = (node.textContent || "").slice(0, offset);
    const field = fieldsAt(before);
    if (field) {
      return { kind: "fields", ...field, node, offset };
    }
    const block = blocks2 ? slashAt(before) : null;
    return block ? { kind: "blocks", ...block, node, offset } : null;
  };
  const updateMenu = (index = 0) => {
    const at = trigger();
    if (!at) {
      dismissed.current = null;
      setMenu(null);
      return;
    }
    if (dismissed.current && dismissed.current.node === at.node && dismissed.current.start === at.start) {
      setMenu(null);
      return;
    }
    const keys = at.kind === "fields" ? matchFields(Object.entries(info), at.query) : shownBlocks(blocks2?.items || [], at.query).map((item) => item.type);
    if (!keys.length) {
      setMenu(null);
      return;
    }
    const range = window.getSelection()?.getRangeAt(0).cloneRange();
    setMenu({ kind: at.kind, keys, index: Math.min(index, keys.length - 1), rect: range ? range.getBoundingClientRect() : new DOMRect() });
  };
  const chooseMenu = (key) => {
    const at = trigger();
    setMenu(null);
    if (!at) {
      return;
    }
    const selection = window.getSelection();
    if (at.kind === "fields" && selection) {
      const range = document.createRange();
      range.setStart(at.node, at.start);
      range.setEnd(at.node, at.offset);
      range.deleteContents();
      selection.removeAllRanges();
      selection.addRange(range);
      insertField(key);
    } else if (at.kind === "blocks" && blocks2 && ref.current) {
      at.node.textContent = withoutTrigger(at.node.textContent || "", at.start, at.offset);
      blocks2.choose(key, fromDom(ref.current));
    }
  };
  const menuKey = (event) => {
    if (!menu) {
      return false;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setMenu({ ...menu, index: (menu.index + step + menu.keys.length) % menu.keys.length });
      return true;
    }
    if (event.key === "Enter" || event.key === "Tab") {
      event.preventDefault();
      chooseMenu(menu.keys[menu.index]);
      return true;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      const at = trigger();
      dismissed.current = at ? { node: at.node, start: at.start } : null;
      setMenu(null);
      return true;
    }
    return false;
  };
  const listId = (0, import_element6.useId)();
  const menuPopover = menu && /* @__PURE__ */ (0, import_jsx_runtime83.jsx)(
    SlashList,
    {
      rect: menu.rect,
      listId,
      kind: menu.kind,
      index: menu.index,
      options: menu.keys.map((key) => {
        const item = menu.kind === "blocks" ? blocks2?.items.find((candidate) => candidate.type === key) : void 0;
        return { key, label: item ? item.title : info[key]?.label || key, icon: item ? elementIcon(item.type) : void 0 };
      }),
      onChoose: chooseMenu,
      onHover: (index) => setMenu({ ...menu, index })
    }
  );
  (0, import_element6.useEffect)(() => {
    if (!menu) {
      return;
    }
    const timer = window.setTimeout(() => speak3(resultsMessage(menu.keys.length), "assertive"), 500);
    return () => window.clearTimeout(timer);
  }, [menu?.kind, menu?.keys.join(",")]);
  const listAria = menu ? { "aria-autocomplete": "list", "aria-owns": listId, "aria-activedescendant": optionId(listId, menu.keys[menu.index]) } : {};
  const chipRef = (0, import_element6.useRef)(null);
  const selectChip = (el) => {
    chipRef.current?.classList.remove("is-selected");
    chipRef.current = el;
    el?.classList.add("is-selected");
  };
  const reportMarks = () => {
    if (!onMarks) {
      return;
    }
    const root = ref.current;
    if (chipRef.current && root?.contains(chipRef.current)) {
      onMarks({ b: hasMark(chipRef.current, root, "b"), i: hasMark(chipRef.current, root, "i") });
      return;
    }
    const selection = window.getSelection();
    if (root && selection?.anchorNode && root.contains(selection.anchorNode)) {
      onMarks({ b: document.queryCommandState("bold"), i: document.queryCommandState("italic") });
    }
  };
  const mark = (which) => {
    if (chipRef.current && ref.current?.contains(chipRef.current)) {
      toggleMark(chipRef.current, ref.current, which);
    } else {
      document.execCommand(which === "b" ? "bold" : "italic");
    }
    emit();
    reportMarks();
  };
  if (commands) {
    commands.current = {
      bold: () => mark("b"),
      italic: () => mark("i"),
      insertField
    };
  }
  (0, import_element6.useEffect)(() => {
    const onSelection = () => reportMarks();
    document.addEventListener("selectionchange", onSelection);
    return () => document.removeEventListener("selectionchange", onSelection);
  }, []);
  (0, import_element6.useEffect)(() => {
    if (!inline || !ref.current) {
      return;
    }
    ref.current.focus();
    const range = document.createRange();
    range.selectNodeContents(ref.current);
    range.collapse(false);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  }, []);
  (0, import_element6.useEffect)(() => {
    const root = ref.current;
    if (!root) {
      return;
    }
    const onClick = (event) => {
      const target = event.target.closest(".evcert-chip");
      selectChip(target);
      if (target) {
        setChip({ el: target, index: Number(target.dataset.index ?? -1) });
      }
      reportMarks();
    };
    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
  }, []);
  const chipField = chip?.el.dataset.field || "";
  const chipInfo = info[chipField];
  const chipPopover = chip && chipInfo && /* @__PURE__ */ (0, import_jsx_runtime83.jsx)(import_components11.Popover, { anchor: chip.el, onClose: () => setChip(null), placement: "bottom-start", focusOnMount: false, children: /* @__PURE__ */ (0, import_jsx_runtime83.jsxs)("div", { className: "evcert-chip-popover", children: [
    /* @__PURE__ */ (0, import_jsx_runtime83.jsx)("strong", { children: chipInfo.label }),
    preview && PREVIEW_KEYS.includes(chipField) ? /* @__PURE__ */ (0, import_jsx_runtime83.jsx)(
      import_components11.TextControl,
      {
        __next40pxDefaultSize: true,
        __nextHasNoMarginBottom: true,
        label: (0, import_i18n16.__)("Preview value", "evcert"),
        value: preview.overrides[chipField] || "",
        placeholder: preview.defaults[chipField],
        onChange: (v) => preview.set(chipField, v)
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime83.jsx)("p", { className: "evcert-chip-sample", children: fieldValue(chipField, chip.el.dataset.format, sample, locale) }),
    chipInfo.formats && /* @__PURE__ */ (0, import_jsx_runtime83.jsx)(
      import_components11.SelectControl,
      {
        __next40pxDefaultSize: true,
        label: (0, import_i18n16.__)("Format", "evcert"),
        value: chip.el.dataset.format || chipInfo.formats[0].key,
        options: chipInfo.formats.map((f) => ({ label: `${f.label} \u2014 ${fieldValue(chipField, f.key, sample, locale)}`, value: f.key })),
        onChange: (format) => {
          chip.el.dataset.format = format;
          emit();
          setChip({ ...chip });
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime83.jsx)(
      import_components11.Button,
      {
        variant: "link",
        isDestructive: true,
        onClick: () => {
          chip.el.remove();
          setChip(null);
          emit();
        },
        children: (0, import_i18n16.__)("Remove field", "evcert")
      }
    )
  ] }) });
  if (inline) {
    return /* @__PURE__ */ (0, import_jsx_runtime83.jsxs)(import_jsx_runtime83.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime83.jsx)(
        "div",
        {
          ref,
          className: editableClass(inline ? "evcert-text evcert-text--editing" : "evcert-field-text-input"),
          "data-placeholder": placeholderText || void 0,
          style: inline ? style : void 0,
          contentEditable: true,
          suppressContentEditableWarning: true,
          role: "textbox",
          ...listAria,
          "aria-multiline": "true",
          "aria-label": label,
          onInput: () => {
            emit();
            updateMenu();
          },
          onBlur: (event) => {
            setMenu(null);
            const next = event.relatedTarget;
            if (inline && onDone && !next?.closest(".components-popover, .evcert-element-toolbar")) {
              onDone();
            }
          },
          onKeyDown: (event) => {
            if (menuKey(event)) {
              event.stopPropagation();
              return;
            }
            if (inline && event.key === "Escape") {
              event.preventDefault();
              onDone?.();
              return;
            }
            if ((event.metaKey || event.ctrlKey) && (event.key === "b" || event.key === "i")) {
              event.preventDefault();
              mark(event.key);
            } else if (!event.metaKey && !event.ctrlKey && chipRef.current) {
              selectChip(null);
            }
            event.stopPropagation();
          },
          onCopy,
          onCut: (event) => onCopy(event, true),
          onPaste
        }
      ),
      chipPopover,
      menuPopover
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime83.jsxs)("div", { className: "evcert-field-text", children: [
    /* @__PURE__ */ (0, import_jsx_runtime83.jsx)("div", { className: "evcert-field-text-label", children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime83.jsxs)("div", { className: "evcert-field-text-toolbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime83.jsx)(import_components11.Button, { size: "small", onMouseDown: (e) => e.preventDefault(), onClick: () => {
        document.execCommand("bold");
        emit();
      }, label: (0, import_i18n16.__)("Bold", "evcert"), shortcut: "\u2318B", children: /* @__PURE__ */ (0, import_jsx_runtime83.jsx)("strong", { children: "B" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime83.jsx)(import_components11.Button, { size: "small", onMouseDown: (e) => e.preventDefault(), onClick: () => {
        document.execCommand("italic");
        emit();
      }, label: (0, import_i18n16.__)("Italic", "evcert"), shortcut: "\u2318I", children: /* @__PURE__ */ (0, import_jsx_runtime83.jsx)("em", { children: "I" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime83.jsx)(
        import_components11.Dropdown,
        {
          popoverProps: { placement: "bottom-start" },
          renderToggle: ({ isOpen, onToggle }) => /* @__PURE__ */ (0, import_jsx_runtime83.jsx)(import_components11.Button, { size: "small", variant: "secondary", onMouseDown: (e) => e.preventDefault(), onClick: onToggle, "aria-expanded": isOpen, children: (0, import_i18n16.__)("+ Field", "evcert") }),
          renderContent: ({ onClose }) => /* @__PURE__ */ (0, import_jsx_runtime83.jsx)(import_jsx_runtime83.Fragment, { children: [false, true].map((isText) => /* @__PURE__ */ (0, import_jsx_runtime83.jsx)(import_components11.MenuGroup, { label: isText ? (0, import_i18n16.__)("Translated texts", "evcert") : (0, import_i18n16.__)("Insert a field", "evcert"), children: Object.entries(info).filter(([, f]) => f.group === "text" === isText).map(([key, f]) => /* @__PURE__ */ (0, import_jsx_runtime83.jsx)(
            import_components11.MenuItem,
            {
              info: isText ? void 0 : fieldValue(key, void 0, sample, locale),
              onClick: () => {
                insertField(key);
                onClose();
              },
              children: f.label
            },
            key
          )) }, String(isText))) })
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime83.jsx)(
      "div",
      {
        ref,
        className: editableClass(inline ? "evcert-text evcert-text--editing" : "evcert-field-text-input"),
        "data-placeholder": placeholderText || void 0,
        style: inline ? style : void 0,
        contentEditable: true,
        suppressContentEditableWarning: true,
        role: "textbox",
        ...listAria,
        "aria-multiline": "true",
        "aria-label": label,
        onInput: () => {
          emit();
          updateMenu();
        },
        onBlur: (event) => {
          setMenu(null);
          const next = event.relatedTarget;
          if (inline && onDone && !next?.closest(".components-popover, .evcert-element-toolbar")) {
            onDone();
          }
        },
        onKeyDown: (event) => {
          if (menuKey(event)) {
            event.stopPropagation();
            return;
          }
          if (inline && event.key === "Escape") {
            event.preventDefault();
            onDone?.();
            return;
          }
          if ((event.metaKey || event.ctrlKey) && (event.key === "b" || event.key === "i")) {
            event.preventDefault();
            mark(event.key);
          } else if (!event.metaKey && !event.ctrlKey && chipRef.current) {
            selectChip(null);
          }
          event.stopPropagation();
        },
        onCopy,
        onCut: (event) => onCopy(event, true),
        onPaste
      }
    ),
    chipPopover,
    menuPopover
  ] });
}

// src/editor/ImageSource.tsx
var import_components12 = __toESM(require_components());
var import_element7 = __toESM(require_element());
var import_i18n18 = __toESM(require_i18n());

// src/editor/media.ts
var import_api_fetch = __toESM(require_api_fetch());
var import_i18n17 = __toESM(require_i18n());
var IMAGE_TYPES = "image/png,image/jpeg,image/gif";
function openMediaLibrary(onSelect, current) {
  if (!window.wp?.media) {
    return;
  }
  const frame = window.wp.media({
    title: (0, import_i18n17.__)("Select or upload an image", "evcert"),
    library: { type: ["image/png", "image/jpeg", "image/gif"] },
    button: { text: (0, import_i18n17.__)("Select", "evcert") },
    multiple: false
  });
  if (current) {
    frame.on("open", () => {
      const attachment = window.wp.media.attachment(current);
      attachment.fetch();
      frame.state().get("selection").add(attachment);
    });
  }
  frame.on("select", () => {
    const a = frame.state().get("selection").first().toJSON();
    onSelect({ src: a.url, attachment: a.id, alt: a.alt, width: a.width, height: a.height });
  });
  frame.open();
}
async function upload(file) {
  const body = new window.FormData();
  body.append("file", file, file.name);
  const media = await (0, import_api_fetch.default)({ path: "/wp/v2/media", method: "POST", body });
  return { src: media.source_url, attachment: media.id, alt: media.alt_text, width: media.media_details?.width, height: media.media_details?.height };
}
function isImageUrl(url) {
  try {
    return ["http:", "https:"].includes(new URL(url).protocol);
  } catch (e) {
    return false;
  }
}
function naturalSize(src) {
  return new Promise((resolve4, reject) => {
    const img = new window.Image();
    img.onload = () => resolve4({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = reject;
    img.src = src;
  });
}

// src/editor/ImageSource.tsx
var import_jsx_runtime84 = __toESM(require_jsx_runtime());
function useUpload(onPick, onError) {
  const input = (0, import_element7.useRef)(null);
  const [busy, setBusy] = (0, import_element7.useState)(false);
  const field = /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(
    "input",
    {
      ref: input,
      type: "file",
      accept: IMAGE_TYPES,
      hidden: true,
      onChange: async (event) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) {
          return;
        }
        setBusy(true);
        try {
          onPick(await upload(file));
        } catch (e) {
          onError?.(e?.message || (0, import_i18n18.__)("The upload failed.", "evcert"));
        }
        setBusy(false);
      }
    }
  );
  return { field, busy, open: () => input.current?.click() };
}
function UrlForm({ value = "", onSubmit }) {
  const [url, setUrl] = (0, import_element7.useState)(value);
  return /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(
    "form",
    {
      className: "evcert-url-form",
      onSubmit: (event) => {
        event.preventDefault();
        if (isImageUrl(url)) {
          onSubmit(url);
        }
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime84.jsxs)(import_components12.__experimentalHStack, { alignment: "bottom", children: [
        /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(import_components12.TextControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, type: "url", label: (0, import_i18n18.__)("URL", "evcert"), hideLabelFromVision: true, placeholder: (0, import_i18n18.__)("Paste or type URL", "evcert"), value: url, onChange: setUrl }),
        /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(import_components12.Button, { __next40pxDefaultSize: true, icon: keyboard_return_default, label: (0, import_i18n18.__)("Apply", "evcert"), type: "submit", disabled: !isImageUrl(url), accessibleWhenDisabled: true })
      ] })
    }
  );
}
function ImagePlaceholder({ attachment, onPick, onError }) {
  const { field, busy, open } = useUpload(onPick, onError);
  return /* @__PURE__ */ (0, import_jsx_runtime84.jsxs)(
    import_components12.Placeholder,
    {
      icon: image_default,
      label: (0, import_i18n18.__)("Image", "evcert"),
      instructions: (0, import_i18n18.__)("Upload a PNG, JPEG or GIF, pick one from your media library, or add one with a URL.", "evcert"),
      className: "evcert-image-placeholder",
      children: [
        field,
        /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(import_components12.Button, { __next40pxDefaultSize: true, variant: "primary", isBusy: busy, disabled: busy, onClick: open, children: (0, import_i18n18.__)("Upload", "evcert") }),
        /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(import_components12.Button, { __next40pxDefaultSize: true, variant: "secondary", onClick: () => openMediaLibrary(onPick, attachment), children: (0, import_i18n18.__)("Media Library", "evcert") }),
        /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(
          import_components12.Dropdown,
          {
            popoverProps: { placement: "bottom-start" },
            renderToggle: ({ isOpen, onToggle }) => /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(import_components12.Button, { __next40pxDefaultSize: true, variant: "tertiary", "aria-expanded": isOpen, onClick: onToggle, children: (0, import_i18n18.__)("Insert from URL", "evcert") }),
            renderContent: ({ onClose }) => /* @__PURE__ */ (0, import_jsx_runtime84.jsx)("div", { className: "evcert-url-popover", children: /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(UrlForm, { onSubmit: (src) => {
              onPick({ src });
              onClose();
            } }) })
          }
        )
      ]
    }
  );
}
function ReplaceImage({ src, attachment, onPick, onError, toggleProps }) {
  const { field, open } = useUpload(onPick, onError);
  return /* @__PURE__ */ (0, import_jsx_runtime84.jsxs)(import_jsx_runtime84.Fragment, { children: [
    field,
    /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(
      import_components12.Dropdown,
      {
        popoverProps: { placement: "bottom-start" },
        contentClassName: "evcert-replace-popover",
        renderToggle: ({ isOpen, onToggle }) => /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(import_components12.ToolbarButton, { ...toggleProps, "aria-expanded": isOpen, "aria-haspopup": "true", onClick: onToggle, children: src ? (0, import_i18n18.__)("Replace", "evcert") : (0, import_i18n18.__)("Add image", "evcert") }),
        renderContent: ({ onClose }) => /* @__PURE__ */ (0, import_jsx_runtime84.jsxs)(import_jsx_runtime84.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(import_components12.NavigableMenu, { children: /* @__PURE__ */ (0, import_jsx_runtime84.jsxs)(import_components12.MenuGroup, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(import_components12.MenuItem, { icon: media_default, onClick: () => {
              openMediaLibrary(onPick, attachment);
              onClose();
            }, children: (0, import_i18n18.__)("Open Media Library", "evcert") }),
            /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(import_components12.MenuItem, { icon: upload_default, onClick: () => {
              open();
              onClose();
            }, children: (0, import_i18n18.__)("Upload", "evcert") })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime84.jsxs)("div", { className: "evcert-replace-popover__url", children: [
            /* @__PURE__ */ (0, import_jsx_runtime84.jsx)("p", { className: "evcert-replace-popover__label", children: (0, import_i18n18.__)("Current media URL:", "evcert") }),
            /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(UrlForm, { value: src.startsWith("data:") ? "" : src, onSubmit: (url) => {
              onPick({ src: url });
              onClose();
            } })
          ] })
        ] })
      }
    )
  ] });
}

// src/editor/toolbar-place.ts
function toolbarTop(el, page, size, gap) {
  const above = el.top - gap - size.h;
  if (above >= page.top) {
    return Math.min(above, page.bottom - size.h);
  }
  return Math.min(Math.max(el.top, page.top) + gap, Math.max(page.top, page.bottom - size.h));
}
function toolbarLeft(el, page, size) {
  return Math.max(page.left, Math.min(el.left, page.right - size.w));
}
var TOOLBAR_SIZE = { w: 360, h: 50 };
var TOOLBAR_GAP = 12;
function toolbarAnchor(anchor) {
  return {
    contextElement: anchor,
    getBoundingClientRect: () => {
      const el = anchor.getBoundingClientRect();
      const svg = anchor.ownerSVGElement ?? anchor.closest("svg");
      const sheet = svg?.querySelector(".evcert-sheet")?.getBoundingClientRect() ?? el;
      const page = { left: sheet.left, top: sheet.top, right: sheet.right, bottom: sheet.bottom };
      return new DOMRect(toolbarLeft(el, page, TOOLBAR_SIZE), toolbarTop(el, page, TOOLBAR_SIZE, TOOLBAR_GAP), 0, 0);
    }
  };
}

// src/editor/group-name.ts
var same = (text2) => text2;
var layoutName = (arrange) => defaultName({ type: "group", arrange });
function isLayoutName(name, arrange, translate = same) {
  return !name || name === layoutName(arrange) || name === translate(layoutName(arrange));
}
function withLayout(el, arrange, translate = same) {
  return isLayoutName(el.name, el.arrange, translate) ? { arrange, name: void 0 } : { arrange };
}
function groupLabel(el, translate = same) {
  return translate(el.name || layoutName(el.arrange));
}
function unnameDefaults(elements, translate = same) {
  return elements.map((el) => {
    if (el.type !== "group") {
      return el;
    }
    const { name, ...rest } = el;
    const stock = isLayoutName(name, el.arrange, translate) || name === layoutName(void 0) || name === translate(layoutName(void 0));
    return { ...stock ? rest : el, children: el.children ? unnameDefaults(el.children, translate) : el.children };
  });
}

// src/editor/GroupPanel.tsx
var import_components13 = __toESM(require_components());
var import_element8 = __toESM(require_element());
var import_i18n19 = __toESM(require_i18n());

// src/editor/layout-roles.ts
var ALONG = ["start", "center", "end", "between"];
var ACROSS = ["start", "center", "end", "stretch"];
function layoutRoles(arrange) {
  switch (arrange) {
    case "row":
      return { justification: { key: "justify", values: ALONG }, alignment: { key: "align", values: ACROSS } };
    case "stack":
      return { justification: { key: "align", values: ACROSS }, alignment: { key: "justify", values: ALONG } };
    case "grid":
      return { justification: null, alignment: { key: "align", values: ACROSS } };
    default:
      return { justification: null, alignment: null };
  }
}
var BOTH = ["start", "center", "end"];
var keep = (value) => value && BOTH.includes(value) ? value : void 0;
function orientationPatch(el, to) {
  if (el.arrange === to) {
    return { arrange: to, justify: el.justify, align: el.align };
  }
  return { arrange: to, justify: keep(el.align), align: keep(el.justify) };
}

// src/editor/GroupPanel.tsx
var import_jsx_runtime85 = __toESM(require_jsx_runtime());
var VARIATIONS = [
  { arrange: void 0, label: (0, import_i18n19.__)("Group", "evcert"), icon: group_default },
  { arrange: "row", label: (0, import_i18n19.__)("Row", "evcert"), icon: row_default },
  { arrange: "stack", label: (0, import_i18n19.__)("Stack", "evcert"), icon: stack_default },
  { arrange: "grid", label: (0, import_i18n19.__)("Grid", "evcert"), icon: grid_default }
];
var HORIZONTAL2 = {
  start: { label: (0, import_i18n19.__)("Justify items left", "evcert"), icon: justify_left_default },
  center: { label: (0, import_i18n19.__)("Justify items center", "evcert"), icon: justify_center_default },
  end: { label: (0, import_i18n19.__)("Justify items right", "evcert"), icon: justify_right_default },
  between: { label: (0, import_i18n19.__)("Space between items", "evcert"), icon: justify_space_between_default },
  stretch: { label: (0, import_i18n19.__)("Stretch items", "evcert"), icon: justify_stretch_default }
};
var VERTICAL2 = {
  start: { label: (0, import_i18n19.__)("Align items top", "evcert"), icon: justify_top_default },
  center: { label: (0, import_i18n19.__)("Align items center", "evcert"), icon: justify_center_vertical_default },
  end: { label: (0, import_i18n19.__)("Align items bottom", "evcert"), icon: justify_bottom_default },
  between: { label: (0, import_i18n19.__)("Space between items", "evcert"), icon: justify_space_between_vertical_default },
  stretch: { label: (0, import_i18n19.__)("Stretch items", "evcert"), icon: justify_stretch_vertical_default }
};
function layoutOptions(arrange) {
  const roles = layoutRoles(arrange);
  const make = (role, icons) => role ? { key: role.key, options: role.values.map((value) => ({ value, ...icons[value] })) } : null;
  return { justification: make(roles.justification, HORIZONTAL2), alignment: make(roles.alignment, VERTICAL2) };
}
function GroupPanel({ el, onChange, children }) {
  const liveRef = (0, import_element8.useRef)({ el });
  liveRef.current = { el };
  const arrange = el.arrange;
  const flowed = !!arrange;
  const vertical = arrange === "stack";
  const set = (patch) => onChange(patch);
  const { justification, alignment } = layoutOptions(arrange);
  const toggle = (label, control, fallback = "start") => /* @__PURE__ */ (0, import_jsx_runtime85.jsx)(import_components13.__experimentalToolsPanelItem, { label, hasValue: () => !!liveRef.current.el[control.key] && liveRef.current.el[control.key] !== fallback, onDeselect: () => set({ [control.key]: void 0 }), isShownByDefault: true, children: /* @__PURE__ */ (0, import_jsx_runtime85.jsx)(import_components13.__experimentalToggleGroupControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, label, value: el[control.key] || fallback, onChange: (v) => set({ [control.key]: v === fallback ? void 0 : v }), children: control.options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime85.jsx)(import_components13.__experimentalToggleGroupControlOptionIcon, { value: o.value, icon: o.icon, label: o.label }, o.value)) }) });
  const orientation = arrange === "row" || arrange === "stack" ? /* @__PURE__ */ (0, import_jsx_runtime85.jsx)(import_components13.__experimentalToolsPanelItem, { label: (0, import_i18n19.__)("Orientation", "evcert"), hasValue: () => liveRef.current.el.arrange === "stack", onDeselect: () => set(orientationPatch(liveRef.current.el, "row")), isShownByDefault: true, children: /* @__PURE__ */ (0, import_jsx_runtime85.jsxs)(import_components13.__experimentalToggleGroupControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, label: (0, import_i18n19.__)("Orientation", "evcert"), value: arrange, onChange: (v) => set(orientationPatch(el, v)), children: [
    /* @__PURE__ */ (0, import_jsx_runtime85.jsx)(import_components13.__experimentalToggleGroupControlOptionIcon, { value: "row", icon: arrow_right_default, label: (0, import_i18n19.__)("Horizontal", "evcert") }),
    /* @__PURE__ */ (0, import_jsx_runtime85.jsx)(import_components13.__experimentalToggleGroupControlOptionIcon, { value: "stack", icon: arrow_down_default, label: (0, import_i18n19.__)("Vertical", "evcert") })
  ] }) }) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime85.jsxs)(import_components13.__experimentalToolsPanel, { dropdownMenuProps: PANEL_MENU, label: (0, import_i18n19.__)("Layout", "evcert"), resetAll: () => set({ arrange: void 0, justify: void 0, align: void 0, columns: void 0, clip: void 0 }), className: "evcert-group-panel", children: [
    (justification || orientation) && /* @__PURE__ */ (0, import_jsx_runtime85.jsxs)("div", { className: "evcert-layout-controls", children: [
      justification && toggle((0, import_i18n19.__)("Justification", "evcert"), justification),
      orientation
    ] }),
    arrange === "grid" && /* @__PURE__ */ (0, import_jsx_runtime85.jsx)(import_components13.__experimentalToolsPanelItem, { label: (0, import_i18n19.__)("Columns", "evcert"), hasValue: () => !!liveRef.current.el.columns && liveRef.current.el.columns !== 2, onDeselect: () => set({ columns: void 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime85.jsx)(import_components13.RangeControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, label: (0, import_i18n19.__)("Columns", "evcert"), min: 1, max: 12, value: el.columns ?? 2, onChange: (v) => set({ columns: v && v !== 2 ? v : void 0 }) }) }),
    alignment && toggle((0, import_i18n19.__)("Alignment", "evcert"), alignment),
    /* @__PURE__ */ (0, import_jsx_runtime85.jsx)(import_components13.__experimentalToolsPanelItem, { label: (0, import_i18n19.__)("Clip content", "evcert"), hasValue: () => !!liveRef.current.el.clip, onDeselect: () => set({ clip: void 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime85.jsx)(import_components13.CheckboxControl, { __nextHasNoMarginBottom: true, label: (0, import_i18n19.__)("Clip content", "evcert"), help: (0, import_i18n19.__)("Cut what goes out of the group\u2019s box.", "evcert"), checked: !!el.clip, onChange: (v) => set({ clip: v ? true : void 0 }) }) }),
    children
  ] });
}

// src/editor/Mover.tsx
var import_components14 = __toESM(require_components());
var import_i18n20 = __toESM(require_i18n());
var import_jsx_runtime86 = __toESM(require_jsx_runtime());
function Mover({ canUp = true, canDown = true, onOrder }) {
  return /* @__PURE__ */ (0, import_jsx_runtime86.jsx)(import_components14.ToolbarGroup, { className: "block-editor-block-mover", children: /* @__PURE__ */ (0, import_jsx_runtime86.jsxs)("div", { className: "block-editor-block-mover__move-button-container", children: [
    /* @__PURE__ */ (0, import_jsx_runtime86.jsx)(import_components14.ToolbarItem, { children: (props) => /* @__PURE__ */ (0, import_jsx_runtime86.jsx)(
      import_components14.Button,
      {
        __next40pxDefaultSize: true,
        ...props,
        className: "block-editor-block-mover-button is-up-button",
        icon: chevron_up_default,
        label: (0, import_i18n20.__)("Bring forward", "evcert"),
        disabled: !canUp,
        accessibleWhenDisabled: true,
        onClick: canUp ? () => onOrder("up") : void 0
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime86.jsx)(import_components14.ToolbarItem, { children: (props) => /* @__PURE__ */ (0, import_jsx_runtime86.jsx)(
      import_components14.Button,
      {
        __next40pxDefaultSize: true,
        ...props,
        className: "block-editor-block-mover-button is-down-button",
        icon: chevron_down_default,
        label: (0, import_i18n20.__)("Send backward", "evcert"),
        disabled: !canDown,
        accessibleWhenDisabled: true,
        onClick: canDown ? () => onOrder("down") : void 0
      }
    ) })
  ] }) });
}

// src/editor/BlockOptionsMenu.tsx
var import_components15 = __toESM(require_components());

// src/editor/features.ts
var gridEnabled = () => typeof window !== "undefined" && !!window.evcertEditor?.grid;

// src/editor/options-menu.ts
var import_i18n21 = __toESM(require_i18n());
function optionsMenu(input) {
  const { mac, count, oneGroup, canGroup, allLocked, hiddenAnywhere: hiddenAnywhere2, required } = input;
  const keys = display(mac);
  const one = count === 1;
  const out = [];
  out.push({
    entries: [
      { id: "copy", label: (0, import_i18n21.__)("Copy", "evcert"), shortcut: keys.primary("c") },
      { id: "cut", label: (0, import_i18n21.__)("Cut", "evcert"), shortcut: keys.primary("x"), disabled: required },
      { id: "duplicate", label: (0, import_i18n21.__)("Duplicate", "evcert"), shortcut: keys.primaryShift("d") },
      ...one ? [
        { id: "add-before", label: (0, import_i18n21.__)("Add before", "evcert"), shortcut: keys.primaryAlt("t") },
        { id: "add-after", label: (0, import_i18n21.__)("Add after", "evcert"), shortcut: keys.primaryAlt("y") }
      ] : []
    ]
  });
  if (count > 1) {
    out.push({
      label: (0, import_i18n21.__)("Align", "evcert"),
      entries: [
        { id: "align-left", label: (0, import_i18n21.__)("Align left", "evcert") },
        { id: "align-center", label: (0, import_i18n21.__)("Align center", "evcert") },
        { id: "align-right", label: (0, import_i18n21.__)("Align right", "evcert") },
        { id: "align-top", label: (0, import_i18n21.__)("Align top", "evcert") },
        { id: "align-middle", label: (0, import_i18n21.__)("Align middle", "evcert") },
        { id: "align-bottom", label: (0, import_i18n21.__)("Align bottom", "evcert") }
      ]
    });
  }
  const manage = [];
  if (one && oneGroup) {
    manage.push({ id: "ungroup", label: (0, import_i18n21.__)("Ungroup", "evcert"), shortcut: keys.primaryShift("g") });
  } else if (canGroup) {
    manage.push({ id: "group", label: (0, import_i18n21.__)("Group", "evcert"), shortcut: keys.primary("g") });
    if (!one) {
      manage.push(
        { id: "row", label: (0, import_i18n21.__)("Row", "evcert") },
        { id: "stack", label: (0, import_i18n21.__)("Stack", "evcert") },
        ...input.grid ? [{ id: "grid", label: (0, import_i18n21.__)("Grid", "evcert") }] : []
      );
    }
  }
  manage.push({ id: "lock", label: allLocked ? (0, import_i18n21.__)("Unlock", "evcert") : (0, import_i18n21.__)("Lock", "evcert") });
  if (one) {
    manage.push({ id: "rename", label: (0, import_i18n21.__)("Rename", "evcert"), shortcut: keys.primaryAlt("r") });
  }
  manage.push({ id: "visibility", label: hiddenAnywhere2 ? (0, import_i18n21.__)("Show", "evcert") : (0, import_i18n21.__)("Hide", "evcert"), shortcut: keys.primaryShift("h") });
  out.push({ entries: manage });
  out.push({
    entries: [
      {
        id: "delete",
        label: (0, import_i18n21.__)("Delete", "evcert"),
        shortcut: keys.access("z"),
        disabled: required,
        info: required ? one ? (0, import_i18n21.__)("Required: it can be moved, not deleted.", "evcert") : (0, import_i18n21.__)("Required: they can be moved, not deleted.", "evcert") : void 0
      }
    ]
  });
  return out;
}

// src/editor/BlockOptionsMenu.tsx
var import_jsx_runtime87 = __toESM(require_jsx_runtime());
var ALIGN_ICONS = {
  "align-left": alignEdge.left,
  "align-center": alignEdge.centerH,
  "align-right": alignEdge.right,
  "align-top": alignEdge.top,
  "align-middle": alignEdge.middleV,
  "align-bottom": alignEdge.bottom
};
var VARIATION_ICONS = { group: VARIATIONS[0].icon, row: VARIATIONS[1].icon, stack: VARIATIONS[2].icon, grid: VARIATIONS[3].icon };
function BlockOptionsMenu({ input, handlers, onClose, only }) {
  const sections = optionsMenu({ ...input, grid: gridEnabled() });
  const item = (entry) => /* @__PURE__ */ (0, import_jsx_runtime87.jsx)(
    import_components15.MenuItem,
    {
      icon: entry.id === "lock" ? input.allLocked ? unlock_default : lock_default : ALIGN_ICONS[entry.id] || (input.count > 1 ? VARIATION_ICONS[entry.id] : void 0),
      shortcut: entry.shortcut,
      disabled: entry.disabled,
      info: entry.info,
      className: only ? entry.id === "visibility" ? "evcert-layer-item evcert-layer-item--after" : "evcert-layer-item evcert-layer-item--before" : void 0,
      onClick: () => {
        handlers[entry.id]?.();
        onClose?.();
      },
      children: entry.label
    },
    entry.id
  );
  if (only) {
    return /* @__PURE__ */ (0, import_jsx_runtime87.jsx)(import_jsx_runtime87.Fragment, { children: sections.flatMap((section) => section.entries).filter((entry) => handlers[entry.id] && only.includes(entry.id)).map(item) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime87.jsx)(import_jsx_runtime87.Fragment, { children: sections.map((section) => {
    const entries = section.entries.filter((entry) => handlers[entry.id]);
    return entries.length ? /* @__PURE__ */ (0, import_jsx_runtime87.jsx)(import_components15.MenuGroup, { label: section.label, children: entries.map(item) }, section.label || entries[0].id) : null;
  }) });
}

// src/editor/BlockStateButtons.tsx
var import_components16 = __toESM(require_components());
var import_element9 = __toESM(require_element());
var import_i18n22 = __toESM(require_i18n());
var import_jsx_runtime88 = __toESM(require_jsx_runtime());
function BlockStateButtons({ selectionKey, hidden, locked, withLock = true, onHide, onLock }) {
  const [seenState, setSeen] = (0, import_element9.useState)({ key: selectionKey, hidden: false, locked: false });
  const current = seenState.key === selectionKey ? seenState : { key: selectionKey, hidden: false, locked: false };
  if (hidden && !current.hidden || locked && !current.locked) {
    setSeen({ key: selectionKey, hidden: current.hidden || hidden, locked: current.locked || locked });
  }
  const showHidden = hidden || current.hidden;
  const showLock = withLock && (locked || current.locked);
  return /* @__PURE__ */ (0, import_jsx_runtime88.jsxs)(import_jsx_runtime88.Fragment, { children: [
    showHidden && /* @__PURE__ */ (0, import_jsx_runtime88.jsx)(import_components16.ToolbarGroup, { className: "block-editor-block-visibility-toolbar", children: /* @__PURE__ */ (0, import_jsx_runtime88.jsx)(import_components16.ToolbarButton, { icon: hidden ? unseen_default : seen_default, label: hidden ? (0, import_i18n22.__)("Hidden", "evcert") : (0, import_i18n22.__)("Visible", "evcert"), onClick: onHide }) }),
    showLock && /* @__PURE__ */ (0, import_jsx_runtime88.jsx)(import_components16.ToolbarGroup, { className: "block-editor-block-lock-toolbar", children: /* @__PURE__ */ (0, import_jsx_runtime88.jsx)(import_components16.ToolbarButton, { icon: locked ? lock_default : unlock_default, label: locked ? (0, import_i18n22.__)("Unlock", "evcert") : (0, import_i18n22.__)("Lock", "evcert"), onClick: onLock, "aria-haspopup": "dialog" }) })
  ] });
}

// src/editor/ContentPositionControl.tsx
var import_components17 = __toESM(require_components());
var import_i18n23 = __toESM(require_i18n());

// src/editor/text-box.ts
var round25 = (n) => Math.round(n * 100) / 100;
function heightMode2(stored) {
  const v = stored.layout?.v;
  if (v) {
    return /^100(\.0+)?%$/.test(String(v.size ?? "").trim()) ? "fill" : v.size === void 0 ? "auto" : "fixed";
  }
  return stored.h === void 0 ? "auto" : "fixed";
}
function heightPatch(stored, b, page, mode) {
  if (!stored.layout && mode !== "fill") {
    return mode === "auto" ? { h: void 0 } : { h: round25(b.h) };
  }
  const layout = stored.layout || layoutFrom({ h: { mode: "start" }, v: { mode: "start" }, ref: "page" }, b, page);
  if (mode === "fill") {
    return { layout: { ...layout, v: { mode: layout.v.mode, start: "0px", size: "100%" } } };
  }
  const next = layoutFrom(layout, b, page);
  if (mode === "auto") {
    delete next.v.size;
  }
  return { layout: next };
}
function textResize(handle, origin, next, mode) {
  if (mode !== "auto") {
    return { box: next, mode };
  }
  if (handle === "n" || handle === "s") {
    return { box: next, mode: "fixed" };
  }
  return { box: { x: next.x, y: origin.y, w: next.w, h: origin.h }, mode: "auto" };
}
function hasContentPosition(stored) {
  return stored.type === "text" && heightMode2(stored) !== "auto";
}
function contentPosition(el, fallback) {
  return `${el.verticalAlign === "center" || el.verticalAlign === "bottom" ? el.verticalAlign : "top"} ${el.align === "left" || el.align === "center" || el.align === "right" ? el.align : fallback}`;
}
function contentPatch(value, fallback) {
  const [row, column] = value.split(" ");
  const align = column === "left" || column === "right" || column === "center" ? column : fallback;
  return { align, verticalAlign: row === "center" || row === "bottom" ? row : void 0 };
}

// src/editor/ContentPositionControl.tsx
var import_jsx_runtime89 = __toESM(require_jsx_runtime());
function ContentPositionControl({ el, onPatch }) {
  const value = contentPosition(el, TEXT_ALIGN);
  return /* @__PURE__ */ (0, import_jsx_runtime89.jsx)(
    import_components17.Dropdown,
    {
      popoverProps: { placement: "bottom-start" },
      renderToggle: ({ isOpen, onToggle }) => /* @__PURE__ */ (0, import_jsx_runtime89.jsx)(
        import_components17.ToolbarButton,
        {
          icon: /* @__PURE__ */ (0, import_jsx_runtime89.jsx)(import_components17.AlignmentMatrixControl.Icon, { value }),
          label: (0, import_i18n23.__)("Change content position", "evcert"),
          "aria-expanded": isOpen,
          onClick: onToggle
        }
      ),
      renderContent: () => /* @__PURE__ */ (0, import_jsx_runtime89.jsx)("div", { className: "evcert-content-position-popover", children: /* @__PURE__ */ (0, import_jsx_runtime89.jsx)(import_components17.AlignmentMatrixControl, { label: (0, import_i18n23.__)("Content position", "evcert"), width: 80, value, onChange: (next) => onPatch(contentPatch(next, TEXT_ALIGN)) }) })
    }
  );
}

// src/editor/transform.ts
function kindOf(el) {
  return el.type === "text" && el.slot === "date-of-emission" ? "date-of-emission" : el.type;
}
var TARGETS = {
  svg: ["signature"],
  signature: ["svg"],
  text: ["date-of-emission"],
  "date-of-emission": ["text"]
};
function transformsOf(el) {
  return TARGETS[kindOf(el)] || [];
}
var STOCK = { svg: "SVG", signature: "Signature", text: "Text", "date-of-emission": "Date of emission" };
var named = (el, to) => !el.name || Object.values(STOCK).includes(el.name) ? STOCK[to] : el.name;
function transformPatch(el, to) {
  if (!transformsOf(el).includes(to)) {
    return null;
  }
  switch (to) {
    case "signature":
      return { type: "signature", name: named(el, to), title: void 0, paths: void 0, vx: void 0, vy: void 0, vw: void 0, vh: void 0 };
    case "svg":
      return { type: "svg", name: named(el, to), lock: el.w && el.h ? el.w / el.h : 1, ...emptiedElement() };
    case "date-of-emission":
      return { slot: "date-of-emission", name: named(el, to), text: void 0, runs: void 0, variants: void 0 };
    default:
      return { slot: void 0, name: named(el, to), runs: datedRuns(el, el.runs || []) };
  }
}

// src/editor/ElementToolbar.tsx
var import_jsx_runtime90 = __toESM(require_jsx_runtime());
var TARGET_LABELS = {
  svg: () => (0, import_i18n24.__)("SVG", "evcert"),
  signature: () => (0, import_i18n24.__)("Signature", "evcert"),
  text: () => (0, import_i18n24.__)("Text", "evcert"),
  "date-of-emission": () => (0, import_i18n24.__)("Date of emission", "evcert")
};
function ElementToolbar({ anchor, el, required, onSelectParent, parent, onOrder, canUp = true, canDown = true, onToggle, onLock, onDuplicate, onAddBefore, onAddAfter, onRename, isHidden, stored, onCopy, onCut, onGroup, onUngroup, onRemove, editing, marks, onBold, onItalic, onInsertField, onToggleEdit, onAlign, onPatch, parentLayout, onImage, onEditDrawing }) {
  const info = fields();
  if (!anchor) {
    return null;
  }
  return /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(
    import_components18.Popover,
    {
      anchor: toolbarAnchor(anchor),
      variant: "unstyled",
      animate: false,
      focusOnMount: false,
      placement: "bottom-start",
      resize: false,
      flip: false,
      shift: true,
      offset: 0,
      className: "evcert-element-toolbar-popover",
      children: /* @__PURE__ */ (0, import_jsx_runtime90.jsxs)("div", { className: "evcert-toolbar-row", children: [
        parent && /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.Toolbar, { label: (0, import_i18n24.__)("Parent block tools", "evcert"), className: "evcert-parent-toolbar", children: /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.ToolbarButton, { icon: parent.icon, label: (0, import_i18n24.sprintf)(
          /* translators: %s: the name of the block the selected one is in. */
          (0, import_i18n24.__)("Select parent block: %s", "evcert"),
          parent.label
        ), onClick: parent.onSelect }) }),
        /* @__PURE__ */ (0, import_jsx_runtime90.jsxs)(import_components18.Toolbar, { label: (0, import_i18n24.__)("Block tools", "evcert"), className: "evcert-element-toolbar", children: [
          /* @__PURE__ */ (0, import_jsx_runtime90.jsxs)(import_components18.ToolbarGroup, { className: "block-editor-block-toolbar__block-controls", children: [
            (() => {
              const targets = onPatch ? transformsOf(el) : [];
              if (!targets.length) {
                return /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.ToolbarButton, { icon: elementIcon(el.type, el.slot, el.arrange), label: el.type === "group" ? groupLabel(el, stockName) : stockName(el.name || "") || el.type, onClick: onSelectParent });
              }
              return /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(
                import_components18.ToolbarDropdownMenu,
                {
                  icon: elementIcon(el.type, el.slot, el.arrange),
                  label: (0, import_i18n24.__)("Change block type or style", "evcert"),
                  popoverProps: { placement: "bottom-start" },
                  children: ({ onClose }) => /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.MenuGroup, { label: (0, import_i18n24.__)("Transform to", "evcert"), children: targets.map((to) => /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(
                    import_components18.MenuItem,
                    {
                      icon: elementIcon(to === "date-of-emission" ? "text" : to, to === "date-of-emission" ? to : void 0),
                      onClick: () => {
                        const patch = transformPatch(el, to);
                        if (patch && onPatch) {
                          onPatch(patch);
                        }
                        onClose();
                      },
                      children: TARGET_LABELS[to]()
                    },
                    to
                  )) })
                }
              );
            })(),
            /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(BlockStateButtons, { selectionKey: el.id, hidden: !!(isHidden ?? el.hidden), locked: isLocked(el), onHide: () => onToggle("hidden"), onLock }),
            !editing && !isMoveLocked(el) && /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(Mover, { canUp, canDown, onOrder })
          ] }),
          el.type === "text" && /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.ToolbarGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(
            import_components18.ToolbarButton,
            {
              icon: pencil_default,
              isPressed: !!editing,
              label: (0, import_i18n24.__)("Edit text", "evcert"),
              shortcut: "\u21B5",
              onMouseDown: (e) => e.preventDefault(),
              onClick: onToggleEdit
            }
          ) }),
          el.type === "text" && editing && el.slot !== "date-of-emission" && /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.ToolbarGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(
            import_components18.ToolbarDropdownMenu,
            {
              icon: plus_default,
              label: (0, import_i18n24.__)("Insert a field", "evcert"),
              popoverProps: { placement: "bottom-start", flip: true, shift: true, resize: true, className: "evcert-field-menu" },
              controls: [false, true].map((isText) => Object.entries(info).filter(([, f]) => f.group === "text" === isText).map(([key, f]) => ({ title: f.label, onClick: () => onInsertField?.(key) })))
            }
          ) }),
          (() => {
            const target = el.type === "group" && el.arrange && onPatch ? { arrange: el.arrange, justify: el.justify, align: el.align, patch: onPatch } : parentLayout ? { arrange: parentLayout.arrange, justify: parentLayout.justify, align: parentLayout.align, patch: parentLayout.onPatch } : null;
            if (!target) {
              return null;
            }
            return /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.ToolbarGroup, { children: [["justification", (0, import_i18n24.__)("Change items justification", "evcert")], ["alignment", (0, import_i18n24.__)("Change vertical alignment", "evcert")]].map(([role, label]) => {
              const control = layoutOptions(target.arrange)[role];
              if (!control) {
                return null;
              }
              const { key, options } = control;
              const value = target[key] || "start";
              return /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(
                import_components18.ToolbarDropdownMenu,
                {
                  icon: (options.find((o) => o.value === value) || options[0]).icon,
                  label,
                  popoverProps: { placement: "bottom-start", className: "evcert-menu-fill" },
                  controls: options.map((o) => ({ title: o.label, icon: o.icon, isActive: o.value === value, onClick: () => target.patch({ [key]: o.value === "start" ? void 0 : o.value }) }))
                },
                role
              );
            }) });
          })(),
          el.type === "image" && el.slot !== "logo" && onImage && /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.ToolbarGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.ToolbarItem, { children: (toggleProps) => /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(ReplaceImage, { src: el.src, attachment: el.attachment, onPick: onImage, toggleProps }) }) }),
          el.type === "svg" && onEditDrawing && /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.ToolbarGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.ToolbarButton, { onClick: onEditDrawing, label: (0, import_i18n24.__)("Edit SVG", "evcert"), showTooltip: true, children: (0, import_i18n24.__)("Edit", "evcert") }) }),
          el.type === "text" && onAlign && /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.ToolbarGroup, { children: onPatch && hasContentPosition(stored || el) ? /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(ContentPositionControl, { el, onPatch }) : /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(TextAlignControl, { value: el.align, onChange: onAlign }) }),
          editing && /* @__PURE__ */ (0, import_jsx_runtime90.jsxs)(import_components18.ToolbarGroup, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.ToolbarButton, { icon: format_bold_default, isPressed: !!marks?.b, label: (0, import_i18n24.__)("Bold", "evcert"), shortcut: "\u2318B", onMouseDown: (e) => e.preventDefault(), onClick: onBold }),
            /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.ToolbarButton, { icon: format_italic_default, isPressed: !!marks?.i, label: (0, import_i18n24.__)("Italic", "evcert"), shortcut: "\u2318I", onMouseDown: (e) => e.preventDefault(), onClick: onItalic })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.ToolbarGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.ToolbarItem, { children: (toggleProps) => /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(import_components18.DropdownMenu, { icon: more_vertical_default, label: (0, import_i18n24.__)("Options", "evcert"), popoverProps: { placement: "bottom-start" }, toggleProps, children: ({ onClose }) => /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(
            BlockOptionsMenu,
            {
              onClose,
              input: { mac: isMac(navigator.platform), count: 1, oneGroup: el.type === "group", canGroup: !!(onGroup || onUngroup), allLocked: isLocked(el), hiddenAnywhere: !!(isHidden ?? el.hidden), required },
              handlers: {
                copy: onCopy,
                cut: onCut,
                duplicate: onDuplicate,
                "add-before": onAddBefore,
                "add-after": onAddAfter,
                group: onGroup,
                ungroup: onUngroup,
                lock: onLock,
                rename: onRename,
                visibility: () => onToggle("hidden"),
                delete: onRemove
              }
            }
          ) }) }) })
        ] })
      ] })
    }
  );
}

// src/editor/LockModal.tsx
var import_components19 = __toESM(require_components());
var import_element10 = __toESM(require_element());
var import_i18n25 = __toESM(require_i18n());
var import_jsx_runtime91 = __toESM(require_jsx_runtime());
function LockModal({ name, initial, hasGroup, onApply, onClose }) {
  const [lock2, setLock2] = (0, import_element10.useState)(initial);
  const [deep, setDeep] = (0, import_element10.useState)(false);
  const all = lock2.move && lock2.remove;
  const mixed = (lock2.move || lock2.remove) && !all;
  const dirty = lock2.move !== initial.move || lock2.remove !== initial.remove || hasGroup && deep;
  return /* @__PURE__ */ (0, import_jsx_runtime91.jsx)(import_components19.Modal, { title: (0, import_i18n25.sprintf)(
    /* translators: %s: the name of the block. */
    (0, import_i18n25.__)("Lock %s", "evcert"),
    name
  ), onRequestClose: onClose, size: "small", overlayClassName: "block-editor-block-lock-modal", children: /* @__PURE__ */ (0, import_jsx_runtime91.jsxs)(
    "form",
    {
      onSubmit: (event) => {
        event.preventDefault();
        if (dirty) {
          onApply(lock2, deep);
        }
        onClose();
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime91.jsxs)("fieldset", { className: "block-editor-block-lock-modal__options", children: [
          /* @__PURE__ */ (0, import_jsx_runtime91.jsx)("legend", { children: (0, import_i18n25.__)("Select the features you want to lock", "evcert") }),
          /* @__PURE__ */ (0, import_jsx_runtime91.jsx)("ul", { role: "list", className: "block-editor-block-lock-modal__checklist", children: /* @__PURE__ */ (0, import_jsx_runtime91.jsxs)("li", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime91.jsx)(import_components19.CheckboxControl, { __nextHasNoMarginBottom: true, className: "block-editor-block-lock-modal__options-all", label: (0, import_i18n25.__)("Lock all", "evcert"), checked: all, indeterminate: mixed, onChange: (on) => setLock2({ move: on, remove: on }) }),
            /* @__PURE__ */ (0, import_jsx_runtime91.jsxs)("ul", { role: "list", className: "block-editor-block-lock-modal__checklist", children: [
              /* @__PURE__ */ (0, import_jsx_runtime91.jsxs)("li", { className: "block-editor-block-lock-modal__checklist-item", children: [
                /* @__PURE__ */ (0, import_jsx_runtime91.jsx)(import_components19.CheckboxControl, { __nextHasNoMarginBottom: true, label: (0, import_i18n25.__)("Lock movement", "evcert"), checked: lock2.move, onChange: (move) => setLock2({ ...lock2, move }) }),
                /* @__PURE__ */ (0, import_jsx_runtime91.jsx)(import_components19.Icon, { className: "block-editor-block-lock-modal__lock-icon", icon: lock2.move ? lock_default : unlock_default })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime91.jsxs)("li", { className: "block-editor-block-lock-modal__checklist-item", children: [
                /* @__PURE__ */ (0, import_jsx_runtime91.jsx)(import_components19.CheckboxControl, { __nextHasNoMarginBottom: true, label: (0, import_i18n25.__)("Lock removal", "evcert"), checked: lock2.remove, onChange: (remove) => setLock2({ ...lock2, remove }) }),
                /* @__PURE__ */ (0, import_jsx_runtime91.jsx)(import_components19.Icon, { className: "block-editor-block-lock-modal__lock-icon", icon: lock2.remove ? lock_default : unlock_default })
              ] })
            ] })
          ] }) }),
          hasGroup && /* @__PURE__ */ (0, import_jsx_runtime91.jsx)(import_components19.ToggleControl, { __nextHasNoMarginBottom: true, className: "block-editor-block-lock-modal__template-lock", label: (0, import_i18n25.__)("Apply to all blocks inside", "evcert"), checked: deep, onChange: () => setDeep(!deep) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime91.jsxs)(import_components19.Flex, { className: "block-editor-block-lock-modal__actions", justify: "flex-end", expanded: false, children: [
          /* @__PURE__ */ (0, import_jsx_runtime91.jsx)(import_components19.FlexItem, { children: /* @__PURE__ */ (0, import_jsx_runtime91.jsx)(import_components19.Button, { variant: "tertiary", onClick: onClose, __next40pxDefaultSize: true, children: (0, import_i18n25.__)("Cancel", "evcert") }) }),
          /* @__PURE__ */ (0, import_jsx_runtime91.jsx)(import_components19.FlexItem, { children: /* @__PURE__ */ (0, import_jsx_runtime91.jsx)(import_components19.Button, { variant: "primary", type: "submit", accessibleWhenDisabled: true, disabled: !dirty, __next40pxDefaultSize: true, children: (0, import_i18n25.__)("Apply", "evcert") }) })
        ] })
      ]
    }
  ) });
}

// src/editor/Inserter.tsx
var import_components20 = __toESM(require_components());
var import_element11 = __toESM(require_element());
var import_i18n26 = __toESM(require_i18n());
var import_jsx_runtime92 = __toESM(require_jsx_runtime());
function Inserter({ onInsert, onClose }) {
  const [search, setSearch] = (0, import_element11.useState)("");
  const items = insertItems();
  const term = search.trim().toLowerCase();
  const shown3 = term ? items.filter((i) => `${i.title} ${i.keywords}`.toLowerCase().includes(term)) : items;
  return /* @__PURE__ */ (0, import_jsx_runtime92.jsxs)("div", { className: "evcert-inserter", children: [
    /* @__PURE__ */ (0, import_jsx_runtime92.jsxs)("div", { className: "evcert-inserter__header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime92.jsx)("strong", { children: (0, import_i18n26.__)("Blocks", "evcert") }),
      /* @__PURE__ */ (0, import_jsx_runtime92.jsx)(import_components20.Button, { size: "compact", icon: close_small_default, label: (0, import_i18n26.__)("Close", "evcert"), onClick: onClose })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime92.jsx)("div", { className: "evcert-inserter__search", children: /* @__PURE__ */ (0, import_jsx_runtime92.jsx)(import_components20.SearchControl, { __nextHasNoMarginBottom: true, label: (0, import_i18n26.__)("Search", "evcert"), placeholder: (0, import_i18n26.__)("Search", "evcert"), value: search, onChange: setSearch }) }),
    /* @__PURE__ */ (0, import_jsx_runtime92.jsxs)("div", { className: "evcert-inserter__list", role: "listbox", "aria-label": (0, import_i18n26.__)("Blocks", "evcert"), children: [
      shown3.map((item) => /* @__PURE__ */ (0, import_jsx_runtime92.jsxs)(import_components20.Button, { className: "evcert-inserter__item", onClick: () => onInsert(item.type), children: [
        /* @__PURE__ */ (0, import_jsx_runtime92.jsx)("span", { className: "evcert-inserter__item-icon", children: /* @__PURE__ */ (0, import_jsx_runtime92.jsx)(icon_default, { icon: elementIcon(item.type) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime92.jsx)("span", { className: "evcert-inserter__item-title", children: item.title })
      ] }, item.type)),
      !shown3.length && /* @__PURE__ */ (0, import_jsx_runtime92.jsx)("p", { className: "evcert-inserter__empty", children: (0, import_i18n26.__)("No results found.", "evcert") })
    ] })
  ] });
}

// src/editor/ImportModal.tsx
var import_components21 = __toESM(require_components());
var import_element12 = __toESM(require_element());
var import_i18n27 = __toESM(require_i18n());

// src/editor/fonts.ts
var DEFAULT_FONT = "Serif";
var CSS_NAMES = { "Sans-serif": "CertSans", Serif: "CertSerif" };
var SHIPPED = [
  { value: "Sans-serif", label: "Sans-serif", pdf: true, fallback: "Sans-serif", weights: [400, 600] },
  { value: "Serif", label: "Serif", pdf: true, fallback: "Serif", weights: [400] }
];
var looksSerif = (font) => /serif|lora|georgia|times|garamond/i.test(font) && !/sans/i.test(font);
function fontFamilies() {
  const given = typeof window !== "undefined" ? window.evcertEditor?.families : void 0;
  return given && given.length ? given : SHIPPED;
}
function fallbackOf(font) {
  const own = fontFamilies().find((f) => f.value === font);
  if (own) {
    return own.fallback;
  }
  return looksSerif(font) ? "Serif" : "Sans-serif";
}
function fontLabel(font) {
  return fontFamilies().find((f) => f.value === font)?.label ?? SHIPPED.find((f) => f.value === font)?.label ?? font;
}
function fontStack(font) {
  const name = font || DEFAULT_FONT;
  const css = CSS_NAMES[name] ?? name;
  const stand = CSS_NAMES[fallbackOf(name)] ?? fallbackOf(name);
  return css === stand ? `'${css}'` : `'${css}', '${stand}'`;
}
function weightFor(font, weight) {
  const use = fontFamilies().find((f) => f.value === (font || DEFAULT_FONT)) ? font || DEFAULT_FONT : fallbackOf(font || DEFAULT_FONT);
  const have = fontFamilies().find((f) => f.value === use)?.weights ?? [];
  if (!have.length || have.includes(weight)) {
    return weight;
  }
  const sorted2 = [...have].sort((x, y) => x - y);
  const lighter = sorted2.filter((w) => w < weight).reverse();
  const heavier = sorted2.filter((w) => w > weight);
  if (weight >= 400 && weight <= 500) {
    return [...heavier.filter((w) => w <= 500), ...lighter, ...heavier.filter((w) => w > 500)][0];
  }
  return (weight < 400 ? [...lighter, ...heavier] : [...heavier, ...lighter])[0];
}

// templates/fields.json
var fields_default = [
  "name",
  "event",
  "community",
  "speakers",
  "event_time",
  "event_link",
  "issued_on",
  "location",
  "event_date",
  "issued_date",
  "hours",
  "role",
  "details",
  "signer_name",
  "signer_role",
  "code",
  "verify_url",
  "document",
  "day",
  "table",
  "sessions",
  "declaration_statement",
  "activities",
  "declaration_title",
  "declaration_note",
  "band_text",
  "took_part_text",
  "hours_label",
  "date_label",
  "time_label",
  "venue_label",
  "speakers_label",
  "title_text",
  "title_plain",
  "intro_text",
  "issued_label",
  "place_date_label",
  "verify_hint"
];

// src/editor/fieldKeys.ts
var FIELD_KEYS = fields_default;

// src/editor/dialect.ts
var DATE_OF_EMISSION = "date-of-emission";
var SHAPES = ["text", "rect", "ellipse", "path", "line", "image", "svg", "group", "signature"];
var BLOCK_NAMES = {
  ...Object.fromEntries(SHAPES.map((type) => [type, `evcert/certificate-${type}`])),
  qr: "evcert/certificate-qr",
  verification: "evcert/certificate-verification",
  // The paths of an SVG are inner blocks of the plugin as well (`certificate-path`), not the draw block.
  "svg-path": "evcert/certificate-path",
  // A text that is the date of emission is a block of its own (the package writes `type:slot` as that block, with no slot).
  [`text:${DATE_OF_EMISSION}`]: `evcert/certificate-${DATE_OF_EMISSION}`
};
var FALLBACK2 = "evcert/certificate-element";
var BLOCK_OPTIONS = {
  fields: FIELD_KEYS,
  // The families the page has (a getter: the list is the page's, which is there after this module is loaded): a `fontFamily` that is the slug of one of them is its name.
  get fonts() {
    return fontFamilies().map((family) => family.value);
  },
  // The font a text has when it names none: not written to the file (docs/decisions/0077).
  defaultFont: DEFAULT_FONT,
  blocks: BLOCK_NAMES,
  fallback: FALLBACK2,
  paths: "inner",
  names: { signature: "Signature", "image:logo": "Logo", [`text:${DATE_OF_EMISSION}`]: "Date of emission" }
};
function colorRefs(value, file) {
  if (Array.isArray(value)) {
    return value.map((item) => colorRefs(item, file));
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, colorRefs(item, file)]));
  }
  if (typeof value !== "string") {
    return value;
  }
  if (file) {
    const m2 = /^\$([A-Za-z][A-Za-z0-9-]*)$/.exec(value);
    return m2 ? `var:preset|color|${m2[1]}` : value;
  }
  const m = /^var:preset\|color\|(?:element\|)?([A-Za-z][A-Za-z0-9-]*)$/.exec(value);
  return m ? `$${m[1]}` : value;
}
function colorsToFile(design) {
  const colors = design.colors || {};
  const elements = Object.entries(colors).map(([slug2, c]) => ({ slug: slug2, color: c.dark ? `light-dark(${c.light || ""},${c.dark})` : c.light || "", ...c.name ? { name: c.name } : {} }));
  const file = {};
  if (Array.isArray(design.palette) && (design.palette.length || elements.length)) {
    file.palette = design.palette.map((s) => ({ ...s.slug ? { slug: s.slug } : {}, ...s.color ? { color: s.color } : {}, ...s.name ? { name: s.name } : {} }));
  }
  if (elements.length) {
    file.elements = elements;
  }
  const hasColors = Object.keys(file).length > 0;
  const out = {};
  for (const [key, value] of Object.entries(design)) {
    if (key === "colors" || key === "palette") {
      continue;
    }
    out[key] = value;
    if (key === "page" && hasColors) {
      out.color = file;
    }
  }
  const page = out.page;
  if (page && page.backgroundColor === "var:preset|color|background" && !("background" in colors)) {
    const { backgroundColor: _default, ...rest } = page;
    out.page = rest;
  }
  return hasColors && !("color" in out) ? { ...out, color: file } : out;
}
function lightDark(value) {
  const text2 = value.trim();
  const m = /^light-dark\((.*)\)$/s.exec(text2);
  if (!m) {
    return [colorRefs(text2, false), ""];
  }
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < m[1].length; i++) {
    const c = m[1][i];
    depth += c === "(" ? 1 : c === ")" ? -1 : 0;
    if (c === "," && depth === 0) {
      parts.push(m[1].slice(start, i));
      start = i + 1;
    }
  }
  parts.push(m[1].slice(start));
  return [colorRefs((parts[0] || "").trim(), false), colorRefs((parts[1] || "").trim(), false)];
}
function colorsFromFile(design) {
  const file = design.color;
  if (!file || typeof file !== "object") {
    return { ...design, colors: {}, palette: [] };
  }
  const colors = {};
  for (const entry of file.elements || []) {
    if (typeof entry?.slug === "string") {
      const [light, dark] = lightDark(entry.color || "");
      colors[entry.slug] = { name: entry.name || "", light, ...dark || entry.dark ? { dark: dark || entry.dark } : {} };
    }
  }
  const out = {};
  for (const [key, value] of Object.entries(design)) {
    if (key === "color") {
      out.colors = colors;
      if (Array.isArray(file.palette)) {
        out.palette = file.palette;
      }
      continue;
    }
    out[key] = value;
  }
  return out;
}
function elementsToFile(elements) {
  return colorRefs(elements, true);
}
function elementsFromFile(elements) {
  return colorRefs(elements, false);
}
function toFile(design) {
  return colorsToFile(colorRefs(design, true));
}
function fromFile(design) {
  return colorsFromFile(colorRefs(design, false));
}

// src/editor/ImportModal.tsx
var import_jsx_runtime93 = __toESM(require_jsx_runtime());
async function readDesign2(file) {
  const text2 = await file.text();
  const parsed = isMarkup(text2) ? fromFile(fromMarkup(text2, BLOCK_OPTIONS)) : null;
  if (!parsed || !Array.isArray(parsed.elements) || !parsed.page) {
    throw new Error("format");
  }
  return { design: parsed };
}
function ImportModal({ onImport, onClose }) {
  const [file, setFile] = (0, import_element12.useState)(null);
  const [imported, setImported] = (0, import_element12.useState)(null);
  const [error, setError] = (0, import_element12.useState)("");
  const choose = async (picked) => {
    if (!picked) {
      return;
    }
    setFile(picked);
    setImported(null);
    setError("");
    try {
      setImported(await readDesign2(picked));
    } catch (e) {
      setError((0, import_i18n27.__)("This file is not a certificate design.", "evcert"));
    }
  };
  const page = imported ? fromStored(imported.design).page : void 0;
  const count = imported?.design.elements.length || 0;
  return /* @__PURE__ */ (0, import_jsx_runtime93.jsxs)(import_components21.Modal, { title: (0, import_i18n27.__)("Import design", "evcert"), onRequestClose: onClose, className: "evcert-import-modal", children: [
    /* @__PURE__ */ (0, import_jsx_runtime93.jsx)("p", { children: (0, import_i18n27.__)("Choose a design file (.html), like one exported from this editor. It replaces the whole current design: blocks, colors and page. Nothing is saved until you click Save.", "evcert") }),
    /* @__PURE__ */ (0, import_jsx_runtime93.jsxs)("div", { className: "evcert-import-modal__drop", children: [
      /* @__PURE__ */ (0, import_jsx_runtime93.jsx)(import_components21.DropZone, { onFilesDrop: (files) => choose(files[0]), label: (0, import_i18n27.__)("Drop the design file here", "evcert") }),
      /* @__PURE__ */ (0, import_jsx_runtime93.jsx)(import_components21.FormFileUpload, { accept: "text/html,.html", onChange: (event) => {
        choose(event.currentTarget.files?.[0]);
        event.currentTarget.value = "";
      }, render: ({ openFileDialog }) => /* @__PURE__ */ (0, import_jsx_runtime93.jsx)(import_components21.Button, { variant: "secondary", __next40pxDefaultSize: true, icon: upload_default, onClick: openFileDialog, children: file ? (0, import_i18n27.__)("Choose another file", "evcert") : (0, import_i18n27.__)("Choose file", "evcert") }) }),
      /* @__PURE__ */ (0, import_jsx_runtime93.jsx)("span", { className: "evcert-meta", children: file ? file.name : (0, import_i18n27.__)("or drop it here", "evcert") })
    ] }),
    error && /* @__PURE__ */ (0, import_jsx_runtime93.jsx)(import_components21.Notice, { status: "error", isDismissible: false, children: error }),
    imported && page && /* @__PURE__ */ (0, import_jsx_runtime93.jsx)(import_components21.Notice, { status: "warning", isDismissible: false, children: (0, import_i18n27.sprintf)(
      /* translators: 1: number of elements, 2: page width, 3: page height (points). */
      (0, import_i18n27._n)("%1$s block, page %2$s \xD7 %3$s px. The current design will be replaced.", "%1$s blocks, page %2$s \xD7 %3$s px. The current design will be replaced.", count, "evcert"),
      String(count),
      String(page.w),
      String(page.h)
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime93.jsxs)("div", { className: "evcert-actions evcert-import-modal__footer", children: [
      /* @__PURE__ */ (0, import_jsx_runtime93.jsx)(import_components21.Button, { variant: "tertiary", __next40pxDefaultSize: true, onClick: onClose, children: (0, import_i18n27.__)("Cancel", "evcert") }),
      /* @__PURE__ */ (0, import_jsx_runtime93.jsx)(import_components21.Button, { variant: "primary", __next40pxDefaultSize: true, isDestructive: true, disabled: !imported, accessibleWhenDisabled: true, onClick: () => {
        if (imported) {
          onImport(imported);
          onClose();
        }
      }, children: (0, import_i18n27.__)("Replace design", "evcert") })
    ] })
  ] });
}

// src/editor/Inspector.tsx
var import_components30 = __toESM(require_components());
var import_element20 = __toESM(require_element());
var import_i18n36 = __toESM(require_i18n());

// src/editor/SvgPanels.tsx
var import_components24 = __toESM(require_components());
var import_element14 = __toESM(require_element());
var import_i18n31 = __toESM(require_i18n());

// src/editor/SvgPanel.tsx
var import_components22 = __toESM(require_components());
var import_element13 = __toESM(require_element());
var import_i18n29 = __toESM(require_i18n());

// src/media-chooser/svg-code.ts
var import_i18n28 = __toESM(require_i18n());
var bareSvg = (text2) => text2.replace(/<\?xml[^>]*\?>/gi, "").replace(/<!--[\s\S]*?-->/g, "").trim();
var SVG_EXAMPLE = infoSvg();
function problemText(problem) {
  switch (problem) {
    case "not-svg":
      return (0, import_i18n28.__)("That is not SVG code: it should start with <svg>.", "evcert");
    case "forbidden":
      return (0, import_i18n28.__)("That SVG has parts that are not allowed (a script, an event handler, a DOCTYPE or an entity).", "evcert");
    case "too-big":
      return (0, import_i18n28.__)("That SVG is too big.", "evcert");
    case "no-paths":
      return (0, import_i18n28.__)('That SVG has no paths: only filled <path d="\u2026"> elements are read (strokes are not drawn yet), so shapes, text and strokes must be converted to filled paths first.', "evcert");
    default:
      return "";
  }
}
function svgNotes(code) {
  return {
    stroke: /\sstroke\s*=\s*["'](?!\s*none\b)[^"']+["']/i.test(code),
    shapes: (code.match(/<(?:rect|circle|ellipse|line|polyline|polygon|text|image|use)[\s>/]/gi) || []).length
  };
}
function notesText(notes) {
  if (notes.stroke && notes.shapes) {
    return (0, import_i18n28.__)('Strokes are not drawn yet, and shapes and text are left out: only filled <path d="\u2026"> elements are used.', "evcert");
  }
  if (notes.stroke) {
    return (0, import_i18n28.__)('Strokes are not drawn yet: only the fill of each <path d="\u2026"> is used.', "evcert");
  }
  if (notes.shapes) {
    return (0, import_i18n28.__)('Shapes and text are left out: only filled <path d="\u2026"> elements are used.', "evcert");
  }
  return "";
}
function skippedText(skipped) {
  return (0, import_i18n28.sprintf)(
    /* translators: %d: how many paths were left out of an SVG. */
    (0, import_i18n28._n)("%d path was left out: it is too long, or not made of path commands.", "%d paths were left out: they are too long, or not made of path commands.", skipped, "evcert"),
    skipped
  );
}
function parseSvgText(text2, title = "", pathData) {
  const code = bareSvg(text2);
  if (!code) {
    return { problem: "empty" };
  }
  if (!/^<svg[\s>]/i.test(code)) {
    return { problem: "not-svg" };
  }
  if (code.length > SVG_LIMITS.bytes) {
    return { problem: "too-big" };
  }
  if (!svgCodeAllowed(code)) {
    return { problem: "forbidden" };
  }
  const svg = sanitizeSvg(code, pathData ? { pathData } : {});
  if (!svg) {
    return { problem: "no-paths" };
  }
  const { skipped, ...drawing2 } = svg;
  const notes = svgNotes(code);
  return { draft: { title, ...drawing2 }, ...skipped ? { skipped } : {}, ...notes.stroke || notes.shapes ? { notes } : {} };
}

// src/editor/SvgPanel.tsx
var import_jsx_runtime94 = __toESM(require_jsx_runtime());
function FillSwatch({ value, design, mode, onChange }) {
  const shown3 = value ? color(design, value, mode) : "none";
  return /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(
    import_components22.Dropdown,
    {
      popoverProps: { placement: "left-start", offset: 36, shift: true, className: "evcert-colors__popover-wrap" },
      renderToggle: ({ isOpen, onToggle }) => /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(
        import_components22.Button,
        {
          className: "evcert-svg-path__swatch",
          onClick: onToggle,
          "aria-expanded": isOpen,
          label: (0, import_i18n29.sprintf)(
            /* translators: %s: color name. */
            (0, import_i18n29.__)("Fill: %s", "evcert"),
            value ? colorLabel(design, value) : (0, import_i18n29.__)("Current color", "evcert")
          ),
          showTooltip: true,
          children: /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(import_components22.ColorIndicator, { colorValue: isEmptyColor(design, value, mode) ? void 0 : shown3 })
        }
      ),
      renderContent: () => /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(ColorChoices, { value, clearTo: "", design, mode, onChange: (fill) => onChange(fill || void 0) })
    }
  );
}
function PathData({ index, value, multiline, onChange, onImport, onFocus }) {
  const [text2, setText] = (0, import_element13.useState)(value);
  const valid = !text2 || isPathData(text2);
  const props = {
    __nextHasNoMarginBottom: true,
    className: `evcert-svg-path__d${valid ? "" : " is-invalid"}`,
    label: (0, import_i18n29.sprintf)(
      /* translators: %d: path number. */
      (0, import_i18n29.__)("Path %d data (d)", "evcert"),
      index + 1
    ),
    hideLabelFromVision: !multiline,
    placeholder: "M0 0h24v24H0z",
    value: text2,
    onFocus,
    onPaste: (event) => {
      const pasted = event.clipboardData.getData("text/plain");
      const svg = /^\s*</.test(pasted) ? sanitizeSvg(pasted) : null;
      if (svg) {
        event.preventDefault();
        onImport(svg);
        if (svg.skipped) {
          window.dispatchEvent(new CustomEvent("evcert-notice", { detail: skippedText(svg.skipped) }));
        }
      }
    },
    onChange: (d) => {
      setText(d);
      if (isPathData(d)) {
        onChange(d.trim());
      }
    }
  };
  return multiline ? /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(import_components22.TextareaControl, { ...props, rows: 3, help: valid ? void 0 : (0, import_i18n29.__)("Only path commands and numbers, starting with M.", "evcert") }) : /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(import_components22.TextControl, { __next40pxDefaultSize: true, ...props });
}
var short = (d) => d.length > 28 ? `${d.slice(0, 28).trim()}\u2026` : d;
function PathList({ paths, current, design, mode, onPaths, onImport, onFocus, onEmpty, placement = "left-start", bare }) {
  const [version, setVersion] = (0, import_element13.useState)(0);
  const replace = (next) => {
    onPaths(next);
    setVersion(version + 1);
  };
  const setPath = (i, patch) => onPaths(paths.map((p, j) => j === i ? { ...p, ...patch } : p));
  const move = (i, to) => {
    const next = [...paths];
    const [p] = next.splice(i, 1);
    next.splice(to, 0, p);
    replace(next);
  };
  const remove = (i) => {
    const next = paths.filter((_, j) => j !== i);
    if (onEmpty && !next.some((p) => p.d)) {
      onEmpty();
      setVersion(version + 1);
      return;
    }
    replace(next);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime94.jsxs)(import_jsx_runtime94.Fragment, { children: [
    !bare && /* @__PURE__ */ (0, import_jsx_runtime94.jsxs)(import_components22.__experimentalHStack, { className: "evcert-svg-panel__header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime94.jsx)("h2", { className: "evcert-section-heading", children: (0, import_i18n29.__)("Paths", "evcert") }),
      /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(import_components22.Button, { size: "small", icon: plus_default, label: (0, import_i18n29.__)("Add path", "evcert"), onClick: () => replace([...paths, { d: "" }]) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(import_components22.__experimentalItemGroup, { isBordered: true, isSeparated: true, className: "evcert-svg-paths", children: paths.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(import_components22.__experimentalItem, { className: "evcert-svg-path", onMouseEnter: () => onFocus?.(i), onMouseLeave: () => onFocus?.(null), children: /* @__PURE__ */ (0, import_jsx_runtime94.jsxs)(import_components22.__experimentalHStack, { spacing: 2, children: [
      /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(FillSwatch, { value: p.fill, design, mode, onChange: (fill) => setPath(i, { fill }) }),
      /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(
        import_components22.Dropdown,
        {
          className: "evcert-svg-path__link",
          popoverProps: { placement, offset: placement === "left-start" ? 72 : 8, shift: true },
          onToggle: (open) => onFocus?.(open ? i : null),
          renderToggle: ({ isOpen, onToggle }) => /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(import_components22.Button, { variant: "link", className: "evcert-svg-path__d-link", onClick: onToggle, "aria-expanded": isOpen, title: p.d, children: p.d ? short(p.d) : (0, import_i18n29.__)("Add path data", "evcert") }),
          renderContent: () => /* @__PURE__ */ (0, import_jsx_runtime94.jsx)("div", { className: "evcert-svg-path__popover", children: /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(PathData, { multiline: true, index: i, value: p.d, onChange: (d) => setPath(i, { d }), onImport }) })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime94.jsxs)("div", { className: "evcert-mover evcert-mover--inline", children: [
        /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(import_components22.Button, { size: "small", icon: chevron_up_default, label: (0, import_i18n29.__)("Move up", "evcert"), disabled: i === 0, accessibleWhenDisabled: true, onClick: () => move(i, i - 1) }),
        /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(import_components22.Button, { size: "small", icon: chevron_down_default, label: (0, import_i18n29.__)("Move down", "evcert"), disabled: i === paths.length - 1, accessibleWhenDisabled: true, onClick: () => move(i, i + 1) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(import_components22.DropdownMenu, { icon: more_vertical_default, label: (0, import_i18n29.__)("Path options", "evcert"), toggleProps: { size: "small" }, popoverProps: { placement: "bottom-end" }, children: ({ onClose }) => /* @__PURE__ */ (0, import_jsx_runtime94.jsxs)(import_jsx_runtime94.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime94.jsxs)(import_components22.MenuGroup, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(import_components22.MenuItem, { onClick: () => {
            move(i, 0);
            onClose();
          }, disabled: i === 0, children: (0, import_i18n29.__)("Move to bottom (behind)", "evcert") }),
          /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(import_components22.MenuItem, { onClick: () => {
            move(i, paths.length - 1);
            onClose();
          }, disabled: i === paths.length - 1, children: (0, import_i18n29.__)("Move to top (in front)", "evcert") }),
          /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(import_components22.MenuItem, { icon: copy_default, onClick: () => {
            replace([...paths.slice(0, i + 1), { ...p }, ...paths.slice(i + 1)]);
            onClose();
          }, children: (0, import_i18n29.__)("Duplicate", "evcert") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(import_components22.MenuGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(import_components22.MenuItem, { icon: trash_default, disabled: paths.length === 1 && !onEmpty, onClick: () => {
          remove(i);
          onClose();
        }, children: (0, import_i18n29.__)("Delete", "evcert") }) })
      ] }) })
    ] }) }, `${version}-${i}`)) })
  ] });
}

// src/editor/RatioLink.tsx
var import_components23 = __toESM(require_components());
var import_i18n30 = __toESM(require_i18n());
var import_jsx_runtime95 = __toESM(require_jsx_runtime());
function RatioLink({ locked, onToggle }) {
  return /* @__PURE__ */ (0, import_jsx_runtime95.jsx)(
    import_components23.Button,
    {
      className: `evcert-ratio-link${locked ? " is-locked" : ""}`,
      size: "small",
      iconSize: 24,
      icon: aspect_ratio_default,
      label: locked ? (0, import_i18n30.__)("Unlock aspect ratio", "evcert") : (0, import_i18n30.__)("Lock aspect ratio", "evcert"),
      showTooltip: true,
      onClick: onToggle
    }
  );
}

// src/editor/svg-file.ts
var VIEWBOX_LIMIT = 5e3;
function viewBoxOf(el) {
  return { vx: el.vx ?? 0, vy: el.vy ?? 0, vw: el.vw ?? el.w ?? 100, vh: el.vh ?? el.h ?? 100 };
}
function viewBoxText(el) {
  const { vx, vy, vw, vh } = viewBoxOf(el);
  return `${vx} ${vy} ${vw} ${vh}`;
}
function viewBoxPatch(key, value) {
  if (!Number.isFinite(value)) {
    return {};
  }
  if (key === "vx" || key === "vy") {
    const origin = Math.max(-VIEWBOX_LIMIT, Math.min(VIEWBOX_LIMIT, value));
    return { [key]: origin === 0 ? void 0 : origin };
  }
  return value < 1 ? {} : { [key]: Math.min(VIEWBOX_LIMIT, value) };
}
var attr = (text2) => text2.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function svgCode(el, resolve4) {
  const { vx, vy, vw, vh } = viewBoxOf(el);
  const paths = (el.paths || []).filter((p) => p.d).map((p) => {
    const fill = resolve4 ? resolve4(p.fill || el.color || "$text") : p.fill;
    return `<path d="${attr(p.d)}"${fill ? ` fill="${attr(fill)}"` : ""}${p.rule === "evenodd" ? ' fill-rule="evenodd"' : ""}/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx} ${vy} ${vw} ${vh}">${paths.join("")}</svg>`;
}
function svgFileName(title) {
  const slug2 = title.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return `${slug2 || "drawing"}.svg`;
}
function autoSizes(box2, width, height, page) {
  const vw = box2.vw || 100;
  const vh = box2.vh || 100;
  const round26 = (n) => Math.round(n * 100) / 100;
  if (!width && !height) {
    return [vw, vh];
  }
  if (width && height) {
    return [void 0, void 0];
  }
  if (width) {
    const w = parseLen(width, page);
    return [void 0, w > 0 ? round26(w * vh / vw) : vh];
  }
  const h = parseLen(height, page);
  return [h > 0 ? round26(h * vw / vh) : vw, void 0];
}

// src/editor/SvgPanels.tsx
var import_jsx_runtime96 = __toESM(require_jsx_runtime());
function ViewBoxPanel({ view, size, sizeEmpty: sizeEmpty2, onChange, menu = PANEL_MENU }) {
  const atOrigin = !view.vx && !view.vy;
  const canClear2 = { w: !sizeEmpty2.w && atOrigin, h: !sizeEmpty2.h && atOrigin };
  const sizeSaid = view.vw !== void 0 || view.vh !== void 0;
  const resettable = sizeSaid && ((view.vw === void 0 || canClear2.w) && (view.vh === void 0 || canClear2.h));
  const input = (key, label, placeholder, blocked = false) => /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(
    import_components24.__experimentalUnitControl,
    {
      __next40pxDefaultSize: true,
      step: "any",
      spinFactor: 1,
      label,
      labelPosition: "top",
      placeholder,
      units: [{ value: "px", label: "px", step: 1 }],
      value: view[key] ? `${view[key]}px` : "",
      onChange: (next) => {
        const text2 = String(next ?? "").trim();
        if (text2 === "") {
          if (!blocked) {
            onChange({ [key]: void 0 });
          }
          return;
        }
        onChange(viewBoxPatch(key, Number.parseFloat(text2)));
      }
    }
  );
  const [originOn, setOriginOn] = (0, import_element14.useState)(false);
  const originShown = originOn || !!view.vx || !!view.vy;
  return /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)("div", { className: "evcert-content-panel evcert-viewbox-panel", children: [
    /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)(import_components24.__experimentalHStack, { className: "evcert-content-panel__header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime96.jsx)("h2", { className: "evcert-content-panel__title", children: (0, import_i18n31.__)("View box", "evcert") }),
      /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(import_components24.DropdownMenu, { icon: more_vertical_default, toggleProps: { size: "small" }, label: (0, import_i18n31.__)("View box options", "evcert"), popoverProps: menu?.popoverProps ?? { placement: "bottom-end" }, children: ({ onClose }) => /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)(import_components24.MenuGroup, { label: (0, import_i18n31.__)("View box", "evcert"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(
          import_components24.MenuItem,
          {
            role: "menuitemcheckbox",
            isSelected: originShown,
            icon: originShown ? check_default : void 0,
            iconPosition: "right",
            onClick: () => {
              if (originShown) {
                onChange({ vx: void 0, vy: void 0 });
              }
              setOriginOn(!originShown);
              onClose();
            },
            children: (0, import_i18n31.__)("Origin", "evcert")
          }
        ),
        resettable ? /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(
          import_components24.MenuItem,
          {
            role: "menuitem",
            suffix: /* @__PURE__ */ (0, import_jsx_runtime96.jsx)("span", { className: "evcert-menu-reset", children: (0, import_i18n31.__)("Reset", "evcert") }),
            onClick: () => {
              onChange({ vw: void 0, vh: void 0 });
              onClose();
            },
            children: (0, import_i18n31.__)("Size", "evcert")
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(import_components24.MenuItem, { role: "menuitemcheckbox", isSelected: true, icon: check_default, iconPosition: "right", disabled: true, children: (0, import_i18n31.__)("Size", "evcert") })
      ] }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)("div", { className: "evcert-viewbox-rows", children: [
      originShown && /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)("div", { className: "evcert-viewbox-origin__fields", children: [
        input("vx", (0, import_i18n31.__)("Inline", "evcert"), "0"),
        input("vy", (0, import_i18n31.__)("Block", "evcert"), "0")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)("div", { className: "evcert-viewbox-origin__fields", children: [
        input("vw", (0, import_i18n31.__)("Width", "evcert"), String(size.w ?? 100), !canClear2.w),
        input("vh", (0, import_i18n31.__)("Height", "evcert"), String(size.h ?? 100), !canClear2.h)
      ] })
    ] })
  ] });
}
function ContentPanel({ drawing: drawing2, design, mode, current, onPatch, onPaths, onEmpty, onImport, onFocus, placement = "left-start", pathLimit, menu = PANEL_MENU }) {
  const [asCode, setAsCode] = (0, import_element14.useState)(false);
  const codeBox = (0, import_element14.useRef)(null);
  (0, import_element14.useEffect)(() => {
    if (asCode) {
      codeBox.current?.focus();
    }
  }, [asCode]);
  const [text2, setText] = (0, import_element14.useState)("");
  const [problem, setProblem] = (0, import_element14.useState)("");
  const [notice, setNotice] = (0, import_element14.useState)("");
  const open = () => {
    setText("");
    setProblem("");
    setNotice("");
    setAsCode(true);
  };
  const take = (value, say) => {
    const parsed = parseSvgText(value, drawing2.title || "", pathLimit);
    if ("draft" in parsed) {
      const { draft } = parsed;
      setNotice([parsed.skipped ? skippedText(parsed.skipped) : "", parsed.notes ? notesText(parsed.notes) : ""].filter(Boolean).join(" "));
      setProblem("");
      setText("");
      setAsCode(false);
      onImport({ vx: draft.vx, vy: draft.vy, vw: draft.vw, vh: draft.vh, w: draft.w, h: draft.h, width: draft.width, height: draft.height, paths: draft.paths });
      return true;
    }
    setProblem(say ? problemText(parsed.problem) : "");
    return false;
  };
  const download_ = () => {
    const file = svgCode(drawing2, (fill) => color(design, fill, mode));
    const url = URL.createObjectURL(new Blob([file], { type: "image/svg+xml" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = svgFileName(drawing2.title || "");
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)("div", { className: "evcert-content-panel", children: [
    /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)(import_components24.__experimentalHStack, { className: "evcert-content-panel__header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime96.jsx)("h2", { className: "evcert-content-panel__title", children: (0, import_i18n31.__)("Content", "evcert") }),
      /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(import_components24.__experimentalHStack, { justify: "flex-end", spacing: 0, expanded: false, children: /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(import_components24.DropdownMenu, { icon: more_vertical_default, toggleProps: { size: "small" }, label: (0, import_i18n31.__)("Content options", "evcert"), popoverProps: menu?.popoverProps ?? { placement: "bottom-end" }, children: ({ onClose }) => /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)(import_jsx_runtime96.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)(import_components24.MenuGroup, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(
            import_components24.MenuItem,
            {
              icon: code_default,
              onClick: () => {
                if (asCode) {
                  setAsCode(false);
                } else {
                  open();
                }
                onClose();
              },
              children: asCode ? (0, import_i18n31.__)("Edit as list", "evcert") : (0, import_i18n31.__)("Paste another SVG", "evcert")
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(import_components24.MenuItem, { icon: download_default, onClick: () => {
            download_();
            onClose();
          }, children: (0, import_i18n31.__)("Download", "evcert") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(import_components24.MenuGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(import_components24.MenuItem, { icon: trash_default, isDestructive: true, onClick: () => {
          setAsCode(false);
          onEmpty();
          onClose();
        }, children: (0, import_i18n31.__)("Remove all", "evcert") }) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)(import_components24.__experimentalHStack, { className: "evcert-length__header evcert-content-panel__label", children: [
      /* @__PURE__ */ (0, import_jsx_runtime96.jsx)("span", { className: "evcert-length__label", children: asCode ? (0, import_i18n31.__)("Code", "evcert") : (0, import_i18n31.__)("Paths", "evcert") }),
      !asCode && /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(import_components24.Button, { size: "small", icon: plus_default, label: (0, import_i18n31.__)("Add path", "evcert"), onClick: () => onPaths([...drawing2.paths, { d: "" }]) })
    ] }),
    asCode ? /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)(import_jsx_runtime96.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(
        import_components24.TextareaControl,
        {
          ref: codeBox,
          className: "evcert-content-panel__code",
          __nextHasNoMarginBottom: true,
          label: (0, import_i18n31.__)("SVG code", "evcert"),
          hideLabelFromVision: true,
          help: (0, import_i18n31.__)('Paste the code of an SVG here. Only filled <path d="\u2026"> elements are read: strokes are not drawn yet.', "evcert"),
          placeholder: svgCode(drawing2),
          rows: 12,
          spellCheck: false,
          value: text2,
          onChange: (value) => {
            setText(value);
            take(value, false);
          },
          onPaste: (event) => {
            const pasted = event.clipboardData.getData("text");
            if (take(pasted, false)) {
              event.preventDefault();
            } else {
              setProblem(problemText(parseSvgText(pasted).problem));
            }
          },
          onBlur: () => text2.trim() && take(text2, true)
        }
      ),
      problem && /* @__PURE__ */ (0, import_jsx_runtime96.jsx)("p", { className: "evcert-content-panel__error", role: "alert", children: problem })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)(import_jsx_runtime96.Fragment, { children: [
      notice && /* @__PURE__ */ (0, import_jsx_runtime96.jsx)("p", { className: "evcert-svg-code__problem", role: "status", children: notice }),
      /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(PathList, { bare: true, paths: drawing2.paths, current, design, mode, onPaths, onImport, onFocus, onEmpty, placement })
    ] })
  ] });
}
function SvgSidebar({ el, design, mode, onChange }) {
  const paths = svgPaths(el);
  return /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)(import_jsx_runtime96.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(ViewBoxPanel, { view: el, size: { w: el.w, h: el.h }, sizeEmpty: { w: sizeEmpty(el, "w"), h: sizeEmpty(el, "h") }, onChange: (patch) => onChange(patch) }),
    /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(
      ContentPanel,
      {
        drawing: { title: el.title, vx: el.vx, vy: el.vy, vw: el.vw, vh: el.vh, paths, color: el.color },
        design,
        mode,
        current: el.color || "$text",
        onPatch: (patch) => onChange(patch),
        onPaths: (next) => onChange({ paths: next }),
        onEmpty: () => onChange(emptiedElement()),
        onImport: ({ vx, vy, vw, vh, width, height, paths: imported }) => onChange({ vx, vy, vw, vh, paths: imported, ...drawnLengthsPatch({ ...el, vw, vh }, width, height, design.page) })
      }
    )
  ] });
}
function DimensionsPanel({ w, h, lengths, placeholder, locked, onLock, onChange, note }) {
  const field = (side, label, value, hint) => /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)("div", { className: "evcert-length evcert-size-field", children: [
    /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(import_components24.__experimentalHStack, { className: "evcert-length__header", children: /* @__PURE__ */ (0, import_jsx_runtime96.jsx)("span", { className: "evcert-length__label", children: label }) }),
    /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(
      import_components24.__experimentalUnitControl,
      {
        __next40pxDefaultSize: true,
        step: "any",
        spinFactor: 1,
        label,
        hideLabelFromVision: true,
        min: 0.01,
        placeholder: String(hint),
        units: lengths ? SIZE_UNITS : [{ value: "px", label: "px", step: 0.01 }],
        value: lengths ? value ?? "" : value ? `${value}px` : "",
        onChange: (next) => onChange(side, String(next ?? "").trim())
      }
    )
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)("div", { className: "evcert-content-panel evcert-dimensions-dialog", children: [
    /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(import_components24.__experimentalHStack, { className: "evcert-content-panel__header", children: /* @__PURE__ */ (0, import_jsx_runtime96.jsx)("h2", { className: "evcert-content-panel__title", children: (0, import_i18n31.__)("Dimensions", "evcert") }) }),
    /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)("div", { className: `evcert-anchors__size${lengths ? "" : " has-link"}`, children: [
      field("w", (0, import_i18n31.__)("Width", "evcert"), lengths ? lengths.width : w, placeholder[0]),
      !lengths && /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(RatioLink, { locked, onToggle: onLock }),
      field("h", (0, import_i18n31.__)("Height", "evcert"), lengths ? lengths.height : h, placeholder[1])
    ] }),
    note && /* @__PURE__ */ (0, import_jsx_runtime96.jsx)("p", { className: "description", children: note })
  ] });
}

// src/editor/SpacingControls.tsx
var import_components25 = __toESM(require_components());
var import_element15 = __toESM(require_element());
var import_i18n32 = __toESM(require_i18n());
var import_jsx_runtime97 = __toESM(require_jsx_runtime());
var PX = [{ value: "px", label: "px", step: 1 }];
var sidesIcon = (faint, solid2) => /* @__PURE__ */ (0, import_jsx_runtime97.jsxs)(import_components25.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: "24", height: "24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true", focusable: "false", children: [
  faint && /* @__PURE__ */ (0, import_jsx_runtime97.jsx)(import_components25.Path, { opacity: ".25", d: faint }),
  /* @__PURE__ */ (0, import_jsx_runtime97.jsx)(import_components25.Path, { d: solid2 })
] });
var sidesVertical = sidesIcon("M5.5 7.5L5.5 16.5M18.5 16.5L18.5 7.5", "M16.5 5.5L7.5 5.5M7.5 18.5L16.5 18.5");
var sidesHorizontal = sidesIcon("M7.5 18.5L16.5 18.5M16.5 5.5L7.5 5.5", "M18.5 16.5L18.5 7.5M5.5 7.5L5.5 16.5");
var sidesTop = sidesIcon("M5.5 7.5L5.5 16.5M7.5 18.5L16.5 18.5M18.5 16.5L18.5 7.5", "M16.5 5.5L7.5 5.5");
var sidesRight = sidesIcon("M16.5 5.5L7.5 5.5M5.5 7.5L5.5 16.5M7.5 18.5L16.5 18.5", "M18.5 16.5L18.5 7.5");
var sidesBottom = sidesIcon("M18.5 16.5V7.5M16.5 5.5H7.5M5.5 7.5V16.5", "M7.5 18.5H16.5");
var sidesLeft = sidesIcon("M7.5 18.5L16.5 18.5M18.5 16.5L18.5 7.5M16.5 5.5L7.5 5.5", "M5.5 7.5L5.5 16.5");
var typed = (text2) => Math.max(0, Number.parseFloat(text2 ?? "") || 0);
function PxField({ label, icon: glyph, value, onChange }) {
  return /* @__PURE__ */ (0, import_jsx_runtime97.jsxs)(import_components25.__experimentalHStack, { className: "evcert-spacing__field", spacing: 2, children: [
    glyph && /* @__PURE__ */ (0, import_jsx_runtime97.jsx)(import_components25.Icon, { className: "evcert-spacing__icon", icon: glyph, size: 24 }),
    /* @__PURE__ */ (0, import_jsx_runtime97.jsx)(import_components25.__experimentalUnitControl, { step: "any", spinFactor: 1, __next40pxDefaultSize: true, label, hideLabelFromVision: true, units: PX, min: 0, value: value ? `${value}px` : "", placeholder: "0", onChange: (v) => onChange(typed(v)) }),
    /* @__PURE__ */ (0, import_jsx_runtime97.jsx)(import_components25.RangeControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, label, hideLabelFromVision: true, withInputField: false, value, min: 0, max: 100, step: 1, onChange: (v) => v !== void 0 && onChange(v) })
  ] });
}
function PaddingControl({ value, onChange }) {
  const sides = paddingSidesOf(value);
  const [unlinked, setUnlinked] = (0, import_element15.useState)(sides.top !== sides.bottom || sides.left !== sides.right);
  const fields2 = [
    ["top", (0, import_i18n32.__)("Top (block start)", "evcert"), sidesTop],
    ["right", (0, import_i18n32.__)("Right (inline end)", "evcert"), sidesRight],
    ["bottom", (0, import_i18n32.__)("Bottom (block end)", "evcert"), sidesBottom],
    ["left", (0, import_i18n32.__)("Left (inline start)", "evcert"), sidesLeft]
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime97.jsxs)("div", { className: "evcert-spacing evcert-spacing--padding", children: [
    /* @__PURE__ */ (0, import_jsx_runtime97.jsxs)(import_components25.__experimentalHStack, { className: "evcert-radius__header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime97.jsx)("span", { className: "evcert-radius__legend", children: (0, import_i18n32.__)("Padding", "evcert") }),
      /* @__PURE__ */ (0, import_jsx_runtime97.jsx)(import_components25.Button, { size: "small", icon: unlinked ? link_off_default : link_default, label: unlinked ? (0, import_i18n32.__)("Link sides", "evcert") : (0, import_i18n32.__)("Unlink sides", "evcert"), onClick: () => setUnlinked(!unlinked) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime97.jsx)("div", { className: "evcert-spacing__axes", children: unlinked ? fields2.map(([side, label, glyph]) => /* @__PURE__ */ (0, import_jsx_runtime97.jsx)(PxField, { label, icon: glyph, value: sides[side], onChange: (n) => onChange(paddingPatch(value, side, n)) }, side)) : /* @__PURE__ */ (0, import_jsx_runtime97.jsxs)(import_jsx_runtime97.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime97.jsx)(PxField, { label: (0, import_i18n32.__)("Block", "evcert"), icon: sidesVertical, value: sides.top, onChange: (n) => onChange(paddingPatch(value, "block", n)) }),
      /* @__PURE__ */ (0, import_jsx_runtime97.jsx)(PxField, { label: (0, import_i18n32.__)("Inline", "evcert"), icon: sidesHorizontal, value: sides.left, onChange: (n) => onChange(paddingPatch(value, "inline", n)) })
    ] }) })
  ] });
}
function GapControl({ value, onChange }) {
  return /* @__PURE__ */ (0, import_jsx_runtime97.jsxs)("div", { className: "evcert-spacing evcert-spacing--gap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime97.jsx)("span", { className: "evcert-radius__legend", children: (0, import_i18n32.__)("Block spacing", "evcert") }),
    /* @__PURE__ */ (0, import_jsx_runtime97.jsx)(PxField, { label: (0, import_i18n32.__)("Block spacing", "evcert"), value: value ?? 0, onChange: (n) => onChange(n > 0 ? n : void 0) })
  ] });
}

// src/editor/FontSize.tsx
var import_components26 = __toESM(require_components());
var import_compose = __toESM(require_compose());
var import_element16 = __toESM(require_element());
var import_i18n33 = __toESM(require_i18n());
var import_jsx_runtime98 = __toESM(require_jsx_runtime());
function FontSize({ size, onChange }) {
  const id = (0, import_compose.useInstanceId)(FontSize, "evcert-font-size");
  const [custom, setCustom] = (0, import_element16.useState)(() => size !== void 0 && isCustomSize(size));
  const [synced, setSynced] = (0, import_element16.useState)(0);
  const unit = fontSizeUnit(size);
  const pt2 = fontSizePt(size);
  const shown3 = fontSizeShown(size);
  const slider = fontSizeSlider(unit);
  const { options, selected } = fontSizeOptions(size, { default: (0, import_i18n33.__)("Default", "evcert"), custom: (0, import_i18n33.__)("Custom", "evcert") });
  return /* @__PURE__ */ (0, import_jsx_runtime98.jsxs)("fieldset", { className: "components-font-size-picker evcert-font-size", "aria-labelledby": id, children: [
    /* @__PURE__ */ (0, import_jsx_runtime98.jsxs)(import_components26.__experimentalHStack, { className: "components-font-size-picker__header evcert-font-size__header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime98.jsx)(import_components26.BaseControl.VisualLabel, { id, className: "evcert-font-size__label", children: (0, import_i18n33.__)("Font size", "evcert") }),
      /* @__PURE__ */ (0, import_jsx_runtime98.jsx)(
        import_components26.Button,
        {
          className: "evcert-font-size__toggle",
          label: custom ? (0, import_i18n33.__)("Use size preset", "evcert") : (0, import_i18n33.__)("Set custom size", "evcert"),
          icon: settings_default,
          isPressed: custom,
          size: "small",
          onClick: () => setCustom(!custom)
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime98.jsxs)("div", { children: [
      !custom && // A popover, not the select's own list: it flips to open upwards (and shrinks) when there is no room below, and the sidebar that scrolls does not cut it.
      /* @__PURE__ */ (0, import_jsx_runtime98.jsx)(
        import_components26.Dropdown,
        {
          className: "evcert-font-size__select",
          popoverProps: { placement: "bottom-start", flip: true, resize: true, offset: 4, className: "evcert-font-size__popover" },
          renderToggle: ({ isOpen, onToggle }) => /* @__PURE__ */ (0, import_jsx_runtime98.jsxs)(import_components26.Button, { className: "evcert-font-size__select-button", "aria-haspopup": "listbox", "aria-expanded": isOpen, "aria-label": (0, import_i18n33.__)("Size", "evcert"), onClick: onToggle, children: [
            /* @__PURE__ */ (0, import_jsx_runtime98.jsx)("span", { children: (options.find((o) => o.key === selected) || options[0]).name }),
            /* @__PURE__ */ (0, import_jsx_runtime98.jsx)(import_components26.Icon, { icon: chevron_down_default, size: 18 })
          ] }),
          renderContent: ({ onClose }) => /* @__PURE__ */ (0, import_jsx_runtime98.jsx)(import_components26.MenuGroup, { children: options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime98.jsx)(
            import_components26.MenuItem,
            {
              role: "menuitemradio",
              isSelected: o.key === selected,
              icon: o.key === selected ? check_default : void 0,
              iconPosition: "right",
              onClick: () => {
                if (o.key === "default") {
                  onChange(void 0);
                } else if (o.key !== "custom") {
                  onChange(Number(o.key));
                }
                onClose();
              },
              children: o.name
            },
            o.key
          )) })
        }
      ),
      custom && /* @__PURE__ */ (0, import_jsx_runtime98.jsxs)(import_components26.Flex, { className: "components-font-size-picker__custom-size-control", children: [
        /* @__PURE__ */ (0, import_jsx_runtime98.jsx)(import_components26.FlexItem, { isBlock: true, children: /* @__PURE__ */ (0, import_jsx_runtime98.jsx)(
          import_components26.__experimentalUnitControl,
          {
            __next40pxDefaultSize: true,
            label: (0, import_i18n33.__)("Size", "evcert"),
            labelPosition: "top",
            hideLabelFromVision: true,
            step: "any",
            spinFactor: 0.1,
            min: 0,
            units: FONT_SIZE_CHOICES.map((value) => ({ value, label: value })),
            unit,
            value: shown3,
            onBlur: () => setSynced((n) => n + 1),
            onChange: (next) => {
              const value = next ? fontSizeChange(next, size, unit) : void 0;
              if (value !== void 0) {
                onChange(value);
              }
            }
          },
          `${unit}-${synced}`
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime98.jsx)(import_components26.FlexItem, { isBlock: true, children: /* @__PURE__ */ (0, import_jsx_runtime98.jsx)(import_components26.__experimentalSpacer, { marginX: 2, marginBottom: 0, children: /* @__PURE__ */ (0, import_jsx_runtime98.jsx)(
          import_components26.RangeControl,
          {
            __next40pxDefaultSize: true,
            __nextHasNoMarginBottom: true,
            className: "components-font-size-picker__custom-input",
            label: (0, import_i18n33.__)("Size", "evcert"),
            hideLabelFromVision: true,
            withInputField: false,
            ...slider,
            value: Math.min(slider.max, Number.parseFloat(fontSizeText(pt2, unit))),
            onChange: (v) => {
              if (v !== void 0 && v > 0) {
                const value = fontSizeChange(`${v}${unit}`, size, unit);
                if (value !== void 0) {
                  onChange(value);
                }
              }
            }
          }
        ) }) })
      ] })
    ] })
  ] });
}

// src/editor/TypeLength.tsx
var import_components27 = __toESM(require_components());
var import_element17 = __toESM(require_element());
var import_jsx_runtime99 = __toESM(require_jsx_runtime());
var LINE_HEIGHT_UNITS = [
  // "-": no unit, the multiplier of the size the line height has always been (1.2).
  { value: "-", label: "-", step: 0.05 },
  { value: "em", label: "em", step: 0.05 },
  { value: "%", label: "%", step: 1 },
  { value: "px", label: "px", step: 0.5 }
];
var LETTER_SPACING_UNITS = [
  { value: "%", label: "%", step: 0.5 },
  { value: "em", label: "em", step: 5e-3 },
  { value: "px", label: "px", step: 0.05 }
];
var NONE = "-";
function unitOfValue(value, defaultUnit) {
  if (value === void 0 || value === "") {
    return "";
  }
  const unit = typeof value === "number" ? "" : parseTextLength(value)?.unit ?? "";
  if (typeof value === "number") {
    return defaultUnit === NONE ? NONE : "px";
  }
  return unit === "" || unit === "lh" ? defaultUnit : unit === "pt" ? "px" : unit;
}
function shown2(value, defaultUnit) {
  if (value === void 0 || value === "") {
    return "";
  }
  const unit = unitOfValue(value, defaultUnit);
  const n = typeof value === "number" ? value : parseTextLength(value)?.n;
  return n === void 0 ? "" : unit === NONE ? String(n) : `${n}${unit}`;
}
function TypeLength({ label, value, units, defaultUnit, placeholder, onChange }) {
  const [chosen, setChosen] = (0, import_element17.useState)(defaultUnit);
  const text2 = shown2(value, defaultUnit);
  const unit = text2 ? unitOfValue(value, defaultUnit) : chosen;
  return /* @__PURE__ */ (0, import_jsx_runtime99.jsx)(
    import_components27.__experimentalUnitControl,
    {
      step: "any",
      spinFactor: 0.1,
      __next40pxDefaultSize: true,
      label,
      units,
      unit,
      value: text2,
      placeholder,
      onUnitChange: (next) => setChosen(next || defaultUnit),
      onChange: (next) => {
        const m = next ? /^\s*(-?\d*\.?\d+)\s*(%|em|px|pt|mm|cm|in|-)?\s*$/.exec(next) : null;
        if (!m) {
          onChange(void 0);
          return;
        }
        const chosenUnit = m[2] || chosen;
        setChosen(chosenUnit);
        onChange(chosenUnit === NONE ? Number(m[1]) : `${m[1]}${chosenUnit}`);
      }
    },
    unit
  );
}

// src/editor/LineFields.tsx
var import_components28 = __toESM(require_components());
var import_element18 = __toESM(require_element());
var import_i18n34 = __toESM(require_i18n());
var import_jsx_runtime100 = __toESM(require_jsx_runtime());
var UNITS_OF_LINE = SIZE_UNITS.filter((u) => u.value !== "%");
function LineFields({ el, onChange }) {
  const [unit, setUnit] = (0, import_element18.useState)("px");
  const box2 = { x: Math.min(el.x1, el.x2), y: Math.min(el.y1, el.y2), w: Math.abs(el.x2 - el.x1), h: Math.abs(el.y2 - el.y1) };
  const field = (key, label) => /* @__PURE__ */ (0, import_jsx_runtime100.jsx)(
    import_components28.__experimentalUnitControl,
    {
      step: "any",
      spinFactor: 1,
      __next40pxDefaultSize: true,
      label,
      min: 0,
      units: UNITS_OF_LINE,
      value: lengthIn(box2[key], unit),
      onChange: (v) => {
        if (v === void 0 || v === "") {
          return;
        }
        const next = unitOf(v);
        if (next !== unit) {
          setUnit(next);
          return;
        }
        onChange(lineBoxPatch(el, key, (Number.parseFloat(v) || 0) * (UNITS[unit] || 1)));
      }
    },
    `${key}-${unit}`
  );
  return /* @__PURE__ */ (0, import_jsx_runtime100.jsxs)("div", { className: "evcert-line-fields", children: [
    /* @__PURE__ */ (0, import_jsx_runtime100.jsxs)(import_components28.__experimentalHStack, { alignment: "top", children: [
      field("x", (0, import_i18n34.__)("Inline", "evcert")),
      field("y", (0, import_i18n34.__)("Block", "evcert"))
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime100.jsxs)(import_components28.__experimentalHStack, { alignment: "top", children: [
      field("w", (0, import_i18n34.__)("Width", "evcert")),
      field("h", (0, import_i18n34.__)("Height", "evcert"))
    ] })
  ] });
}

// src/editor/SteppedRange.tsx
var import_components29 = __toESM(require_components());
var import_compose2 = __toESM(require_compose());
var import_element19 = __toESM(require_element());
var import_i18n35 = __toESM(require_i18n());

// src/editor/steps.ts
var OPACITY_STEPS = [0, 0.2, 0.4, 0.6, 0.8, 1];
var ROTATION_STEPS = [0, 90, 180, 270];
var same2 = (a, b) => Math.abs(a - b) < 1e-6;
var withDefault = (value, fallback) => value ?? fallback;
function stepIndex(value, steps, turn) {
  const v = turn ? (value % turn + turn) % turn : value;
  return steps.findIndex((step) => same2(step, v));
}
var stepValue = (index, steps) => steps[Math.max(0, Math.min(steps.length - 1, Math.round(index)))];
function turnFrom(text2) {
  const n = Number.parseFloat(text2);
  if (!text2.trim() || !Number.isFinite(n)) {
    return void 0;
  }
  return (Math.round(n) % 360 + 360) % 360;
}
function opacityFrom(text2) {
  const n = Number.parseFloat(text2);
  if (!text2.trim() || !Number.isFinite(n)) {
    return void 0;
  }
  return Math.round(Math.max(0, Math.min(100, n))) / 100;
}
function nearestStep(value, steps, turn) {
  const distance = (step) => {
    const d = Math.abs(value - step);
    return turn ? Math.min(d % turn, turn - d % turn) : d;
  };
  let best = 0;
  steps.forEach((step, i) => {
    if (distance(step) <= distance(steps[best]) + 1e-9) {
      best = i;
    }
  });
  return best;
}
function stepToggle(shown3, index, nearest) {
  if (!shown3) {
    return { open: true };
  }
  return index === -1 ? { open: false, step: nearest } : { open: false };
}

// src/editor/SteppedRange.tsx
var import_jsx_runtime101 = __toESM(require_jsx_runtime());
function SteppedRange({ label, index, nearest, names: names2, onStep, field, open: free }) {
  const id = (0, import_compose2.useInstanceId)(SteppedRange, "evcert-stepped");
  const [open, setOpen] = (0, import_element19.useState)(index === -1);
  const shown3 = open || index === -1;
  return /* @__PURE__ */ (0, import_jsx_runtime101.jsxs)("fieldset", { className: "evcert-stepped", "aria-labelledby": id, children: [
    /* @__PURE__ */ (0, import_jsx_runtime101.jsxs)(import_components29.__experimentalHStack, { className: "evcert-stepped__header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime101.jsx)(import_components29.BaseControl.VisualLabel, { id, children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime101.jsx)(
        import_components29.Button,
        {
          className: "evcert-stepped__toggle",
          label: shown3 ? (0, import_i18n35.__)("Use steps", "evcert") : (0, import_i18n35.__)("Set custom value", "evcert"),
          icon: settings_default,
          isPressed: shown3,
          size: "small",
          onClick: () => {
            const next = stepToggle(shown3, index, nearest);
            if (next.step !== void 0) {
              onStep(next.step);
            }
            setOpen(next.open);
          }
        }
      )
    ] }),
    shown3 ? /* @__PURE__ */ (0, import_jsx_runtime101.jsxs)(import_components29.Flex, { className: "evcert-stepped__open", children: [
      /* @__PURE__ */ (0, import_jsx_runtime101.jsx)(import_components29.FlexItem, { isBlock: true, children: field }),
      /* @__PURE__ */ (0, import_jsx_runtime101.jsx)(import_components29.FlexItem, { isBlock: true, children: /* @__PURE__ */ (0, import_jsx_runtime101.jsx)(import_components29.__experimentalSpacer, { marginX: 2, marginBottom: 0, children: /* @__PURE__ */ (0, import_jsx_runtime101.jsx)(
        import_components29.RangeControl,
        {
          __next40pxDefaultSize: true,
          __nextHasNoMarginBottom: true,
          label,
          hideLabelFromVision: true,
          withInputField: false,
          min: free.min,
          max: free.max,
          step: 1,
          value: free.value,
          onChange: (v) => v !== void 0 && free.onChange(v)
        }
      ) }) })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime101.jsx)(
      import_components29.RangeControl,
      {
        __next40pxDefaultSize: true,
        __nextHasNoMarginBottom: true,
        label,
        hideLabelFromVision: true,
        min: 0,
        max: names2.length - 1,
        step: 1,
        marks: names2.map((_, value) => ({ value })),
        withInputField: false,
        value: index,
        renderTooltipContent: (position) => names2[Math.round(Number(position ?? 0))],
        onChange: (position) => position !== void 0 && onStep(position)
      }
    )
  ] });
}

// src/editor/Inspector.tsx
var import_jsx_runtime102 = __toESM(require_jsx_runtime());
function fontOptions(current) {
  const options = [
    // The default: a text that names no font (a serif); the file does not say it.
    { value: "", label: (0, import_i18n36.__)("Default", "evcert") },
    ...fontFamilies().map((f) => ({
      value: f.value,
      label: f.pdf ? f.label : (0, import_i18n36.sprintf)(
        /* translators: 1: a font, 2: the font the PDF uses instead. */
        (0, import_i18n36.__)("%1$s (the PDF uses %2$s)", "evcert"),
        f.label,
        fontLabel(f.fallback)
      )
    }))
  ];
  if (current && !options.some((o) => o.value === current)) {
    options.push({ value: current, label: (0, import_i18n36.sprintf)(
      /* translators: 1: a font, 2: the font used instead. */
      (0, import_i18n36.__)("%1$s (not installed: %2$s is used)", "evcert"),
      current,
      fontLabel(fallbackOf(current))
    ) });
  }
  return options;
}
var RADIUS_UNITS = [
  { value: "px", label: "px", step: 1 },
  { value: "%", label: "%", step: 1 },
  { value: "rem", label: "rem", step: 0.1 }
];
var TEXT_ALIGN_OPTIONS = () => [
  { value: "left", label: (0, import_i18n36.__)("Align text left", "evcert"), icon: align_left_default },
  { value: "center", label: (0, import_i18n36.__)("Align text center", "evcert"), icon: align_center_default },
  { value: "right", label: (0, import_i18n36.__)("Align text right", "evcert"), icon: align_right_default }
];
var STROKE_UNITS = [{ value: "px", label: "px", step: 1 }];
function CornerShapeMenu({ shape: shape2, label, onChange }) {
  const shapes = [["round", (0, import_i18n36.__)("Round", "evcert")], ["scoop", (0, import_i18n36.__)("Scoop", "evcert")], ["bevel", (0, import_i18n36.__)("Bevel", "evcert")], ["notch", (0, import_i18n36.__)("Notch", "evcert")], ["squircle", (0, import_i18n36.__)("Squircle", "evcert")]];
  return /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
    import_components30.DropdownMenu,
    {
      className: "evcert-corner-shape",
      icon: cornerShapeIcons[shape2],
      label,
      popoverProps: { placement: "bottom-end", className: "evcert-menu-fill" },
      toggleProps: { size: "small" },
      controls: shapes.map(([value, title]) => ({ title, icon: cornerShapeIcons[value], isActive: shape2 === value, role: "menuitemradio", onClick: () => onChange(value) }))
    }
  );
}
function RadiusRow({ icon: icon2, label, value, onText, onNumber }) {
  const unit = radiusUnit(value);
  return /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalHStack, { className: "evcert-radius__row", spacing: 2, children: [
    /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(icon_default, { className: "evcert-radius__icon", icon: icon2, size: 24 }),
    /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalUnitControl, { step: "any", spinFactor: 1, __next40pxDefaultSize: true, label, hideLabelFromVision: true, units: RADIUS_UNITS, min: 0, unit, value: radiusNumber(value) ? `${radiusNumber(value)}${unit}` : "", onChange: (v) => onText(v || "0px") }),
    /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.RangeControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, label, hideLabelFromVision: true, withInputField: false, value: radiusNumber(value), min: 0, max: unit === "%" ? 50 : unit === "rem" ? 20 : 300, step: unit === "rem" ? 0.1 : 1, onChange: (v) => v !== void 0 && onNumber(v) })
  ] });
}
function Inspector({ el, stored, design, mode, tab, locale, language, siteLocale, sample, onChange, onImage, onBox, holder }) {
  const liveRef = (0, import_element20.useRef)({ el, stored });
  liveRef.current = { el, stored };
  const space = holder ? innerPage(holder) : design.page;
  const flowed = !!holder && !!holder.arrange;
  const radiiList = el.radius || [0, 0, 0, 0];
  const radiiSame = [1, 2, 3].every((i) => (radiiList[i] ?? 0) === (radiiList[0] ?? 0));
  const [linkChoice, setLinkChoice] = (0, import_element20.useState)(null);
  const linked = linkChoice && linkChoice.id === el.id ? linkChoice.linked : radiiSame;
  const setLinked = (value) => setLinkChoice({ id: el.id, linked: value });
  const radii = el.radius || [0, 0, 0, 0];
  const radiusAt = (i) => radii[i] ?? 0;
  const radiusFromText = (text2) => radiusFrom2(parseFloat(text2) || 0, /%\s*$/.test(text2) ? "%" : /rem\s*$/i.test(text2) ? "rem" : "px");
  const setRadius = (i, text2) => {
    const radius = [0, 1, 2, 3].map((k) => radiusAt(k));
    radius[i] = radiusFromText(text2);
    onChange({ radius });
  };
  const setAllRadii = (text2) => {
    const r = radiusFromText(text2);
    onChange({ radius: [r, r, r, r] });
  };
  const required = !!el.slot && REQUIRED_SLOTS.includes(el.slot);
  const typeLabel = {
    text: el.slot === DATE_OF_EMISSION ? (0, import_i18n36.__)("Date of emission", "evcert") : (0, import_i18n36.__)("Text", "evcert"),
    line: (0, import_i18n36.__)("Line", "evcert"),
    rect: (0, import_i18n36.__)("Rectangle", "evcert"),
    ellipse: (0, import_i18n36.__)("Ellipse", "evcert"),
    group: (0, import_i18n36.__)("Group", "evcert"),
    path: (0, import_i18n36.__)("Shape", "evcert"),
    image: (0, import_i18n36.__)("Image", "evcert"),
    svg: (0, import_i18n36.__)("SVG", "evcert"),
    signature: (0, import_i18n36.__)("Signature", "evcert"),
    qr: (0, import_i18n36.__)("Authenticity", "evcert"),
    verification: (0, import_i18n36.__)("Verification", "evcert")
  }[el.type];
  const anchors = (part, own = false) => /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(Anchors, { part, el, stored: stored || el, page: space, inGroup: !!holder, flowed, onChange, onBox, own });
  const isDate = el.type === "text" && el.slot === DATE_OF_EMISSION;
  const description = isDate ? (0, import_i18n36.__)("The date the certificate is issued, in the site's date format or in the one you write.", "evcert") : required ? (0, import_i18n36.__)("Required on every certificate: it can be moved and styled, not deleted.", "evcert") : el.type === "qr" || el.type === "verification" ? (0, import_i18n36.__)("The QR code, the code and the hint anyone can use to check the certificate.", "evcert") : el.type === "signature" ? (0, import_i18n36.__)("Where the signer's signature is drawn (from Settings or the event), upright and as large as it fits. It has no drawing of its own.", "evcert") : el.type === "text" ? (0, import_i18n36.__)("Text with fields that each certificate fills in.", "evcert") : el.type === "group" ? { row: (0, import_i18n36.__)("Arrange blocks horizontally.", "evcert"), stack: (0, import_i18n36.__)("Arrange blocks vertically.", "evcert"), grid: (0, import_i18n36.__)("Arrange blocks in a grid.", "evcert") }[el.arrange || ""] || (0, import_i18n36.__)("Gather blocks in a container.", "evcert") : "";
  return /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)("div", { className: "evcert-inspector", children: [
    /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)("div", { className: "evcert-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)("span", { className: "evcert-card__icon", children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(icon_default, { icon: elementIcon(el.type, el.slot, el.arrange) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)("h2", { className: "evcert-card__title", children: [
        el.type === "group" ? groupLabel(el, stockName) : stockName(el.name || "") || typeLabel,
        el.slot && !BLOCK_NAMES[`${el.type}:${el.slot}`] && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)("span", { className: "evcert-slot", children: el.slot })
      ] }),
      description && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)("p", { className: "evcert-card__description", children: description }),
      el.type === "group" && tab === "art" && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
        import_components30.__experimentalToggleGroupControl,
        {
          className: "evcert-card__variations",
          __next40pxDefaultSize: true,
          __nextHasNoMarginBottom: true,
          hideLabelFromVision: true,
          isAdaptiveWidth: true,
          label: (0, import_i18n36.__)("Transform to variation", "evcert"),
          value: el.arrange || "group",
          onChange: (v) => onChange({ arrange: v === "group" ? void 0 : v }),
          children: VARIATIONS.filter((o) => o.arrange !== "grid" || gridEnabled() || el.arrange === "grid").map((o) => /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOptionIcon, { value: o.arrange || "group", icon: o.icon, label: o.label }, o.label))
        }
      )
    ] }),
    tab === "art" && (el.type === "line" || !flowed) && /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalToolsPanel, { dropdownMenuProps: PANEL_MENU, label: (0, import_i18n36.__)("Position", "evcert"), resetAll: () => onChange({ layout: void 0, x: el.x, y: el.y, w: el.w, h: el.h }), className: "dimensions-block-support-panel evcert-position-panel", children: [
      el.type !== "line" && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
        import_components30.__experimentalToolsPanelItem,
        {
          label: (0, import_i18n36.__)("Position", "evcert"),
          hasValue: () => !!liveRef.current.stored?.layout && (liveRef.current.stored.layout.h.mode !== "start" || liveRef.current.stored.layout.v.mode !== "start"),
          onDeselect: () => onChange({ layout: void 0, x: el.x, y: el.y, w: el.w, h: el.h }),
          isShownByDefault: true,
          children: anchors("position")
        }
      ),
      el.type !== "line" && !holder && design.page.safe > 0 && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
        import_components30.__experimentalToolsPanelItem,
        {
          label: (0, import_i18n36.__)("Anchor", "evcert"),
          hasValue: () => liveRef.current.stored?.layout?.ref === "safe",
          onDeselect: () => onChange({ layout: layoutFrom({ ...stored?.layout, ref: "page" }, { x: el.x, y: el.y, w: el.w, h: el.h }, space) }),
          children: anchors("anchor")
        }
      ),
      el.type === "line" && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Position", "evcert"), hasValue: () => false, isShownByDefault: true, children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(LineFields, { el, onChange }) })
    ] }),
    tab === "art" && el.type === "group" && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(GroupPanel, { el, onChange }),
    tab === "art" && /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalToolsPanel, { dropdownMenuProps: PANEL_MENU, label: (0, import_i18n36.__)("Dimensions", "evcert"), resetAll: () => onChange({ grow: void 0, lock: void 0, ...el.type === "group" ? { padding: void 0, gap: void 0 } : {} }), className: `dimensions-block-support-panel${canLockRatio(el.type) ? " evcert-has-lock" : ""} evcert-dimensions-panel`, children: [
      el.type !== "line" && /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_jsx_runtime102.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
          import_components30.__experimentalToolsPanelItem,
          {
            className: "single-column",
            label: (0, import_i18n36.__)("Width", "evcert"),
            hasValue: () => liveRef.current.el.type === "svg" && !sizeEmpty(liveRef.current.stored, "w"),
            onDeselect: () => liveRef.current.el.type === "svg" && liveRef.current.stored.vw !== void 0 && onChange(clearSizePatch({ ...liveRef.current.stored, x: liveRef.current.el.x, y: liveRef.current.el.y, w: liveRef.current.el.w, h: liveRef.current.el.h }, "w", space)),
            isShownByDefault: true,
            children: anchors("width")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
          import_components30.__experimentalToolsPanelItem,
          {
            className: "single-column",
            label: (0, import_i18n36.__)("Height", "evcert"),
            hasValue: () => liveRef.current.el.type === "text" && heightMode2(liveRef.current.stored || liveRef.current.el) !== "auto" || liveRef.current.el.type === "svg" && !sizeEmpty(liveRef.current.stored, "h"),
            onDeselect: () => {
              const box2 = { x: el.x, y: el.y, w: el.w, h: el.h };
              if (el.type === "svg") {
                if (stored.vh !== void 0) {
                  onChange(clearSizePatch({ ...stored, ...box2 }, "h", space));
                }
                return;
              }
              onChange(heightPatch(stored || el, box2, space, "auto"));
            },
            isShownByDefault: true,
            children: anchors("height")
          }
        )
      ] }),
      el.type === "group" && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Padding", "evcert"), hasValue: () => !!liveRef.current.el.padding, onDeselect: () => onChange({ padding: void 0 }), isShownByDefault: true, children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(PaddingControl, { value: el.padding, onChange: (padding) => onChange({ padding }) }, el.id) }),
      el.type === "group" && !!el.arrange && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Block spacing", "evcert"), hasValue: () => !!liveRef.current.el.gap, onDeselect: () => onChange({ gap: void 0 }), isShownByDefault: true, children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(GapControl, { value: el.gap, onChange: (gap) => onChange({ gap }) }) }),
      holder && (holder.arrange === "row" || holder.arrange === "stack") && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Fit or Fill", "evcert"), hasValue: () => !!liveRef.current.el.grow, onDeselect: () => onChange({ grow: void 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalToggleGroupControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, isBlock: true, label: (0, import_i18n36.__)("Size", "evcert"), value: el.grow ? "fill" : "fit", onChange: (v) => onChange({ grow: v === "fill" ? 1 : void 0 }), children: [
        /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOption, { value: "fit", label: (0, import_i18n36.__)("Fit", "evcert") }),
        /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOption, { value: "fill", label: (0, import_i18n36.__)("Fill", "evcert") })
      ] }) })
    ] }),
    tab === "art" && (el.type === "text" || el.type === "group") && /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(
      import_components30.__experimentalToolsPanel,
      {
        dropdownMenuProps: PANEL_MENU,
        label: (0, import_i18n36.__)("Typography", "evcert"),
        resetAll: () => onChange({ color: void 0, font: void 0, size: void 0, weight: void 0, lh: void 0, ls: void 0, upper: void 0, fit: false, ...el.type === "group" ? { textAlign: void 0 } : {} }),
        className: "typography-block-support-panel evcert-typography-panel",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Color", "evcert"), isShownByDefault: true, hasValue: () => textColorSet(liveRef.current.stored), onDeselect: () => onChange({ color: void 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)("div", { className: "evcert-color-items", children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(ColorItem, { label: (0, import_i18n36.__)("Color", "evcert"), value: el.color, clearTo: "", design, mode, onChange: (c) => onChange({ color: c || void 0 }) }) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Font", "evcert"), hasValue: () => liveRef.current.stored.font !== void 0, onDeselect: () => onChange({ font: void 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.SelectControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, label: (0, import_i18n36.__)("Font", "evcert"), value: el.font ?? "", options: fontOptions(el.font), onChange: (font) => onChange({ font: font || void 0 }) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Size", "evcert"), isShownByDefault: true, hasValue: () => liveRef.current.stored.size !== void 0, onDeselect: () => onChange({ size: void 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(FontSize, { size: el.size, onChange: (size) => onChange({ size: size === 16 ? void 0 : size }) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Appearance", "evcert"), hasValue: () => weightSet(liveRef.current.stored), onDeselect: () => onChange({ weight: void 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
            import_components30.SelectControl,
            {
              __next40pxDefaultSize: true,
              __nextHasNoMarginBottom: true,
              label: (0, import_i18n36.__)("Appearance", "evcert"),
              value: String(el.weight ?? 400),
              options: [{ label: (0, import_i18n36.__)("Regular", "evcert"), value: "400" }, { label: (0, import_i18n36.__)("Medium", "evcert"), value: "500" }, { label: (0, import_i18n36.__)("Semi Bold", "evcert"), value: "600" }],
              onChange: (weight) => onChange({ weight: Number(weight) === 400 ? void 0 : Number(weight) })
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { className: "single-column", label: (0, import_i18n36.__)("Line height", "evcert"), hasValue: () => liveRef.current.stored.lh !== void 0, onDeselect: () => onChange({ lh: void 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(TypeLength, { label: (0, import_i18n36.__)("Line height", "evcert"), value: el.lh, units: LINE_HEIGHT_UNITS, defaultUnit: "-", placeholder: "1.2", onChange: (lh) => onChange({ lh }) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { className: "single-column", label: (0, import_i18n36.__)("Letter spacing", "evcert"), hasValue: () => liveRef.current.stored.ls !== void 0, onDeselect: () => onChange({ ls: void 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(TypeLength, { label: (0, import_i18n36.__)("Letter spacing", "evcert"), value: el.ls, units: LETTER_SPACING_UNITS, defaultUnit: "%", placeholder: "0", onChange: (ls) => onChange({ ls }) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Letter case", "evcert"), hasValue: () => !!liveRef.current.stored.upper, onDeselect: () => onChange({ upper: void 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalToggleGroupControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, isDeselectable: true, label: (0, import_i18n36.__)("Letter case", "evcert"), value: el.upper ? "uppercase" : "none", onChange: (v) => onChange({ upper: v === "uppercase" }), children: [
            /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOptionIcon, { value: "none", icon: reset_default, label: (0, import_i18n36.__)("None", "evcert") }),
            /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOptionIcon, { value: "uppercase", icon: format_uppercase_default, label: (0, import_i18n36.__)("Uppercase", "evcert") })
          ] }) }),
          el.type === "group" && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Text alignment", "evcert"), hasValue: () => liveRef.current.stored.textAlign !== void 0, onDeselect: () => onChange({ textAlign: void 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, label: (0, import_i18n36.__)("Text alignment", "evcert"), value: el.textAlign ?? "", onChange: (v) => onChange({ textAlign: v || void 0 }), isDeselectable: true, children: TEXT_ALIGN_OPTIONS().map((o) => /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOptionIcon, { value: o.value, icon: o.icon, label: o.label }, o.value)) }) }),
          el.type === "text" && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Shrink to fit", "evcert"), hasValue: () => !!liveRef.current.el.fit, onDeselect: () => onChange({ fit: false }), children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.ToggleControl, { __nextHasNoMarginBottom: true, label: (0, import_i18n36.__)("Shrink to fit (one line)", "evcert"), checked: !!el.fit, onChange: (fit) => onChange({ fit }) }) })
        ]
      }
    ),
    tab === "art" && ["rect", "group", "ellipse", "path", "svg", "signature"].includes(el.type) && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanel, { dropdownMenuProps: PANEL_MENU, label: el.type === "svg" || el.type === "signature" ? (0, import_i18n36.__)("Color", "evcert") : (0, import_i18n36.__)("Background", "evcert"), resetAll: () => el.type === "svg" || el.type === "signature" ? onChange({ color: void 0 }) : void 0, className: "color-block-support-panel", children: /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)("div", { className: "evcert-color-items", children: [
      (el.type === "rect" || el.type === "group" || el.type === "ellipse" || el.type === "path") && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(ColorItem, { label: (0, import_i18n36.__)("Color", "evcert"), value: el.fill, clearTo: "", design, mode, onChange: (fill) => onChange({ fill }) }),
      (el.type === "svg" || el.type === "signature") && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Color", "evcert"), isShownByDefault: true, hasValue: () => drawingColorSet(liveRef.current.stored || liveRef.current.el), onDeselect: () => onChange({ color: void 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(ColorItem, { label: (0, import_i18n36.__)("Color", "evcert"), value: stored?.color, clearTo: "", drawing: true, emptyLabel: (0, import_i18n36.__)("Inherited", "evcert"), design, mode, onChange: (c) => onChange({ color: c || void 0 }) }) })
    ] }) }),
    tab === "art" && (el.type === "rect" || el.type === "group" || el.type === "ellipse" || el.type === "path" || el.type === "line") && /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalToolsPanel, { dropdownMenuProps: PANEL_MENU, label: el.type === "line" ? (0, import_i18n36.__)("Line", "evcert") : (0, import_i18n36.__)("Border", "evcert"), resetAll: () => onChange({ strokeWidth: el.type === "line" ? 1 : void 0, ...el.type === "line" ? { dash: "solid" } : {}, ...el.type === "rect" || el.type === "group" ? { radius: [0, 0, 0, 0], corner: "round" } : {} }), className: "border-block-support-panel", children: [
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: el.type === "line" ? (0, import_i18n36.__)("Line", "evcert") : (0, import_i18n36.__)("Border", "evcert"), hasValue: () => strokeWidthSet(liveRef.current.el) || !!liveRef.current.el.stroke, onDeselect: () => onChange({ stroke: "", strokeWidth: el.type === "line" ? 1 : void 0 }), isShownByDefault: true, children: /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)("div", { className: "evcert-border-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalHStack, { className: "evcert-radius__header", children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)("span", { className: "evcert-radius__legend", children: el.type === "line" ? (0, import_i18n36.__)("Line", "evcert") : (0, import_i18n36.__)("Border", "evcert") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalHStack, { className: "evcert-radius__linked evcert-border-row__line", alignment: "center", spacing: 4, children: [
          /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalUnitControl, { prefix: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
            ColorItem,
            {
              compact: true,
              label: el.type === "line" ? (0, import_i18n36.__)("Line", "evcert") : (0, import_i18n36.__)("Stroke", "evcert"),
              value: el.stroke,
              clearTo: "",
              design,
              mode,
              onChange: (stroke2) => onChange({ stroke: stroke2, ...stroke2 && !el.strokeWidth && el.type !== "line" ? { strokeWidth: 1 } : {} })
            }
          ), step: "any", spinFactor: 1, __next40pxDefaultSize: true, label: (0, import_i18n36.__)("Width", "evcert"), hideLabelFromVision: true, units: STROKE_UNITS, min: 0, unit: "px", value: el.strokeWidth ? `${el.strokeWidth}px` : "", onChange: (v) => onChange({ strokeWidth: Math.max(0, parseFloat(v || "0") || 0) || (el.type === "line" ? 0 : void 0) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.RangeControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, label: (0, import_i18n36.__)("Width", "evcert"), hideLabelFromVision: true, withInputField: false, value: el.strokeWidth || 0, min: 0, max: 60, step: 1, onChange: (v) => onChange({ strokeWidth: v || (el.type === "line" ? 0 : void 0) }) })
        ] })
      ] }) }),
      el.type === "line" && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Style", "evcert"), hasValue: () => (liveRef.current.el.dash || "solid") !== "solid", onDeselect: () => onChange({ dash: "solid" }), isShownByDefault: true, children: /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalToggleGroupControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, isBlock: true, label: (0, import_i18n36.__)("Style", "evcert"), value: el.dash || "solid", onChange: (v) => onChange({ dash: v }), children: [
        /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOption, { value: "solid", label: (0, import_i18n36.__)("Solid", "evcert") }),
        /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOption, { value: "dashed", label: (0, import_i18n36.__)("Dashed", "evcert") }),
        /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOption, { value: "dotted", label: (0, import_i18n36.__)("Dotted", "evcert") })
      ] }) }),
      (el.type === "rect" || el.type === "group") && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Radius", "evcert"), hasValue: () => radiusSet(liveRef.current.el) || !!liveRef.current.el.corner, onDeselect: () => onChange({ radius: [0, 0, 0, 0], corner: void 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)("div", { className: "evcert-radius", children: [
        /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalHStack, { className: "evcert-radius__header", children: [
          /* @__PURE__ */ (0, import_jsx_runtime102.jsx)("span", { className: "evcert-radius__legend", children: (0, import_i18n36.__)("Radius", "evcert") }),
          /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalHStack, { className: "evcert-radius__tools", spacing: 1, expanded: false, children: [
            /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(CornerShapeMenu, { shape: cornerShapeOf(el.corner, 0), label: (0, import_i18n36.__)("Corner shape", "evcert"), onChange: (shape2) => onChange({ corner: cornerPatch(el.corner, "all", shape2) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.Button, { size: "small", icon: linked ? link_default : link_off_default, label: linked ? (0, import_i18n36.__)("Unlink radii", "evcert") : (0, import_i18n36.__)("Link radii", "evcert"), onClick: () => setLinked(!linked) })
          ] })
        ] }),
        linked ? /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(RadiusRow, { icon: corner_all_default, label: (0, import_i18n36.__)("All corners", "evcert"), value: (el.radius || [0])[0], onText: setAllRadii, onNumber: (n) => setAllRadii(`${n}${radiusUnit((el.radius || [0])[0])}`) }) : /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalVStack, { className: "evcert-radius__corners", spacing: 2, children: [[corner_top_left_default, 0, (0, import_i18n36.__)("Top left", "evcert")], [corner_top_right_default, 1, (0, import_i18n36.__)("Top right", "evcert")], [corner_bottom_left_default, 3, (0, import_i18n36.__)("Bottom left", "evcert")], [corner_bottom_right_default, 2, (0, import_i18n36.__)("Bottom right", "evcert")]].map(([icon2, i, label]) => /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(RadiusRow, { icon: icon2, label, value: (el.radius || [0, 0, 0, 0])[i], onText: (v) => setRadius(i, v), onNumber: (n) => setRadius(i, `${n}${radiusUnit((el.radius || [0, 0, 0, 0])[i])}`) }, i)) })
      ] }) })
    ] }),
    tab === "art" && /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalToolsPanel, { dropdownMenuProps: PANEL_MENU, label: (0, import_i18n36.__)("Appearance", "evcert"), resetAll: () => onChange({ rotation: void 0, opacity: void 0 }), className: "evcert-appearance-panel", children: [
      appearanceItems(el).rotation && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Rotation", "evcert"), hasValue: () => rotationSet(liveRef.current.el), onDeselect: () => onChange({ rotation: void 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
        SteppedRange,
        {
          label: (0, import_i18n36.__)("Rotation", "evcert"),
          index: stepIndex(withDefault(el.rotation, 0), ROTATION_STEPS, 360),
          nearest: nearestStep(withDefault(el.rotation, 0), ROTATION_STEPS, 360),
          names: ROTATION_STEPS.map((d) => `${d}\xB0`),
          onStep: (i) => onChange({ rotation: stepValue(i, ROTATION_STEPS) }),
          open: { min: 0, max: 359, value: ((el.rotation ?? 0) % 360 + 360) % 360, onChange: (v) => onChange({ rotation: v }) },
          field: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
            import_components30.__experimentalUnitControl,
            {
              __next40pxDefaultSize: true,
              label: (0, import_i18n36.__)("Rotation", "evcert"),
              hideLabelFromVision: true,
              min: 0,
              max: 359,
              step: 1,
              spinFactor: 1,
              units: [{ value: "deg", label: "deg", step: 1 }],
              value: `${el.rotation ?? 0}deg`,
              onChange: (v) => {
                const turn = turnFrom(String(v ?? ""));
                if (turn !== void 0) {
                  onChange({ rotation: turn });
                }
              }
            }
          )
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Opacity", "evcert"), hasValue: () => opacitySet(liveRef.current.el), onDeselect: () => onChange({ opacity: void 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
        SteppedRange,
        {
          label: (0, import_i18n36.__)("Opacity", "evcert"),
          index: stepIndex(withDefault(el.opacity, 1), OPACITY_STEPS),
          nearest: nearestStep(withDefault(el.opacity, 1), OPACITY_STEPS),
          names: OPACITY_STEPS.map((o) => `${Math.round(o * 100)}%`),
          onStep: (i) => onChange({ opacity: stepValue(i, OPACITY_STEPS) }),
          open: { min: 0, max: 100, value: Math.round((el.opacity ?? 1) * 100), onChange: (v) => onChange({ opacity: v / 100 }) },
          field: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
            import_components30.__experimentalUnitControl,
            {
              __next40pxDefaultSize: true,
              label: (0, import_i18n36.__)("Opacity", "evcert"),
              hideLabelFromVision: true,
              min: 0,
              max: 100,
              step: 1,
              spinFactor: 1,
              units: [{ value: "%", label: "%", step: 1 }],
              value: `${Math.round((el.opacity ?? 1) * 100)}%`,
              onChange: (v) => {
                const opacity = opacityFrom(String(v ?? ""));
                if (opacity !== void 0) {
                  onChange({ opacity });
                }
              }
            }
          )
        }
      ) })
    ] }),
    tab === "art" && el.type === "text" && (() => {
      const runs = runsIn(el, language);
      const only = tokenOnly(runs);
      const info = fields();
      const formatted = only ? runs.map((r, i) => ({ r, i })).filter(({ r }) => "field" in r && info[r.field]?.formats) : [];
      return formatted.length ? /* @__PURE__ */ (0, import_jsx_runtime102.jsx)("div", { className: "evcert-inspector__section", children: formatted.map(({ r, i }) => {
        const field = r.field;
        return /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
          import_components30.SelectControl,
          {
            __next40pxDefaultSize: true,
            __nextHasNoMarginBottom: true,
            label: (0, import_i18n36.sprintf)(
              /* translators: %s: field name, e.g. Date of issue. */
              (0, import_i18n36.__)("Format: %s", "evcert"),
              info[field].label
            ),
            value: r.format || info[field].formats[0].key,
            options: info[field].formats.map((f) => ({ label: `${f.label} \u2014 ${fieldValue(field, f.key, sample, locale)}`, value: f.key })),
            onChange: (format) => onChange({ runs: runs.map((x, j) => j === i ? { ...x, format } : x), text: void 0 })
          },
          i
        );
      }) }) : null;
    })(),
    tab === "art" && isDate && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)("div", { className: "evcert-inspector__section", children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
      import_components30.TextControl,
      {
        __next40pxDefaultSize: true,
        __nextHasNoMarginBottom: true,
        label: (0, import_i18n36.__)("Date format", "evcert"),
        placeholder: sample.date_format || "F j, Y",
        value: runsIn(el, language).map((r) => "text" in r ? r.text : "").join(""),
        help: (0, import_element20.createInterpolateElement)(
          /* translators: %s: the date as it is shown, e.g. October 31, 2026. <a>: link to the WordPress documentation of date formats. */
          (0, import_i18n36.sprintf)((0, import_i18n36.__)("Shown as %s. Empty: the format of Settings \u2192 General. Write the letters as WordPress does, with a backslash before a letter that is a word (<a>documentation</a>).", "evcert"), fieldValue("issued_date", runsOf(el).map((r) => "text" in r ? r.text : "").join("") || void 0, sample, locale)),
          // eslint-disable-next-line jsx-a11y/anchor-has-content
          { a: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)("a", { href: "https://wordpress.org/documentation/article/customize-date-and-time-format/", target: "_blank", rel: "noreferrer" }) }
        ),
        onChange: (format) => {
          const first = runsIn(el, language)[0];
          const next = format.trim() ? [{ text: format, ...first?.b ? { b: true } : {}, ...first?.i ? { i: true } : {} }] : [];
          const patch = editedLanguagePatch(el, next, language, siteLocale);
          if (patch) {
            onChange(patch);
          }
        }
      }
    ) }),
    tab === "art" && el.type === "image" && /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalToolsPanel, { dropdownMenuProps: PANEL_MENU, label: (0, import_i18n36.__)("Settings", "evcert"), resetAll: () => onChange({ ratio: "auto", fit: "cover" }), children: [
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Alternative text", "evcert"), hasValue: () => !!liveRef.current.el.alt, onDeselect: () => onChange({ alt: "" }), isShownByDefault: true, children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
        import_components30.TextareaControl,
        {
          __nextHasNoMarginBottom: true,
          label: (0, import_i18n36.__)("Alternative text", "evcert"),
          value: el.alt || "",
          onChange: (alt) => onChange({ alt })
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Aspect ratio", "evcert"), hasValue: () => (liveRef.current.el.ratio || "auto") !== "auto", onDeselect: () => onChange({ ratio: "auto" }), isShownByDefault: true, children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
        import_components30.SelectControl,
        {
          __next40pxDefaultSize: true,
          __nextHasNoMarginBottom: true,
          label: (0, import_i18n36.__)("Aspect ratio", "evcert"),
          value: el.ratio || "auto",
          options: [
            { label: (0, import_i18n36.__)("Original", "evcert"), value: "auto" },
            { label: (0, import_i18n36.__)("Square - 1:1", "evcert"), value: "1" },
            { label: (0, import_i18n36.__)("Standard - 4:3", "evcert"), value: "4/3" },
            { label: (0, import_i18n36.__)("Portrait - 3:4", "evcert"), value: "3/4" },
            { label: (0, import_i18n36.__)("Classic - 3:2", "evcert"), value: "3/2" },
            { label: (0, import_i18n36.__)("Classic Portrait - 2:3", "evcert"), value: "2/3" },
            { label: (0, import_i18n36.__)("Wide - 16:9", "evcert"), value: "16/9" },
            { label: (0, import_i18n36.__)("Tall - 9:16", "evcert"), value: "9/16" }
          ],
          onChange: async (ratio) => {
            const b = box(el);
            let r = ratio.split("/").map(Number).reduce((x, y) => x / y);
            if (ratio === "auto") {
              if (!el.src) {
                onChange({ ratio });
                return;
              }
              const n = await naturalSize(el.src).catch(() => null);
              r = n ? n.width / n.height : b.w / b.h;
            }
            onChange({ ratio });
            onBox({ ...b, h: Math.round(b.w / r * 100) / 100 });
          }
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Scale", "evcert"), hasValue: () => liveRef.current.el.fit === "contain", onDeselect: () => onChange({ fit: "cover" }), isShownByDefault: true, children: /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(
        import_components30.__experimentalToggleGroupControl,
        {
          __next40pxDefaultSize: true,
          __nextHasNoMarginBottom: true,
          isBlock: true,
          label: (0, import_i18n36.__)("Scale", "evcert"),
          value: el.fit || "cover",
          onChange: (fit) => onChange({ fit }),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOption, { value: "cover", label: (0, import_i18n36.__)("Cover", "evcert") }),
            /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOption, { value: "contain", label: (0, import_i18n36.__)("Contain", "evcert") })
          ]
        }
      ) })
    ] }),
    tab === "art" && el.type === "svg" && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(SvgSidebar, { el, design, mode, onChange: (patch) => onChange(patch) }),
    tab === "art" && el.type === "verification" && /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalToolsPanel, { dropdownMenuProps: PANEL_MENU, label: (0, import_i18n36.__)("Verification", "evcert"), resetAll: () => onChange({ arrange: "stack", align: "center", qr: 44, gap: 2 }), children: [
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Layout", "evcert"), hasValue: () => (liveRef.current.el.arrange || "stack") !== "stack", onDeselect: () => onChange({ arrange: "stack" }), isShownByDefault: true, children: /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalToggleGroupControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, label: (0, import_i18n36.__)("Layout", "evcert"), value: el.arrange || "stack", onChange: (v) => onChange({ arrange: v }), children: [
        /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOption, { value: "stack", label: (0, import_i18n36.__)("Stack", "evcert") }),
        /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOption, { value: "row", label: (0, import_i18n36.__)("Row", "evcert") })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { label: (0, import_i18n36.__)("Alignment", "evcert"), hasValue: () => (liveRef.current.el.align || "center") !== "center", onDeselect: () => onChange({ align: "center" }), isShownByDefault: true, children: /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalToggleGroupControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, label: (0, import_i18n36.__)("Alignment", "evcert"), value: el.align || "center", onChange: (v) => onChange({ align: v }), children: [
        /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOptionIcon, { value: "left", icon: align_left_default, label: (0, import_i18n36.__)("Left", "evcert") }),
        /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOptionIcon, { value: "center", icon: align_center_default, label: (0, import_i18n36.__)("Center", "evcert") }),
        /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOptionIcon, { value: "right", icon: align_right_default, label: (0, import_i18n36.__)("Right", "evcert") })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { className: "single-column", label: (0, import_i18n36.__)("QR code size", "evcert"), hasValue: () => (liveRef.current.el.qr ?? 44) !== 44, onDeselect: () => onChange({ qr: 44 }), isShownByDefault: true, children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalNumberControl, { __next40pxDefaultSize: true, step: "any", label: (0, import_i18n36.__)("QR code size", "evcert"), min: 8, value: el.qr ?? 44, onChange: (v) => onChange({ qr: Math.max(8, Number(v) || 44) }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { className: "single-column", label: (0, import_i18n36.__)("Gap", "evcert"), hasValue: () => (liveRef.current.el.gap ?? 2) !== 2, onDeselect: () => onChange({ gap: 2 }), isShownByDefault: true, children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalNumberControl, { __next40pxDefaultSize: true, step: "any", spinFactor: 0.1, label: (0, import_i18n36.__)("Gap", "evcert"), min: 0, value: el.gap ?? 2, onChange: (v) => onChange({ gap: Math.max(0, Number(v) || 0) }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { className: "single-column", label: (0, import_i18n36.__)("Code size", "evcert"), hasValue: () => (liveRef.current.el.code?.size ?? 6.5) !== 6.5, onDeselect: () => onChange({ code: { ...el.code, size: 6.5 } }), isShownByDefault: true, children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalNumberControl, { __next40pxDefaultSize: true, label: (0, import_i18n36.__)("Code size", "evcert"), step: "any", spinFactor: 0.5, min: 3, value: el.code?.size ?? 6.5, onChange: (v) => onChange({ code: { ...el.code, size: Math.max(3, Number(v) || 6.5) } }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToolsPanelItem, { className: "single-column", label: (0, import_i18n36.__)("Hint size", "evcert"), hasValue: () => (liveRef.current.el.hint?.size ?? 6) !== 6, onDeselect: () => onChange({ hint: { ...el.hint, size: 6 } }), isShownByDefault: true, children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalNumberControl, { __next40pxDefaultSize: true, label: (0, import_i18n36.__)("Hint size", "evcert"), step: "any", spinFactor: 0.5, min: 3, value: el.hint?.size ?? 6, onChange: (v) => onChange({ hint: { ...el.hint, size: Math.max(3, Number(v) || 6) } }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)("div", { className: "evcert-color-items", children: [
        /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(ColorItem, { label: (0, import_i18n36.__)("Code color", "evcert"), value: el.code?.color || "$muted", clearTo: "$muted", design, mode, onChange: (c) => onChange({ code: { ...el.code, color: c } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(ColorItem, { label: (0, import_i18n36.__)("Hint color", "evcert"), value: el.hint?.color || "$muted", clearTo: "$muted", design, mode, onChange: (c) => onChange({ hint: { ...el.hint, color: c } }) })
      ] })
    ] })
  ] });
}
var AXIS_LABELS = () => ({
  h: {
    start: [(0, import_i18n36.__)("From left", "evcert")],
    center: [(0, import_i18n36.__)("From center", "evcert")],
    end: [(0, import_i18n36.__)("From right", "evcert")]
  },
  v: {
    start: [(0, import_i18n36.__)("From top", "evcert")],
    center: [(0, import_i18n36.__)("From center", "evcert")],
    end: [(0, import_i18n36.__)("From bottom", "evcert")]
  }
});
var PX_ONLY = [{ value: "px", label: "px", step: 1 }];
var LEN_UNITS = [
  { value: "px", label: "px", step: 0.01 },
  { value: "%", label: "%", step: 0.1 }
];
var SIMPLE = /^-?\d*\.?\d+(pt|px|mm|cm|in|%)$/;
function LengthField({ label, value, total, onChange, locked, menu, before, disabled, plain, units = LEN_UNITS }) {
  const [custom, setCustom] = (0, import_element20.useState)(!SIMPLE.test(value));
  const [text2, setText] = (0, import_element20.useState)(value);
  const [focused, setFocused] = (0, import_element20.useState)(false);
  value = asPx(value);
  const shown3 = focused ? text2 : value;
  const valid = isLen(shown3);
  const commitText = () => {
    if (isLen(text2) && text2 !== value) {
      onChange(/^-?\d*\.?\d+$/.test(text2.trim()) ? `${text2.trim()}px` : text2.trim());
    }
  };
  const toggle = /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
    import_components30.Button,
    {
      size: "small",
      icon: settings_default,
      isPressed: custom,
      label: custom ? (0, import_i18n36.__)("Use a value and unit", "evcert") : (0, import_i18n36.__)("Set custom value (calc)", "evcert"),
      onClick: () => {
        if (custom && !SIMPLE.test(value)) {
          onChange(`${Math.round(parseLen(value, total) * 100) / 100}px`);
        }
        setCustom(!custom);
      }
    }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)("div", { className: "evcert-length", children: [
    /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalHStack, { className: "evcert-length__header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)("span", { className: "evcert-length__label", children: label }),
      before,
      menu,
      !locked && !disabled && !plain && toggle
    ] }),
    locked || disabled ? (
      // Follows the other size (aspect ratio kept): shown, not edited.
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalUnitControl, { step: "any", spinFactor: 1, __next40pxDefaultSize: true, label, hideLabelFromVision: true, units, value, disabled: true, onChange: () => void 0 })
    ) : custom ? /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
      import_components30.TextControl,
      {
        __next40pxDefaultSize: true,
        __nextHasNoMarginBottom: true,
        label,
        hideLabelFromVision: true,
        value: shown3,
        className: valid ? "" : "is-invalid",
        help: valid ? `= ${Math.round(parseLen(shown3, total) * 10) / 10} px` : (0, import_i18n36.__)("Use px, mm, % or calc(100% - 20px).", "evcert"),
        onFocus: () => {
          setText(value);
          setFocused(true);
        },
        onBlur: () => {
          commitText();
          setFocused(false);
        },
        onKeyDown: (event) => event.key === "Enter" && commitText(),
        onChange: setText
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
      import_components30.__experimentalUnitControl,
      {
        step: "any",
        spinFactor: 1,
        __next40pxDefaultSize: true,
        label,
        hideLabelFromVision: true,
        units,
        value,
        onChange: (v) => v && SIMPLE.test(v) && v !== value && onChange(v)
      }
    )
  ] });
}
function Anchors({ part, el, stored, page, onChange, onBox, withSize = true, inGroup = false, flowed = false, own = false }) {
  const labels = AXIS_LABELS();
  const b = { x: el.x, y: el.y, w: el.w, h: el.h };
  const layout = stored.layout || layoutFrom({ h: { mode: "start" }, v: { mode: "start" }, ref: inGroup ? "parent" : "page" }, b, page);
  const ref = refBox(page, layout.ref);
  const sameBox = !(page.safe > 0);
  const set = (next, filled) => onChange(keepEmpty(stored, { layout: next }, filled));
  const setMode = (axis, mode) => set({ ...layout, [axis]: anchorAxis(mode, axis === "h" ? b.x : b.y, axis === "h" ? b.w : b.h, layout[axis], axis === "h" ? ref.x : ref.y, axis === "h" ? ref.w : ref.h) });
  const setRef = (r) => set(layoutFrom({ ...layout, ref: r }, b, page));
  const target = inGroup ? (0, import_i18n36.__)("group", "evcert") : layout.ref === "safe" ? (0, import_i18n36.__)("margin", "evcert") : (0, import_i18n36.__)("page", "evcert");
  const ratio = lockedRatio(stored);
  const side = ratio ? lockedSide(layout) : null;
  const move = (patch) => {
    const next = ratioPatch(b, patch, ratio);
    if (flowed) {
      onChange({ w: next.w, h: next.h });
    } else {
      onBox(next);
    }
  };
  const canLock = canLockRatio(stored.type);
  const toggleLock = () => onChange(lockPatch(stored, b));
  const textHeight = heightMode2(stored);
  const off = sizeDisabled({ fills: { w: false, h: false }, locked: canLock && !!stored.lock, textAuto: stored.type === "text" && textHeight === "auto" });
  const textAuto = stored.type === "text" && textHeight === "auto";
  const withBox = () => ({ ...stored, x: b.x, y: b.y, w: b.w, h: b.h });
  const sizeField = (side2, label, disabled) => {
    const sized2 = sizeIn(withBox(), side2, page);
    const commit = (next) => {
      const text2 = String(next ?? "").trim();
      if (side2 === "h" && stored.type === "text") {
        if (text2 === "") {
          onChange(heightPatch(stored, b, page, "auto"));
          return;
        }
        if (textAuto && unitOf(text2) === "px") {
          onChange(heightPatch(stored, { ...b, h: Number.parseFloat(text2) || b.h }, page, "fixed"));
          return;
        }
      }
      if (text2 === "") {
        if (stored.type === "svg" && (side2 === "w" ? stored.vw : stored.vh) !== void 0) {
          onChange(clearSizePatch(withBox(), side2, page));
        }
        return;
      }
      const unit = unitOf(text2);
      if (stored.type === "svg") {
        const patch = resizeSideLen(withBox(), side2, text2, page);
        onChange(keepEmpty(withBox(), patch, side2));
        return;
      }
      if (unit === "px" && !stored.layout) {
        const n = Number.parseFloat(text2);
        if (Number.isFinite(n) && n !== b[side2]) {
          move({ [side2]: n });
        }
      } else {
        onChange(resizeSideLen(withBox(), side2, text2, page));
      }
    };
    const svgEmpty = stored.type === "svg" && sizeEmpty(withBox(), side2);
    const empty = side2 === "h" && textAuto || svgEmpty;
    return /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)("div", { className: "evcert-length evcert-size-field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalHStack, { className: "evcert-length__header", children: [
        /* @__PURE__ */ (0, import_jsx_runtime102.jsx)("span", { className: "evcert-length__label", children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalHStack, { className: "evcert-length__tools", spacing: 0, expanded: false, children: [
          /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
            import_components30.Button,
            {
              size: "small",
              icon: side2 === "w" ? justify_stretch_default : justify_stretch_vertical_default,
              label: side2 === "w" ? (0, import_i18n36.__)("Fill the width", "evcert") : (0, import_i18n36.__)("Fill the height", "evcert"),
              ...sized2.unit === "%" && Number.parseFloat(String(sized2.value)) === 100 ? { "aria-hidden": true, tabIndex: -1, style: { visibility: "hidden" } } : {},
              disabled,
              onClick: () => {
                if (side2 === "h" && stored.type === "text") {
                  onChange(heightPatch(stored, b, page, "fill"));
                } else {
                  const key = side2 === "w" ? "h" : "v";
                  set({ ...layout, [key]: fillAxis(layout[key]) }, side2);
                }
              }
            }
          ),
          stored.type === "text" && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
            import_components30.Button,
            {
              size: "small",
              icon: reset_default,
              label: (0, import_i18n36.__)("Auto height", "evcert"),
              ...side2 === "h" && !textAuto ? {} : { "aria-hidden": true, tabIndex: -1, style: { visibility: "hidden" } },
              onClick: side2 === "h" ? () => onChange(heightPatch(stored, b, page, "auto")) : void 0
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
        import_components30.__experimentalUnitControl,
        {
          step: "any",
          spinFactor: 1,
          __next40pxDefaultSize: true,
          label,
          hideLabelFromVision: true,
          disabled,
          units: SIZE_UNITS,
          placeholder: empty ? stored.type === "text" ? (0, import_i18n36.__)("Auto", "evcert") : String(Math.round(b[side2] * 100) / 100) : void 0,
          value: empty ? "" : `${sized2.value}${sized2.unit}`,
          onChange: commit
        }
      )
    ] });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)("div", { className: "evcert-anchors", children: [
    part === "position" && !flowed && (() => {
      const anchorLabels = { h: [["start", (0, import_i18n36.__)("From start", "evcert")], ["center", (0, import_i18n36.__)("Center offset", "evcert")], ["end", (0, import_i18n36.__)("From end", "evcert")], ["inset", (0, import_i18n36.__)("Inset", "evcert")]], v: [["start", (0, import_i18n36.__)("From start", "evcert")], ["center", (0, import_i18n36.__)("Center offset", "evcert")], ["end", (0, import_i18n36.__)("From end", "evcert")], ["inset", (0, import_i18n36.__)("Inset", "evcert")]] };
      const shown3 = (axis) => shownMode(layout[axis], axis === "h" ? b.w : b.h, axis === "h" ? ref.w : ref.h);
      const noSize = (axis) => layout[axis].size === void 0;
      const chooseAnchor = (axis, mode) => setMode(axis, mode);
      const anchorMenu = (axis) => /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
        import_components30.DropdownMenu,
        {
          className: "evcert-anchor-menu",
          icon: anchorIcons[axis][shown3(axis) === "inset" ? "inset" : shown3(axis)],
          label: axis === "h" ? (0, import_i18n36.__)("Inline measured from", "evcert") : (0, import_i18n36.__)("Block measured from", "evcert"),
          popoverProps: { placement: "bottom-end", className: "evcert-menu-fill" },
          toggleProps: { size: "small" },
          controls: anchorLabels[axis].map(([value, title]) => ({ title, icon: anchorIcons[axis][value], isActive: shown3(axis) === value, isDisabled: value === "inset" && noSize(axis), role: "menuitemradio", onClick: () => chooseAnchor(axis, value) }))
        }
      );
      const sizeOf = (axis) => axis === "h" ? b.w : b.h;
      const totalOf = (axis) => axis === "h" ? ref.w : ref.h;
      const typed2 = (axis, text2) => {
        const patch = typedPatch(!!stored.layout, layout, axis, text2, ref, sizeOf(axis), totalOf(axis));
        if (!patch) {
          return;
        }
        if ("move" in patch) {
          move(patch.move);
        } else {
          set(patch.layout);
        }
      };
      const positionField = (axis, label) => {
        const mode = shown3(axis);
        const offset = Math.round(axisOffset({ ...layout[axis], mode }, sizeOf(axis), totalOf(axis)) * 100) / 100;
        const at = axis === "h" ? b.x - ref.x : b.y - ref.y;
        const atZero = axisAtZero(!!stored.layout, layout, axis, at, sizeOf(axis), totalOf(axis));
        const resetButton = /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(
          import_components30.Button,
          {
            size: "small",
            icon: reset_default,
            label: mode === "inset" ? (0, import_i18n36.__)("Zero inset", "evcert") : mode === "center" ? (0, import_i18n36.__)("Zero center offset", "evcert") : mode === "end" ? (0, import_i18n36.__)("Zero from end", "evcert") : (0, import_i18n36.__)("Zero from start", "evcert"),
            ...atZero ? { "aria-hidden": true, tabIndex: -1, style: { visibility: "hidden" } } : {},
            onClick: () => {
              const patch = axisResetPatch(!!stored.layout, layout, axis, ref, sizeOf(axis), totalOf(axis));
              if ("move" in patch) {
                move(patch.move);
              } else {
                set(patch.layout);
              }
            }
          }
        );
        return /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(LengthField, { label, before: resetButton, menu: anchorMenu(axis), plain: true, units: PX_ONLY, value: `${offset}px`, total: totalOf(axis), onChange: (v) => typed2(axis, v) }, `${axis}-${mode}`);
      };
      return /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_jsx_runtime102.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)("div", { className: "evcert-grid-2 evcert-anchors__position", children: [
        positionField("h", (0, import_i18n36.__)("Inline", "evcert")),
        positionField("v", (0, import_i18n36.__)("Block", "evcert"))
      ] }) });
    })(),
    part === "width" && withSize && sizeField("w", (0, import_i18n36.__)("Width", "evcert"), off.w),
    part === "height" && withSize && /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)("div", { className: "evcert-size-height", children: [
      canLock && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)("span", { className: "evcert-size-link", children: /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(RatioLink, { locked: !!stored.lock, onToggle: toggleLock }) }),
      sizeField("h", (0, import_i18n36.__)("Height", "evcert"), stored.type === "text" ? false : off.h)
    ] }),
    part === "anchor" && !flowed && /* @__PURE__ */ (0, import_jsx_runtime102.jsx)("div", { className: "evcert-anchors__anchor", children: /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_components30.__experimentalToggleGroupControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, isBlock: true, label: (0, import_i18n36.__)("Anchor", "evcert"), value: sameBox ? void 0 : layout.ref || "page", onChange: (v) => !sameBox && setRef(v), children: [
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOption, { value: "page", label: (0, import_i18n36.__)("Page", "evcert"), disabled: sameBox }),
      /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_components30.__experimentalToggleGroupControlOption, { value: "safe", label: (0, import_i18n36.__)("Safe", "evcert"), "aria-label": (0, import_i18n36.__)("Safe margin", "evcert"), disabled: sameBox, showTooltip: true })
    ] }) })
  ] });
}

// src/editor/ViewMenu.tsx
var import_components31 = __toESM(require_components());
var import_i18n37 = __toESM(require_i18n());
var import_jsx_runtime103 = __toESM(require_jsx_runtime());
var ICONS2 = { globe: globe_default, view: seen_default, desktop: desktop_default, tablet: tablet_default, mobile: mobile_default };
function ViewMenu({ locales, siteLocale, language, onLanguage, darkEnabled: darkEnabled2, dark, onDark, previewAvailable, onPreview, screenViews, view, onView, whenOnlyPreview }) {
  const menu = viewMenu({ locales, siteLocale, darkEnabled: darkEnabled2, previewAvailable, screenViews, device: view.device, whenOnlyPreview });
  if (menu.button) {
    return /* @__PURE__ */ (0, import_jsx_runtime103.jsx)(import_components31.Button, { size: "compact", icon: external_default, onClick: onPreview, disabled: menu.previewDisabled, accessibleWhenDisabled: true, label: (0, import_i18n37.__)("Preview in new tab", "evcert") });
  }
  if (!menu.show) {
    return null;
  }
  const devices = [
    { value: "page", label: (0, import_i18n37.__)("Page (print)", "evcert"), icon: page_default },
    { value: "desktop", label: (0, import_i18n37.__)("Desktop", "evcert"), icon: desktop_default },
    { value: "tablet", label: (0, import_i18n37.__)("Tablet", "evcert"), icon: tablet_default },
    { value: "mobile", label: (0, import_i18n37.__)("Mobile", "evcert"), icon: mobile_default }
  ];
  const orientations = [
    ["landscape", (0, import_i18n37.__)("Landscape", "evcert")],
    ["portrait", (0, import_i18n37.__)("Portrait", "evcert")]
  ];
  const choices = languageChoices(locales, siteLocale);
  return /* @__PURE__ */ (0, import_jsx_runtime103.jsx)(
    import_components31.DropdownMenu,
    {
      className: `evcert-view-dropdown evcert-view-dropdown--${menu.icon}`,
      icon: ICONS2[menu.icon],
      label: (0, import_i18n37.__)("View", "evcert"),
      popoverProps: { placement: "bottom-end" },
      toggleProps: { className: "evcert-view-dropdown__toggle", size: "compact" },
      menuProps: { "aria-label": (0, import_i18n37.__)("View options", "evcert") },
      children: ({ onClose }) => /* @__PURE__ */ (0, import_jsx_runtime103.jsx)(import_jsx_runtime103.Fragment, { children: menu.groups.map((group) => {
        switch (group) {
          case "devices":
            return /* @__PURE__ */ (0, import_jsx_runtime103.jsx)(import_components31.MenuGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime103.jsx)(
              import_components31.MenuItemsChoice,
              {
                onHover: () => {
                },
                choices: devices.map((d) => ({ value: d.value, label: d.label, info: void 0 })),
                value: view.device,
                onSelect: (device) => onView({ ...view, device })
              }
            ) }, group);
          case "orientation":
            return /* @__PURE__ */ (0, import_jsx_runtime103.jsx)(import_components31.MenuGroup, { label: (0, import_i18n37.__)("Orientation", "evcert"), children: /* @__PURE__ */ (0, import_jsx_runtime103.jsx)(
              import_components31.MenuItemsChoice,
              {
                onHover: () => {
                },
                choices: orientations.map(([value, label]) => ({ value, label, info: void 0 })),
                value: view.orientation,
                onSelect: (orientation) => view.device !== "page" && onView({ ...view, orientation })
              }
            ) }, group);
          case "languages":
            return /* @__PURE__ */ (0, import_jsx_runtime103.jsx)(import_components31.MenuGroup, { label: (0, import_i18n37.__)("Language", "evcert"), children: /* @__PURE__ */ (0, import_jsx_runtime103.jsx)(
              import_components31.MenuItemsChoice,
              {
                onHover: () => {
                },
                choices: choices.map((c) => ({ value: c.value, label: c.label, info: c.isDefault ? (0, import_i18n37.__)("Switch to site language", "evcert") : (0, import_i18n37.__)("Switch to this language", "evcert") })),
                value: language,
                onSelect: onLanguage
              }
            ) }, group);
          case "dark":
            return /* @__PURE__ */ (0, import_jsx_runtime103.jsx)(import_components31.MenuGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime103.jsx)(import_components31.MenuItem, { role: "menuitemcheckbox", isSelected: dark, icon: dark ? check_default : void 0, info: dark ? (0, import_i18n37.__)("Switch to light colors", "evcert") : (0, import_i18n37.__)("Switch to dark colors", "evcert"), onClick: () => onDark(!dark), children: (0, import_i18n37.__)("Dark mode", "evcert") }) }, group);
          default:
            return /* @__PURE__ */ (0, import_jsx_runtime103.jsx)(import_components31.MenuGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime103.jsxs)(
              import_components31.MenuItem,
              {
                role: "menuitem",
                icon: external_default,
                iconPosition: "right",
                disabled: menu.previewDisabled,
                ...{ accessibleWhenDisabled: true },
                onClick: () => {
                  onPreview();
                  onClose();
                },
                children: [
                  (0, import_i18n37.__)("Preview in new tab", "evcert"),
                  /* @__PURE__ */ (0, import_jsx_runtime103.jsx)(import_components31.VisuallyHidden, { as: "span", children: (0, import_i18n37.__)("(opens in a new tab)", "evcert") })
                ]
              }
            ) }, group);
        }
      }) })
    }
  );
}

// src/editor/SvgEditor.tsx
var import_components34 = __toESM(require_components());
var import_element23 = __toESM(require_element());
var import_i18n41 = __toESM(require_i18n());

// src/editor/SvgSource.tsx
var import_components33 = __toESM(require_components());
var import_element22 = __toESM(require_element());
var import_i18n40 = __toESM(require_i18n());

// src/editor/SvgFields.tsx
var import_element21 = __toESM(require_element());
var import_i18n39 = __toESM(require_i18n());

// src/editor/SvgGroups.tsx
var import_components32 = __toESM(require_components());
var import_i18n38 = __toESM(require_i18n());
var import_jsx_runtime104 = __toESM(require_jsx_runtime());
function SvgGroups({ viewBox, size, paths }) {
  return /* @__PURE__ */ (0, import_jsx_runtime104.jsxs)("div", { className: "evcert-svg-panel", children: [
    size,
    viewBox,
    paths
  ] });
}

// src/editor/SvgFields.tsx
var import_jsx_runtime105 = __toESM(require_jsx_runtime());
function sized(draft, side, raw, element2, locked) {
  const value = parseFloat(String(raw));
  if (!(value > 0)) {
    return element2 ? draft : { ...draft, w: void 0, h: void 0 };
  }
  const box2 = viewBoxOf(draft);
  const ratio = draft.w && draft.h ? draft.w / draft.h : box2.vw / box2.vh;
  const other = "w" === side ? Math.round(value / ratio * 100) / 100 : Math.round(value * ratio * 100) / 100;
  const next = { ...draft, [side]: value };
  const opposite = "w" === side ? "h" : "w";
  return locked || !next[opposite] ? { ...next, [opposite]: other } : next;
}
function SvgFields({ draft, onChange, design, mode, current = "$text", element: element2, before }) {
  const [focus, setFocus] = (0, import_element21.useState)(null);
  const [locked, setLocked] = (0, import_element21.useState)(true);
  const { title, paths } = draft;
  const { vw, vh } = viewBoxOf(draft);
  const [autoW, autoH] = element2 ? autoSizes(viewBoxOf(draft), draft.width, draft.height, design.page.w) : [void 0, void 0];
  return /* @__PURE__ */ (0, import_jsx_runtime105.jsxs)("div", { className: "evcert-svg-editor__body", children: [
    /* @__PURE__ */ (0, import_jsx_runtime105.jsx)("div", { className: "evcert-svg-editor__preview", children: /* @__PURE__ */ (0, import_jsx_runtime105.jsx)("svg", { viewBox: viewBoxText(draft), role: "img", "aria-label": title.trim() || (0, import_i18n39.__)("Preview", "evcert"), style: { "--evcert-ratio": vw / vh }, children: paths.map(
      (p, i) => p.d ? /* @__PURE__ */ (0, import_jsx_runtime105.jsx)("path", { d: p.d, fill: color(design, p.fill || current, mode), fillRule: p.rule, opacity: focus === null || focus === i ? 1 : 0.25 }, i) : null
    ) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime105.jsxs)("div", { className: "evcert-svg-editor__fields", children: [
      before,
      /* @__PURE__ */ (0, import_jsx_runtime105.jsx)(
        SvgGroups,
        {
          viewBox: /* @__PURE__ */ (0, import_jsx_runtime105.jsx)(ViewBoxPanel, { view: draft, size: { w: draft.w, h: draft.h }, sizeEmpty: { w: !draft.w, h: !draft.h }, menu: { popoverProps: { placement: "bottom-end" } }, onChange: (patch) => onChange({ ...draft, ...patch }) }),
          size: /* @__PURE__ */ (0, import_jsx_runtime105.jsx)(
            DimensionsPanel,
            {
              w: draft.w,
              h: draft.h,
              lengths: element2 ? { width: draft.width, height: draft.height } : void 0,
              placeholder: [autoW ?? vw, autoH ?? vh],
              locked,
              onLock: () => setLocked(!locked),
              onChange: (side, value) => onChange(element2 ? { ...draft, [side === "w" ? "width" : "height"]: value || void 0 } : sized(draft, side, value, element2, locked)),
              note: element2 ? void 0 : (0, import_i18n39.__)("The size to show it at, e.g. an icon of 24 \xD7 24 shown at 512 \xD7 512. Empty, it is the viewBox\u2019s; the certificate fits it in its place with this proportion.", "evcert")
            }
          ),
          paths: /* @__PURE__ */ (0, import_jsx_runtime105.jsx)(
            ContentPanel,
            {
              drawing: draft,
              design,
              mode,
              current,
              placement: "bottom-start",
              pathLimit: element2 ? void 0 : PICTURE_PATH_DATA,
              menu: { popoverProps: { placement: "bottom-end" } },
              onPatch: (patch) => onChange({ ...draft, ...patch }),
              onPaths: (next) => onChange({ ...draft, paths: next }),
              onFocus: setFocus,
              onEmpty: () => {
                setFocus(null);
                onChange(refilled(draft, element2));
              },
              onImport: (svg) => onChange({ ...draft, vx: svg.vx, vy: svg.vy, vw: svg.vw, vh: svg.vh, w: element2 ? void 0 : svg.w, h: element2 ? void 0 : svg.h, width: element2 ? svg.width : void 0, height: element2 ? svg.height : void 0, paths: svg.paths })
            }
          )
        }
      )
    ] })
  ] });
}

// src/editor/SvgSource.tsx
var import_jsx_runtime106 = __toESM(require_jsx_runtime());
var isSvgFile = (file) => /^image\/svg/i.test(file.type) || /\.svg$/i.test(file.name);
function SvgSource({ draft, onChange, design, mode, current, element: element2, base, dropFiles }) {
  const [text2, setText] = (0, import_element22.useState)("");
  const [problem, setProblem] = (0, import_element22.useState)("");
  const [skipped, setSkipped] = (0, import_element22.useState)(0);
  const [notes, setNotes] = (0, import_element22.useState)("");
  const has = !!draft;
  const box2 = (0, import_element22.useRef)(null);
  (0, import_element22.useEffect)(() => {
    if (!has) {
      box2.current?.focus();
    }
  }, [has]);
  (0, import_element22.useEffect)(() => {
    if (has) {
      setText("");
      setProblem("");
    } else {
      setSkipped(0);
      setNotes("");
    }
  }, [has]);
  const take = (value, say, title = "") => {
    const parsed = parseSvgText(value, title, element2 ? void 0 : PICTURE_PATH_DATA);
    if ("draft" in parsed) {
      setSkipped(parsed.skipped || 0);
      setNotes(parsed.notes ? notesText(parsed.notes) : "");
      onChange(taken(parsed.draft, base, element2));
      return true;
    }
    setProblem(say ? problemText(parsed.problem) : "");
    return false;
  };
  if (draft) {
    return /* @__PURE__ */ (0, import_jsx_runtime106.jsx)(
      SvgFields,
      {
        draft,
        onChange,
        design,
        mode,
        current,
        element: element2,
        before: /* @__PURE__ */ (0, import_jsx_runtime106.jsxs)("div", { className: "evcert-svg-tab__again", children: [
          /* @__PURE__ */ (0, import_jsx_runtime106.jsx)(import_components33.Button, { variant: "tertiary", size: "compact", onClick: () => onChange(null), children: (0, import_i18n40.__)("Paste another SVG", "evcert") }),
          skipped > 0 && /* @__PURE__ */ (0, import_jsx_runtime106.jsx)("p", { className: "evcert-svg-code__problem", role: "status", children: skippedText(skipped) }),
          notes && /* @__PURE__ */ (0, import_jsx_runtime106.jsx)("p", { className: "evcert-svg-code__problem", role: "status", children: notes })
        ] })
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime106.jsxs)("div", { className: "evcert-svg-editor__body", children: [
    /* @__PURE__ */ (0, import_jsx_runtime106.jsx)("div", { className: "evcert-svg-editor__preview", children: /* @__PURE__ */ (0, import_jsx_runtime106.jsx)("svg", { viewBox: "0 0 120 44", role: "img", "aria-label": (0, import_i18n40.__)("Preview", "evcert"), style: { "--evcert-ratio": 120 / 44 } }) }),
    /* @__PURE__ */ (0, import_jsx_runtime106.jsxs)("div", { className: "evcert-svg-editor__fields evcert-svg-code", children: [
      /* @__PURE__ */ (0, import_jsx_runtime106.jsx)(
        import_components33.TextareaControl,
        {
          ref: box2,
          __nextHasNoMarginBottom: true,
          label: (0, import_i18n40.__)("SVG code", "evcert"),
          help: (0, import_i18n40.__)('Paste the code of an SVG here, or drop an .svg file on this window. Only filled <path d="\u2026"> elements are read: strokes are not drawn yet.', "evcert"),
          placeholder: SVG_EXAMPLE,
          rows: 12,
          value: text2,
          spellCheck: false,
          onChange: (value) => {
            setText(value);
            take(value, false);
          },
          onPaste: (event) => {
            if (take(event.clipboardData.getData("text"), false)) {
              event.preventDefault();
            } else {
              setProblem(problemText(parseSvgText(event.clipboardData.getData("text")).problem));
            }
          },
          onBlur: () => text2.trim() && take(text2, true)
        }
      ),
      problem && /* @__PURE__ */ (0, import_jsx_runtime106.jsx)("p", { className: "evcert-svg-code__problem", role: "alert", children: problem })
    ] }),
    dropFiles && /* @__PURE__ */ (0, import_jsx_runtime106.jsx)(
      import_components33.DropZone,
      {
        label: (0, import_i18n40.__)("Drop an .svg file to read its paths", "evcert"),
        onFilesDrop: (files) => {
          const file = files.find(isSvgFile);
          if (file) {
            file.text().then((value) => take(value, true, file.name.replace(/\.svg$/i, "")));
          }
        }
      }
    )
  ] });
}

// src/editor/SvgEditor.tsx
var import_jsx_runtime107 = __toESM(require_jsx_runtime());
function SvgEditor({ el, design, mode, onApply, onClose, preferred, onApplyDrawing }) {
  const lengthOf = (side) => {
    if (sizeEmpty(el, side)) {
      return void 0;
    }
    const { value, unit } = sizeIn(el, side, design.page);
    return `${value}${unit}`;
  };
  const [base] = (0, import_element23.useState)(() => ({ title: el.title || "", ...viewBoxOf(el), ...onApplyDrawing ? preferred?.w && preferred?.h ? preferred : {} : { width: lengthOf("w"), height: lengthOf("h") }, paths: svgPaths(el) }));
  const [draft, setDraft] = (0, import_element23.useState)(base.paths.some((p) => p.d) ? base : null);
  const usable = (draft?.paths || []).filter((p) => p.d);
  const title = draft?.title || "";
  return /* @__PURE__ */ (0, import_jsx_runtime107.jsxs)(import_components34.Modal, { title: title.trim() ? (0, import_i18n41.sprintf)(
    /* translators: %s: title of the SVG. */
    (0, import_i18n41.__)("Edit SVG: %s", "evcert"),
    title.trim()
  ) : (0, import_i18n41.__)("Edit SVG", "evcert"), size: "large", onRequestClose: onClose, className: "evcert-svg-editor", overlayClassName: "evcert-svg-editor-overlay", children: [
    /* @__PURE__ */ (0, import_jsx_runtime107.jsx)(SvgSource, { draft, onChange: setDraft, design, mode, current: el.color || "$text", element: !onApplyDrawing, base, dropFiles: true }),
    /* @__PURE__ */ (0, import_jsx_runtime107.jsxs)("div", { className: "evcert-actions evcert-svg-editor__footer", children: [
      /* @__PURE__ */ (0, import_jsx_runtime107.jsx)(import_components34.Button, { variant: "tertiary", __next40pxDefaultSize: true, onClick: onClose, children: (0, import_i18n41.__)("Cancel", "evcert") }),
      /* @__PURE__ */ (0, import_jsx_runtime107.jsx)(
        import_components34.Button,
        {
          variant: "primary",
          __next40pxDefaultSize: true,
          disabled: !usable.length,
          accessibleWhenDisabled: true,
          onClick: () => {
            if (!draft) {
              return;
            }
            if (onApplyDrawing) {
              onApplyDrawing({ ...draft, paths: usable });
            } else {
              onApply({ title: draft.title.trim() || void 0, vx: draft.vx, vy: draft.vy, vw: draft.vw, vh: draft.vh, paths: usable, ...drawnLengthsPatch({ ...el, vw: draft.vw ?? el.vw, vh: draft.vh ?? el.vh }, draft.width, draft.height, design.page) });
            }
            onClose();
          },
          children: (0, import_i18n41.__)("Apply", "evcert")
        }
      )
    ] })
  ] });
}

// src/editor/blocks.tsx
var import_element24 = __toESM(require_element());
var import_block_editor2 = __toESM(require_block_editor());
var import_blocks = __toESM(require_blocks());
var import_data = __toESM(require_data());

// src/editor/block-attrs.ts
var BLOCK_OF = BLOCK_NAMES;
var TYPE_OF = Object.fromEntries(Object.entries(BLOCK_OF).map(([key, name]) => [name, key]));
var blockKey2 = (el) => el.slot && BLOCK_OF[`${el.type}:${el.slot}`] ? `${el.type}:${el.slot}` : el.type;
var ELEMENT_KEYS = [
  "x",
  "y",
  "w",
  "h",
  "opacity",
  "rotation",
  "lock",
  "ratioLock",
  "visibility",
  "layout",
  "views",
  "grow",
  "slot",
  "fill",
  "stroke",
  "strokeWidth",
  "radius",
  "corner",
  "dash",
  "x1",
  "y1",
  "x2",
  "y2",
  "clip",
  "arrange",
  "gap",
  "padding",
  "justify",
  "align",
  "verticalAlign",
  "columns",
  "text",
  "runs",
  "variants",
  "font",
  "weight",
  "size",
  "color",
  "lh",
  "ls",
  "min",
  "upper",
  "fit",
  "d",
  "vx",
  "vy",
  "vw",
  "vh",
  "paths",
  "title",
  "markup",
  "src",
  "alt",
  "attachment",
  "ratio",
  "qr",
  "code",
  "hint",
  "type"
];
var ELEMENT_ATTRIBUTES = Object.fromEntries(ELEMENT_KEYS.map((key) => [key, key === "lock" ? { type: "object" } : {}]));
function toBlocks(elements) {
  return elements.map((element2) => {
    const { type, id, name, locked, hidden, lock: lock2, ...attributes2 } = element2;
    const key = blockKey2(element2);
    if (key !== type) {
      delete attributes2.slot;
    }
    delete attributes2.children;
    const out = { ...attributes2 };
    if (locked && (locked.move || locked.remove)) {
      out.lock = { ...locked.move ? { move: true } : {}, ...locked.remove ? { remove: true } : {} };
    }
    if (typeof lock2 === "number") {
      out.ratioLock = lock2;
    }
    const metadata = { ...name ? { name: stockName(name) } : {}, ...hidden ? { blockVisibility: false } : {} };
    if (hidden && hidden !== true) {
      out.visibility = hidden;
    }
    return {
      clientId: id,
      name: BLOCK_OF[key] || FALLBACK2,
      isValid: true,
      attributes: { ...out, ...BLOCK_OF[key] ? {} : { type }, ...Object.keys(metadata).length ? { metadata } : {} },
      innerBlocks: isGroup(element2) ? toBlocks(element2.children || []) : []
    };
  });
}
function toElements(blocks2) {
  return blocks2.map((block) => {
    const [type, ...slot] = (TYPE_OF[block.name] || block.attributes.type).split(":");
    const { metadata, lock: lock2, ratioLock, visibility, ...attributes2 } = block.attributes;
    delete attributes2.type;
    const locked = lock2 && (lock2.move || lock2.remove) ? { ...lock2.move ? { move: true } : {}, ...lock2.remove ? { remove: true } : {} } : void 0;
    const element2 = {
      type,
      id: block.clientId,
      ...metadata?.name ? { name: metadata.name } : {},
      ...attributes2,
      ...locked ? { locked } : {},
      ...metadata?.blockVisibility === false ? { hidden: visibility && (visibility.edit || visibility.view) ? visibility : true } : {},
      ...typeof ratioLock === "number" ? { lock: ratioLock } : {},
      ...slot.length ? { slot: slot.join(":") } : {}
    };
    if (type === "group") {
      element2.children = toElements(block.innerBlocks || []);
    }
    return element2;
  });
}

// src/editor/selection.ts
function pathOf(tree, id) {
  const path = [];
  for (let el = findEl(tree, id); el; el = parentOf(tree, el.id) ?? void 0) {
    path.unshift(el);
  }
  return path;
}
var listOf = (tree, parent) => parent ? childrenOf(findEl(tree, parent)) : tree;
var parentIdOf = (tree, id) => parentOf(tree, id)?.id ?? null;
function inListOrder(tree, ids) {
  const order = flatten(tree).map((el) => el.id);
  return [...new Set(ids)].filter((id) => order.includes(id)).sort((a, b) => order.indexOf(a) - order.indexOf(b));
}
function lift(tree, ids) {
  const paths = ids.map((id) => pathOf(tree, id)).filter((p) => p.length);
  if (!paths.length) {
    return [];
  }
  const shortest = Math.min(...paths.map((p) => p.length));
  let common = 0;
  while (common < shortest && paths.every((p) => p[common].id === paths[0][common].id)) {
    common++;
  }
  const level = Math.min(common, shortest - 1);
  return inListOrder(tree, paths.map((p) => p[level].id));
}
function commonDepth(tree, a, b) {
  const pa = pathOf(tree, a);
  const pb = pathOf(tree, b);
  let common = 0;
  while (common < Math.min(pa.length, pb.length) && pa[common].id === pb[common].id) {
    common++;
  }
  const level = Math.min(common, pa.length - 1, pb.length - 1);
  const parent = level > 0 ? pa[level - 1].id : null;
  return { parent, start: pa[level].id, end: pb[level].id };
}
function rangeIds(tree, anchor, id) {
  const { parent, start, end } = commonDepth(tree, anchor, id);
  const ids = listOf(tree, parent).map((el) => el.id);
  const from = ids.indexOf(start);
  const to = ids.indexOf(end);
  return ids.slice(Math.min(from, to), Math.max(from, to) + 1);
}
function toggleIds(tree, ids, id) {
  if (!ids.length) {
    return [id];
  }
  const lifted = lift(tree, [...ids, id]);
  const target = lifted.find((l) => l === id || pathOf(tree, id).some((p) => p.id === l)) ?? id;
  const current = lift(tree, ids);
  return inListOrder(tree, current.includes(target) ? lifted.filter((l) => l !== target) : lifted);
}
function commonParent(tree, ids) {
  const parents = ids.map((id) => parentIdOf(tree, id));
  return parents.length && parents.every((p) => p === parents[0]) ? parents[0] : void 0;
}
function isContiguous(tree, ids) {
  const parent = commonParent(tree, ids);
  if (parent === void 0) {
    return false;
  }
  const list = listOf(tree, parent).map((el) => el.id);
  const at = ids.map((id) => list.indexOf(id)).sort((a, b) => a - b);
  return at.every((n, i) => i === 0 || n === at[i - 1] + 1);
}
function selectAllIds(tree, ids) {
  const lifted = ids.length ? lift(tree, ids) : [];
  const parent = lifted.length ? commonParent(tree, lifted) ?? null : null;
  const siblings = listOf(tree, parent).map((el) => el.id);
  if (lifted.length && lifted.length >= siblings.length && parent) {
    return [parent];
  }
  return siblings;
}
function escapeIds(tree, ids) {
  if (ids.length > 1) {
    return inListOrder(tree, ids).slice(0, 1);
  }
  const parent = ids.length ? parentIdOf(tree, ids[0]) : null;
  return parent ? [parent] : [];
}
function clickTarget(tree, clicked, ids) {
  const chain = pathOf(tree, clicked).map((el) => el.id);
  const selected = chain.findIndex((id) => ids.includes(id));
  if (selected >= 0) {
    return chain[selected];
  }
  const context = ids.length ? commonParent(tree, ids) : void 0;
  const inside = context ? chain.indexOf(context) : -1;
  if (inside >= 0) {
    return chain[inside + 1] ?? clicked;
  }
  return chain[0] ?? clicked;
}
function marqueeIds(placed3, rect, context) {
  const list = context ? childrenOf(findEl(placed3, context)) : placed3;
  const at = (el) => {
    const b = box(el);
    return { x: b.x + (el.ox || 0), y: b.y + (el.oy || 0), w: b.w, h: b.h };
  };
  const touches = (b) => b.x < rect.x + rect.w && b.x + b.w > rect.x && b.y < rect.y + rect.h && b.y + b.h > rect.y;
  const holds = (b) => b.x >= rect.x && b.y >= rect.y && b.x + b.w <= rect.x + rect.w && b.y + b.h <= rect.y + rect.h;
  const take = (items) => items.flatMap((el) => {
    if (el.hidden || isLocked(el) || !touches(at(el))) {
      return [];
    }
    if (isGroup(el) && !holds(at(el))) {
      const inside = take(el.children || []);
      return inside.length ? inside : [el.id];
    }
    return [el.id];
  });
  return take(list);
}
function selectionType(tree, ids) {
  const els = ids.map((id) => findEl(tree, id)).filter(Boolean);
  if (!els.length || els.length !== ids.length) {
    return null;
  }
  const key = (el) => `${el.type}:${el.slot ?? ""}`;
  return els.every((el) => key(el) === key(els[0])) ? { type: els[0].type, slot: els[0].slot } : null;
}
function canGroupIds(tree, ids) {
  if (!ids.length || commonParent(tree, ids) === void 0) {
    return false;
  }
  return ids.every((id) => {
    const el = findEl(tree, id);
    return !!el && canHold(el);
  });
}

// src/editor/blocks.tsx
var import_jsx_runtime108 = __toESM(require_jsx_runtime());
function registerBlocks(titles) {
  [...Object.values(BLOCK_OF), FALLBACK2].forEach((name) => {
    if ((0, import_blocks.getBlockType)(name)) {
      return;
    }
    const key = TYPE_OF[name];
    const [type, slot] = (key || "").split(":");
    (0, import_blocks.registerBlockType)(name, {
      apiVersion: 3,
      title: titles[key] || name,
      category: "design",
      icon: type ? elementIcon(type, slot) : "edit",
      attributes: ELEMENT_ATTRIBUTES,
      // The core's own Lock and Hide items are not offered (the layers' menu has ours, LayerMenu); the lock and the visibility attributes are the core's, so its List View shows their icons.
      supports: { html: false, reusable: false, className: false, customClassName: false, lock: false, visibility: false },
      // What a group holds is anything but the certificate's own parts (tree.ts says which: the layers' drag is checked there).
      edit: () => null,
      save: () => null
    });
  });
  const group = BLOCK_OF.group;
  if ((0, import_blocks.getBlockType)(group) && !(0, import_blocks.getBlockVariations)(group)?.length) {
    const variation = (name, arrange, title) => ({
      name,
      title,
      icon: groupIconOf(arrange),
      attributes: arrange ? { arrange } : {},
      ...arrange ? {} : { isDefault: true },
      isActive: (attributes2) => (attributes2.arrange || void 0) === arrange
    });
    (0, import_blocks.registerBlockVariation)(group, [
      variation("group", void 0, titles.group || "Group"),
      variation("row", "row", titles["group:row"] || "Row"),
      variation("stack", "stack", titles["group:stack"] || "Stack"),
      ...gridEnabled() ? [variation("grid", "grid", titles["group:grid"] || "Grid")] : []
    ]);
  }
}
function LayerMenu({ tree, actions }) {
  return /* @__PURE__ */ (0, import_jsx_runtime108.jsx)(import_block_editor2.BlockSettingsMenuControls, { children: ({ selectedClientIds, onClose }) => {
    const ids = (selectedClientIds || []).filter((id) => !id.includes(":"));
    const els = ids.map((id) => findEl(tree, id)).filter(Boolean);
    if (!els.length) {
      return null;
    }
    const only = els.length === 1 ? els[0] : null;
    const all = flatten(tree);
    const input = { mac: isMac(navigator.platform), count: els.length, oneGroup: !!only && isGroup(only), canGroup: canGroupIds(tree, ids), allLocked: els.every((el) => isLocked(el)), hiddenAnywhere: els.every((el) => hiddenAnywhere(el)), required: els.every((el) => isRequired(el, all)) };
    const handlers = {
      group: only && isGroup(only) ? void 0 : () => actions.onGroup(ids),
      ungroup: only && isGroup(only) ? () => actions.onUngroup(only.id) : void 0,
      row: els.length > 1 ? () => actions.onGroup(ids, "row") : void 0,
      stack: els.length > 1 ? () => actions.onGroup(ids, "stack") : void 0,
      grid: els.length > 1 ? () => actions.onGroup(ids, "grid") : void 0,
      lock: () => actions.onLock(ids),
      visibility: () => actions.onToggle(ids, "hidden")
    };
    return /* @__PURE__ */ (0, import_jsx_runtime108.jsx)(BlockOptionsMenu, { input, handlers, onClose, only: ["group", "row", "stack", "grid", "ungroup", "lock", "visibility"] });
  } });
}
function SyncSelection({ selection, tree, onChange }) {
  const key = selection.ids.join(",");
  const inStore = (0, import_data.useSelect)((select) => select(import_block_editor2.store).getSelectedBlockClientIds().join(","), []);
  const start = (0, import_data.useSelect)((select) => select(import_block_editor2.store).getBlockSelectionStart(), []);
  const { selectBlock, multiSelect, clearSelectedBlock } = (0, import_data.useDispatch)(import_block_editor2.store);
  const expected = (0, import_element24.useRef)("");
  const push = () => {
    const ids = selection.ids;
    const ordered = inListOrder(tree, ids);
    let want = "";
    if (ids.length === 1) {
      want = ids[0];
    } else if (ids.length > 1 && isContiguous(tree, ids)) {
      want = ordered.join(",");
    }
    expected.current = want;
    if (want === inStore) {
      return;
    }
    if (ids.length === 1) {
      selectBlock(ids[0]);
    } else if (want) {
      multiSelect(ordered[0], ordered[ordered.length - 1]);
    } else {
      clearSelectedBlock();
    }
  };
  (0, import_element24.useEffect)(() => {
    push();
  }, [key]);
  (0, import_element24.useEffect)(() => {
    if (inStore === expected.current || inStore === key) {
      return;
    }
    if (!inStore && key && !document.activeElement?.closest?.(".block-editor-list-view")) {
      expected.current = "";
      push();
      return;
    }
    const ids = inStore ? inStore.split(",").filter((id) => !id.includes(":")) : [];
    expected.current = inStore;
    onChange(ids, ids.length > 1 ? start ?? ids[0] : ids[0] ?? null);
  }, [inStore]);
  return null;
}
function GroupLists() {
  const ids = (0, import_data.useSelect)(
    (select) => {
      const walk = (blocks2) => blocks2.flatMap((b) => b.name === BLOCK_OF.group ? [b.clientId, ...walk(b.innerBlocks)] : walk(b.innerBlocks));
      return walk(select(import_block_editor2.store).getBlocks()).join(",");
    },
    []
  );
  const { updateBlockListSettings } = (0, import_data.useDispatch)(import_block_editor2.store);
  (0, import_element24.useEffect)(() => {
    ids.split(",").filter(Boolean).forEach((id) => updateBlockListSettings(id, { templateLock: false }));
  }, [ids]);
  return null;
}
function validTree(list) {
  return flatten(list).length <= MAX_ELEMENTS && list.every((el) => groupsDeep(el) <= MAX_DEPTH2) && list.every((el) => !isGroup(el) || (el.children || []).every(canHold));
}
function reparented(before, after, page) {
  if (!validTree(after)) {
    return null;
  }
  const parent = (list, id) => {
    const walk = (items, up) => {
      for (const el of items) {
        if (el.id === id) {
          return up;
        }
        const inner = walk(isGroup(el) ? el.children || [] : [], el.id);
        if (inner !== void 0) {
          return inner;
        }
      }
      return void 0;
    };
    return walk(list, null);
  };
  let out = after;
  for (const el of flatten(after)) {
    const was = parent(before, el.id);
    const now = parent(after, el.id);
    if (was !== void 0 && was !== now) {
      const moved2 = findEl(moveEl(before, page, el.id, now ?? null), el.id);
      if (moved2) {
        out = mapEl(out, el.id, (current) => ({ ...moved2, ...isGroup(current) ? { children: current.children } : {} }));
      }
    }
  }
  return out;
}
function BlocksProvider({ elements, page, selection, onSelection, onElements, actions, children }) {
  const [refused, setRefused] = (0, import_element24.useState)(0);
  const blocks2 = (0, import_element24.useMemo)(() => toBlocks(elements), [elements]);
  const change = (next) => {
    const after = reparented(elements, toElements(next), page);
    const all = flatten(elements);
    const lost = !!after && all.some((el) => isRequired(el, all) && !findEl(after, el.id));
    if (after && !lost) {
      onElements(after);
    } else {
      setRefused((n) => n + 1);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime108.jsxs)(import_block_editor2.BlockEditorProvider, { value: blocks2, onChange: change, onInput: change, settings: {}, children: [
    /* @__PURE__ */ (0, import_jsx_runtime108.jsx)(SyncSelection, { selection, tree: elements, onChange: onSelection }),
    /* @__PURE__ */ (0, import_jsx_runtime108.jsx)(GroupLists, {}),
    actions && /* @__PURE__ */ (0, import_jsx_runtime108.jsx)(LayerMenu, { tree: elements, actions }),
    children
  ] }, refused);
}
function BlockLayers() {
  return /* @__PURE__ */ (0, import_jsx_runtime108.jsx)(import_block_editor2.__experimentalListView, { isExpanded: false, showBlockMovers: false });
}

// src/editor/clipboard.ts
var CLIPBOARD_TYPE = "application/x-evcert+json";
function copyIsOfElements({ selected, editable, hasTextSelection, defaultPrevented }) {
  return selected > 0 && !editable && !hasTextSelection && !defaultPrevented;
}
function copyPayload(tree, page, ids, source) {
  const picked = inListOrder(tree, ids);
  const top = picked.filter((id) => !picked.some((other) => other !== id && !!findEl(flatten([findEl(tree, other)]), id)));
  const elements = top.map((id) => findEl(moveEl(tree, page, id, null), id)).filter(Boolean);
  return { version: 1, elements: JSON.parse(JSON.stringify(elements)), source: { colors: source.colors, palette: source.palette } };
}
function copyMarkup(elements) {
  return elementsToMarkup(elementsToFile(elements), BLOCK_OPTIONS);
}
function elementsOfMarkup(markup) {
  const elements = elementsFromMarkup(markup, BLOCK_OPTIONS);
  return elements ? elementsFromFile(elements) : null;
}
function blockMarkupOf(html, text2) {
  const ours = (markup) => markup.includes("<!-- wp:evcert/");
  return ours(html) ? html : ours(text2) ? text2 : "";
}
function adoptColors(els, source, target) {
  const has = (slug2) => !!(target.colors || {})[slug2] || (target.palette || []).some((p) => p.slug === slug2);
  const walk = (value) => {
    if (typeof value === "string" && /^\$[a-z0-9_-]+$/i.test(value)) {
      if (has(value.slice(1))) {
        return value;
      }
      const literal = color({ ...source, page: {}, elements: [] }, value, "light");
      return literal || value;
    }
    if (Array.isArray(value)) {
      return value.map(walk);
    }
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value).map(([key, v]) => [key, walk(v)]));
    }
    return value;
  };
  return walk(els);
}
function pasteEls(list, page, els, where) {
  const have = new Set(flatten(list).map((el) => el.type));
  const incoming = els.filter((el) => !((el.type === "qr" || el.type === "verification") && have.has(el.type)));
  if (!incoming.length) {
    return { list, ids: [] };
  }
  if (flatten(list).length + flatten(incoming).length > (where.max ?? MAX_ELEMENTS)) {
    return null;
  }
  const clones = incoming.map((el) => where.offset ? moved(cloneEl(el), where.offset, where.offset) : cloneEl(el));
  let out = [...list, ...clones];
  const picked = inListOrder(list, where.selected);
  const only = picked.length === 1 ? findEl(list, picked[0]) : void 0;
  let to = null;
  let at;
  if (only && isGroup(only)) {
    to = only.id;
  } else if (picked.length) {
    const front = picked[picked.length - 1];
    const holder = parentOf(list, front);
    to = holder ? holder.id : null;
    const siblings = holder ? holder.children || [] : list;
    at = siblings.findIndex((el) => el.id === front) + 1;
  } else {
    return { list: out, ids: clones.map((el) => el.id) };
  }
  clones.forEach((el, i) => {
    out = moveEl(out, page, el.id, to, at === void 0 ? void 0 : at + i);
  });
  return { list: out, ids: clones.map((el) => el.id) };
}

// src/editor/SelectionToolbar.tsx
var import_components35 = __toESM(require_components());
var import_i18n42 = __toESM(require_i18n());
var import_jsx_runtime109 = __toESM(require_jsx_runtime());
var ALIGNS = () => [
  ["left", alignEdge.left, (0, import_i18n42.__)("Align left", "evcert")],
  ["center", alignEdge.centerH, (0, import_i18n42.__)("Align center", "evcert")],
  ["right", alignEdge.right, (0, import_i18n42.__)("Align right", "evcert")],
  ["top", alignEdge.top, (0, import_i18n42.__)("Align top", "evcert")],
  ["middle", alignEdge.middleV, (0, import_i18n42.__)("Align middle", "evcert")],
  ["bottom", alignEdge.bottom, (0, import_i18n42.__)("Align bottom", "evcert")]
];
function SelectionToolbar({ anchor, els, type, canGroup, required, onGroup, onOrder, canUp = true, canDown = true, onToggle, onLock, onDuplicate, onRemove, onCopy, onCut, onAlign, textAlign, onTextAlign }) {
  if (!anchor) {
    return null;
  }
  const isLocked2 = els.some((el) => isLocked(el));
  const allHidden = els.every((el) => el.hidden);
  const label = (0, import_i18n42.__)("Multiple blocks selected", "evcert");
  return /* @__PURE__ */ (0, import_jsx_runtime109.jsx)(import_components35.Popover, { anchor: toolbarAnchor(anchor), variant: "unstyled", animate: false, focusOnMount: false, placement: "bottom-start", resize: false, flip: false, shift: true, offset: 0, className: "evcert-element-toolbar-popover", children: /* @__PURE__ */ (0, import_jsx_runtime109.jsxs)(import_components35.Toolbar, { label: (0, import_i18n42.__)("Selection tools", "evcert"), className: "evcert-element-toolbar", children: [
    /* @__PURE__ */ (0, import_jsx_runtime109.jsxs)(import_components35.ToolbarGroup, { className: "block-editor-block-toolbar__block-controls", children: [
      /* @__PURE__ */ (0, import_jsx_runtime109.jsx)(
        import_components35.ToolbarDropdownMenu,
        {
          icon: type ? elementIcon(type.type, type.slot) : copy_default,
          label,
          controls: [
            VARIATIONS.map((v) => ({
              title: v.label,
              icon: v.icon,
              isDisabled: !canGroup,
              onClick: () => onGroup(v.arrange)
            }))
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime109.jsx)(BlockStateButtons, { selectionKey: els.map((el) => el.id).join(","), hidden: els.some((el) => !!el.hidden), locked: false, withLock: false, onHide: () => onToggle("hidden"), onLock }),
      /* @__PURE__ */ (0, import_jsx_runtime109.jsx)(Mover, { canUp, canDown, onOrder })
    ] }),
    onTextAlign && /* @__PURE__ */ (0, import_jsx_runtime109.jsx)(import_components35.ToolbarGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime109.jsx)(TextAlignControl, { value: textAlign, onChange: onTextAlign }) }),
    /* @__PURE__ */ (0, import_jsx_runtime109.jsx)(import_components35.ToolbarGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime109.jsx)(import_components35.ToolbarItem, { children: (toggleProps) => /* @__PURE__ */ (0, import_jsx_runtime109.jsx)(import_components35.DropdownMenu, { icon: more_vertical_default, label: (0, import_i18n42.__)("Options", "evcert"), popoverProps: { placement: "bottom-start" }, toggleProps, children: ({ onClose }) => /* @__PURE__ */ (0, import_jsx_runtime109.jsx)(
      BlockOptionsMenu,
      {
        onClose,
        input: { mac: isMac(navigator.platform), count: els.length, oneGroup: false, canGroup, allLocked: isLocked2, hiddenAnywhere: allHidden, required },
        handlers: {
          copy: onCopy,
          cut: onCut,
          duplicate: onDuplicate,
          ...onAlign ? Object.fromEntries(ALIGNS().map(([side]) => [`align-${side}`, () => onAlign(side)])) : {},
          group: () => onGroup(void 0),
          row: () => onGroup("row"),
          stack: () => onGroup("stack"),
          grid: () => onGroup("grid"),
          lock: onLock,
          visibility: () => onToggle("hidden"),
          delete: onRemove
        }
      }
    ) }) }) })
  ] }) });
}

// src/editor/BlockCanvas.tsx
var import_element26 = __toESM(require_element());
var import_data2 = __toESM(require_data());
var import_block_editor3 = __toESM(require_block_editor());
var import_components36 = __toESM(require_components());
var import_i18n44 = __toESM(require_i18n());

// src/editor/Shape.tsx
var import_element25 = __toESM(require_element());
var import_i18n43 = __toESM(require_i18n());

// src/editor/qr-placeholder.ts
var QR_PLACEHOLDER = { viewBox: "0 0 24 24", markup: '<path fill-rule="evenodd" d="M 2.308 2.000 H 9.385 Q 9.692 2.000 9.692 2.308 V 9.385 Q 9.692 9.692 9.385 9.692 H 2.308 Q 2.000 9.692 2.000 9.385 V 2.308 Q 2.000 2.000 2.308 2.000 Z M 3.785 3.538 H 7.908 Q 8.154 3.538 8.154 3.785 V 7.908 Q 8.154 8.154 7.908 8.154 H 3.785 Q 3.538 8.154 3.538 7.908 V 3.785 Q 3.538 3.538 3.785 3.538 Z"/> <rect x="5.123" y="5.123" width="1.446" height="1.446" rx="0.308" ry="0.308"/> <path fill-rule="evenodd" d="M 14.615 2.000 H 21.692 Q 22.000 2.000 22.000 2.308 V 9.385 Q 22.000 9.692 21.692 9.692 H 14.615 Q 14.308 9.692 14.308 9.385 V 2.308 Q 14.308 2.000 14.615 2.000 Z M 16.092 3.538 H 20.215 Q 20.462 3.538 20.462 3.785 V 7.908 Q 20.462 8.154 20.215 8.154 H 16.092 Q 15.846 8.154 15.846 7.908 V 3.785 Q 15.846 3.538 16.092 3.538 Z"/> <rect x="17.431" y="5.123" width="1.446" height="1.446" rx="0.308" ry="0.308"/> <path fill-rule="evenodd" d="M 2.308 14.308 H 9.385 Q 9.692 14.308 9.692 14.615 V 21.692 Q 9.692 22.000 9.385 22.000 H 2.308 Q 2.000 22.000 2.000 21.692 V 14.615 Q 2.000 14.308 2.308 14.308 Z M 3.785 15.846 H 7.908 Q 8.154 15.846 8.154 16.092 V 20.215 Q 8.154 20.462 7.908 20.462 H 3.785 Q 3.538 20.462 3.538 20.215 V 16.092 Q 3.538 15.846 3.785 15.846 Z"/> <rect x="5.123" y="17.431" width="1.446" height="1.446" rx="0.308" ry="0.308"/> <path d="M 11.538 20.462 L 12.462 20.462 Q 12.769 20.462 12.769 20.769 L 12.769 21.692 Q 12.769 22.000 12.462 22.000 L 11.538 22.000 Q 11.231 22.000 11.231 21.692 L 11.231 20.769 Q 11.231 20.462 11.538 20.462 Z"/> <path d="M 14.615 14.308 L 15.538 14.308 Q 15.846 14.308 15.846 14.615 L 15.846 15.538 Q 15.846 15.846 15.538 15.846 L 14.615 15.846 Q 14.308 15.846 14.308 15.538 L 14.308 14.615 Q 14.308 14.308 14.615 14.308 Z"/> <path d="M 11.538 3.538 L 12.462 3.538 Q 12.769 3.538 12.769 3.846 L 12.769 4.769 Q 12.769 5.077 12.769 5.385 L 12.769 6.308 Q 12.769 6.615 12.769 6.923 L 12.769 7.846 Q 12.769 8.154 12.462 8.154 L 11.538 8.154 Q 11.231 8.154 11.231 7.846 L 11.231 6.923 Q 11.231 6.615 11.231 6.308 L 11.231 5.385 Q 11.231 5.077 11.231 4.769 L 11.231 3.846 Q 11.231 3.538 11.538 3.538 Z"/> <path d="M 12.462 14.308 L 11.538 14.308 Q 11.231 14.308 10.923 14.308 L 10.000 14.308 Q 9.692 14.308 9.692 14.000 L 9.692 13.077 Q 9.692 12.769 10.000 12.769 L 10.923 12.769 Q 11.231 12.769 11.231 12.462 L 11.231 11.538 Q 11.231 11.231 11.231 10.923 L 11.231 10.000 Q 11.231 9.692 11.538 9.692 L 12.462 9.692 Q 12.769 9.692 12.769 10.000 L 12.769 10.923 Q 12.769 11.231 12.769 11.538 L 12.769 12.462 Q 12.769 12.769 12.769 13.077 L 12.769 14.000 Q 12.769 14.308 12.462 14.308 Z"/> <path d="M 18.615 12.769 L 17.692 12.769 Q 17.385 12.769 17.385 12.462 L 17.385 11.538 Q 17.385 11.231 17.692 11.231 L 18.615 11.231 Q 18.923 11.231 18.923 11.538 L 18.923 12.462 Q 18.923 12.769 18.615 12.769 Z"/> <path d="M 14.615 20.462 L 15.538 20.462 Q 15.846 20.462 15.846 20.769 L 15.846 21.692 Q 15.846 22.000 15.538 22.000 L 14.615 22.000 Q 14.308 22.000 14.308 21.692 L 14.308 20.769 Q 14.308 20.462 14.615 20.462 Z"/> <path d="M 17.692 15.846 L 18.615 15.846 Q 18.923 15.846 18.923 16.154 L 18.923 17.077 Q 18.923 17.385 18.615 17.385 L 17.692 17.385 Q 17.385 17.385 17.385 17.077 L 17.385 16.154 Q 17.385 15.846 17.692 15.846 Z"/> <path d="M 3.538 12.462 L 3.538 11.538 Q 3.538 11.231 3.846 11.231 L 4.769 11.231 Q 5.077 11.231 5.385 11.231 L 6.308 11.231 Q 6.615 11.231 6.923 11.231 L 7.846 11.231 Q 8.154 11.231 8.154 11.538 L 8.154 12.462 Q 8.154 12.769 7.846 12.769 L 6.923 12.769 Q 6.615 12.769 6.308 12.769 L 5.385 12.769 Q 5.077 12.769 4.769 12.769 L 3.846 12.769 Q 3.538 12.769 3.538 12.462 Z"/> <path d="M 19.231 18.923 L 20.154 18.923 Q 20.462 18.923 20.769 18.923 L 21.692 18.923 Q 22.000 18.923 22.000 19.231 L 22.000 20.154 Q 22.000 20.462 21.692 20.462 L 20.769 20.462 Q 20.462 20.462 20.462 20.769 L 20.462 21.692 Q 20.462 22.000 20.154 22.000 L 19.231 22.000 Q 18.923 22.000 18.923 21.692 L 18.923 20.769 Q 18.923 20.462 18.923 20.154 L 18.923 19.231 Q 18.923 18.923 19.231 18.923 Z"/> <path d="M 12.769 18.615 L 12.769 17.692 Q 12.769 17.385 13.077 17.385 L 14.000 17.385 Q 14.308 17.385 14.308 17.692 L 14.308 18.615 Q 14.308 18.923 14.000 18.923 L 13.077 18.923 Q 12.769 18.923 12.769 18.615 Z"/> <path d="M 20.769 15.846 L 21.692 15.846 Q 22.000 15.846 22.000 16.154 L 22.000 17.077 Q 22.000 17.385 21.692 17.385 L 20.769 17.385 Q 20.462 17.385 20.462 17.077 L 20.462 16.154 Q 20.462 15.846 20.769 15.846 Z"/> <path d="M 21.692 12.769 L 20.769 12.769 Q 20.462 12.769 20.462 12.462 L 20.462 11.538 Q 20.462 11.231 20.769 11.231 L 21.692 11.231 Q 22.000 11.231 22.000 11.538 L 22.000 12.462 Q 22.000 12.769 21.692 12.769 Z"/>' };

// src/editor/verification.ts
function verificationParts(el) {
  const x = el.x;
  const y = el.y;
  const w = Math.max(20, el.w);
  const q = Math.max(8, el.qr ?? 44);
  const gap = Math.max(0, el.gap ?? 2);
  const arrange = el.arrange === "row" ? "row" : "stack";
  const align = el.align === "left" || el.align === "right" ? el.align : "center";
  const cs = el.code?.size ?? 6.5;
  const hs = el.hint?.size ?? 6;
  const hlh = el.hint?.lh ?? 1.3;
  const ch = cs * 1.3;
  const hh = hs * hlh * 2;
  const code = { size: cs, weight: el.code?.weight ?? 600, color: el.code?.color ?? "$muted", lh: 1 };
  const hint = { size: hs, weight: el.hint?.weight ?? 400, color: el.hint?.color ?? "$muted", lh: hlh };
  if (arrange === "stack") {
    const qx2 = align === "left" ? x : align === "right" ? x + w - q : x + (w - q) / 2;
    return [
      { kind: "qr", x: qx2, y, w: q, h: q, align, size: 0, weight: 0, color: "$text", lh: 1 },
      { kind: "code", x, y: y + q + gap, w, h: ch, align, ...code },
      { kind: "hint", x, y: y + q + gap + ch + gap, w, h: hh, align, ...hint }
    ];
  }
  const space = Math.max(8, gap * 4);
  let tw = Math.max(20, w - q - space);
  const bh = ch + gap + hh;
  const ty = y + Math.max(0, (q - bh) / 2);
  let qx;
  let tx;
  let ta;
  if (align === "right") {
    qx = x + w - q;
    tx = x;
    ta = "right";
  } else if (align === "left") {
    qx = x;
    tx = x + q + space;
    ta = "left";
  } else {
    tw = Math.min(tw, 150);
    const start = x + (w - (q + space + tw)) / 2;
    qx = start;
    tx = start + q + space;
    ta = "left";
  }
  return [
    { kind: "qr", x: qx, y, w: q, h: q, align, size: 0, weight: 0, color: "$text", lh: 1 },
    { kind: "code", x: tx, y: ty, w: tw, h: ch, align: ta, ...code },
    { kind: "hint", x: tx, y: ty + ch + gap, w: tw, h: hh, align: ta, ...hint }
  ];
}

// src/editor/Shape.tsx
var import_jsx_runtime110 = __toESM(require_jsx_runtime());
function textStyle(el, design, mode) {
  const size = fontSizePt(el.size);
  return {
    fontFamily: fontStack(el.font),
    fontWeight: weightFor(el.font, el.weight ?? 400),
    fontSize: `${size}px`,
    // A line height is a multiplier of the size and a letter spacing is points (a point is a pixel here), whatever unit they were said in.
    lineHeight: lineHeightFactor(el.lh, size),
    letterSpacing: letterSpacingPt(el.ls, size) ? `${letterSpacingPt(el.ls, size)}px` : void 0,
    color: color(design, el.color ?? "$text", mode),
    // Its own alignment, else its page's, else left.
    textAlign: textAlignOf(el, TEXT_ALIGN),
    whiteSpace: el.fit ? "nowrap" : "pre-line",
    textTransform: el.upper ? "uppercase" : void 0,
    // The content of a text with a height is where its vertical position says (camaleaun/draw 0.39): the box is that tall, and `safe` keeps a content taller than it at the top.
    ...el.h && (el.verticalAlign === "center" || el.verticalAlign === "bottom") ? { display: "flex", flexDirection: "column", height: `${el.h}px`, justifyContent: el.verticalAlign === "center" ? "safe center" : "safe flex-end" } : {}
  };
}
var LOCALE = document.documentElement.lang || "en";
var LanguageContext = (0, import_element25.createContext)("");
function signatureOf(sample) {
  try {
    const sig = sample.signature ? JSON.parse(sample.signature) : null;
    return sig && sig.vw > 0 && sig.vh > 0 && Array.isArray(sig.paths) && sig.paths.length ? sig : null;
  } catch {
    return null;
  }
}
function emptyPlace(el, design, mode, opacity, fallback) {
  return /* @__PURE__ */ (0, import_jsx_runtime110.jsxs)("g", { opacity, children: [
    /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("rect", { x: el.x, y: el.y, width: el.w, height: el.h, fill: "transparent", stroke: color(design, "$muted", mode), strokeWidth: 0.75, strokeDasharray: "4 3" }),
    /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("text", { x: el.x + el.w / 2, y: el.y + el.h / 2, textAnchor: "middle", dominantBaseline: "central", fontSize: Math.min(9, el.h / 3), fill: color(design, "$muted", mode), children: stockName(el.name || fallback) })
  ] });
}
var EDGE = 10;
var unfilled = (design, fill, mode) => color(design, fill, mode) === "none";
function Shape({ el, design, mode, sample }) {
  const language = (0, import_element25.useContext)(LanguageContext);
  const opacity = el.opacity ?? 1;
  switch (el.type) {
    case "rect":
    case "group":
      return /* @__PURE__ */ (0, import_jsx_runtime110.jsxs)(import_jsx_runtime110.Fragment, { children: [
        unfilled(design, el.fill, mode) && /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("path", { d: rectPath(el.x, el.y, el.w, el.h, el.radius, el.corner), fill: "none", stroke: "transparent", strokeWidth: Math.max(el.strokeWidth || 0, EDGE), pointerEvents: "stroke" }),
        /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("path", { d: rectPath(el.x, el.y, el.w, el.h, el.radius, el.corner), fill: color(design, el.fill, mode), stroke: color(design, el.stroke, mode), strokeWidth: el.strokeWidth || 0, opacity })
      ] });
    case "signature": {
      const signer = signatureOf(sample);
      const picture = !signer && sample.signature_image ? sample.signature_image : "";
      if (picture) {
        const turn = ((el.rotation || 0) % 360 + 360) % 360;
        const swap = turn === 90 || turn === 270;
        const cx = el.x + el.w / 2;
        const cy = el.y + el.h / 2;
        const w = swap ? el.h : el.w;
        const h = swap ? el.w : el.h;
        return /* @__PURE__ */ (0, import_jsx_runtime110.jsxs)("g", { transform: turn ? `rotate(${-turn} ${cx} ${cy})` : void 0, children: [
          /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("rect", { x: cx - w / 2, y: cy - h / 2, width: w, height: h, fill: "transparent" }),
          /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("image", { href: picture, x: cx - w / 2, y: cy - h / 2, width: w, height: h, preserveAspectRatio: "xMidYMid meet", opacity })
        ] });
      }
      if (signer) {
        const turn = ((el.rotation || 0) % 360 + 360) % 360;
        const swap = turn === 90 || turn === 270;
        const cx = el.x + el.w / 2;
        const cy = el.y + el.h / 2;
        const w = swap ? el.h : el.w;
        const h = swap ? el.w : el.h;
        return /* @__PURE__ */ (0, import_jsx_runtime110.jsxs)("g", { transform: turn ? `rotate(${-turn} ${cx} ${cy})` : void 0, children: [
          /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("rect", { x: cx - w / 2, y: cy - h / 2, width: w, height: h, fill: "transparent" }),
          /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("svg", { x: cx - w / 2, y: cy - h / 2, width: w, height: h, viewBox: `0 0 ${signer.vw} ${signer.vh}`, opacity, overflow: "hidden", children: signer.paths.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("path", { d: p.d, fill: color(design, pathFill(p, el), mode), fillRule: p.rule }, i)) })
        ] });
      }
      return emptyPlace({ ...el, name: "" }, design, mode, opacity, (0, import_i18n43.__)("Signature", "evcert"));
    }
    case "svg": {
      if (svgPaths(el).length === 0) {
        return emptyPlace(el, design, mode, opacity, (0, import_i18n43.__)("Drawing", "evcert"));
      }
      return /* @__PURE__ */ (0, import_jsx_runtime110.jsxs)(import_jsx_runtime110.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("rect", { x: el.x, y: el.y, width: el.w, height: el.h, fill: "transparent" }),
        /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("svg", { x: el.x, y: el.y, width: el.w, height: el.h, viewBox: viewBoxText(el), opacity, overflow: "hidden", children: svgPaths(el).map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("path", { d: p.d, fill: color(design, pathFill(p, el), mode), fillRule: p.rule }, i)) })
      ] });
    }
    case "ellipse":
      return /* @__PURE__ */ (0, import_jsx_runtime110.jsxs)(import_jsx_runtime110.Fragment, { children: [
        unfilled(design, el.fill, mode) && /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("ellipse", { cx: el.x + el.w / 2, cy: el.y + el.h / 2, rx: el.w / 2, ry: el.h / 2, fill: "none", stroke: "transparent", strokeWidth: Math.max(el.strokeWidth || 0, EDGE), pointerEvents: "stroke" }),
        /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("ellipse", { cx: el.x + el.w / 2, cy: el.y + el.h / 2, rx: el.w / 2, ry: el.h / 2, fill: color(design, el.fill, mode), stroke: color(design, el.stroke, mode), strokeWidth: el.strokeWidth || 0, opacity })
      ] });
    case "path":
      return /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("svg", { x: el.x, y: el.y, width: el.w, height: el.h, viewBox: `0 0 ${el.vw} ${el.vh}`, preserveAspectRatio: "none", overflow: "visible", children: /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("path", { d: el.d, fill: color(design, el.fill, mode), stroke: color(design, el.stroke, mode), strokeWidth: el.strokeWidth || 0, opacity, vectorEffect: "non-scaling-stroke" }) });
    case "line": {
      const dash = el.dash === "dashed" ? "6 4" : el.dash === "dotted" ? "1 3" : void 0;
      return /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("line", { x1: el.x1, y1: el.y1, x2: el.x2, y2: el.y2, stroke: color(design, el.stroke, mode), strokeWidth: el.strokeWidth || 1, strokeDasharray: dash, strokeLinecap: "round", opacity });
    }
    case "image":
      if (!el.src) {
        return emptyPlace(el, design, mode, opacity, el.slot === "logo" ? (0, import_i18n43.__)("Logo", "evcert") : (0, import_i18n43.__)("Picture", "evcert"));
      }
      return el.src ? /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("image", { href: el.src, x: el.x, y: el.y, width: el.w, height: el.h, preserveAspectRatio: el.fit === "cover" ? "xMidYMid slice" : "xMidYMid meet", opacity }) : null;
    case "verification": {
      return /* @__PURE__ */ (0, import_jsx_runtime110.jsxs)("g", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("rect", { x: el.x, y: el.y, width: el.w, height: el.h, fill: "transparent" }),
        verificationParts(el).map(
          (part) => part.kind === "qr" ? /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("svg", { x: part.x, y: part.y, width: part.w, height: part.h, viewBox: QR_PLACEHOLDER.viewBox, opacity, className: "evcert-qr-placeholder", overflow: "visible", children: /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("g", { fill: color(design, "$text", mode), dangerouslySetInnerHTML: { __html: QR_PLACEHOLDER.markup } }) }, "qr") : /* @__PURE__ */ (0, import_jsx_runtime110.jsx)(
            Shape,
            {
              design,
              mode,
              sample,
              el: {
                id: `${el.id}-${part.kind}`,
                type: "text",
                x: part.x,
                y: part.y,
                w: part.w,
                h: part.h,
                runs: part.kind === "code" ? [{ field: "code" }] : [{ field: "verify_hint" }, { text: "\n" }, { field: "verify_url" }],
                font: el.font || DEFAULT_FONT,
                weight: part.weight,
                size: part.size,
                color: part.color,
                align: part.align,
                lh: part.lh,
                opacity: el.opacity
              }
            },
            part.kind
          )
        )
      ] });
    }
    case "qr":
      return /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("svg", { x: el.x, y: el.y, width: el.w, height: el.h, viewBox: QR_PLACEHOLDER.viewBox, opacity, className: "evcert-qr-placeholder", overflow: "visible", children: /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("g", { fill: color(design, "$text", mode), dangerouslySetInnerHTML: { __html: QR_PLACEHOLDER.markup } }) });
    case "text": {
      const style = textStyle(el, design, mode);
      return /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("foreignObject", { x: el.x, y: el.y, width: el.w, height: Math.max(heightOf(el), fontSizePt(el.size) * lineHeightFactor(el.lh, fontSizePt(el.size)) * 6), opacity, style: { overflow: "visible" }, children: /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("div", { className: "evcert-text", style: { ...style, pointerEvents: "none" }, children: (() => {
        const html = runsHtml(datedRuns(el, language ? runsIn(el, language) : runsOf(el)), sample, language ? language.replace("_", "-") : LOCALE, el.upper);
        return html.trim() ? /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("span", { style: { pointerEvents: "auto" }, dangerouslySetInnerHTML: { __html: html } }) : /* @__PURE__ */ (0, import_jsx_runtime110.jsx)("span", { className: "evcert-text__placeholder", style: { pointerEvents: "auto", opacity: 0.62 }, children: textPlaceholder() });
      })() }) });
    }
  }
  return null;
}

// src/editor/BlockCanvas.tsx
var import_jsx_runtime111 = __toESM(require_jsx_runtime());
var HANDLES = ["nw", "n", "ne", "e", "se", "s", "sw", "w"];
var SNAP = 5;
var diff = (before, after) => Object.fromEntries(Object.entries(after).filter(([key, value]) => JSON.stringify(before[key]) !== JSON.stringify(value)));
function BlockCanvas({ design, mode, sample, zoom, edges = { x: true, y: true }, svgRef, selRef, tab, editingId, overlay, onEdit, opensOnClick, placeholder, choosing, onChoose, onGroup, selection, onSelect, onPatch }) {
  const blocks2 = (0, import_data2.useSelect)((select2) => select2(import_block_editor3.store).getBlocks(), []);
  const selected = selection.ids.length === 1 ? selection.ids[0] : null;
  const many = selection.ids.length > 1 ? selection.ids : [];
  const { updateBlockAttributes } = (0, import_data2.useDispatch)(import_block_editor3.store);
  const dragRef = (0, import_element26.useRef)(null);
  const [preview, setPreview] = (0, import_element26.useState)(null);
  const [hover, setHover] = (0, import_element26.useState)(null);
  const [marquee, setMarquee] = (0, import_element26.useState)(null);
  const [peerPreview, setPeerPreview] = (0, import_element26.useState)(null);
  const [guides, setGuides] = (0, import_element26.useState)([]);
  const { w, h, safe } = design.page;
  const stored = toElements(blocks2);
  const resolved = resolveTree(inEdit(stored), design.page);
  const faded = new Set(flatten(stored).filter(viewOnly).map((el) => el.id));
  const withPreview = (tree, el) => el ? mapEl(tree, el.id, (old) => {
    const o = old;
    const next = { ...el, ox: o.ox, oy: o.oy };
    if (isGroup(el) && isGroup(o) && (el.w !== o.w || el.h !== o.h) && !flows(el)) {
      const source = findEl(stored, el.id);
      const kids = reanchorChildren(source?.children || [], { w: o.w, h: o.h }, { w: el.w, h: el.h });
      return { ...next, children: resolveTree(kids, design.page, (o.ox || 0) + el.x, (o.oy || 0) + el.y, el) };
    }
    return next;
  }) : tree;
  const shownTree = Object.values(peerPreview || {}).reduce((tree, el) => withPreview(tree, el), withPreview(resolved, preview));
  const current = findEl(shownTree, selected) || null;
  const selBox = current ? pageBox(current) : null;
  const manyBoxes = many.map((id) => findEl(shownTree, id)).filter(Boolean).map((el) => pageBox(el));
  const manyBox = manyBoxes.length ? { x: Math.min(...manyBoxes.map((b) => b.x)), y: Math.min(...manyBoxes.map((b) => b.y)), w: Math.max(...manyBoxes.map((b) => b.x + b.w)) - Math.min(...manyBoxes.map((b) => b.x)), h: Math.max(...manyBoxes.map((b) => b.y + b.h)) - Math.min(...manyBoxes.map((b) => b.y)) } : null;
  const flowed = (el) => {
    const g = parentOf(shownTree, el.id);
    return !!g && ["row", "stack", "grid"].includes(g.arrange || "");
  };
  const bg = pageColor(design, mode);
  const toPage = (event) => {
    const rect = svgRef.current.getBoundingClientRect();
    return { x: (event.clientX - rect.left) / zoom, y: (event.clientY - rect.top) / zoom };
  };
  const start = (event, drag) => {
    event.stopPropagation();
    event.target.setPointerCapture?.(event.pointerId);
    dragRef.current = { ...drag, wasSelected: selected === drag.id, moved: false };
  };
  const select = (id) => onSelect([id], id);
  const beginMarquee = (event, on) => {
    event.target.setPointerCapture?.(event.pointerId);
    const at = toPage(event);
    setMarquee({ from: at, to: at, add: event.shiftKey || event.metaKey || event.ctrlKey, on });
  };
  const onMove = (event) => {
    if (!dragRef.current && !marquee && tab === "art" && !editingId) {
      const id = event.target.closest?.("g.evcert-el")?.getAttribute("data-id");
      const over = id ? clickTarget(shownTree, id, selection.ids) : null;
      if (over !== hover) {
        setHover(over);
      }
    }
    if (marquee) {
      setMarquee({ ...marquee, to: toPage(event) });
      return;
    }
    const drag = dragRef.current;
    if (!drag) {
      return;
    }
    const p = toPage(event);
    const turn = turnOf(shownTree, drag.id);
    const away = unturn(p.x - drag.start.x, p.y - drag.start.y, turn);
    const dx = away.x;
    const dy = away.y;
    let next = drag.origin;
    let found = [];
    if (drag.kind === "move") {
      next = moved(drag.origin, dx, dy);
      const peers = drag.peers || [];
      if (!event.altKey && !turn) {
        const mine = flatten([drag.origin, ...peers]).map((e) => e.id);
        const others = flatten(resolved).filter((el) => !mine.includes(el.id) && !el.hidden && el.type !== "line").map((el) => pageBox(el));
        const boxes = [next, ...peers.map((peer) => moved(peer, dx, dy))].map((el) => pageBox(el));
        const x1 = Math.min(...boxes.map((b) => b.x));
        const y1 = Math.min(...boxes.map((b) => b.y));
        const together = { x: x1, y: y1, w: Math.max(...boxes.map((b) => b.x + b.w)) - x1, h: Math.max(...boxes.map((b) => b.y + b.h)) - y1 };
        const s = snap(together, design.page, others, SNAP / zoom);
        next = moved(next, s.dx, s.dy);
        found = s.guides;
      }
      if (peers.length) {
        const along = { x: next.x - drag.origin.x, y: next.y - drag.origin.y };
        const shiftBy = drag.origin.type === "line" ? { x: next.x1 - drag.origin.x1, y: next.y1 - drag.origin.y1 } : along;
        setPeerPreview(Object.fromEntries(peers.map((peer) => [peer.id, moved(peer, shiftBy.x, shiftBy.y)])));
      }
    } else if (drag.kind === "resize" && drag.origin.type !== "line") {
      let b = resizeBox(box(drag.origin), drag.handle || "se", dx, dy, event.shiftKey || drag.origin.type === "qr" || !!lockedRatio(drag.origin), event.altKey);
      if (drag.origin.type === "text") {
        const stored2 = findEl(design.elements, drag.origin.id);
        b = textResize(drag.handle || "se", box(drag.origin), b, stored2 ? heightMode2(stored2) : "fixed").box;
      }
      next = { ...drag.origin, ...b };
    } else if (drag.origin.type === "line") {
      const key = drag.end === 1 ? { x: "x1", y: "y1" } : { x: "x2", y: "y2" };
      let nx = drag.origin[key.x] + dx;
      let ny = drag.origin[key.y] + dy;
      if (event.shiftKey) {
        const ox = drag.end === 1 ? drag.origin.x2 : drag.origin.x1;
        const oy = drag.end === 1 ? drag.origin.y2 : drag.origin.y1;
        const angle = Math.round(Math.atan2(ny - oy, nx - ox) / (Math.PI / 4)) * (Math.PI / 4);
        const len = Math.hypot(nx - ox, ny - oy);
        nx = ox + Math.cos(angle) * len;
        ny = oy + Math.sin(angle) * len;
      }
      next = { ...drag.origin, [key.x]: nx, [key.y]: ny };
    }
    drag.moved = drag.moved || Math.abs(dx) + Math.abs(dy) > 1 / zoom;
    setGuides(found);
    setPreview(next);
  };
  const tapRef = (0, import_element26.useRef)(null);
  const onUp = () => {
    const tap = tapRef.current;
    tapRef.current = null;
    if (marquee) {
      const rect = { x: Math.min(marquee.from.x, marquee.to.x), y: Math.min(marquee.from.y, marquee.to.y), w: Math.abs(marquee.to.x - marquee.from.x), h: Math.abs(marquee.to.y - marquee.from.y) };
      setMarquee(null);
      if (rect.w + rect.h < 3 / zoom) {
        if (marquee.on) {
          select(marquee.on);
          if (tap && tap.id === marquee.on) {
            onEdit(tap);
          }
        }
        return;
      }
      const context = selection.ids.length ? commonParent(shownTree, selection.ids) : null;
      const group = context ? findEl(shownTree, context) : void 0;
      const startedIn = !!group && (() => {
        const b = pageBox(group);
        return marquee.from.x >= b.x && marquee.from.x <= b.x + b.w && marquee.from.y >= b.y && marquee.from.y <= b.y + b.h;
      })();
      const found = marqueeIds(shownTree, rect, startedIn ? context : null);
      const ids = marquee.add ? inListOrder(shownTree, [...selection.ids, ...found]) : found;
      onSelect(ids, ids[0] ?? null);
      return;
    }
    const drag = dragRef.current;
    dragRef.current = null;
    const patchOf = (id, at) => {
      const before = findEl(stored, id);
      const holder = parentOf(resolved, id);
      const space = holder ? innerPage(holder) : design.page;
      return diff(before, at.type === "line" ? at : placed2(before, box(at), space));
    };
    if (drag && preview && drag.moved) {
      if (drag.peers?.length || isGroup(drag.origin)) {
        onPatch([{ id: drag.id, patch: patchOf(drag.id, preview) }, ...Object.values(peerPreview || {}).map((peer) => ({ id: peer.id, patch: patchOf(peer.id, peer) }))]);
      } else {
        updateBlockAttributes(drag.id, patchOf(drag.id, preview));
      }
    } else if (drag && drag.peers?.length && !drag.moved) {
      select(drag.id);
    } else if (drag && drag.wasSelected && !drag.moved && drag.origin.type === "text") {
      onEdit(drag.origin);
    } else if (tap && (!drag || !drag.moved)) {
      onEdit(tap);
    }
    setPeerPreview(null);
    setPreview(null);
    setGuides([]);
  };
  const extend = (event, id) => {
    if (!selection.ids.length || !event.shiftKey && !event.metaKey && !event.ctrlKey) {
      return false;
    }
    event.stopPropagation();
    if (event.metaKey || event.ctrlKey) {
      onSelect(toggleIds(shownTree, selection.ids, id), selection.anchor ?? selection.ids[0]);
    } else {
      const anchor = selection.anchor ?? selection.ids[0];
      onSelect(rangeIds(shownTree, anchor, id), anchor);
    }
    return true;
  };
  const draw = (el, alpha = 1) => {
    if (el.hidden || editingId === el.id && el.type === "text") {
      return null;
    }
    const chain = [el];
    for (let up = parentOf(shownTree, el.id); up; up = parentOf(shownTree, up.id)) {
      chain.unshift(up);
    }
    const at = chain.findIndex((c) => c.id === selected || many.includes(c.id));
    const target = tab === "content" ? el : findEl(shownTree, clickTarget(shownTree, el.id, selection.ids)) || chain[0];
    const peers = many.includes(target.id) ? many.filter((id) => id !== target.id).map((id) => findEl(shownTree, id)).filter((peer) => !!peer && !peer.locked && !flowed(peer)) : [];
    const begin = (event) => start(event, { kind: "move", id: target.id, start: toPage(event), origin: target, peers });
    const ph = el.type === "image" && !el.src && el.slot !== "logo" ? placeholder(el, () => select(target.id), begin) : null;
    if (ph) {
      return /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("g", { children: ph }, el.id);
    }
    const shape2 = /* @__PURE__ */ (0, import_jsx_runtime111.jsx)(Shape, { el: seenWith(el, alpha), design, mode, sample });
    const inner = isGroup(el) ? /* @__PURE__ */ (0, import_jsx_runtime111.jsxs)("g", { transform: `translate(${el.x} ${el.y})`, clipPath: el.clip ? `url(#evcert-clip-${el.id})` : void 0, children: [
      el.clip && /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("clipPath", { id: `evcert-clip-${el.id}`, children: /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("rect", { width: Math.max(0, el.w), height: Math.max(0, el.h) }) }),
      el.children.map((child) => draw(child, alpha * (el.opacity ?? 1))),
      choosing === el.id && !(el.children || []).length && /* @__PURE__ */ (0, import_jsx_runtime111.jsx)(Variations, { group: el, onChoose: (arrange) => onChoose(el.id, arrange) })
    ] }) : null;
    const whole = /* @__PURE__ */ (0, import_jsx_runtime111.jsxs)(import_jsx_runtime111.Fragment, { children: [
      shape2,
      inner
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime111.jsx)(
      "g",
      {
        "data-id": el.id,
        className: `evcert-el${el.locked ? " is-locked" : ""}${faded.has(el.id) ? " is-faded" : ""}`,
        onDoubleClick: (event) => {
          event.stopPropagation();
          const down = tab !== "content" && at >= 0 && at + 1 < chain.length ? chain[at + 1] : null;
          if (down) {
            select(down.id);
            if (down.type === "text" && opensOnClick?.(down)) {
              onEdit(down);
            }
            return;
          }
          onEdit(el);
        },
        onPointerDown: (event) => {
          if (tab === "content" && el.type !== "text") {
            return;
          }
          event.stopPropagation();
          if ((event.shiftKey || event.metaKey || event.ctrlKey) && extend(event, target.id)) {
            return;
          }
          tapRef.current = tab !== "content" && target.id === el.id && el.type === "text" && !(many.length > 1 && many.includes(target.id)) && opensOnClick?.(el) ? el : null;
          if (target.locked && tab !== "content" && !(many.length > 1 && many.includes(target.id))) {
            beginMarquee(event, target.id);
            return;
          }
          if (!(many.length > 1 && many.includes(target.id) && tab !== "content")) {
            select(target.id);
          }
          if (tab === "content") {
            onEdit(el);
            return;
          }
          if (!target.locked && !flowed(target)) {
            begin(event);
          } else {
            dragRef.current = null;
          }
        },
        children: el.rotation && el.type !== "line" ? /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("g", { transform: `rotate(${el.rotation} ${el.x + el.w / 2} ${el.y + heightOf(el) / 2})`, children: whole }) : whole
      },
      el.id
    );
  };
  return /* @__PURE__ */ (0, import_jsx_runtime111.jsxs)("svg", { ref: svgRef, className: "evcert-canvas", width: w * zoom, height: h * zoom, viewBox: `0 0 ${w} ${h}`, onPointerMove: onMove, onPointerUp: onUp, onPointerLeave: () => setHover(null), onPointerDown: (event) => tab === "art" && beginMarquee(event, null), children: [
    /* @__PURE__ */ (0, import_jsx_runtime111.jsxs)("defs", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime111.jsxs)("pattern", { id: "evcert-checker", width: "12", height: "12", patternUnits: "userSpaceOnUse", children: [
        /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("rect", { width: "12", height: "12", fill: "#ffffff" }),
        /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("rect", { width: "6", height: "6", fill: "#f0f0f1" }),
        /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("rect", { x: "6", y: "6", width: "6", height: "6", fill: "#f0f0f1" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("clipPath", { id: "evcert-page", children: /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("rect", { x: 0, y: 0, width: w, height: h }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("rect", { className: "evcert-sheet", x: 0, y: 0, width: w, height: h, fill: bg === "transparent" || bg === "none" ? "url(#evcert-checker)" : bg }),
    /* @__PURE__ */ (0, import_jsx_runtime111.jsxs)("g", { clipPath: "url(#evcert-page)", children: [
      shownTree.map((top) => draw(top)),
      overlay
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime111.jsxs)("g", { className: "evcert-guides", pointerEvents: "none", children: [
      edges.x && edges.y ? /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("rect", { x: 0, y: 0, width: w, height: h, className: "evcert-trim" }) : /* @__PURE__ */ (0, import_jsx_runtime111.jsxs)(import_jsx_runtime111.Fragment, { children: [
        edges.x && /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("line", { x1: 0, y1: 0, x2: 0, y2: h, className: "evcert-trim" }),
        edges.x && /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("line", { x1: w, y1: 0, x2: w, y2: h, className: "evcert-trim" }),
        edges.y && /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("line", { x1: 0, y1: 0, x2: w, y2: 0, className: "evcert-trim" }),
        edges.y && /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("line", { x1: 0, y1: h, x2: w, y2: h, className: "evcert-trim" })
      ] }),
      safe > 0 && /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("rect", { x: safe, y: safe, width: w - safe * 2, height: h - safe * 2, className: "evcert-safe" }),
      guides.map(
        (g, i) => g.kind === "gap" ? null : g.axis === "x" ? /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("line", { x1: g.at, x2: g.at, y1: 0, y2: h, className: "evcert-snap" }, i) : /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("line", { y1: g.at, y2: g.at, x1: 0, x2: w, className: "evcert-snap" }, i)
      )
    ] }),
    hover && !dragRef.current && !marquee && !selection.ids.includes(hover) && tab === "art" && !editingId && (() => {
      const over = findEl(shownTree, hover);
      const b = over ? pageBox(over) : null;
      return b ? /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("rect", { className: "evcert-hover", x: b.x, y: b.y, width: Math.max(1, b.w), height: Math.max(1, b.h) }) : null;
    })(),
    marquee && (marquee.from.x !== marquee.to.x || marquee.from.y !== marquee.to.y) && /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("rect", { className: "evcert-marquee", x: Math.min(marquee.from.x, marquee.to.x), y: Math.min(marquee.from.y, marquee.to.y), width: Math.abs(marquee.to.x - marquee.from.x), height: Math.abs(marquee.to.y - marquee.from.y) }),
    many.length > 1 && tab === "art" && !editingId && /* @__PURE__ */ (0, import_jsx_runtime111.jsxs)("g", { className: "evcert-selection is-many", children: [
      !dragRef.current?.moved && many.map((id) => {
        const el = findEl(shownTree, id);
        const b = el ? pageBox(el) : null;
        return b ? /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("rect", { className: "evcert-selection__fill", x: b.x, y: b.y, width: Math.max(4 / zoom, b.w), height: Math.max(4 / zoom, b.h) }, id) : null;
      }),
      manyBox && /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("rect", { ref: selRef, className: "evcert-selection__bounds", x: manyBox.x, y: manyBox.y, width: Math.max(1, manyBox.w), height: Math.max(1, manyBox.h) })
    ] }),
    current && selBox && tab === "art" && !editingId && /* @__PURE__ */ (0, import_jsx_runtime111.jsxs)("g", { className: "evcert-selection", transform: turnsOf(shownTree, current.id).map((t) => `rotate(${t.turn} ${t.cx} ${t.cy})`).join(" ") || void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("rect", { ref: selRef, x: selBox.x, y: selBox.y, width: Math.max(1, selBox.w), height: Math.max(1, selBox.h) }),
      current.type === "line" ? [1, 2].map((end) => /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("circle", { cx: end === 1 ? current.x1 : current.x2, cy: end === 1 ? current.y1 : current.y2, r: 5 / zoom, onPointerDown: (event) => start(event, { kind: "point", id: current.id, end, start: toPage(event), origin: current }) }, end)) : !current.locked && !flowed(current) && HANDLES.map((hd) => {
        const hx = selBox.x + (hd.includes("w") ? 0 : hd.includes("e") ? selBox.w : selBox.w / 2);
        const hy = selBox.y + (hd.includes("n") ? 0 : hd.includes("s") ? selBox.h : selBox.h / 2);
        const s = 8 / zoom;
        return /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("rect", { className: `evcert-handle is-${hd}`, x: hx - s / 2, y: hy - s / 2, width: s, height: s, onPointerDown: (event) => start(event, { kind: "resize", id: current.id, handle: hd, start: toPage(event), origin: current }) }, hd);
      })
    ] })
  ] });
}
function Variations({ group, onChoose }) {
  const options = VARIATIONS;
  return /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("foreignObject", { x: 0, y: 0, width: Math.max(0, group.w), height: Math.max(0, group.h), onPointerDown: (event) => event.stopPropagation(), children: /* @__PURE__ */ (0, import_jsx_runtime111.jsxs)("div", { className: "evcert-variations", role: "group", "aria-label": (0, import_i18n44.__)("Choose a layout for the group", "evcert"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("p", { className: "evcert-variations__title", children: (0, import_i18n44.__)("Group: choose a layout", "evcert") }),
    /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("div", { className: "evcert-variations__list", children: options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime111.jsx)(import_components36.Button, { className: "evcert-variations__option", icon: o.icon, iconSize: 24, label: o.label, showTooltip: true, onClick: () => onChoose(o.arrange), children: /* @__PURE__ */ (0, import_jsx_runtime111.jsx)("span", { children: o.label }) }, o.label)) })
  ] }) });
}

// src/editor/Editor.tsx
var import_url = __toESM(require_url());

// src/editor/SavedState.tsx
var import_components37 = __toESM(require_components());
var import_compose3 = __toESM(require_compose());
var import_element27 = __toESM(require_element());
var import_i18n45 = __toESM(require_i18n());

// src/editor/save-state.ts
function savedState(status, forced) {
  if (status === "saving") {
    return "saving";
  }
  if (status === "saved" || status === "dirty" && forced) {
    return "saved";
  }
  return status === "dirty" ? "unsaved" : null;
}

// src/editor/SavedState.tsx
var import_jsx_runtime112 = __toESM(require_jsx_runtime());
function SavedState({ status }) {
  const [forced, setForced] = (0, import_element27.useState)(false);
  const previous = (0, import_compose3.usePrevious)(status);
  (0, import_element27.useEffect)(() => {
    if (previous === "saving" && status !== "saving") {
      setForced(true);
      const timer = window.setTimeout(() => setForced(false), 1e3);
      return () => window.clearTimeout(timer);
    }
    return void 0;
  }, [status]);
  const state = savedState(status, forced);
  if (!state) {
    return null;
  }
  const text2 = { saving: (0, import_i18n45.__)("Saving\u2026", "evcert"), saved: (0, import_i18n45.__)("Saved", "evcert"), unsaved: (0, import_i18n45.__)("Unsaved changes", "evcert") }[state];
  return /* @__PURE__ */ (0, import_jsx_runtime112.jsx)(
    import_components37.Button,
    {
      className: `evcert-saved-state is-${state}${state === "saving" ? " components-animate__loading" : ""}`,
      variant: "tertiary",
      size: "compact",
      icon: state === "saved" ? check_default : state === "saving" ? cloud_default : void 0,
      disabled: true,
      accessibleWhenDisabled: true,
      children: text2
    }
  );
}

// src/editor/zoom.ts
var ZOOM_MIN = 0.1;
var ZOOM_MAX = 8;
var FIT_MAX = 3;
var isFit = (mode) => typeof mode === "string";
function fitScale(mode, page, area, padding = 0) {
  const w = (area.w - padding * 2) / page.w;
  const h = (area.h - padding * 2) / page.h;
  if (!(area.w > 0 && area.h > 0) || !(w > 0) || !(h > 0)) {
    return null;
  }
  const scale = mode === "horizontal" ? w : mode === "vertical" ? h : Math.min(w, h);
  return Math.max(ZOOM_MIN, Math.min(FIT_MAX, scale));
}

// src/editor/style.scss
if (typeof document !== "undefined" && true && !document.head.querySelector("style[data-wp-hash='fe6b9b28bd']")) {
  const style = document.createElement("style");
  style.setAttribute("data-wp-hash", "fe6b9b28bd");
  style.appendChild(document.createTextNode('.evcert-editor{background:#fff;bottom:0;color:#1e1e1e;display:flex;flex-direction:column;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:13px;left:0;position:fixed;right:0;top:var(--wp-admin--admin-bar--height,32px);z-index:1000}.evcert-header{align-items:center;background:#fff;border-bottom:1px solid #e0e0e0;display:grid;flex:none;grid-template-columns:1fr auto 1fr;height:64px;padding:0 8px}.evcert-header-left,.evcert-header-right{align-items:center;display:flex;gap:8px}.evcert-header-right{justify-content:flex-end}.evcert-inserter-toggle.components-button{height:32px;justify-content:center;min-width:32px;padding:0;width:32px}.evcert-mode-switch{background:#f0f0f0;border-radius:4px;display:flex;margin-left:8px;padding:2px}.evcert-mode-switch .components-button.is-pressed{background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.15);color:#1e1e1e}.evcert-document-bar{align-items:center;background:#f0f0f0;border:0;border-radius:4px;color:#1e1e1e;cursor:pointer;display:flex;font-size:13px;gap:4px;height:36px;justify-content:center;min-width:min(460px,40vw);padding:0 16px}.evcert-document-bar:hover{background:#e0e0e0}.evcert-document-title{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.evcert-document-type{color:#757575;flex-shrink:0;white-space:nowrap}.evcert-saved-state.components-button{align-items:center;color:#757575;display:flex;overflow:hidden;padding:12px 4px;white-space:nowrap;width:28px}.evcert-saved-state.components-button[aria-disabled=true],.evcert-saved-state.components-button[aria-disabled=true]:hover{background:transparent;color:#757575}.evcert-saved-state.components-button svg{display:inline-block;fill:currentColor;flex:0 0 auto;margin-right:8px}@media (min-width:600px){.evcert-saved-state.components-button{padding:8px 12px;width:auto}.evcert-saved-state.components-button svg{margin-right:0}}.evcert-body{display:flex;flex:1;min-height:0}.evcert-left-panel{background:#fff;border-right:1px solid #e0e0e0;flex:none;overflow:auto;width:350px}.evcert-left-panel .evcert-sidebar-tabs{padding-left:0}.evcert-left-panel .evcert-sidebar-tabs>button[role=tab]{padding:0 16px}.evcert-layers-panel{padding:4px}.evcert-left-panel .block-editor-list-view-leaf.is-selected .block-editor-list-view-block__menu-cell{box-shadow:inset .5px 0 0 hsla(0,0%,100%,.14)}.evcert-panel-header{align-items:center;border-bottom:1px solid #e0e0e0;display:flex;height:48px;justify-content:space-between;padding:0 8px 0 16px}.evcert-sidebar{background:#fff;border-left:1px solid #e0e0e0;flex:none;overflow:auto;width:280px}.evcert-sidebar-tabs{align-items:center;background:#fff;border-bottom:1px solid #e0e0e0;display:flex;height:48px;padding:0 8px 0 0;position:sticky;top:0;z-index:10}.evcert-sidebar-tabs>button[role=tab]{background:none;border:0;border-bottom:2px solid transparent;color:#1e1e1e;cursor:pointer;font-size:13px;height:48px;padding:0 16px}.evcert-sidebar-tabs>button[role=tab].is-active{border-bottom-color:var(--wp-admin-theme-color,#3858e9);font-weight:500}.evcert-sidebar-tabs>button[role=tab]:disabled{color:#a7aaad;cursor:default}.evcert-sidebar-tabs .evcert-sidebar-close{margin-left:auto}.evcert-footer{align-items:center;background:#fff;border-top:1px solid #e0e0e0;display:flex;flex:none;font-size:13px;height:24px;justify-content:space-between;padding:0 8px 0 16px}.evcert-breadcrumb button{background:none;border:0;cursor:pointer;font-size:13px;padding:0}.evcert-stage{display:flex;flex:1;min-width:0;outline:none;padding:24px}.evcert-stage.is-fit-full{padding:0}.evcert-stage.is-fit-flush .evcert-sheet{filter:none}.evcert-stage{overflow:auto}.evcert-stage.is-waiting{visibility:hidden}.evcert-stage.is-panning{cursor:grab}.evcert-stage.is-panning *{cursor:grab!important}.evcert-stage.is-grabbing,.evcert-stage.is-grabbing *{cursor:grabbing!important}.evcert-stage{background:#f0f0f0;touch-action:none}.evcert-editor.is-dark .evcert-stage{background:#2f2f2f}.evcert-canvas{background:transparent;flex:none;margin:auto;overflow:visible;user-select:none}.evcert-sheet{filter:drop-shadow(0 2px 8px rgba(0,0,0,.12)) drop-shadow(0 12px 32px rgba(0,0,0,.08))}.evcert-el{cursor:move}.evcert-el.is-locked{cursor:default}.evcert-text{margin:0}.evcert-text strong{font-weight:600}.evcert-guides .evcert-trim{fill:none;stroke:rgba(0,0,0,.25);stroke-width:.5}.evcert-guides .evcert-safe{fill:none;opacity:.6;stroke:#d63638;stroke-dasharray:4 3;stroke-width:.6}.evcert-guides .evcert-snap{stroke:#e26f56;stroke-width:.8}.evcert-selection>rect:first-child{fill:none;pointer-events:none;stroke:var(--wp-admin-theme-color,#3858e9);stroke-width:1;vector-effect:non-scaling-stroke}.evcert-selection .evcert-handle,.evcert-selection circle{fill:#fff;stroke:var(--wp-admin-theme-color,#3858e9);stroke-width:1;vector-effect:non-scaling-stroke}.evcert-selection .is-nw,.evcert-selection .is-se{cursor:nwse-resize}.evcert-selection .is-ne,.evcert-selection .is-sw{cursor:nesw-resize}.evcert-selection .is-n,.evcert-selection .is-s{cursor:ns-resize}.evcert-selection .is-e,.evcert-selection .is-w{cursor:ew-resize}.evcert-selection circle{cursor:crosshair}.evcert-slot{background:#f0f0f1;border-radius:8px;color:#50575e;font-size:11px;padding:1px 6px}.evcert-row{display:flex;gap:8px}.evcert-row>*{flex:1;min-width:0}.evcert-actions{display:flex;flex-wrap:wrap;gap:4px}.evcert-insert{display:grid;gap:8px;grid-template-columns:repeat(3,1fr);padding:16px}.evcert-insert-item{align-items:center;background:none;border:0;border-radius:2px;color:#1e1e1e;cursor:pointer;display:flex;flex-direction:column;font-size:13px;gap:8px;padding:16px 4px 12px}.evcert-insert-item:hover{background:#f0f0f0;color:var(--wp-admin-theme-color,#3858e9)}.evcert-insert-icon{font-size:22px;line-height:1}.evcert-layers{list-style:none;margin:0;min-width:280px;padding:8px}.evcert-layers li{align-items:center;border-radius:6px;display:flex;gap:4px}.evcert-layers li.is-selected{background:#f0f6fc}.evcert-layers li button{background:none;border:0;cursor:pointer;padding:6px}.evcert-layers .evcert-layer-name{align-items:center;display:flex;flex:1;gap:6px;text-align:left}.evcert-colors .evcert-color-row{align-items:center;display:grid;gap:8px;grid-template-columns:1fr 72px 72px;margin-bottom:6px}.evcert-colors .evcert-color-row input{font-family:monospace;width:100%}.evcert-colors .evcert-color-row label small{color:#757575;display:block}.evcert-color-field{align-items:center;display:flex;gap:8px;margin:8px 0}.evcert-color-field>span{min-width:60px}.evcert-color-field code{font-size:11px}.evcert-swatch{background-image:linear-gradient(45deg,#ccc 25%,transparent 0),linear-gradient(-45deg,#ccc 25%,transparent 0);background-size:8px 8px;border:1px solid rgba(0,0,0,.2);border-radius:50%;cursor:pointer;display:inline-block;height:22px;padding:0;vertical-align:middle;width:22px}.evcert-color-popover .evcert-var-list{display:flex;flex-direction:column;gap:2px}.evcert-color-popover .evcert-var-list button{align-items:center;background:none;border:0;cursor:pointer;display:flex;gap:8px;padding:4px;text-align:left}.evcert-inspector{padding:16px}.evcert-inspector header{align-items:center;display:flex;gap:8px;margin-bottom:12px}.evcert-section-title{font-size:11px;font-weight:500;margin:24px 0 8px;text-transform:uppercase}.evcert-meta{color:#757575}@media (max-width:782px){.evcert-stage{padding:12px}.evcert-editor{top:46px}.evcert-header-center{display:none}.evcert-header{grid-template-columns:1fr auto}.evcert-left-panel,.evcert-sidebar{border:0;border-top:1px solid #e0e0e0;bottom:24px;box-shadow:0 -8px 24px rgba(0,0,0,.12);left:0;max-height:50vh;position:fixed;right:0;width:auto;z-index:5}}.evcert-field-text{margin-bottom:16px}.evcert-field-text-label{font-size:11px;font-weight:500;margin-bottom:8px;text-transform:uppercase}.evcert-field-text-toolbar{display:flex;gap:4px;margin-bottom:4px}.evcert-field-text-input{border:1px solid #949494;border-radius:2px;line-height:1.8;min-height:64px;outline:none;padding:8px 10px;white-space:pre-wrap}.evcert-field-text-input:focus{border-color:var(--wp-admin-theme-color,#3858e9);box-shadow:0 0 0 1px var(--wp-admin-theme-color,#3858e9)}.evcert-chip{background:color-mix(in srgb,currentColor 12%,transparent);border:1px solid color-mix(in srgb,currentColor 35%,transparent);border-radius:4px;color:inherit;cursor:pointer;display:inline-block;font-size:12px;line-height:20px;margin:0 1px;padding:0 8px;user-select:none;white-space:nowrap}.evcert-chip:hover{border-color:var(--wp-admin-theme-color,#3858e9)}.evcert-chip-popover{padding:12px;width:260px}.evcert-chip-sample{color:#757575}.evcert-inserter-toggle.components-button svg{transition:transform .2s cubic-bezier(.165,.84,.44,1)}.evcert-inserter-toggle.components-button.is-pressed svg{transform:rotate(45deg)}.evcert-document-bar{height:32px;width:min(100%,450px)}.evcert-inserter{display:flex;flex-direction:column;height:100%}.evcert-inserter__header{align-items:center;border-bottom:1px solid #e0e0e0;display:flex;flex:none;height:48px;justify-content:space-between;padding:0 8px 0 16px}.evcert-inserter__search{background:#fff;padding:16px;position:sticky;top:0}.evcert-inserter__list{display:flex;flex-wrap:wrap;padding:0 8px 16px}.evcert-inserter__item.components-button{color:#1e1e1e;flex-direction:column;font-size:13px;height:auto;justify-content:flex-start;padding:8px;width:33.33%}.evcert-inserter__item.components-button:hover{color:var(--wp-admin-theme-color,#3858e9)}.evcert-inserter__item-icon{border-radius:2px;padding:12px 20px}.evcert-inserter__item-icon svg{fill:currentColor}.evcert-inserter__item-title{font-size:12px;padding:4px 2px 8px;text-align:center}.evcert-inserter__empty{color:#757575;padding:16px}.evcert-element-toolbar-popover{width:max-content}.components-popover.evcert-element-toolbar-popover{z-index:99998}.evcert-element-toolbar-popover .components-popover__content{overflow:visible}.evcert-element-toolbar.components-accessible-toolbar{background:#fff;border:1px solid #1e1e1e;border-radius:2px;min-height:48px;width:max-content}.evcert-element-toolbar.components-accessible-toolbar .components-toolbar-group{border:0;border-right:1px solid #ddd;min-height:46px;min-width:max-content}.evcert-element-toolbar.components-accessible-toolbar .components-toolbar-group:last-child{border-right:0}.evcert-inspector{padding:0}.evcert-card{align-items:center;border-bottom:1px solid #e0e0e0;display:grid;gap:4px 12px;grid-template-columns:24px minmax(0,1fr);padding:16px}.evcert-card__icon{flex:none}.evcert-card__icon svg{fill:currentColor}.evcert-card__title{align-items:center;display:flex;font-size:13px;font-weight:600;gap:8px;line-height:24px;margin:0}.evcert-card .evcert-card__variations{background:transparent;border:0;box-shadow:none;grid-column:1/-1;justify-self:start;margin-top:4px;width:auto}.evcert-card .evcert-card__variations button{color:#707070}.evcert-card .evcert-card__variations button[aria-checked=true]{color:#1e1e1e}.evcert-card__description{color:#1e1e1e;font-size:13px;grid-column:1/-1;margin:0}.evcert-template-card{border-bottom:1px solid #e0e0e0;padding:16px}.evcert-template-card__header{display:flex;justify-content:space-between}.evcert-template-card__icon{flex:0 0 24px;height:24px;width:24px}.evcert-template-card__title.evcert-template-card__title{flex:1 1 0;font-size:13px;font-weight:600;line-height:20px;margin:0;min-width:0;overflow-wrap:anywhere}.evcert-template-card__title-name{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;padding:2px 0}.evcert-template-card__actions .components-button{flex-shrink:0}.evcert-inspector__section{border-bottom:1px solid #e0e0e0;padding:16px}.evcert-inspector .components-tools-panel{border-bottom:1px solid #e0e0e0;border-top:0}.evcert-color-items{border:1px solid #ddd;border-radius:2px;grid-column:1/-1}.evcert-color-items>*+*{border-top:1px solid #ddd}.evcert-color-item,.evcert-color-item__toggle.components-button{width:100%}.evcert-radius__header{margin-bottom:8px}.evcert-radius__legend{font-size:11px;font-weight:500;text-transform:uppercase}.evcert-radius__corners{display:flex;flex-direction:column;gap:8px}.evcert-grid-2{display:grid;gap:8px;grid-template-columns:1fr 1fr}.evcert-suffix{color:#757575;font-size:12px;padding-right:8px}.evcert-panel-row{align-items:flex-start!important;min-height:32px;width:100%}.evcert-panel-row__label{align-items:center;box-sizing:border-box;display:flex;flex-shrink:0;line-height:20px;min-height:32px;width:38%}.evcert-panel-row__control{align-items:center;display:flex;flex-grow:1;min-height:32px}.evcert-panel-row__control .components-button{height:auto;max-width:100%;min-height:32px;text-align:left;white-space:normal}.evcert-row-popover{display:flex;flex-direction:column;gap:16px;padding:16px;width:248px}.evcert-section-heading{font-size:13px;font-weight:500;margin:0 0 8px}.evcert-palette .components-item{cursor:pointer}.evcert-palette__name{font-size:13px}.evcert-palette>.components-dropdown{display:block;width:100%}.evcert-palette>.components-dropdown+.components-dropdown{border-top:1px solid #ddd}.evcert-loading{align-items:center;display:flex;flex:1;justify-content:center}.evcert-gap line{stroke:#e01e8c;stroke-width:1;vector-effect:non-scaling-stroke}.evcert-gap text{fill:#e01e8c;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-weight:600}.evcert-radius__linked>:first-child{flex:0 0 96px}.evcert-radius__linked>:last-child{flex:1}.evcert-font-size{border:0;display:contents;margin:0;padding:0}.evcert-font-size__header{height:16px;margin-bottom:8px}.evcert-font-size__label.components-base-control__label{display:flex;gap:4px;justify-content:flex-start;margin-bottom:0}.evcert-font-size__toggle.components-button{margin-top:-4px}.evcert-stepped{border:0;display:contents;margin:0;padding:0}.evcert-stepped__header{height:16px;margin-bottom:8px}.evcert-stepped__toggle.components-button{margin-top:-4px}.evcert-font-size__select{display:block;width:100%}.evcert-font-size__select-button.components-button{background:#fff;border:1px solid #949494;border-radius:2px;color:#1e1e1e;font-size:13px;font-weight:400;height:40px;justify-content:space-between;padding:0 12px;width:100%}.evcert-font-size__select-button.components-button:focus-visible,.evcert-font-size__select-button.components-button[aria-expanded=true]{border-color:var(--wp-admin-theme-color,#3858e9);box-shadow:0 0 0 1px var(--wp-admin-theme-color,#3858e9)}.evcert-font-size__popover .components-popover__content{min-width:220px}.evcert-anchors{display:flex;flex-direction:column;gap:12px}.evcert-anchors__align{display:flex;flex-direction:column;gap:8px}.evcert-anchors .is-invalid input{border-color:#cc1818}.evcert-element-toolbar.components-accessible-toolbar .components-dropdown,.evcert-element-toolbar.components-accessible-toolbar .components-dropdown-menu{display:flex;height:100%}.evcert-element-toolbar.components-accessible-toolbar .components-toolbar-group .components-dropdown>.components-button:not(.has-icon),.evcert-element-toolbar.components-accessible-toolbar .components-toolbar-group>.components-button.has-text{padding:0 12px}.evcert-image-ph{container-type:size;cursor:move;height:100%;width:100%}.evcert-image-ph .evcert-image-placeholder{box-sizing:border-box;height:100%;min-height:0;min-width:0;overflow:hidden;width:100%}.evcert-image-ph .evcert-image-placeholder .components-placeholder__fieldset{flex-wrap:wrap;gap:8px}.evcert-image-ph .evcert-image-placeholder button{cursor:pointer}@container (max-width: 300px) or (max-height: 190px){.evcert-image-placeholder.components-placeholder{gap:8px;padding:8px}.evcert-image-placeholder .components-placeholder__instructions{display:none}}@container (max-width: 210px) or (max-height: 130px){.evcert-image-placeholder .components-placeholder__fieldset{display:none}.evcert-image-placeholder.components-placeholder{align-items:center;justify-content:center}}@container (max-width: 110px) or (max-height: 56px){.evcert-image-placeholder .components-placeholder__label{font-size:0;margin:0}.evcert-image-placeholder .components-placeholder__label svg{margin:0}}.evcert-replace-popover__url,.evcert-url-popover{min-width:260px;padding:8px}.evcert-replace-popover__label{color:#757575;font-size:11px;font-weight:500;margin:0 0 8px;text-transform:uppercase}.evcert-replace-popover .components-popover__content{padding:0}.evcert-replace-popover .components-menu-group{border-bottom:1px solid #ddd;padding:8px}.evcert-svg-panel__header{margin-bottom:8px}.evcert-svg-panel__header .evcert-section-heading{margin:0}.evcert-length__header{margin-bottom:8px}.evcert-length__header .evcert-length__label{flex:1}.evcert-length__header .components-button{flex:none}.evcert-anchors__fill{margin-top:16px}.evcert-anchor-menu .components-button.has-icon{height:24px;min-width:24px;padding:0;width:24px}.evcert-length__label{font-size:11px;font-weight:500;line-height:1.4;text-transform:uppercase}.evcert-svg-path.components-item{padding:4px 8px}.evcert-svg-path__swatch.components-button{flex-shrink:0;height:auto;margin-right:4px;min-width:0;padding:4px}.evcert-svg-path__d{flex:1;min-width:0}.evcert-svg-path__d input{font-family:Menlo,Consolas,monaco,monospace;font-size:12px}.evcert-svg-path__d.is-invalid input{border-color:#cc1818}.evcert-code textarea{font-family:Menlo,Consolas,monaco,monospace;font-size:12px}.evcert-code.is-invalid textarea{border-color:#cc1818}.evcert-length{min-width:0}.evcert-chip.is-selected{outline:2px solid var(--wp-admin-theme-color,#3858e9);outline-offset:1px}.evcert-svg-panel__open{margin-top:12px}.components-modal__screen-overlay.evcert-svg-editor-overlay{background:rgba(0,0,0,.7);box-sizing:border-box;padding:30px}.components-modal__frame.evcert-svg-editor{border-radius:0;box-shadow:none;height:100%;margin:0;max-height:none;max-width:none;position:relative;width:100%}.evcert-svg-editor .components-modal__header .components-button{align-items:center;box-sizing:border-box;color:#646970;display:flex;height:52px;justify-content:center;min-width:0;padding:0;position:absolute;right:0;top:0;width:52px;z-index:1000}.evcert-svg-editor .components-modal__header .components-button svg{display:none}.evcert-svg-editor .components-modal__header .components-button:before{content:"\\f158";font:normal 20px/20px dashicons}.evcert-svg-editor .components-modal__header .components-button:focus,.evcert-svg-editor .components-modal__header .components-button:hover{color:#135e96}.evcert-svg-editor .components-modal__header{border-bottom:1px solid #dcdcde;box-sizing:border-box;height:56px;margin:0;padding:0 16px}.evcert-svg-editor .components-modal__header .components-modal__header-heading{font-size:22px;font-weight:600;line-height:1.3}.evcert-svg-editor .components-modal__content{margin-top:56px;overflow:hidden;padding:0}.evcert-svg-editor .components-modal__children-container,.evcert-svg-editor .components-modal__content{display:flex;flex:1;flex-direction:column;min-height:0}.evcert-svg-editor__body{display:grid;flex:1;grid-template-columns:minmax(0,1fr) 281px;min-height:0}.evcert-svg-editor__preview{align-items:center;container-type:size;display:flex;justify-content:center;min-height:0;padding:16px}.evcert-svg-editor__preview svg{aspect-ratio:var(--evcert-ratio,1);background:repeating-conic-gradient(#e0e0e0 0 25%,#fff 0 50%) 0 0/16px 16px;overflow:hidden;width:min(100cqw,100cqh * var(--evcert-ratio,1))}.evcert-svg-editor__fields{border-left:1px solid #e0e0e0;min-height:0;min-width:0;overflow-x:hidden;overflow-y:auto}.evcert-mover--inline{display:flex;flex-shrink:0}.evcert-mover--inline .components-button{height:24px;justify-content:center;min-width:24px;padding:0;width:24px}.evcert-mover--inline .components-button svg{height:24px;width:24px}.evcert-svg-path__link{flex:1;min-width:0}.evcert-svg-path__d-link.components-button{display:block;font-family:Menlo,Consolas,monaco,monospace;font-size:12px;overflow:hidden;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}.evcert-svg-path__popover{max-width:calc(100vw - 32px);padding:12px;width:420px}.evcert-svg-path__popover textarea{font-family:Menlo,Consolas,monaco,monospace;font-size:12px;min-height:160px}.evcert-svg-tab__again{align-items:flex-end;display:flex;flex-direction:column;margin:0;padding:8px 16px 0}.evcert-svg-tab__again .evcert-svg-code__problem{align-self:stretch;font-size:12px;margin:4px 0 0;text-align:start}.evcert-svg-code{display:flex;flex-direction:column;min-height:0;padding:16px}.evcert-svg-code .components-base-control,.evcert-svg-code .components-base-control__field{display:flex;flex:1;flex-direction:column;min-height:0}.evcert-svg-code textarea{flex:1;font-family:Menlo,Consolas,monospace;font-size:12px;height:100%;line-height:1.5;min-height:160px;white-space:pre}.evcert-svg-code__problem{color:#cc1818;margin:8px 0 0}.evcert-svg-editor__footer{border-top:1px solid #dcdcde;display:flex;gap:8px;justify-content:flex-end;margin:0;padding:16px}.evcert-svg-editor__body,.evcert-svg-editor__body *,.evcert-svg-editor__footer,.evcert-svg-editor__footer *,.evcert-svg-tab__again,.evcert-svg-tab__again *,.evcert-svg-tab__content,.evcert-svg-tab__content *{box-sizing:border-box}.evcert-svg-editor__body,.evcert-svg-editor__footer,.evcert-svg-tab__again{color:#1e1e1e;font-size:13px}.evcert-svg-panel .evcert-section-heading{color:#1e1e1e}@media (max-width:782px){.evcert-svg-editor__body{grid-template-columns:1fr;grid-template-rows:200px minmax(0,1fr)}.evcert-svg-editor__fields{border-left:0;border-top:1px solid #e0e0e0}}.evcert-preview-dropdown__note{color:#757575;font-size:12px;margin:0;max-width:240px;padding:8px 12px 12px}.evcert-view-badge{color:#757575;margin-left:auto;margin-right:8px}.evcert-snackbar{bottom:40px;left:16px;position:fixed;z-index:100000}.evcert-import-modal{max-width:560px}.evcert-import-modal p{margin-top:0}.evcert-import-modal .components-notice{margin:16px 0 0}.evcert-import-modal__drop{align-items:center;border:1px dashed #949494;border-radius:2px;display:flex;gap:12px;padding:24px;position:relative}.evcert-import-modal__footer{display:flex;gap:8px;justify-content:flex-end;margin-top:24px}.evcert-field-text-input.is-placeholder,.evcert-text--editing.is-placeholder{position:relative}.evcert-field-text-input.is-placeholder:before,.evcert-text--editing.is-placeholder:before{content:attr(data-placeholder);display:flex;flex-direction:column;inset:0;justify-content:inherit;opacity:.62;pointer-events:none;position:absolute;white-space:pre-line}.evcert-field-text-input.is-placeholder:not(:empty):not(:has(>br:only-child)):before,.evcert-text--editing.is-placeholder:not(:empty):not(:has(>br:only-child)):before{content:none}.evcert-field-text-input.is-placeholder:focus-within:before,.evcert-field-text-input.is-placeholder:focus:before,.evcert-text--editing.is-placeholder:focus-within:before,.evcert-text--editing.is-placeholder:focus:before{opacity:.45}.evcert-field-text-input.is-placeholder.is-placeholder-b:before,.evcert-text--editing.is-placeholder.is-placeholder-b:before{font-weight:700}.evcert-field-text-input.is-placeholder.is-placeholder-i:before,.evcert-text--editing.is-placeholder.is-placeholder-i:before{font-style:italic}.evcert-grid-2>*,.evcert-typography-panel .components-tools-panel-item.single-column{align-self:end}.evcert-anchors__size.has-link{align-items:end;grid-template-columns:1fr auto 1fr}.evcert-ratio-link.components-button{align-self:end;flex:none;margin-bottom:8px}.evcert-zoom{align-items:center;display:flex;margin-left:auto}.evcert-zoom .components-button{height:22px;min-width:22px}.evcert-zoom .evcert-zoom__level{font-variant-numeric:tabular-nums;justify-content:center;min-width:52px}.evcert-color-popover__footer{align-items:center;display:flex;gap:8px;justify-content:flex-end}.evcert-color-popover__footer .evcert-meta{margin:0}.evcert-header-center{align-items:center;display:flex;justify-content:center}.evcert-colors .evcert-colors__subtitle{color:#1e1e1e;font-size:11px;font-weight:600;line-height:24px;margin:0;text-transform:uppercase}.evcert-view-dropdown .evcert-view-dropdown__toggle.has-icon.has-text{padding:0 4px 0 6px}.evcert-colors__pair{flex:none;width:auto}.evcert-colors__row.components-item{padding:0}.evcert-colors__row.is-details.components-item,.evcert-colors__swatch-row.components-item{min-height:43px;padding:5px 8px}.evcert-colors__swatch-row .evcert-colors__swatch-name{margin-inline-start:-7px}.evcert-colors__row.is-details .evcert-colors__dropdown{flex:none}.evcert-colors__row.is-details .evcert-colors__toggle.components-button{height:32px;padding:0 3px 0 0;width:auto}.evcert-colors__row.is-details.has-field .evcert-colors__name{display:none}.evcert-colors__dropdown{flex:1;min-width:0}.evcert-colors__toggle.components-button{height:40px;justify-content:flex-start;padding:0 12px;width:100%}.evcert-colors__toggle.is-open .evcert-colors__name{color:var(--wp-admin-theme-color,#3858e9)}.evcert-colors__name{font-weight:500}.evcert-colors__swatch-name{flex:1;min-width:0}.evcert-colors__swatch-name .components-base-control__field{margin:0}.evcert-colors__swatch-name .components-text-control__input[type=text]{background:#f0f0f0;border-color:transparent;box-shadow:none;height:32px;min-height:32px}.evcert-colors__swatch-name .components-text-control__input[type=text]:focus{background:#fff;border-color:var(--wp-admin-theme-color,#3858e9);box-shadow:0 0 0 1px var(--wp-admin-theme-color,#3858e9)}.evcert-colors__popover-wrap .components-popover__content{padding:0}.evcert-colors__popover .components-tab-panel__tabs-item:focus:not(:focus-visible):before{box-shadow:none}.evcert-colors__popover{padding:0;width:260px}.evcert-colors__plain,.evcert-colors__popover .components-tab-panel__tab-content{display:flex;flex-direction:column;gap:12px;padding:16px}.evcert-colors__dark-note{display:flex;justify-content:flex-end}.evcert-colors .evcert-section-heading,.evcert-colors__dark-note .evcert-meta{margin:0}.evcert-colors__swatches.components-circular-option-picker__swatches{display:flex;flex-wrap:wrap;gap:8px;padding:4px 0}.evcert-colors__option.components-circular-option-picker__option{border-radius:50%;height:28px;min-width:28px;padding:0;width:28px}.evcert-colors__swatch.components-button{height:28px;min-width:28px;padding:0;width:28px}.evcert-colors__remove.components-menu-item__button,.evcert-colors__remove.components-menu-item__button:hover{color:#cc1818}.components-panel__body.evcert-panel+.components-panel__body,.evcert-inspector__section+.components-panel__body{border-top:0}.components-menu-group [role=group]:has(>.evcert-layer-item){display:flex;flex-direction:column}.evcert-layer-item--before{order:-1}.evcert-layer-item--after{order:1}.evcert-slash-menu .components-autocomplete__results{max-height:min(360px,60vh);overflow-y:auto}.evcert-slash-menu .components-popover__content{max-width:320px}.evcert-autocompleters__field{max-width:100%;text-align:start}.evcert-autocompleters__label{display:block;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.evcert-el.is-faded{opacity:.4}.evcert-visibility-modal__options{border:0;margin:0;padding:0}.evcert-visibility-modal__options legend{margin-bottom:16px;padding:0}.evcert-visibility-modal__list{list-style:none;margin:0;padding:0}.evcert-visibility-modal__item{margin:0;padding:12px 0}.evcert-panel__title{color:#1e1e1e;font-size:13px;font-weight:500;line-height:1.4;margin:-16px -16px 5px;padding:16px}.evcert-confirm.components-modal__frame{max-width:calc(100vw - 32px);width:400px}.evcert-confirm.components-modal__frame p{margin:0 0 8px}.evcert-colors__done.components-button{color:var(--wp-admin-theme-color,#3858e9)}.evcert-colors__plain{box-sizing:border-box;width:260px}.evcert-variations{align-items:flex-start;background:#fff;border:1px dashed #1e1e1e;box-sizing:border-box;color:#1e1e1e;display:flex;flex-direction:column;font-size:13px;gap:8px;height:100%;justify-content:center;padding:12px;width:100%}.evcert-variations__title{font-weight:500;margin:0}.evcert-variations__list{display:flex;gap:4px}.evcert-variations__option.components-button{flex-direction:column;font-size:11px;gap:2px;height:auto;min-width:56px;padding:4px}.evcert-hover{fill:none;stroke:var(--wp-admin-theme-color,#3858e9);stroke-opacity:.6;stroke-width:1}.evcert-hover,.evcert-marquee{pointer-events:none;vector-effect:non-scaling-stroke}.evcert-marquee{fill:var(--wp-admin-theme-color,#3858e9);fill-opacity:.1;stroke:var(--wp-admin-theme-color,#3858e9);stroke-width:1}@keyframes evcert-selection-fade-in{0%{opacity:0}to{opacity:.4}}.evcert-selection.is-many{pointer-events:none}.evcert-selection.is-many .evcert-selection__fill{animation:evcert-selection-fade-in .1s ease-out;fill:var(--wp-admin-theme-color,#3858e9);opacity:.4;stroke:none}.evcert-selection.is-many .evcert-selection__bounds{fill:none;stroke:var(--wp-admin-theme-color,#3858e9);stroke-width:1;vector-effect:non-scaling-stroke}@media (prefers-reduced-motion:reduce){.evcert-selection.is-many .evcert-selection__fill{animation:none}}.evcert-line-fields{display:flex;flex-direction:column;gap:16px}.evcert-field-menu .components-popover__content{max-height:min(360px,60vh);max-width:320px;min-width:220px;overflow-y:auto}.evcert-field-menu .components-dropdown-menu__menu-item{display:block;max-width:100%;overflow:hidden;text-align:start;text-overflow:ellipsis;white-space:nowrap}.evcert-border-row .components-unit-control,.evcert-border-row .components-unit-control-wrapper{flex:0 0 112px}.evcert-border-row .components-input-control__prefix{margin-inline-end:0}.evcert-border-row .evcert-color-item{flex:none;margin:0;width:auto}.evcert-color-item__toggle.components-button.is-compact{aspect-ratio:1;background:#fff;border:1px solid #949494;border-radius:2px 0 0 2px;height:40px;justify-content:center;margin:0;min-width:40px;padding:0;width:40px}.evcert-border-row .components-input-control__container{padding-inline-start:0}.evcert-border-row__line>:last-child{flex:1;min-width:0}.evcert-radius__row>.evcert-radius__icon{flex:none}.evcert-radius__row>.components-unit-control,.evcert-radius__row>.components-unit-control-wrapper{flex:0 0 104px}.evcert-radius__row>.evcert-radius__icon{color:#1e1e1e;fill:#1e1e1e}.evcert-radius__row>.components-range-control{flex:1;margin-inline-start:8px;min-width:0}.evcert-spacing .evcert-radius__header{margin-bottom:4px}.evcert-spacing__axes{display:flex;flex-direction:column;gap:8px}.evcert-spacing__field>.evcert-spacing__icon{color:#1e1e1e;fill:currentColor;flex:none}.evcert-spacing__field>.components-unit-control,.evcert-spacing__field>.components-unit-control-wrapper{flex:0 0 104px}.evcert-spacing__field>.components-range-control{flex:1;margin-inline-start:8px;min-width:0}.evcert-spacing--gap>.evcert-radius__legend{display:block;margin-bottom:8px}.evcert-stepped__open{align-items:center}.evcert-radius{margin-top:-4px}.evcert-color-item__toggle.is-compact .component-color-indicator{height:18px;width:18px}.evcert-color-item__toggle.is-compact .components-h-stack{justify-content:center;width:100%}.evcert-color-item__toggle.is-compact .component-color-indicator{margin:0}.evcert-anchors__align{display:block;margin-bottom:12px}.components-tools-panel-item:last-child .evcert-anchors__align{margin-bottom:0}.evcert-layout-panel{padding-bottom:15px;padding-top:17px}.evcert-color-item__toggle.components-button.is-compact{border-color:#8d8d8d;position:relative}.evcert-color-item__toggle.components-button.is-compact.is-open,.evcert-color-item__toggle.components-button.is-compact:focus-visible,.evcert-color-item__toggle.components-button.is-compact:hover:not(:disabled){border-color:var(--wp-admin-theme-color,#3858e9);box-shadow:inset 0 0 0 .5px var(--wp-admin-theme-color,#3858e9);z-index:1}.evcert-color-item__toggle.components-button.is-compact:hover:not(:disabled){background:rgba(56,88,233,.04);color:var(--wp-admin-theme-color-darker-10,#183ad6)}.evcert-color-item__toggle.components-button.is-compact:focus-visible{outline:1.5px solid var(--wp-admin-theme-color,#3858e9);outline-offset:1.5px}.evcert-toolbar-row{align-items:stretch;display:flex;gap:8px}.evcert-parent-toolbar.components-accessible-toolbar{background:#fff;border:1px solid #1e1e1e;border-radius:2px;display:flex;min-height:48px;width:48px}.evcert-parent-toolbar.components-accessible-toolbar .components-button{align-self:stretch;height:auto;justify-content:center;min-height:46px;width:46px}.evcert-has-lock.components-tools-panel{column-gap:32px}.evcert-size-height{position:relative}.evcert-size-height .evcert-size-link{left:-28px;position:absolute;top:40px;z-index:2}.evcert-size-height .evcert-size-link .evcert-ratio-link.components-button{background:#fff;margin:0}.evcert-size-height .evcert-size-link .evcert-ratio-link.components-button.is-locked{background:#1e1e1e;color:#fff}.evcert-ratio-link.components-button{border-radius:2px;color:#1e1e1e}.evcert-ratio-link.components-button.is-locked{background:#1e1e1e;color:#fff}.evcert-menu-fill .components-button.is-active,.evcert-menu-fill .components-button.is-selected,.evcert-menu-fill .components-button[aria-checked=true],.evcert-menu-fill .components-menu-item__button.is-active,.evcert-menu-fill .components-menu-item__button.is-selected,.evcert-menu-fill .components-menu-item__button[aria-checked=true]{background:transparent;color:#1e1e1e}.evcert-menu-fill .components-button.is-active svg,.evcert-menu-fill .components-button.is-selected svg,.evcert-menu-fill .components-button[aria-checked=true] svg,.evcert-menu-fill .components-menu-item__button.is-active svg,.evcert-menu-fill .components-menu-item__button.is-selected svg,.evcert-menu-fill .components-menu-item__button[aria-checked=true] svg{background:#1e1e1e;border-radius:2px;color:#fff;fill:#fff}.evcert-anchor-menu .components-button.has-icon,.evcert-corner-shape .components-button.has-icon{background:#1e1e1e;border-radius:2px;color:#fff}.evcert-anchor-menu .components-button.has-icon:hover:not(:disabled),.evcert-anchor-menu .components-button.has-icon[aria-expanded=true],.evcert-corner-shape .components-button.has-icon:hover:not(:disabled),.evcert-corner-shape .components-button.has-icon[aria-expanded=true]{background:#000;color:#fff}.evcert-anchor-menu .components-button.has-icon svg,.evcert-corner-shape .components-button.has-icon svg{fill:currentColor}.evcert-content-panel{border-bottom:1px solid #e0e0e0;padding:16px}.evcert-content-panel .evcert-content-panel__header{margin-bottom:8px}.evcert-content-panel.evcert-viewbox-panel .evcert-content-panel__header{margin-bottom:13px}.evcert-content-panel .evcert-content-panel__label{margin-bottom:8px}.evcert-content-panel .evcert-content-panel__title{font-size:13px;font-weight:600;line-height:24px;margin:0;text-transform:none}.evcert-content-panel .evcert-content-panel__code textarea{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:1.5}.evcert-content-panel .evcert-content-panel__error{color:#cc1818;font-size:12px;margin:8px 0 0}.evcert-viewbox-rows{display:grid;gap:8px}.evcert-viewbox-origin__fields{display:grid;gap:8px;grid-template-columns:1fr 1fr}.evcert-menu-reset{color:var(--wp-admin-theme-color,#3858e9);font-size:11px;font-weight:500;text-transform:uppercase}.evcert-dimensions-dialog .evcert-content-panel__header{margin-bottom:13px}.evcert-dimensions-dialog .evcert-anchors__size{display:grid;gap:4px}.evcert-dimensions-dialog .evcert-anchors__size:not(.has-link){gap:8px;grid-template-columns:1fr 1fr}.evcert-dimensions-dialog .description{color:#757575;font-size:12px;margin:8px 0 0}.evcert-content-position-popover{padding:12px}.evcert-layout-controls{align-items:flex-start;display:flex;gap:16px;grid-column:1/-1;justify-content:space-between}'));
  document.head.appendChild(style);
}

// src/editor/Editor.tsx
var import_jsx_runtime113 = __toESM(require_jsx_runtime());
registerBlocks({ "group:row": (0, import_i18n46.__)("Row", "evcert"), "group:stack": (0, import_i18n46.__)("Stack", "evcert"), "group:grid": (0, import_i18n46.__)("Grid", "evcert"), text: (0, import_i18n46.__)("Text", "evcert"), rect: (0, import_i18n46.__)("Rectangle", "evcert"), ellipse: (0, import_i18n46.__)("Ellipse", "evcert"), group: (0, import_i18n46.__)("Group", "evcert"), path: (0, import_i18n46.__)("Shape", "evcert"), line: (0, import_i18n46.__)("Line", "evcert"), image: (0, import_i18n46.__)("Image", "evcert"), svg: (0, import_i18n46.__)("SVG", "evcert"), qr: (0, import_i18n46.__)("QR code", "evcert"), signature: (0, import_i18n46.__)("Signature", "evcert"), verification: (0, import_i18n46.__)("Verification", "evcert"), "text:date-of-emission": (0, import_i18n46.__)("Date of emission", "evcert") });
function historyReducer(state, action) {
  switch (action.type) {
    case "load":
      return { past: [], present: action.design, future: [] };
    case "commit":
      if (action.design === state.present) {
        return state;
      }
      return { past: [...state.past.slice(-99), state.present], present: action.design, future: [] };
    case "undo":
      if (!state.past.length) {
        return state;
      }
      return { past: state.past.slice(0, -1), present: state.past[state.past.length - 1], future: [state.present, ...state.future] };
    case "redo":
      if (!state.future.length) {
        return state;
      }
      return { past: [...state.past, state.present], present: state.future[0], future: state.future.slice(1) };
  }
  return state;
}
var MAC = isMac(navigator.platform);
var whereOf = (holder) => holder ? { inGroup: true, flowed: ["row", "stack", "grid"].includes(holder.arrange || "") } : void 0;
var newText = (design) => create("text", design);
var displayShortcut = display(MAC);
var fitLabels = () => [
  ["horizontal", (0, import_i18n46.__)("Fit horizontal", "evcert")],
  ["vertical", (0, import_i18n46.__)("Fit vertical", "evcert")],
  ["view", (0, import_i18n46.__)("Fit view", "evcert")]
];
function ZoomControl({ zoom, zoomMode, onZoom, onFit }) {
  return /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)("div", { className: "evcert-zoom", children: [
    /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.Button, { size: "small", icon: line_solid_default, label: (0, import_i18n46.__)("Zoom out", "evcert"), shortcut: displayShortcut.primary("-"), onClick: () => onZoom(zoom / 1.25), disabled: zoom <= ZOOM_MIN }),
    /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(
      import_components38.DropdownMenu,
      {
        icon: null,
        label: (0, import_i18n46.__)("Zoom", "evcert"),
        text: `${Math.round(zoom * 100)}%`,
        toggleProps: { size: "small", className: "evcert-zoom__level" },
        popoverProps: { placement: "top-end" },
        children: ({ onClose }) => /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)(import_jsx_runtime113.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.MenuGroup, { children: fitLabels().map(([mode, label]) => /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(
            import_components38.MenuItem,
            {
              role: "menuitemradio",
              icon: zoomMode === mode ? check_default : void 0,
              isSelected: zoomMode === mode,
              shortcut: mode === "view" ? displayShortcut.primary("0") : void 0,
              onClick: () => {
                onFit(mode);
                onClose();
              },
              children: label
            },
            mode
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.MenuGroup, { children: [0.5, 1, 2].map((z) => /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(
            import_components38.MenuItem,
            {
              role: "menuitemradio",
              icon: zoomMode === z ? check_default : void 0,
              isSelected: zoomMode === z,
              shortcut: z === 1 ? displayShortcut.primary("1") : void 0,
              onClick: () => {
                onZoom(z);
                onClose();
              },
              children: `${z * 100}%`
            },
            z
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.Button, { size: "small", icon: plus_default, label: (0, import_i18n46.__)("Zoom in", "evcert"), shortcut: displayShortcut.primary("+"), onClick: () => onZoom(zoom * 1.25), disabled: zoom >= ZOOM_MAX })
  ] });
}
var unnamed = (design) => ({ ...design, elements: unnameDefaults(design.elements, stockName) });
function Editor() {
  const config = window.evcertEditor;
  const [history, dispatch] = (0, import_element28.useReducer)(historyReducer, { past: [], present: baseDesign(), future: [] });
  const stored = history.present;
  const [view, setView] = (0, import_element28.useState)({ device: "page", orientation: "landscape" });
  const [side, setSide] = (0, import_element28.useState)("front");
  const design = (0, import_element28.useMemo)(() => toView(toSide(stored, side), view), [stored, view, side]);
  const shown3 = design;
  const sample = (0, import_element28.useMemo)(() => ({ ...config.sample, ...Object.fromEntries(Object.entries(design.sample || {}).filter(([, v]) => v !== "")) }), [design.sample]);
  const resolvedShown = (0, import_element28.useMemo)(() => ({ ...shown3, elements: resolveTree(inEdit(shown3.elements), shown3.page) }), [shown3]);
  const [choosing, setChoosing] = (0, import_element28.useState)(null);
  const [selection, setSelection] = (0, import_element28.useState)({ ids: [], anchor: null });
  const selected = selection.ids.length === 1 ? selection.ids[0] : null;
  const selectedMany = selection.ids.length > 1 ? selection.ids : [];
  const setSelected = (id) => setSelection(id ? { ids: [id], anchor: id } : { ids: [], anchor: null });
  const selectIds = (ids, anchor2 = ids[0] ?? null) => setSelection({ ids, anchor: anchor2 });
  const [mode, setMode] = (0, import_element28.useState)("light");
  const siteLocale = (config.siteLocale || config.locales?.[0]?.locale || "en_US").replace("-", "_");
  const [language, setLanguage] = (0, import_element28.useState)(siteLocale);
  const [opening, setOpening] = (0, import_element28.useState)(false);
  const tab = "art";
  const [panel, setPanel] = (0, import_element28.useState)(null);
  const [sidebar, setSidebar] = (0, import_element28.useState)(null);
  const [editing, setEditing] = (0, import_element28.useState)(null);
  const textCommands = (0, import_element28.useRef)(null);
  const [marks, setMarks] = (0, import_element28.useState)({ b: false, i: false });
  const [drawing2, setDrawing] = (0, import_element28.useState)(null);
  const [notice, setNoticeState] = (0, import_element28.useState)(null);
  const noticeId = (0, import_element28.useRef)(0);
  const setNotice = (text2) => setNoticeState(text2 === null ? null : { id: ++noticeId.current, text: text2 });
  (0, import_element28.useEffect)(() => {
    const say = (event) => setNotice(String(event.detail));
    window.addEventListener("evcert-notice", say);
    return () => window.removeEventListener("evcert-notice", say);
  }, []);
  const [importing, setImporting] = (0, import_element28.useState)(false);
  const [restoring, setRestoring] = (0, import_element28.useState)(false);
  const [editAnchor, setEditAnchor] = (0, import_element28.useState)(null);
  (0, import_element28.useEffect)(() => {
    setEditAnchor(editing ? document.querySelector(".evcert-text--editing") : null);
  }, [editing?.id]);
  (0, import_element28.useEffect)(() => {
    if (editing && !findEl(design.elements, editing.id)) {
      setEditing(null);
    }
  }, [design.elements, editing?.id]);
  const startEditing = (el, { sidebar: sidebar2 = true } = {}) => {
    if (el.type === "text") {
      setSelected(el.id);
      if (sidebar2) {
        setSidebar("element");
      }
      setEditing({ id: el.id, runs: runsIn(el, language) });
    }
  };
  const focusEditing = () => {
    const focus = () => document.querySelector(".evcert-text--editing")?.focus();
    window.setTimeout(focus, 0);
    window.setTimeout(focus, 120);
  };
  const stopEditing = () => {
    const original = editing ? findEl(design.elements, editing.id) : null;
    const patch = editing && original ? editedLanguagePatch(original, editing.runs, language, siteLocale) : null;
    if (editing && patch) {
      update(editing.id, patch);
    }
    setEditing(null);
  };
  const blockItems = (0, import_element28.useMemo)(() => {
    if (!editing) {
      return [];
    }
    const typedBlank = editing.runs.every((run) => "text" in run && !run.text.trim());
    if (flatten(design.elements).length + 1 > MAX_ELEMENTS && !typedBlank) {
      return [];
    }
    const holder = parentOf(design.elements, editing.id);
    return insertItems().filter((item) => !holder || holderFor(design.elements, editing.id, create(item.type, design)) !== null);
  }, [editing, design]);
  const changeLanguage = (next) => {
    if (next === language) {
      return;
    }
    stopEditing();
    setLanguage(next);
    const name = (config.locales || []).find((l) => l.locale.replace("-", "_") === next)?.name || next;
    setNotice((0, import_i18n46.sprintf)(
      /* translators: %s: the name of a language. */
      (0, import_i18n46.__)("Editing the texts in %s.", "evcert"),
      name
    ));
  };
  const [title, setTitle] = (0, import_element28.useState)("");
  const [status, setStatus] = (0, import_element28.useState)("loading");
  const [zoomMode, setZoomMode] = (0, import_element28.useState)("view");
  const [area, setArea] = (0, import_element28.useState)(null);
  const zoom = (0, import_element28.useMemo)(() => typeof zoomMode === "number" ? zoomMode : area && fitScale(zoomMode, design.page, area) || 1, [zoomMode, area, design.page]);
  const fit = (0, import_element28.useCallback)((mode2) => setZoomMode(mode2), []);
  const fullFit = zoomMode === "horizontal" || zoomMode === "vertical";
  const fillsX = fullFit && !!area && design.page.w * zoom >= area.w - 0.5;
  const fillsY = fullFit && !!area && design.page.h * zoom >= area.h - 0.5;
  const flush = fillsX && fillsY;
  const loaded = status !== "loading";
  const svgRef = (0, import_element28.useRef)(null);
  const wrapRef = (0, import_element28.useRef)(null);
  const savedRef = (0, import_element28.useRef)(null);
  const savedTitleRef = (0, import_element28.useRef)("");
  const [roles, setRoles] = (0, import_element28.useState)([]);
  const savedRolesRef = (0, import_element28.useRef)("");
  const selRef = (0, import_element28.useRef)(null);
  const [anchor, setAnchor] = (0, import_element28.useState)(null);
  (0, import_element28.useEffect)(() => setAnchor(selRef.current), [selection.ids.join(","), tab, zoom]);
  (0, import_element28.useEffect)(() => {
    if (selRef.current !== anchor) {
      setAnchor(selRef.current);
    }
  });
  (0, import_element28.useEffect)(() => {
    (0, import_api_fetch2.default)({ path: `/wp/v2/evcert-designs/${config.design}?context=edit` }).then((post) => {
      let loaded2 = baseDesign();
      try {
        const parsed = isMarkup(post.content.raw) ? fromFile(fromMarkup(post.content.raw, BLOCK_OPTIONS)) : void 0;
        if (parsed && Array.isArray(parsed.elements)) {
          loaded2 = parsed;
        }
      } catch (e) {
      }
      const read = unnamed(withRequired(readDesign(loaded2)));
      loaded2 = seedBlank(read, newText);
      savedRef.current = loaded2;
      dispatch({ type: "load", design: loaded2 });
      if (loaded2 !== read) {
        setSelected(loaded2.elements[0].id);
        setEditing({ id: loaded2.elements[0].id, runs: [] });
      }
      savedTitleRef.current = post.title.raw;
      const loadedRoles = post.meta?._evcert_roles || [];
      savedRolesRef.current = loadedRoles.join(",");
      setRoles(loadedRoles);
      setTitle(post.title.raw);
      setStatus("saved");
    }).catch(() => setStatus("error"));
  }, [config.design]);
  (0, import_element28.useEffect)(() => {
    if (status !== "loading" && status !== "saving") {
      setStatus(stored === savedRef.current && title === savedTitleRef.current && roles.join(",") === savedRolesRef.current ? "saved" : "dirty");
    }
  }, [stored, title, roles]);
  const zoomTo = (next, at) => {
    const wrap = wrapRef.current;
    const svg = svgRef.current;
    const z = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, next));
    if (!wrap || !svg) {
      setZoomMode(z);
      return;
    }
    const stage2 = wrap.getBoundingClientRect();
    const rect = svg.getBoundingClientRect();
    const px = at ? at.clientX : stage2.left + stage2.width / 2;
    const py = at ? at.clientY : stage2.top + stage2.height / 2;
    const ux = (px - rect.left) / zoom;
    const uy = (py - rect.top) / zoom;
    setZoomMode(z);
    requestAnimationFrame(() => {
      const after = svg.getBoundingClientRect();
      wrap.scrollLeft += after.left + ux * z - px;
      wrap.scrollTop += after.top + uy * z - py;
    });
  };
  const zoomRef = (0, import_element28.useRef)(zoomTo);
  zoomRef.current = zoomTo;
  (0, import_element28.useEffect)(() => {
    const wrap = wrapRef.current;
    if (!wrap) {
      return;
    }
    const onWheel = (event) => {
      if (!event.ctrlKey && !event.metaKey) {
        return;
      }
      event.preventDefault();
      zoomRef.current(zoomLevel.current * Math.exp(-event.deltaY * (event.ctrlKey && !event.metaKey ? 0.01 : 2e-3)), event);
    };
    wrap.addEventListener("wheel", onWheel, { passive: false });
    return () => wrap.removeEventListener("wheel", onWheel);
  }, [loaded]);
  const zoomLevel = (0, import_element28.useRef)(zoom);
  zoomLevel.current = zoom;
  (0, import_element28.useEffect)(() => {
    const wrap = wrapRef.current;
    if (!wrap) {
      return;
    }
    const measure = () => {
      const style = getComputedStyle(wrap);
      const w2 = wrap.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const h2 = wrap.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      setArea((prev) => prev && Math.abs(prev.w - w2) < 1 && Math.abs(prev.h - h2) < 1 ? prev : { w: w2, h: h2 });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [loaded, fullFit]);
  const zoomSeen = (0, import_element28.useRef)(null);
  (0, import_element28.useLayoutEffect)(() => {
    const wrap = wrapRef.current;
    const prev = zoomSeen.current;
    zoomSeen.current = { zoom, mode: zoomMode };
    if (!wrap || !isFit(zoomMode)) {
      return;
    }
    if (!prev || prev.mode !== zoomMode) {
      wrap.scrollTop = 0;
      wrap.scrollLeft = (wrap.scrollWidth - wrap.clientWidth) / 2;
    } else if (prev.zoom !== zoom) {
      wrap.scrollTop *= zoom / prev.zoom;
      wrap.scrollLeft *= zoom / prev.zoom;
    }
  }, [zoom, zoomMode]);
  const [panning, setPanning] = (0, import_element28.useState)(false);
  const panRef = (0, import_element28.useRef)(null);
  (0, import_element28.useEffect)(() => {
    const typing = (t) => !!t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(t.tagName));
    const down = (event) => {
      if (event.code === "Space" && !typing(event.target)) {
        event.preventDefault();
        setPanning(true);
      }
    };
    const up = (event) => event.code === "Space" && setPanning(false);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);
  const commit = (next) => dispatch({ type: "commit", design: fromSide(stored, fromView(toSide(stored, side), next, view), side) });
  const showSide = (next) => {
    if (next === "back" && !stored.back) {
      dispatch({ type: "commit", design: { ...stored, back: { elements: baseBack(stored) } } });
    }
    setSelected(null);
    setSide(next);
  };
  const replaceDesign = (next) => dispatch({ type: "commit", design: next });
  const replaceWithSeed = (next) => {
    const seeded = seedBlank(next, newText);
    replaceDesign(seeded);
    if (seeded !== next) {
      setSelected(seeded.elements[0].id);
      setEditing({ id: seeded.elements[0].id, runs: [] });
      focusEditing();
    }
  };
  const shift = (e, dx, dy, from = e) => {
    const holder = parentOf(resolvedShown.elements, from.id);
    const at = findEl(resolvedShown.elements, from.id);
    return e.layout && at ? placed2(e, box(moved(at, dx, dy)), holder ? innerPage(holder) : design.page) : moved(e, dx, dy);
  };
  const paintRef = (0, import_element28.useRef)({ fill: "#000000", stroke: "" });
  const update = (id, patch) => {
    const changed = findEl(design.elements, id);
    if (changed && isGroup(changed) && "arrange" in patch && patch.arrange !== changed.arrange) {
      patch = { ...patch, ...withLayout(changed, patch.arrange, stockName) };
      const now = findEl(resolvedShown.elements, id);
      if (now && (now.children || []).length) {
        patch = { ...patch, children: bakeChildren(changed.children || [], now.children) };
      }
    }
    if (changed && (changed.type === "rect" || changed.type === "ellipse")) {
      const { fill, stroke: stroke2 } = patch;
      paintRef.current = { fill: fill ?? paintRef.current.fill, stroke: stroke2 ?? paintRef.current.stroke };
    }
    const holder = parentOf(resolvedShown.elements, id);
    commit({ ...design, elements: mapEl(design.elements, id, (el) => reanchorGroup(el, { ...el, ...patch }, holder ? innerPage(holder) : design.page)) });
  };
  const current = findEl(resolvedShown.elements, selected) || null;
  const currentStored = findEl(design.elements, selected) || null;
  const currentHolder = current ? parentOf(resolvedShown.elements, current.id) : null;
  const [locking, setLocking] = (0, import_element28.useState)(null);
  const [renaming, setRenaming] = (0, import_element28.useState)(null);
  const [renamingTemplate, setRenamingTemplate] = (0, import_element28.useState)(false);
  const renameOpener = (0, import_element28.useRef)(null);
  const removeMany = (ids) => {
    const out = removeEls(design.elements, ids, (el) => isRequired(el, flatten(design.elements)) || isRemoveLocked(el));
    if (out.kept.length) {
      setNotice((0, import_i18n46._n)("Kept: it has to be on every certificate.", "Kept: they have to be on every certificate.", out.kept.length, "evcert"));
    }
    if (out.list === design.elements) {
      return;
    }
    const order = flatten(design.elements).map((el) => el.id);
    const gone = ids.filter((id) => !out.kept.includes(id) && order.includes(id));
    const first = gone.length ? Math.min(...gone.map((id) => order.indexOf(id))) : -1;
    const before = order.slice(0, Math.max(first, 0)).reverse().find((id) => !gone.includes(id));
    const left = afterRemove(design, { ...design, elements: out.list }, newText);
    commit(left.design);
    if (left.seeded) {
      setEditing({ id: left.seeded, runs: [] });
      setSelected(left.seeded);
      focusEditing();
      return;
    }
    selectIds(out.kept.length ? out.kept : before ? [before] : []);
  };
  const remove = (id) => removeMany([id]);
  const pasted = (0, import_element28.useRef)({ key: "", n: 0 });
  const toClipboard = (data, cut4) => {
    const payload = copyPayload(design.elements, design.page, selection.ids, design);
    if (!payload.elements.length) {
      return false;
    }
    data.setData(CLIPBOARD_TYPE, JSON.stringify({ ...payload, cut: cut4 }));
    const markup = copyMarkup(payload.elements);
    data.setData("text/html", markup);
    data.setData("text/plain", markup);
    pasted.current = { key: "", n: 0 };
    if (cut4) {
      removeMany(selection.ids);
    }
    return true;
  };
  const fromClipboard = (data) => {
    const own = data.getData(CLIPBOARD_TYPE);
    if (own) {
      try {
        const payload = JSON.parse(own);
        if (payload.version === 1 && Array.isArray(payload.elements) && payload.elements.length) {
          return { els: adoptColors(payload.elements, payload.source || { colors: {}, palette: [] }, design), key: payload.elements.map((el) => el.id).join(","), cut: !!payload.cut };
        }
      } catch (e) {
      }
    }
    const markup = blockMarkupOf(data.getData("text/html"), data.getData("text/plain"));
    const els = markup ? elementsOfMarkup(markup) : null;
    if (els) {
      return { els: adoptColors(els, { colors: {}, palette: [] }, design), key: markup, cut: false };
    }
    const text2 = data.getData("text/plain");
    if (text2.trim()) {
      const el = create("text", design, paintRef.current);
      return { els: [{ ...el, runs: runsFromText(text2, FIELD_KEYS) }], key: "", cut: false };
    }
    return null;
  };
  const pasteFromClipboard = (data) => {
    const got = fromClipboard(data);
    if (!got) {
      return false;
    }
    const same3 = got.key !== "" && pasted.current.key === got.key;
    const n = same3 ? pasted.current.n + 1 : got.cut ? 0 : 1;
    pasted.current = { key: got.key, n };
    const out = pasteEls(design.elements, design.page, got.els, { selected: selection.ids, offset: n * 10, max: MAX_ELEMENTS });
    if (!out) {
      setNotice((0, import_i18n46.__)("There is no room for more blocks.", "evcert"));
      return true;
    }
    if (out.ids.length) {
      commit({ ...design, elements: out.list });
      selectIds(out.ids);
    }
    return true;
  };
  const duplicateMany = (ids) => {
    const out = duplicateEls(design.elements, ids, shift, MAX_ELEMENTS);
    if (!out.ids.length) {
      return;
    }
    commit({ ...design, elements: out.list });
    selectIds(out.ids);
  };
  const duplicate = (id) => duplicateMany([id]);
  const reorder = (id, to) => commit({ ...design, elements: reorderEl(design.elements, id, to) });
  const reorderMany = (ids, to) => commit({ ...design, elements: reorderEls(design.elements, ids, to) });
  const alignMany = (ids, side2) => commit({ ...design, elements: alignEls(design.elements, design.page, ids, side2, (e, x, y) => shift(e, x, y), (el) => !isMoveLocked(el) && !parentOf(resolvedShown.elements, el.id)?.arrange) });
  const [hiding, setHiding] = (0, import_element28.useState)(null);
  const toggleMany = (ids, _key) => setHiding(ids);
  const addBeside = (id, where) => {
    const holder = parentOf(design.elements, id);
    const box2 = holder ? findEl(resolvedShown.elements, holder.id) : void 0;
    const el = create("text", box2 ? { ...design, page: { ...design.page, w: box2.w, h: box2.h, safe: 0 } } : design, paintRef.current, whereOf(holder));
    commit({ ...design, elements: insertBeside(design.elements, id, el, where) });
    setSelected(el.id);
    setSidebar("element");
    setPanel(null);
    startEditing(el);
    focusEditing();
  };
  const chooseBlockInText = (id, type, runs) => {
    const original = findEl(design.elements, id);
    if (!original) {
      return;
    }
    const holder = parentOf(design.elements, id);
    const box2 = holder ? findEl(resolvedShown.elements, holder.id) : void 0;
    const el = create(type, box2 ? { ...design, page: { ...design.page, w: box2.w, h: box2.h, safe: 0 } } : design, paintRef.current, whereOf(holder));
    const outcome = slashOutcome({ blankEverywhere: blankEverywhere(original, runs, language, siteLocale), required: isRequired(original, flatten(design.elements)), removeLocked: isRemoveLocked(original) });
    let elements;
    if (outcome === "replace") {
      elements = mapEl(design.elements, id, () => el);
    } else {
      const patch = editedLanguagePatch(original, runs, language, siteLocale);
      elements = insertBeside(patch ? mapEl(design.elements, id, (old) => ({ ...old, ...patch })) : design.elements, id, el, "after");
    }
    commit({ ...design, elements });
    setEditing(null);
    setSelected(el.id);
    setSidebar("element");
    setPanel(null);
    setChoosing(el.type === "group" ? el.id : null);
    if (el.type === "text") {
      startEditing(el);
    }
  };
  const insert = (type) => {
    let el = create(type, design, paintRef.current);
    const holder = holderFor(design.elements, selected, el);
    const box2 = holder ? findEl(resolvedShown.elements, holder.id) : void 0;
    if (holder && box2) {
      el = create(type, { ...design, page: { ...design.page, w: box2.w, h: box2.h, safe: 0 } }, paintRef.current, whereOf(holder));
    }
    commit({ ...design, elements: holder && box2 ? insertInto(design.elements, holder.id, el) : [...design.elements, el] });
    setSelected(el.id);
    setChoosing(el.type === "group" ? el.id : null);
    setSidebar("element");
    setPanel(null);
    if (opensInEdit(el, language)) {
      startEditing(el);
      focusEditing();
    }
  };
  const group = (ids, arrange) => {
    const made = create("group", design, void 0, { bare: true });
    const typing = editing && ids.includes(editing.id) ? findEl(design.elements, editing.id) : null;
    const patch = typing ? editedLanguagePatch(typing, editing.runs, language, siteLocale) : null;
    const source = patch && typing ? mapEl(design.elements, typing.id, (old) => ({ ...old, ...patch })) : design.elements;
    const next = groupEls(source, design.page, ids, made);
    if (!next) {
      return;
    }
    let elements = next;
    if (arrange) {
      const placed3 = findEl(resolveTree(next, design.page), made.id);
      elements = mapEl(next, made.id, (g) => ({ ...g, arrange, children: bakeChildren(g.children || [], placed3?.children || []) }));
    }
    commit({ ...design, elements });
    if (typing) {
      setEditing(null);
    }
    setSelected(made.id);
    setChoosing(ids.length === 1 && !arrange ? made.id : null);
    setSidebar("element");
  };
  const ungroup = (id) => {
    const next = ungroupEl(design.elements, design.page, id);
    if (next === design.elements) {
      return;
    }
    commit({ ...design, elements: next });
    setSelected(null);
  };
  const save = async () => {
    setStatus("saving");
    try {
      await (0, import_api_fetch2.default)({ path: `/wp/v2/evcert-designs/${config.design}`, method: "POST", data: { title, content: toMarkup(toFile(toStored(withoutLoneDefault(stored))), BLOCK_OPTIONS), ...config.isDefault ? {} : { meta: { _evcert_roles: roles } } } });
      savedRef.current = stored;
      savedTitleRef.current = title;
      savedRolesRef.current = roles.join(",");
      setStatus("saved");
    } catch (e) {
      setStatus("error");
    }
  };
  const exportBlocks = () => {
    const blob = new Blob([toMarkup(toFile(toStored(withoutLoneDefault(stored))), BLOCK_OPTIONS)], { type: "text/html" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `certificate.${(0, import_url.cleanForSlug)(title) || "untitled"}.html`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const exportZip = () => {
    if (config.exportZip) {
      window.location.href = config.exportZip.url;
    }
  };
  const applyImport = ({ design: imported, title: importedTitle }) => {
    if (editing) {
      setEditing(null);
    }
    setDrawing(null);
    setSelected(null);
    setView({ device: "page", orientation: view.orientation });
    replaceWithSeed(unnamed(withRequired(readDesign({ ...baseDesign(), ...imported }))));
    if (importedTitle) {
      setTitle(importedTitle);
    }
    setNotice((0, import_i18n46.__)("Design imported. Save to keep it.", "evcert"));
  };
  const pickImage = (id, picked2) => {
    const el = findEl(design.elements, id);
    if (!el || el.type !== "image") {
      return;
    }
    let next = { ...el, src: picked2.src, attachment: picked2.attachment, alt: picked2.alt ?? el.alt };
    if (picked2.width && picked2.height && (!el.ratio || el.ratio === "auto")) {
      const b = box(resolve3(el, design.page));
      next = placed2(next, { ...b, h: Math.round(b.w * picked2.height / picked2.width * 100) / 100 }, design.page);
    }
    commit({ ...design, elements: mapEl(design.elements, id, () => next) });
  };
  const setBox = (id, b) => {
    const holder = parentOf(resolvedShown.elements, id);
    commit({ ...design, elements: mapEl(design.elements, id, (e) => reanchorGroup(e, placed2(e, b, holder ? innerPage(holder) : design.page), holder ? innerPage(holder) : design.page)) });
  };
  (0, import_element28.useEffect)(() => {
    const mine = (event) => {
      const target = event.target;
      return !event.defaultPrevented && !!target && !target.closest?.('input, textarea, [contenteditable="true"], .block-editor-list-view');
    };
    const onCopy = (event) => {
      const hasTextSelection = !!window.getSelection()?.toString().trim();
      if (mine(event) && copyIsOfElements({ selected: selection.ids.length, editable: false, hasTextSelection, defaultPrevented: false }) && event.clipboardData && toClipboard(event.clipboardData, event.type === "cut")) {
        event.preventDefault();
      }
    };
    const onPaste = (event) => {
      if (mine(event) && event.clipboardData && pasteFromClipboard(event.clipboardData)) {
        event.preventDefault();
      }
    };
    document.addEventListener("copy", onCopy);
    document.addEventListener("cut", onCopy);
    document.addEventListener("paste", onPaste);
    return () => {
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("cut", onCopy);
      document.removeEventListener("paste", onPaste);
    };
  });
  (0, import_element28.useEffect)(() => {
    const onKey = (event) => {
      if (event.defaultPrevented) {
        return;
      }
      const header = headerKey(event, MAC);
      if (header === "toggle-settings") {
        event.preventDefault();
        setSidebar(sidebarTab ? null : current ? "element" : "design");
        return;
      }
      if (header === "toggle-list") {
        event.preventDefault();
        setPanel(panel === "layers" ? null : "layers");
        return;
      }
      const target = event.target;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        if (target.closest?.(".evcert-text--editing") && selected && blockKey(event, MAC) === "group") {
          event.preventDefault();
          group([selected]);
        }
        return;
      }
      const mod = event.metaKey || event.ctrlKey;
      const blockAction = blockKey(event, MAC);
      if (mod && (event.key === "=" || event.key === "+")) {
        event.preventDefault();
        zoomTo(zoom * 1.25);
        return;
      }
      if (mod && event.key === "-") {
        event.preventDefault();
        zoomTo(zoom / 1.25);
        return;
      }
      if (mod && event.key === "0") {
        event.preventDefault();
        fit("view");
        return;
      }
      if (mod && event.key === "1") {
        event.preventDefault();
        zoomTo(1);
        return;
      }
      if (header === "undo" || header === "redo") {
        event.preventDefault();
        dispatch({ type: header });
      } else if (header === "save") {
        event.preventDefault();
        save();
      } else if (blockAction === "group" && (selected || selectedMany.length)) {
        event.preventDefault();
        group(selectedMany.length > 1 ? selectedMany : [selected]);
      } else if (blockAction === "ungroup" && selected) {
        event.preventDefault();
        const el = findEl(design.elements, selected);
        if (el && isGroup(el)) {
          ungroup(el.id);
        }
      } else if (blockAction === "duplicate" && selection.ids.length) {
        event.preventDefault();
        duplicateMany(selection.ids);
      } else if (blockAction === "remove" && selection.ids.length) {
        event.preventDefault();
        removeMany(selection.ids);
      } else if (mod && event.key.toLowerCase() === "a" && !editing) {
        event.preventDefault();
        selectIds(selectAllIds(design.elements, selection.ids));
      } else if ((event.key === "Delete" || event.key === "Backspace") && selection.ids.length) {
        event.preventDefault();
        removeMany(selection.ids);
      } else if (event.key === "Enter" && selected && !editing) {
        const el = findEl(design.elements, selected);
        if (el && el.type === "text") {
          event.preventDefault();
          startEditing(el);
        }
      } else if (event.key === "Escape") {
        selectIds(escapeIds(design.elements, selection.ids));
        setPanel(null);
      } else if (selection.ids.length && event.key.startsWith("Arrow")) {
        event.preventDefault();
        const step = event.shiftKey ? 10 : 1;
        const dx = event.key === "ArrowLeft" ? -step : event.key === "ArrowRight" ? step : 0;
        const dy = event.key === "ArrowUp" ? -step : event.key === "ArrowDown" ? step : 0;
        const movable = (el) => !isMoveLocked(el) && !parentOf(resolvedShown.elements, el.id)?.arrange;
        if ((dx || dy) && selection.ids.some((id) => {
          const el = findEl(design.elements, id);
          return !!el && movable(el);
        })) {
          commit({ ...design, elements: nudgeEls(design.elements, selection.ids, dx, dy, (e, x, y) => shift(e, x, y), movable) });
        }
      }
    };
    const onKeyFirst = (event) => {
      const action = blockKey(event, MAC);
      if (!action || !["toggle-visibility", "insert-before", "insert-after", "rename"].includes(action) || !selection.ids.length) {
        return;
      }
      const target = event.target;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      if (action === "toggle-visibility") {
        toggleMany(selection.ids, "hidden");
      } else if (selection.ids.length === 1 && action === "rename") {
        setRenaming(selection.ids[0]);
      } else if (selection.ids.length === 1) {
        addBeside(selection.ids[0], action === "insert-before" ? "before" : "after");
      }
    };
    window.addEventListener("keydown", onKeyFirst, true);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKeyFirst, true);
      window.removeEventListener("keydown", onKey);
    };
  });
  const { w, h, safe } = shown3.page;
  const bg = pageColor(shown3, mode);
  const textEls = (0, import_element28.useMemo)(() => flatten(shown3.elements).filter((el) => el.type === "text"), [shown3]);
  const preview = () => {
    if (opening) {
      return;
    }
    setOpening(true);
    const tab2 = window.open("", "_blank");
    (0, import_api_fetch2.default)({ path: "/evcert/v1/preview", method: "POST", data: { design: toStored(withoutLoneDefault(stored)), role: roles[0] || "", locale: language } }).then(({ url }) => {
      if (tab2) {
        tab2.location.href = url;
      } else {
        window.open(url, "_blank");
      }
    }).catch(() => {
      tab2?.close();
      setNotice((0, import_i18n46.__)("Couldn\u2019t open the preview.", "evcert"));
    }).finally(() => setOpening(false));
  };
  const layerName = (el) => el.type === "group" ? groupLabel(el, stockName) : stockName(el.name || "") || el.type;
  const sidebarTab = current ? sidebar : sidebar === "element" ? "design" : sidebar;
  const selectedEl = selected ? findEl(design.elements, selected) : void 0;
  const icons = { pencil: pencil_default, check: check_default, undo: undo_default, redo: redo_default, plus: plus_default, listView: list_view_default, drawerRight: drawer_right_default, pages: pages_default, external: external_default, seen: seen_default, globe: globe_default, copy: copy_default, trash: trash_default, group: group_default, lock: lock_default, arrowUp: arrow_up_default, arrowDown: arrow_down_default, alignCenter: align_center_default, download: download_default, upload: upload_default, chevronLeft: chevron_left_default, "align-left": alignEdge.left, "align-center": alignEdge.centerH, "align-right": alignEdge.right, "align-top": alignEdge.top, "align-middle": alignEdge.middleV, "align-bottom": alignEdge.bottom };
  const urls = { templates: config.exitUrl, certificates: config.urls?.certificates, events: config.urls?.events, quick: config.urls?.quick, settings: config.urls?.settings };
  const focusAfter = (action) => {
    switch (action.do) {
      case "open-inserter":
        return [".evcert-inserter input"];
      // The list's first row (as the core's List View does), the panel's close button when the list is empty; never the List tab.
      case "toggle-list":
        return panel === "layers" ? [".evcert-stage"] : ['.evcert-layers-panel [role="row"] a, .evcert-layers-panel [role="row"] button', ".evcert-left-panel .evcert-sidebar-close"];
      case "toggle-settings":
        return sidebarTab ? [".evcert-stage"] : ['#evcert-settings [role="tab"][aria-selected="true"]', "#evcert-settings button"];
      case "tab-design":
      case "tab-block":
        return ['#evcert-settings [role="tab"][aria-selected="true"]', "#evcert-settings button"];
      case "preview":
      case "export":
      case "export-zip":
      case "import":
      case "restore":
      case "go":
        return null;
      default:
        return [".evcert-stage"];
    }
  };
  const runAction = (action) => {
    const ids = selection.ids;
    const next = focusAfter(action);
    if (next) {
      window.setTimeout(() => next.map((selector) => document.querySelector(selector)).find(Boolean)?.focus(), 120);
    }
    switch (action.do) {
      case "save":
        save();
        break;
      case "undo":
        dispatch({ type: "undo" });
        break;
      case "redo":
        dispatch({ type: "redo" });
        break;
      case "open-inserter":
        setPanel("insert");
        break;
      case "insert":
        insert(action.type);
        break;
      case "toggle-list":
        setPanel(panel === "layers" ? null : "layers");
        break;
      case "toggle-settings":
        setSidebar(sidebarTab ? null : current ? "element" : "design");
        break;
      case "tab-design":
        setSidebar("design");
        break;
      case "tab-block":
        if (current) {
          setSidebar("element");
        }
        break;
      case "toggle-side":
        showSide(side === "back" ? "front" : "back");
        break;
      case "preview":
        preview();
        break;
      case "toggle-dark":
        setMode(mode === "light" ? "dark" : "light");
        break;
      case "language":
        changeLanguage(action.language);
        break;
      case "fit":
        fit(action.mode);
        break;
      case "zoom-in":
        zoomTo(zoom * 1.25);
        break;
      case "zoom-out":
        zoomTo(zoom / 1.25);
        break;
      case "zoom-100":
        zoomTo(1);
        break;
      case "select-all":
        selectIds(selectAllIds(design.elements, selection.ids));
        break;
      case "duplicate":
        duplicateMany(ids);
        break;
      case "delete":
        removeMany(ids);
        break;
      case "group":
        group(ids);
        break;
      case "ungroup":
        if (selected) {
          ungroup(selected);
        }
        break;
      case "toggle-lock":
        setLocking(ids);
        break;
      case "toggle-hide":
        toggleMany(ids, "hidden");
        break;
      case "order":
        reorderMany(ids, action.to);
        break;
      case "rename":
        if (ids.length === 1) {
          setRenaming(ids[0]);
        }
        break;
      case "rename-template":
        setRenamingTemplate(true);
        break;
      case "add-beside":
        if (ids.length === 1) {
          addBeside(ids[0], action.where);
        }
        break;
      case "align":
        alignMany(ids, action.side);
        break;
      case "export":
        exportBlocks();
        break;
      case "export-zip":
        exportZip();
        break;
      case "import":
        setImporting(true);
        break;
      case "clear":
        replaceWithSeed(blankDesign());
        break;
      case "restore":
        setRestoring(true);
        break;
      case "go": {
        const url = urls[action.where];
        if (url) {
          window.location.href = url;
        }
        break;
      }
    }
  };
  const picked = selection.ids.map((id) => findEl(design.elements, id)).filter(Boolean);
  (0, import_commands.useCommands)(
    editorCommands({
      status,
      canUndo: !!history.past.length,
      canRedo: !!history.future.length,
      panel,
      settingsOpen: !!sidebarTab,
      side,
      declaration: declarationEnabled() || side === "back",
      darkEnabled: darkEnabled(),
      dark: mode === "dark",
      languages: languageChoices(config.locales || [], siteLocale),
      language,
      selection: {
        ids: selection.ids,
        allLocked: picked.length > 0 && picked.every((el) => isLocked(el)),
        allHidden: picked.length > 0 && picked.every((el) => hiddenAnywhere(el)),
        oneGroup: picked.length === 1 && isGroup(picked[0]),
        canDelete: picked.some((el) => !isRequired(el, flatten(design.elements)))
      },
      elementCount: design.elements.length,
      hasFiles: !!config.exportZip,
      hasUrl: { templates: !!urls.templates, certificates: !!urls.certificates, events: !!urls.events, quick: !!urls.quick, settings: !!urls.settings }
    }).map((cmd) => ({ name: cmd.name, label: cmd.label, icon: icons[cmd.icon], category: "command", context: "root", disabled: cmd.disabled, callback: ({ close }) => {
      close();
      runAction(cmd.action);
    } }))
  );
  return /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)("div", { className: `evcert-editor is-${mode}${sidebarTab ? " has-sidebar" : ""}${panel ? " has-panel" : ""}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)("header", { className: "evcert-header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)("div", { className: "evcert-header-left", children: [
        /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.Button, { className: "evcert-back", size: "compact", icon: (0, import_i18n46.isRTL)() ? chevron_right_default : chevron_left_default, href: config.exitUrl, label: (0, import_i18n46.__)("View Templates", "evcert"), tooltipPosition: "bottom" }),
        tab === "art" && /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(
          import_components38.Button,
          {
            className: "evcert-inserter-toggle",
            variant: "primary",
            size: "compact",
            icon: plus_default,
            isPressed: panel === "insert",
            "aria-expanded": panel === "insert",
            onClick: () => setPanel(panel === "insert" ? null : "insert"),
            label: panel === "insert" ? (0, import_i18n46.__)("Close", "evcert") : (0, import_i18n46.__)("Add block", "evcert")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.Button, { size: "compact", icon: undo_default, onClick: () => dispatch({ type: "undo" }), disabled: !history.past.length, accessibleWhenDisabled: true, label: (0, import_i18n46.__)("Undo", "evcert"), shortcut: displayShortcut.primary("z") }),
        /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.Button, { size: "compact", icon: redo_default, onClick: () => dispatch({ type: "redo" }), disabled: !history.future.length, accessibleWhenDisabled: true, label: (0, import_i18n46.__)("Redo", "evcert"), shortcut: redoShortcut(MAC) }),
        /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.Button, { size: "compact", icon: list_view_default, isPressed: panel === "layers", "aria-expanded": panel === "layers", onClick: () => setPanel(panel === "layers" ? null : "layers"), label: (0, import_i18n46.__)("List", "evcert"), shortcut: displayShortcut.access("o") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("div", { className: "evcert-header-center", children: /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)("button", { type: "button", className: "evcert-document-bar", "aria-haspopup": "dialog", onClick: () => (0, import_data3.dispatch)(import_commands.store).open(), children: [
        /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("span", { className: "evcert-document-title", children: templateTitle(title) }),
        /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)("span", { className: "evcert-document-type", children: [
          "\xB7 ",
          (0, import_i18n46.__)("Certificate template", "evcert")
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)("div", { className: "evcert-header-right", children: [
        /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(SavedState, { status }),
        (declarationEnabled() || side === "back") && /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.Button, { size: "compact", icon: pages_default, isPressed: side === "back", onClick: () => showSide(side === "back" ? "front" : "back"), label: (0, import_i18n46.__)("Declaration", "evcert") }),
        /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(
          ViewMenu,
          {
            locales: config.locales || [],
            siteLocale,
            language,
            onLanguage: changeLanguage,
            darkEnabled: darkEnabled(),
            dark: mode === "dark",
            onDark: (dark) => setMode(dark ? "dark" : "light"),
            previewAvailable: status !== "loading" && !opening,
            onPreview: preview,
            screenViews: !!config.development?.screenViews,
            view,
            onView: (next) => setView(next)
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.Button, { size: "compact", icon: drawer_right_default, isPressed: !!sidebarTab, onClick: () => setSidebar(sidebarTab ? null : current ? "element" : "design"), label: (0, import_i18n46.__)("Settings", "evcert"), shortcut: displayShortcut.primaryShift(","), "aria-controls": "evcert-settings", "aria-expanded": !!sidebarTab }),
        /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(
          import_components38.Button,
          {
            variant: "primary",
            size: "compact",
            className: "evcert-save",
            onClick: save,
            isBusy: status === "saving",
            disabled: status !== "dirty" && status !== "error",
            accessibleWhenDisabled: true,
            label: status === "error" ? (0, import_i18n46.__)("Couldn\u2019t save. Try again.", "evcert") : void 0,
            showTooltip: status === "error",
            children: (0, import_i18n46.__)("Save", "evcert")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.DropdownMenu, { icon: more_vertical_default, label: (0, import_i18n46.__)("Options", "evcert"), popoverProps: { placement: "bottom-end" }, toggleProps: { size: "compact", tooltipPosition: "bottom" }, children: ({ onClose }) => /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_jsx_runtime113.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)(import_components38.MenuGroup, { label: (0, import_i18n46.__)("Design", "evcert"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.MenuItem, { onClick: () => {
            exportBlocks();
            onClose();
          }, children: (0, import_i18n46.__)("Export", "evcert") }),
          config.exportZip && /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.MenuItem, { onClick: () => {
            exportZip();
            onClose();
          }, children: (0, import_i18n46.__)("Export with its files (.zip)", "evcert") }),
          /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.MenuItem, { onClick: () => {
            setImporting(true);
            onClose();
          }, children: (0, import_i18n46.__)("Import\u2026", "evcert") }),
          /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.MenuItem, { onClick: () => {
            setRestoring(true);
            onClose();
          }, children: (0, import_i18n46.__)("Restore", "evcert") }),
          /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.MenuItem, { onClick: () => {
            replaceWithSeed(blankDesign());
            onClose();
          }, children: (0, import_i18n46.__)("Clear", "evcert") })
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(
      BlocksProvider,
      {
        elements: design.elements,
        page: design.page,
        selection,
        onSelection: (ids, anchor2) => {
          selectIds(ids, anchor2);
          if (ids.length) {
            setSidebar("element");
          }
          const picked2 = ids.length === 1 ? findEl(resolvedShown.elements, ids[0]) : void 0;
          if (picked2 && opensOnSelect(ids, picked2, language)) {
            const stored2 = findEl(design.elements, ids[0]);
            if (stored2) {
              startEditing(stored2);
            }
          }
        },
        onElements: (elements) => {
          const left = afterRemove(design, { ...design, elements }, newText);
          commit(left.design);
          if (left.seeded) {
            setSelected(left.seeded);
            setEditing({ id: left.seeded, runs: [] });
            focusEditing();
          }
        },
        actions: { onGroup: (ids, arrange) => group(ids, arrange), onUngroup: (id) => ungroup(id), onToggle: (ids, key) => toggleMany(ids, key), onLock: (ids) => setLocking(ids), onRename: (id) => setRenaming(id) },
        children: /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)("div", { className: "evcert-body", children: [
          panel && /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("aside", { className: "evcert-left-panel", children: panel === "insert" ? /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(Inserter, { onInsert: insert, onClose: () => setPanel(null) }) : /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)(import_jsx_runtime113.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)("div", { className: "evcert-sidebar-tabs", children: [
              /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("button", { type: "button", role: "tab", "aria-selected": "true", className: "is-active", children: (0, import_i18n46.__)("List", "evcert") }),
              /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.Button, { size: "compact", icon: close_small_default, className: "evcert-sidebar-close", onClick: () => setPanel(null), label: (0, import_i18n46.__)("Close", "evcert") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("div", { className: "evcert-layers-panel", children: /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(BlockLayers, {}) })
          ] }) }),
          status === "loading" && /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("div", { className: "evcert-loading", children: /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.Spinner, {}) }),
          /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(
            "div",
            {
              className: `evcert-stage${fullFit ? " is-fit-full" : ""}${flush ? " is-fit-flush" : ""}${status === "loading" || !area ? " is-waiting" : ""}${panning ? " is-panning" : ""}${panRef.current ? " is-grabbing" : ""}`,
              ref: wrapRef,
              tabIndex: -1,
              onPointerDownCapture: (event) => {
                event.currentTarget.focus({ preventScroll: true });
                if (!panning || !wrapRef.current) {
                  return;
                }
                event.preventDefault();
                event.stopPropagation();
                panRef.current = { x: event.clientX, y: event.clientY, left: wrapRef.current.scrollLeft, top: wrapRef.current.scrollTop };
                event.currentTarget.setPointerCapture(event.pointerId);
              },
              onPointerMoveCapture: (event) => {
                const p = panRef.current;
                if (p && wrapRef.current) {
                  event.stopPropagation();
                  wrapRef.current.scrollLeft = p.left - (event.clientX - p.x);
                  wrapRef.current.scrollTop = p.top - (event.clientY - p.y);
                }
              },
              onPointerUpCapture: (event) => {
                if (panRef.current) {
                  event.stopPropagation();
                  panRef.current = null;
                }
              },
              onPointerDown: (event) => {
                if (editing) {
                  stopEditing();
                }
                if (!(event.shiftKey || event.metaKey || event.ctrlKey)) {
                  setSelected(null);
                }
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(LanguageContext.Provider, { value: language, children: /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(
                BlockCanvas,
                {
                  design: resolvedShown,
                  mode,
                  sample,
                  zoom,
                  edges: { x: !fillsX, y: !fillsY },
                  svgRef,
                  selRef,
                  tab,
                  editingId: editing ? editing.id : null,
                  onEdit: (el) => startEditing(el),
                  opensOnClick: (el) => opensInEdit(el, language),
                  choosing,
                  onChoose: (id, arrange) => {
                    update(id, { arrange });
                    setChoosing(null);
                  },
                  onGroup: group,
                  onPatch: (patches) => commit({ ...design, elements: patches.reduce((list, { id, patch }) => {
                    const holder = parentOf(resolvedShown.elements, id);
                    return mapEl(list, id, (el) => reanchorGroup(el, { ...el, ...patch }, holder ? innerPage(holder) : design.page));
                  }, design.elements) }),
                  selection,
                  onSelect: (ids, anchor2) => {
                    selectIds(ids, anchor2);
                    if (ids.length) {
                      setSidebar("element");
                    }
                  },
                  overlay: editing ? flatten(resolvedShown.elements).filter((el) => el.id === editing.id && el.type === "text").map((el) => /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("foreignObject", { x: (el.x || 0) + (el.ox || 0), y: (el.y || 0) + (el.oy || 0), width: el.w, height: Math.max(heightOf(el), fontSizePt(el.size) * lineHeightFactor(el.lh, fontSizePt(el.size)) * 6), style: { overflow: "visible" }, onPointerDown: (event) => event.stopPropagation(), children: /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(
                    FieldText,
                    {
                      inline: true,
                      label: stockName(el.name || "") || (0, import_i18n46.__)("Text", "evcert"),
                      runs: editing.runs,
                      onChange: (runs) => setEditing({ id: el.id, runs }),
                      sample,
                      locale: language.replace("_", "-"),
                      emptyText: el.slot === "date-of-emission" ? sample.date_format || "F j, Y" : textPlaceholder(),
                      plain: el.slot === "date-of-emission",
                      blocks: el.slot === "date-of-emission" ? void 0 : { items: blockItems, choose: (type, runs) => chooseBlockInText(el.id, type, runs) },
                      style: textStyle(el, shown3, mode),
                      commands: textCommands,
                      onMarks: setMarks,
                      preview: { defaults: config.sample, overrides: design.sample || {}, set: (key, value) => commit({ ...design, sample: setSample(design.sample, key, value) }) },
                      onDone: stopEditing
                    }
                  ) }, el.id)) : null,
                  placeholder: (el, select, startMove) => /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(
                    "foreignObject",
                    {
                      x: el.x,
                      y: el.y,
                      width: el.w,
                      height: el.h,
                      className: `evcert-el${selected === el.id ? " is-selected" : ""}`,
                      onPointerDown: (event) => {
                        event.stopPropagation();
                        select();
                        if (!isMoveLocked(el) && event.target.closest("button, input, a") === null) {
                          startMove(event);
                        }
                      },
                      children: /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("div", { className: "evcert-image-ph", children: /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(ImagePlaceholder, { onPick: (picked2) => pickImage(el.id, picked2) }) })
                    }
                  )
                }
              ) })
            }
          ),
          sidebarTab && /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)("aside", { id: "evcert-settings", className: "evcert-sidebar", "aria-label": (0, import_i18n46.__)("Settings", "evcert"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)("div", { className: "evcert-sidebar-tabs", role: "tablist", children: [
              /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("button", { type: "button", role: "tab", "aria-selected": sidebarTab === "design", className: sidebarTab === "design" ? "is-active" : "", onClick: () => setSidebar("design"), children: (0, import_i18n46.__)("Certificate", "evcert") }),
              /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": sidebarTab === "element",
                  className: sidebarTab === "element" ? "is-active" : "",
                  disabled: !current && !selectedMany.length,
                  onClick: () => setSidebar("element"),
                  children: (0, import_i18n46.__)("Block", "evcert")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.Button, { size: "compact", icon: close_small_default, className: "evcert-sidebar-close", onClick: () => setSidebar(null), label: (0, import_i18n46.__)("Close settings", "evcert"), shortcut: displayShortcut.primaryShift(","), "aria-controls": "evcert-settings" })
            ] }),
            sidebarTab === "element" && current && /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(Inspector, { el: current, stored: currentStored, design, mode, tab, locale: LOCALE, language, siteLocale, sample, onChange: (patch) => update(current.id, patch), onBox: (b) => setBox(current.id, b), onImage: (picked2) => pickImage(current.id, picked2), holder: currentHolder }, current.id),
            sidebarTab === "element" && !current && selectedMany.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)("div", { className: "evcert-inspector", children: [
              /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)("div", { className: "evcert-card", children: [
                /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("span", { className: "evcert-card__icon", children: /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.Icon, { icon: copy_default }) }),
                /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("h2", { className: "evcert-card__title", children: (0, import_i18n46.sprintf)(
                  /* translators: %d: how many blocks are selected. */
                  (0, import_i18n46._n)("%d block selected", "%d blocks selected", selectedMany.length, "evcert"),
                  selectedMany.length
                ) }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)("div", { className: "evcert-anchors__align", role: "group", "aria-label": (0, import_i18n46.__)("Align", "evcert"), children: [
                /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("span", { className: "components-base-control__label", children: (0, import_i18n46.__)("Align", "evcert") }),
                /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.__experimentalHStack, { spacing: 1, justify: "flex-start", children: ALIGNS().map(([side2, icon2, text2]) => /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.Button, { icon: icon2, size: "compact", label: text2, onClick: () => alignMany(selectedMany, side2) }, side2)) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("ul", { className: "evcert-selected-list", children: selectedMany.map((id) => {
                const el = findEl(design.elements, id);
                return el ? /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.Button, { variant: "tertiary", icon: elementIcon(el.type, el.slot), onClick: () => setSelected(id), children: layerName(el) }) }, id) : null;
              }) })
            ] }),
            sidebarTab === "design" && /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(DesignPanel, { design: stored, mode, title, sample, defaults: config.sample, onRename: (opener) => {
              renameOpener.current = opener ?? null;
              setRenamingTemplate(true);
            }, roles, roleLabels: config.roles, isDefault: config.isDefault, onRoles: setRoles, onChange: replaceDesign })
          ] })
        ] })
      }
    ),
    locking && (() => {
      const els = locking.map((id) => findEl(design.elements, id)).filter(Boolean);
      return els.length ? /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(
        LockModal,
        {
          name: els.length === 1 ? els[0].type === "group" ? groupLabel(els[0], stockName) : stockName(els[0].name || "") || els[0].type : (0, import_i18n46.sprintf)(
            /* translators: %d: how many blocks. */
            (0, import_i18n46._n)("%d block", "%d blocks", els.length, "evcert"),
            els.length
          ),
          initial: { move: els.every((el) => lockOf(el).move), remove: els.every((el) => lockOf(el).remove) },
          hasGroup: els.some(isGroup),
          onApply: (lock2, deep) => commit({ ...design, elements: setLock(design.elements, locking, lock2, deep) }),
          onClose: () => setLocking(null)
        }
      ) : null;
    })(),
    hiding && (() => {
      const els = hiding.map((id) => findEl(design.elements, id)).filter(Boolean);
      return els.length ? /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(
        VisibilityModal,
        {
          count: els.length,
          initial: { edit: hiddenState(els, "edit"), view: hiddenState(els, "view") },
          onApply: (change) => {
            commit({ ...design, elements: setHidden(design.elements, hiding, change) });
            const hidden = (change.edit ?? hiddenState(els, "edit") === "on") || (change.view ?? hiddenState(els, "view") === "on");
            setNotice(hidden ? (0, import_i18n46.sprintf)(els.length > 1 ? (
              /* translators: %s: the shortcut of the List. */
              (0, import_i18n46.__)("Blocks hidden. You can access them via the List (%s).", "evcert")
            ) : (
              /* translators: %s: the shortcut of the List. */
              (0, import_i18n46.__)("Block hidden. You can access it via the List (%s).", "evcert")
            ), display(MAC).access("o")) : null);
          },
          onClose: () => setHiding(null)
        }
      ) : null;
    })(),
    renamingTemplate && /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(TemplateRenameModal, { title, onSave: setTitle, onClose: () => {
      setRenamingTemplate(false);
      const opener = renameOpener.current;
      renameOpener.current = null;
      if (opener) {
        setTimeout(() => opener.focus(), 0);
      }
    } }),
    renaming && (() => {
      const el = findEl(design.elements, renaming);
      return el ? /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(RenameModal, { name: stockName(el.name || ""), original: el.type === "group" ? groupLabel({ ...el, name: void 0 }, stockName) : insertItems().find((item) => item.type === el.type)?.title || el.type, onSave: (name) => update(el.id, { name }), onClose: () => setRenaming(null) }) : null;
    })(),
    selectedMany.length > 1 && tab === "art" && !editing && !drawing2 && /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(
      SelectionToolbar,
      {
        anchor,
        els: selectedMany.map((id) => findEl(design.elements, id)).filter(Boolean),
        type: selectionType(design.elements, selectedMany),
        canGroup: canGroupIds(design.elements, selectedMany),
        required: selectedMany.every((id) => {
          const el = findEl(design.elements, id);
          return !el || isRequired(el, flatten(design.elements));
        }),
        onGroup: (arrange) => group(selectedMany, arrange),
        onOrder: (to) => reorderMany(selectedMany, to),
        canUp: canReorder(design.elements, selectedMany, "up"),
        canDown: canReorder(design.elements, selectedMany, "down"),
        onToggle: (key) => toggleMany(selectedMany, key),
        onLock: () => setLocking(selectedMany),
        onDuplicate: () => duplicateMany(selectedMany),
        onRemove: () => removeMany(selectedMany),
        onCopy: () => document.execCommand("copy"),
        onCut: () => document.execCommand("cut"),
        onAlign: (side2) => alignMany(selectedMany, side2),
        textAlign: commonAlign(selectedMany.map((id) => findEl(design.elements, id)).filter(Boolean)),
        onTextAlign: selectedMany.every((id) => findEl(design.elements, id)?.type === "text") ? (align) => commit({ ...design, elements: patchEls(design.elements, selectedMany, { align }) }) : void 0
      }
    ),
    current && selectedMany.length < 2 && (tab === "art" || editing) && !drawing2 && /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(
      ElementToolbar,
      {
        anchor: editing ? editAnchor : anchor,
        editing: !!editing,
        marks,
        onBold: () => textCommands.current?.bold(),
        onItalic: () => textCommands.current?.italic(),
        onInsertField: (field) => textCommands.current?.insertField(field),
        onToggleEdit: () => editing ? stopEditing() : current && startEditing(current),
        el: current,
        required: isRequired(current, flatten(design.elements)),
        onSelectParent: () => setSidebar("element"),
        parent: currentHolder ? { label: groupLabel(currentHolder, stockName), icon: elementIcon("group", void 0, currentHolder.arrange), onSelect: () => setSelected(currentHolder.id) } : void 0,
        onOrder: (to) => reorder(current.id, to),
        onAlign: (align) => {
          update(current.id, { align });
          if (editing) {
            window.setTimeout(() => document.querySelector(".evcert-text--editing")?.focus(), 0);
          }
        },
        onPatch: (patch) => update(current.id, patch),
        parentLayout: currentHolder && currentHolder.arrange ? { arrange: currentHolder.arrange, justify: currentHolder.justify, align: currentHolder.align, onPatch: (patch) => update(currentHolder.id, patch) } : void 0,
        canUp: canReorder(design.elements, [current.id], "up"),
        canDown: canReorder(design.elements, [current.id], "down"),
        onToggle: () => toggleMany([current.id]),
        onLock: () => setLocking([current.id]),
        onDuplicate: () => duplicate(current.id),
        onAddBefore: () => addBeside(current.id, "before"),
        onAddAfter: () => addBeside(current.id, "after"),
        onRename: () => setRenaming(current.id),
        isHidden: !!currentStored && hiddenAnywhere(currentStored),
        stored: currentStored || void 0,
        onCopy: () => document.execCommand("copy"),
        onCut: () => document.execCommand("cut"),
        onGroup: canHold(current) ? () => group([current.id]) : void 0,
        onUngroup: isGroup(current) ? () => ungroup(current.id) : void 0,
        onRemove: () => remove(current.id),
        onImage: (picked2) => pickImage(current.id, picked2),
        onEditDrawing: () => setDrawing(current.id)
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)("footer", { className: "evcert-footer", children: [
      /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)("nav", { className: "evcert-breadcrumb", "aria-label": (0, import_i18n46.__)("Selection", "evcert"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("button", { type: "button", onClick: () => setSelected(null), children: (0, import_i18n46.__)("Certificate", "evcert") }),
        current && /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)(import_jsx_runtime113.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("span", { "aria-hidden": "true", children: " \u203A " }),
          /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("span", { children: layerName(current) })
        ] }),
        selectedMany.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)(import_jsx_runtime113.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("span", { "aria-hidden": "true", children: " \u203A " }),
          /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("span", { children: (0, import_i18n46.sprintf)(
            /* translators: %d: how many blocks are selected. */
            (0, import_i18n46._n)("%d block", "%d blocks", selectedMany.length, "evcert"),
            selectedMany.length
          ) })
        ] })
      ] }),
      view.device !== "page" && /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("span", { className: "evcert-view-badge", children: (0, import_i18n46.sprintf)(
        /* translators: 1: screen (Desktop, Tablet, Mobile), 2: orientation, 3: width, 4: height. */
        (0, import_i18n46.__)("%1$s \xB7 %2$s \xB7 %3$s \xD7 %4$s", "evcert"),
        { desktop: (0, import_i18n46.__)("Desktop", "evcert"), tablet: (0, import_i18n46.__)("Tablet", "evcert"), mobile: (0, import_i18n46.__)("Mobile", "evcert") }[view.device],
        view.orientation === "portrait" ? (0, import_i18n46.__)("Portrait", "evcert") : (0, import_i18n46.__)("Landscape", "evcert"),
        String(design.page.w),
        String(design.page.h)
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(ZoomControl, { zoom, zoomMode, onZoom: (z) => zoomTo(z), onFit: fit })
    ] }),
    drawing2 && (() => {
      const el = findEl(design.elements, drawing2);
      return el && el.type === "svg" ? /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(SvgEditor, { el: resolve3(el, design.page), design, mode, onApply: (patch) => update(el.id, patch), onClose: () => setDrawing(null) }) : null;
    })(),
    restoring && /* @__PURE__ */ (0, import_jsx_runtime113.jsxs)(
      import_components38.__experimentalConfirmDialog,
      {
        className: "evcert-confirm",
        confirmButtonText: (0, import_i18n46.__)("Restore", "evcert"),
        cancelButtonText: (0, import_i18n46.__)("Cancel", "evcert"),
        onConfirm: () => {
          replaceDesign(baseDesign());
          setSelected(null);
          setRestoring(false);
        },
        onCancel: () => setRestoring(false),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("p", { children: (0, import_i18n46.__)("This replaces everything in this template (the page, the blocks and the colors) with the Basic design, the one a new site starts from.", "evcert") }),
          /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("p", { children: (0, import_i18n46.__)("Nothing is saved until you click Save, and Undo brings your design back.", "evcert") })
        ]
      }
    ),
    importing && /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(ImportModal, { onImport: applyImport, onClose: () => setImporting(false) }),
    notice && /* @__PURE__ */ (0, import_jsx_runtime113.jsx)("div", { className: "evcert-snackbar", children: /* @__PURE__ */ (0, import_jsx_runtime113.jsx)(import_components38.Snackbar, { onRemove: () => setNotice(null), children: notice.text }, notice.id) })
  ] });
}

// routes/editor/stage.tsx
var import_jsx_runtime114 = __toESM(require_jsx_runtime());
function Stage() {
  return /* @__PURE__ */ (0, import_jsx_runtime114.jsx)(Editor, {});
}
var stage = Stage;
export {
  stage
};
