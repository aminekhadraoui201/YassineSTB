const User = require("../models/userModel");
const path = require("path");
const bcrypt = require("bcryptjs");
const { detectFace, verifyFaces } = require("../faceRecognition");
const jwt = require("jsonwebtoken"); // Ajouter cette ligne
// exports.register = async (req, res) => {
//   try {
//     const {
//       nom, prenom, dateNaissance, motDePasse, email,
//       tel, cin, adresse, codePostale, ville, role, solde
//     } = req.body;

//     const imageCin = req.file?.imageCin?.[0]?.filename;

//     if (!imageCin) {
//       return res.status(400).json({ error: "Image CIN requise" });
//     }

//     const user = new User({
//       nom,
//       prenom,
//       dateNaissance,
//       motDePasse: await bcrypt.hash(motDePasse, 10),
//       email,
//       tel,
//       cin,
//       adresse,
//       codePostale,
//       ville,
//       imageCin,
//       role: role || "client",
//       solde: solde || 0
//     });

//     await user.save();
//     res.status(201).json(user);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };


exports.registerStep1 = async (req, res) => {
  try {
    const { nom, prenom, dateNaissance, motDePasse,cin, email, tel, adresse, codePostale, ville } = req.body;
    if (!nom || !prenom || !dateNaissance || !motDePasse || !email || !tel || !cin) {
      return res.status(400).json({ error: "Tous les champs obligatoires sont requis" });
    }

    const user = new User({
      nom,
      prenom,
      dateNaissance,
      motDePasse: await bcrypt.hash(motDePasse, 10),
      email,
      tel,
      cin,
      adresse,
      codePostale,
      ville,
      status: "pending",
    });

    await user.save();
    res.status(201).json({ message: "Étape 1 terminée", userId: user._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.registerStep2 = async (req, res) => {
  try {
    const { userId, cin } = req.body;
    const imageCin = req.file?.filename;

    if (!imageCin || !cin || !userId) {
      return res.status(400).json({ error: "Image CIN, CIN et userId sont requis" });
    }

    // Détecter le faceId à partir de l'image uploadée
    const faceId = await detectFace(path.join(__dirname, "../uploads", imageCin));
    if (!faceId) {
      return res.status(400).json({ error: "Visage non détecté dans l'image CIN" });
    }

    // Mettre à jour l'utilisateur avec les nouvelles données
    const user = await User.findByIdAndUpdate(
      userId,
      { cin, imageCin, faceId, status: "pending" },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }

    res.status(200).json({ message: "Étape 2 terminée", userId: user._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.registerStep3 = async (req, res) => {
  try {
    const { userId } = req.body;
    const image = req.file?.filename; // Récupère le nom du fichier uploadé

    if (!image || !userId) {
      return res.status(400).json({ error: "Image et userId sont requis" });
    }

    const user = await User.findById(userId);
    if (!user || !user.faceId) {
      return res.status(404).json({ error: "Utilisateur non trouvé ou pas de visage enregistré" });
    }

    // Utiliser le chemin complet du fichier uploadé
    const imagePath = path.join(__dirname, "../uploads", image);
    const faceIdLive = await detectFace(imagePath);
    if (!faceIdLive) {
      return res.status(400).json({ error: "Visage non détecté dans l'image" });
    }

    const verification = await verifyFaces(faceIdLive, user.faceId);
    if (!verification.isIdentical || verification.confidence < 0.6) {
      return res.status(401).json({ error: "Visage non reconnu" });
    }

    await User.findByIdAndUpdate(userId, { status: "active" });
    const token = jwt.sign({ _id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(200).json({ message: "Compte activé", token, user: { _id: user._id, nom: user.nom, prenom: user.prenom, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};





exports.getAllUsers = async (req, res) => {
  try {
    
    const users = await User.find().select("-motDePasse");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-motDePasse");
    if (!user) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};
exports.updateUser = async (req, res) => {
  try {
    console.log("req.body reçu :", req.body);

    const { nom, prenom, dateNaissance, email, tel, adresse, codePostale, ville } = req.body;

    if (!nom && !prenom && !dateNaissance && !email && !tel && !adresse && !codePostale && !ville) {
      return res.status(400).json({ error: "Aucun champ de mise à jour fourni" });
    }

    const updateData = { nom, prenom, dateNaissance, email, tel, adresse, codePostale, ville };

    const userId = req.user.id; // Assuré par authController.protect
    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }

    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
exports.deleteUser = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ error: "Accès réservé aux administrateurs" });
    }
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }
    res.json({ message: "Utilisateur supprimé" });
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};