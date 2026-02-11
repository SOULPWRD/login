import { h } from "../html.js";

const { html, head, body, script, link, title } = h;

function createLayout(children) {
  return html([
    head([
      link({
        rel: "stylesheet",
        href: "/assets/styles.css",
      }),
      link({
        rel: "stylesheet",
        href: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css",
        rel: "stylesheet",
        integrity:
          "sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB",
        crossorigin: "anonymous",
      }),
      script({
        src: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js",
        integrity:
          "sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI",
        crossorigin: "anonymous",
      }),
      script({
        src: "https://cdn.jsdelivr.net/npm/htmx.org@2.0.8/dist/htmx.min.js",
      }),
    ]),
    body([children]),
  ]);
}

export { createLayout };
