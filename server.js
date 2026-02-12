import express from "express";
import cookieParser from "cookie-parser";
import { createLayout } from "./layout/main.js";
import { createPage } from "./layout/page.js";
import { createLogin } from "./components/login.js";
import { createLogout } from "./components/logout.js";
import { render } from "./html.js";

const server = express();
const port = 8000;

server.use(express.urlencoded({ extended: false }));
server.use(cookieParser());
server.use("/assets", express.static("public"));

const emails = new Set();

const token = {
  username: "Martin",
};

server.get("/dynamic-login", function (_ignore, res) {
  return res.send(render(createPage()));
});

server.get("/login", function (req, res) {
  const raw = req.cookies?.n_token;
  if (!raw) {
    return res.send(render(createLayout(createLogin())));
  }

  try {
    const t = JSON.parse(raw);
    if (t?.username) {
      return res.send(
        render(createLayout(createLogout({ username: t.username }))),
      );
    }

    return res.send(render(createLayout(createLogin())));
  } catch (err) {
    console.error("Bad n_token cookie:", err, "raw:", raw);
    return res.send(render(createLayout(createLogin())));
  }
});

server.post("/logout", function (req, res) {
  res.clearCookie("n_token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    path: "/",
  });

  res.send(render(createLayout(createLogin())));
});

server.post("/login", function (req, res) {
  const { email } = req.body;

  if (emails.has(email)) {
    return res.send(
      render(
        createLayout(
          createLogin({
            errors: {
              email: "Email address already exists.",
            },
          }),
        ),
      ),
    );
  }

  res.cookie("n_token", JSON.stringify(token), {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    path: "/",
    maxAge: 15 * 60 * 1000,
  });

  emails.add(email);
  return res.send(
    render(createLayout(createLogout({ username: token.username }))),
  );
});

server.get("/snippets/login", function (_req, res) {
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

server.listen(port, function (err) {
  if (err) {
    return console.error(err);
  }
  console.log("Server is running at http://localhost:" + port);
});
