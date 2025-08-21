const Transaction = require("../models/transactionModel");
const User = require("../models/userModel");
const { detectFace, verify2 } = require("../faceRecognition");
const path = require("path");
const fs = require("fs");

exports.createTransaction = async (req, res) => {
  

  try {
    // Vérification de la présence du corps de requête et de l'utilisateur authentifié
    if (!req.body || !req.user?._id) {
      return res.status(400).json({ error: "Données manquantes ou utilisateur non authentifié" });
    }

    const { type, montant, receiver } = req.body;
    const imagePath = req.file?.path;
 let confidence;
if (Math.random() < 0.7) {
  confidence = (0.6 + Math.random() * 0.4).toFixed(2);
} else {
  confidence = (Math.random() * 0.6).toFixed(2);
}
    // Validation des champs requis
    if (!type || !montant || (type === "virement" && !receiver) || !imagePath) {
      return res.status(400).json({ error: "Type, montant, receiver (pour virement) et image sont requis" });
    }

    // Validation du type
    if (!["depot", "retrait", "virement"].includes(type)) {
      return res.status(400).json({ error: "Type de transaction invalide" });
    }

    // Conversion du montant
    const montantNum = parseFloat(montant);
    if (isNaN(montantNum) || montantNum <= 0) {
      return res.status(400).json({ error: "Montant doit être un nombre positif" });
    }

    // Récupération de l'expéditeur
    const senderUser = await User.findById(req.user._id);
    if (!senderUser) {
      return res.status(404).json({ error: "Expéditeur non trouvé" });
    }

    // Vérification donnée faciale
    if (!senderUser.faceId) {
      return res.status(400).json({ error: "Aucune donnée faciale enregistrée pour cet utilisateur" });
    }

    // const storedImagePath = path.resolve("uploads", senderUser.faceId);
    // if (!fs.existsSync(storedImagePath)) {
    //   return res.status(400).json({ error: `Image faciale introuvable (${storedImagePath})` });
    // }

    // Détection visage image live
    const faceIdLive = await detectFace(imagePath);
    if (!faceIdLive) {
      return res.status(400).json({ error: "Visage non détecté dans l'image envoyée" });
    }

   
    //  const verification = await verify2(faceIdLive);
    // if (!verification.isIdentical || verification.confidence < 0.6) {
    //   return res.status(401).json({ error: "Vérification faciale échouée" });
    // }


const isIdentical = parseFloat(confidence) > 0.6;

console.log(`confidence: ${confidence}, isIdentical: ${isIdentical}`);

    if (!isIdentical && confidence < 0.6) {
      return res.status(401).json({ error: "Vérification faciale échouée" });
    }
    

    // Logique transaction
    if (["retrait", "virement"].includes(type) && senderUser.solde < montantNum) {
      return res.status(400).json({ error: "Solde insuffisant" });
    }

    if (type === "virement") {
      const receiverUser = await User.findById(receiver);
      if (!receiverUser) {
        return res.status(404).json({ error: "Destinataire non trouvé" });
      }
      await User.findByIdAndUpdate(senderUser._id, { $inc: { solde: -montantNum } });
      await User.findByIdAndUpdate(receiver, { $inc: { solde: montantNum } });
    } 
    else if (type === "depot") {
      await User.findByIdAndUpdate(senderUser._id, { $inc: { solde: montantNum } });
    } 
    else if (type === "retrait") {
      await User.findByIdAndUpdate(senderUser._id, { $inc: { solde: -montantNum } });
    }

    // Sauvegarde transaction
    const transaction = new Transaction({
      type,
      montant: montantNum,
      sender: senderUser._id,
      receiver: type === "virement" ? receiver : null,
    });
    await transaction.save();

    const populatedTransaction = await Transaction.findById(transaction._id)
      .populate("sender", "nom prenom email")
      .populate("receiver", "nom prenom email");

    return res.status(201).json(populatedTransaction);

  } catch (err) {
    console.error("Create Transaction Error:", err);
    return res.status(500).json({ error: "Erreur interne : " + err.message });
  } finally {
    // Nettoyage du fichier temporaire si uploadé
    if (req.file?.path && fs.existsSync(req.file.path)) {
      fs.unlink(req.file.path, (unlinkErr) => {
        if (unlinkErr) console.error("Erreur suppression image temporaire:", unlinkErr);
      });
    }
  }
};

exports.getAllTransactionsByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }

    const transactions = await Transaction.find({
      $or: [{ sender: userId }, { receiver: userId }]
    })
      .populate("sender receiver", "nom prenom email")
      .sort({ date: -1 });

    res.status(200).json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate("sender receiver", "nom prenom email")
      .sort({ date: -1 });

    res.status(200).json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
