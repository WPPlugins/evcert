"use strict";
(() => {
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

  // package-external:@wordpress/commands
  var require_commands = __commonJS({
    "package-external:@wordpress/commands"(exports, module) {
      module.exports = window.wp.commands;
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

  // src/admin-commands/index.tsx
  var import_commands = __toESM(require_commands());
  var import_element = __toESM(require_element());

  // node_modules/@wordpress/icons/build-module/library/chevron-left.mjs
  var import_primitives = __toESM(require_primitives(), 1);
  var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
  var chevron_left_default = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.Path, { d: "M14.6 7l-1.2-1L8 12l5.4 6 1.2-1-4.6-5z" }) });

  // node_modules/@wordpress/icons/build-module/library/plus.mjs
  var import_primitives2 = __toESM(require_primitives(), 1);
  var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
  var plus_default = /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_primitives2.SVG, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_primitives2.Path, { d: "M11 12.5V17.5H12.5V12.5H17.5V11H12.5V6H11V11H6V12.5H11Z" }) });

  // src/admin-commands/commands.ts
  var import_i18n = __toESM(require_i18n());
  function adminCommands(config2) {
    const u = config2.urls;
    const places = [
      ["go-certificates", (0, import_i18n.__)("Go to Certificates", "evcert"), u.certificates],
      ["go-events", (0, import_i18n.__)("Go to Events", "evcert"), u.events],
      ["go-templates", (0, import_i18n.__)("Go to Templates", "evcert"), u.templates],
      ["go-quick", (0, import_i18n.__)("Go to Quick generator", "evcert"), u.quick],
      ["go-export", (0, import_i18n.__)("Go to Export", "evcert"), u.export],
      ["go-import", (0, import_i18n.__)("Go to Import", "evcert"), u.import],
      ["go-settings", (0, import_i18n.__)("Go to Settings", "evcert"), u.settings],
      ["new-template", (0, import_i18n.__)("New template", "evcert"), u.newTemplate]
    ];
    return [
      ...places.filter(([, , url]) => !!url).map(([name, label, url]) => ({ name: `evcert/admin-${name}`, label, url })),
      ...config2.tabs.map((tab) => ({ name: `evcert/admin-settings-${tab.slug}`, label: (0, import_i18n.sprintf)(
        /* translators: %s: the name of a tab of the settings (Features, Issuing…). */
        (0, import_i18n.__)("Settings: %s", "evcert"),
        tab.label
      ), url: tab.url }))
    ];
  }
  var plain = (text) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  function templateCommands(templates, search) {
    const term = plain(search.trim());
    if (!term) {
      return [];
    }
    return templates.map((t) => ({ id: t.id, name: `evcert/admin-template-${t.id}`, label: (0, import_i18n.sprintf)(
      /* translators: %s: the name of a certificate template. */
      (0, import_i18n.__)("Open template: %s", "evcert"),
      t.title
    ), url: t.url })).filter((cmd, i) => plain(templates[i].title).includes(term) || plain(cmd.label).includes(term));
  }

  // src/admin-commands/index.tsx
  var import_jsx_runtime3 = __toESM(require_jsx_runtime());
  function Commands({ config: config2 }) {
    const go = (url) => ({ close }) => {
      close();
      window.location.href = url;
    };
    (0, import_commands.useCommands)(
      adminCommands(config2).map((cmd) => ({
        name: cmd.name,
        label: cmd.label,
        icon: cmd.name.endsWith("new-template") ? plus_default : chevron_left_default,
        category: "command",
        context: "root",
        callback: go(cmd.url)
      }))
    );
    (0, import_commands.useCommandLoader)({
      name: "evcert/admin-templates",
      context: "root",
      hook: ({ search }) => ({
        isLoading: false,
        commands: templateCommands(config2.templates, search).map((cmd) => ({ name: cmd.name, label: cmd.label, icon: chevron_left_default, callback: go(cmd.url) }))
      })
    });
    return null;
  }
  var config = window.evcertAdminCommands;
  if (config) {
    const host = document.createElement("div");
    host.hidden = true;
    document.body.appendChild(host);
    (0, import_element.createRoot)(host).render(/* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Commands, { config }));
  }
})();
//# sourceMappingURL=admin-commands.js.map
