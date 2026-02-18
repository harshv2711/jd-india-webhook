const { execFile } = require("child_process");
const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

app.post("/webhook", (req, res) => {
  const event = req.get("x-github-event");
  const ref = req.body?.ref;

  if (event !== "push") {
    return res.status(200).send("Ignored: not a push event");
  }

  if (ref !== "refs/heads/master") {
    return res.status(200).send("Ignored: not master branch");
  }

  execFile("sh", ["./pull.sh"], (error, stdout, stderr) => {
    if (error) {
      console.error(stderr || error.message);
      return;
    }
    console.log(stdout);
  });

  res.status(202).send("Pull started");
});

app.listen(PORT, () => {
  console.log(`Webhook server running on port ${PORT}`);
});
