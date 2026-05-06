const express = require("express");
const app = express();
const cors = require("cors");
const port = process.env.port || 8000;

//MiddleWare

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello Form User World");
});

const users = [
  { id: 1, name: "Nahid", email: "nahid@gmail.com" },
  { id: 2, name: "Nirob", email: "nirob@gmail.com" },
  { id: 3, name: "Megh", email: "megh@gmail.com" },
];

app.get("/users", (req, res) => {
  res.send(users);
});

app.post("/users", (req, res) => {
  console.log("Data in the request", req.body);

  const newUser = req.body;
  newUser.id = users.length + 1;
  users.push(newUser);

  res.send({
    success: true,
    data: newUser,
    message: "User Added Successfully",
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
