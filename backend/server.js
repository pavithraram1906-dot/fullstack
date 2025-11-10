const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const tasks = require("./tasks");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/tasks", tasks);


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
