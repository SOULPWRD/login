const links = [
  {
    rel: "stylesheet",
    href: "/assets/styles.css",
  },
  {
    rel: "stylesheet",
    href: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css",
    rel: "stylesheet",
    integrity:
      "sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB",
    crossorigin: "anonymous",
  },
  {
    src: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js",
    integrity:
      "sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI",
    crossorigin: "anonymous",
  },
];

const htmxScript = ["https://unpkg.com/htmx.org@2.0.8"];

function createLink(props = {}) {
  const el = document.createElement("link");

  Object.entries(props).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });

  return el;
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("load-login");
  const login_root = document.getElementById("mount");

  button.addEventListener("click", () =>
    fetch("/snippets/login")
      .then((res) => res.text())
      .then((snippet) => {
        login_root.innerHTML = snippet;
        links.forEach((link) => document.head.append(createLink(link)));
        if (!window.htmx) {
          return loadScript(htmxScript);
        }
      })
      .then(() => {
        window.htmx.process(login_root);
        button.remove();
      }),
  );
});
