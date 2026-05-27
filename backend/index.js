const express = require("express");
const app = express();
require("dotenv").config();
require(`./database/connection.js`);
const catRoute = require("./routes/CatRoute.js");
const productroute = require("./routes/ProductRoute.js");
const cors = require("cors");
const port = process.env.PORT;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
app.use(express.json());
app.use(cors());
console.log(process.env.PORT);
app.use("/cat", catRoute);
app.use("/product", productroute);
