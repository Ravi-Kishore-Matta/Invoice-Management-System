const express = require("express");
const Invoice = require("../models/Invoice");
const router = express.Router();

router.post("/", async (req, res) => {
  const invoice = await Invoice.create(req.body);
  res.json(invoice);
});

router.get("/", async (req, res) => {
  const invoices = await Invoice.find();
  res.json(invoices);
});

router.put("/:id", async (req, res) => {
  const updated = await Invoice.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  await Invoice.findByIdAndDelete(req.params.id);
  res.json({ message: "Invoice Deleted" });
});

module.exports = router;
