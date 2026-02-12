import { h } from "../html.js";

const { div, p, button } = h;

function createLogout({ username }) {
  return div([
    p(null, username),
    button(
      {
        "hx-post": "/logout",
        "hx-swap": "innerHTML",
        "hx-target": "body",
      },
      "Logout",
    ),
  ]);
}

export { createLogout };
