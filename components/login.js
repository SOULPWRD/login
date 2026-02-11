import { h } from "../html.js";

const { span, form, input, div, button, label } = h;

function createLogin({ config = {} } = {}) {
  const {} = config;

  return div({ class: "w-50" }, [
    form([
      div({ class: "mb-2 needs-validation" }, [
        label({ for: "auth-form-email", class: "form-label" }, "Email address"),
        input({
          id: "auth-form-email",
          name: "email",
          type: "email",
          autocomplete: "email",
          placholder: "user@example.com",
          required: true,
          class: "form-control",
          "hx-post": "/snippets/login",
          "hx-swap": "innerHTML",
          "hx-trigger": "keyup changed delay:400ms",
          "hx-target": "#email-hint",
          autocomplete: "off",
        }),
        div({ id: "email-hint", class: "text-danger" }),
      ]),

      button({ type: "submit", class: "btn btn-primary w-100" }, "Continue"),
    ]),
    div([span({ class: "social-divider text-center" }, "or continue with")]),
    button({ class: "btn btn-secondary w-100" }, "Continue with google"),
  ]);
}

export { createLogin };
