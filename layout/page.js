import { h } from "../html.js";

const { html, head, body, script, button, div } = h;

function createPage() {
  return html([
    head([script({ src: "/assets/login.js" })]),
    body([
      div([button({ id: "load-login" }, "Load Login")]),
      div({ id: "mount" }),
    ]),
  ]);
}

export { createPage };
