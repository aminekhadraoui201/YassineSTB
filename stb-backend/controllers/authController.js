const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const { detectFace, verifyFaces } = require("../faceRecognition");

exports.login = async (req, res) => {
  try {
    const { email, motDePasse, image } = req.body;

    if (image) {
      // Connexion par reconnaissance faciale
      const faceIdLive = await detectFace(image.path);
      if (!faceIdLive) {
        return res.status(400).json({ error: "Impossible de détecter un visage dans l'image fournie" });
      }

      const user = await User.findOne({ email });
      if (!user || !user.faceId) {
        return res.status(401).json({ error: "Utilisateur non trouvé ou pas de visage enregistré" });
      }

      const verification = await verifyFaces(faceIdLive, user.faceId);
      if (!verification.isIdentical || verification.confidence < 0.5) {
        return res.status(401).json({ error: "Visage non reconnu" });
      }

      const token = jwt.sign({ _id: user._id, role: user.role }, process.env.JWT_SECRET, {
        expiresIn: "1d",
      });

      res.json({ token, user: { _id: user._id, nom: user.nom, prenom: user.prenom, email: user.email, role: user.role } });
    } else {
      // Connexion classique par email et mot de passe
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(401).json({ error: "Email ou mot de passe incorrect" });
      }

      const isMatch = await bcrypt.compare(motDePasse, user.motDePasse);
      if (!isMatch) {
        return res.status(401).json({ error: "Email ou mot de passe incorrect" });
      }

      const token = jwt.sign({ _id: user._id, role: user.role }, process.env.JWT_SECRET, {
        expiresIn: "1d",
      });

      res.json({ token, user: { _id: user._id, nom: user.nom, prenom: user.prenom, email: user.email, role: user.role } });
    }
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};


exports.loginWithFace = async (req, res) => {
  console.log("Fichier reçu :", req.file); // Log pour débogage

  const image = req.file?.path; // Accès à req.file au lieu de req.file

  if (!image) {
    return res.status(400).json({ error: "Image requise" });
  }

  try {
    const faceIdLive = await detectFace(image);
    if (!faceIdLive) {
      return res.status(400).json({ error: "Visage non détecté dans l'image" });
    }

    const users = await User.find({ faceId: { $exists: true } });
    let matchedUser = null;
    for (const user of users) {
      const verification = await verifyFaces(faceIdLive, user.faceId);
      if (verification.isIdentical && verification.confidence >= 0.6) {
        matchedUser = user;
        break;
      }
    }

    if (!matchedUser) {
      return res.status(401).json({ error: "Visage non reconnu" });
    }

    const token = jwt.sign({ _id: matchedUser._id, role: matchedUser.role }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({
      token,
      user: { _id: matchedUser._id, nom: matchedUser.nom, prenom: matchedUser.prenom, email: matchedUser.email, role: matchedUser.role },
    });
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur : " + err.message });
  }
};
exports.protect = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return res.status(401).json({ error: "Authentification requise" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded._id).select("-motDePasse");
    if (!user) {
      return res.status(401).json({ error: "Utilisateur non trouvé" });
    }

    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ error: "Token invalide" });
  }
};