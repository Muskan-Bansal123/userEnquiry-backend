let express = require("express");
const {
  enquiryInsert,
  enquiryView,
  enquiryUpdate,
  enquiryDelete,
  enquiryShowSingle,
} = require("../../controllers/web/enquiryController");
let enquiryRoutes = express.Router();

enquiryRoutes.post("/insert", enquiryInsert); // http://localhost:8000/api/website/enquiry/insert
enquiryRoutes.get("/view", enquiryView); // http://localhost:8000/api/website/enquiry/view
enquiryRoutes.put("/update/:id", enquiryUpdate); //http://localhost:8000/api/website/enquiry/update/:id
enquiryRoutes.delete("/delete/:id", enquiryDelete); //http://localhost:8000/api/website/enquiry/delete/:id
enquiryRoutes.get("/single/:id", enquiryShowSingle); // http://localhost:8000/api/website/enquiry/single/:id
module.exports = enquiryRoutes;
