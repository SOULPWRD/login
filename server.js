import express from "express";
import { createLayout } from "./layout/main.js";
import { createPage } from "./layout/page.js";
import { createLogin } from "./components/login.js";
import { render } from "./html.js";

const server = express();
const port = 8000;

server.use(express.urlencoded({ extended: false }));
server.use("/assets", express.static("public"));

server.get("/dynamic-login", function (_ignore, res) {
  return res.send(render(createPage()));
});

server.get("/login", async function (_req, res) {
  return res.send(render(createLayout(createLogin())));
});

server.get("/snippets/login", async function (_req, res) {
  return res.send(render(createLogin()));
});

server.post("/snippets/login", function (req, res) {
  const { email } = req.body;
  if (!email) {
    res.send("Email was not provided");
    return;
  }

  res.send("");
});

server.listen(port, function () {
  console.log("Server is running at http://localhost:" + port);
});
