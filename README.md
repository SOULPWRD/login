## Login example using HTMX

1. Run `npm install`
2. Run `node server.js`
3. Open `http://localhost:8000`
4. Enjoy htmx

The purpose of this example is to show how to reuse htmx components across the the app or even as if it is "an embedded script".

There are 4 endpoints

1. GET /snippets/login - serves a plain htmx login snippet
2. POST /snippets/login - validates the login component
3. GET /login - serves a static login form with a very simple email validation
4. GET /dynamic-login - it mocks a page to be an external page where the login component is loaded and embeded into the running app via script.
