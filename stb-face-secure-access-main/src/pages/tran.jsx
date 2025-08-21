import React, { useState, useRef } from "react";
import Webcam from "react-webcam";

const Transaction = () => {
  const webcamRef = useRef(null);
  const [formData, setFormData] = useState({ type: "", montant: "", receiver: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleTransaction = async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) {
      setMessage("Erreur : aucune image capturée");
      return;
    }

    fetch(imageSrc)
      .then((res) => res.blob())
      .then((blob) => {
        const file = new File([blob], "face.jpg", { type: "image/jpeg" });
        const formDataTransaction = new FormData();
        formDataTransaction.append("type", formData.type);
        formDataTransaction.append("montant", formData.montant);
        formDataTransaction.append("receiver", formData.receiver);
        formDataTransaction.append("image", file);

        fetch("http://localhost:5000/api/users/transactions", {
          method: "POST",
          body: formDataTransaction,
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        })
          .then((response) => response.json())
          .then((data) => {
            if (response.ok) {
              setMessage("Transaction réussie !");
            } else {
              setMessage(data.error || "Erreur lors de la transaction");
            }
          })
          .catch((err) => {
            setMessage("Erreur serveur");
          });
      });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Nouvelle Transaction</h2>
        <select name="type" value={formData.type} onChange={handleChange} className="w-full p-2 mb-2 border rounded">
          <option value="">Sélectionner un type</option>
          <option value="depot">Dépôt</option>
          <option value="retrait">Retrait</option>
          <option value="virement">Virement</option>
        </select>
        <input name="montant" value={formData.montant} onChange={handleChange} placeholder="Montant" className="w-full p-2 mb-2 border rounded" />
        {formData.type === "virement" && (
          <input name="receiver" value={formData.receiver} onChange={handleChange} placeholder="ID du destinataire" className="w-full p-2 mb-2 border rounded" />
        )}
        <Webcam audio={false} ref={webcamRef} screenshotFormat="image/jpeg" className="mb-4" />
        <button
          onClick={handleTransaction}
          className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
        >
          Confirmer avec Reconnaissance
        </button>
        {message && <p className="mt-4">{message}</p>}
      </div>
    </div>
  );
};

export default Transaction;