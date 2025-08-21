const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const multer = require("multer");
const path = require("path");

dotenv.config();

const app = express();
const { MONGO_URI, PORT } = require("./config/config");

// Configuration de multer pour stocker les fichiers dans le dossier "uploads"
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname); // Évite les conflits de noms
  },
});

const upload = multer({ storage: storage });



// Définir le middleware pour gérer plusieurs champs (image1 et image2)
const uploadFields = upload.fields([
  { name: "image1", maxCount: 1 },
  { name: "image2", maxCount: 1 },
]);

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Rendre le middleware disponible si nécessaire (optionnel)
app.locals.upload = upload;

// Routes sans middleware upload global
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/transactions", require("./routes/transactionRoutes"));

// DB + Server
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connecté");
    app.listen(PORT, () => {
      console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
    });
  })
  .catch(err => console.error("❌ Erreur DB :", err));