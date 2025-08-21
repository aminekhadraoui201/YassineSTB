const express = require("express");
const router = express.Router();
const transactionController = require("../controllers/transactionController");
const authController = require("../controllers/authController");
const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });
// router.post("/", authController.protect, transactionController.createTransaction);
router.get("/", transactionController.getAllTransactions);
router.get("/my-transactions/:userId", transactionController.getAllTransactionsByUser);
router.post("/transactions", authController.protect, upload.single("image"), transactionController.createTransaction);

module.exports = router;