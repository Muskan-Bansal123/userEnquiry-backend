const enquiryModel = require("../../models/enquiry.model");

let enquiryInsert = (req, res) => {
  let { sName, sEmail, sPhone, sMessage } = req.body;
  let enquiry = new enquiryModel({
    name: sName,
    email: sEmail,
    phone: sPhone,
    message: sMessage,
  });
  enquiry
    .save()
    .then(() => {
      res.send({ status: 1, message: "data saved successfully" });
    })
    .catch((err) => {
      res.send({ status: 0, errMsg: err });
    });
};

let enquiryView = async (req, res) => {
  let EnqRes = await enquiryModel.find();
  res.send({ status: 1, viewResponse: EnqRes });
};

let enquiryShowSingle = async (req, res) => {
  let enqID = req.params.id;
  let singleData = await enquiryModel.findOne({ _id: enqID });
  res.send({ status: 1, singleData });
};

let enquiryUpdate = async (req, res) => {
  let { sName, sEmail, sPhone, sMessage } = req.body;
  let id = req.params.id;
  let updateObj = {
    name: sName,
    email: sEmail,
    phone: sPhone,
    message: sMessage,
  };

  let updateRes = await enquiryModel.updateOne({ _id: id }, updateObj);
  res.send({ status: 1, message: "data updated successfully", updateRes });
};

let enquiryDelete = async (req, res) => {
  let id = req.params.id;
  let delRes = await enquiryModel.deleteOne({ _id: id });
  res.send({ status: 1, message: "record deleted successfully", delRes });
};

module.exports = {
  enquiryInsert,
  enquiryView,
  enquiryUpdate,
  enquiryDelete,
  enquiryShowSingle,
};
