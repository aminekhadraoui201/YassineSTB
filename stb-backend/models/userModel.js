const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  dateNaissance: { type: Date, required: true },
  motDePasse: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  tel: { type: String, required: true },
  cin: { type: String, unique: true },
  adresse: { type: String },
  codePostale: { type: String },
  ville: { type: String },
  imageCin: { type: String },
  faceId: { type: String },
  status: { type: String, enum: ["pending", "active"], default: "pending" },
  role: { type: String, enum: ["client", "admin"], default: "client" },
  solde: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);