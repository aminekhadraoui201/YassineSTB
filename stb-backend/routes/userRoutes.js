const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authController = require("../controllers/authController");
const transactionController = require("../controllers/transactionController");



const { detectFace, verifyFaces } = require("../faceRecognition");
const path = require("path");
const multer = require("multer");
// Importer le middleware uploadFields depuis server.js (assure-toi qu'il est exporté ou accessible)
const upload = multer({ storage: multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
}) });
const uploadFields = upload.fields([{ name: "image1", maxCount: 1 }, { name: "image2", maxCount: 1 }]);
// Authentication routes
router.post("/register", (req, res, next) => {
  req.app.locals.upload(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message });
    userController.register(req, res, next);
  });
});

router.post("/login", authController.login);

// User CRUD routes
router.get("/profile", authController.protect, userController.getUserProfile);
router.put("/profile", authController.protect, userController.updateUser);
router.get("/", authController.protect, userController.getAllUsers);
router.delete("/:id", authController.protect, userController.deleteUser);

// Face verification route with multer middleware
router.post("/verify-face", uploadFields, async (req, res) => {
  try {
    const { image1, image2 } = req.file;
    console.log("Fichiers reçus :", req.file);
    const faceId1 = await detectFace(path.join(__dirname, "../uploads", image1[0].filename));
    const faceId2 = await detectFace(path.join(__dirname, "../uploads", image2[0].filename));
    console.log("faceId1 :", faceId1);
    console.log("faceId2 :", faceId2);

    if (faceId1 && faceId2) {
      const result = await verifyFaces(faceId1, faceId2);
      res.json(result);
    } else {
      res.status(400).json({ error: "Visages non détectés" });
    }
  } catch (error) {
    console.error("Erreur :", error);
    res.status(500).json({ error: error.message });
  }
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});


router.post("/login-with-face", upload.single("image"), authController.loginWithFace);
router.post("/register-step1", userController.registerStep1);
router.post("/register-step2", upload.single("imageCin"), userController.registerStep2);
router.post("/register-step3", upload.single("image"), userController.registerStep3);
router.post("/transactions", authController.protect, upload.single("image"), transactionController.createTransaction);


module.exports = router;