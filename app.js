const express = require("express");
const app = express();
const dotenv = require("dotenv").config();
const port = process.env.PORT || 6000;

app.use(express.json());

let arr = [];
app.get("/home", (req, res) => {
  res.status(200).json({
    status: "true",
    data: "your data has been recieved",
    arraydata: arr,
  });
});

app.post("/product", (req, res) => {
  const data = req.body;
  console.log(data);
  arr.push(data);

  res.json({
    status: "true",
    post: "this is post data",
    thisisyourData: data,
  });
});

app.get("/user/:username", (req, res) => {
  const { username } = req.params;

  res.json({
    status: true,
    message: "single added data recieved",
    data: arr.find((user) => {
      return user.username == username;
    }),
  });
});

app.listen(port, () => {
  console.log(`server is running ${port}`);
});
