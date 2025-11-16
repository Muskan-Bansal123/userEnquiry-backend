let express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");
let cors = require("cors");
const enquiryRoutes = require("./app/routes/web/enquiryRoutes");

let app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://userenquiry-frontend-4.onrender.com",
    ],
  })
);

app.use(express.json());
app.use("/api/website/enquiry", enquiryRoutes);

//MONGODB CONNECTION
mongoose
  .connect(process.env.DBURL)
  .then(() => {
    console.log("Connected!");
    app.listen(process.env.PORT, () => {
      console.log("Server running at port");
    });
  })
  .catch((err) => {
    console.log(err);
  });
