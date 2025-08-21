import React, { useState, useRef } from "react";
import Webcam from "react-webcam";

const LoginFace = () => {
  const webcamRef = useRef(null);
  const [message, setMessage] = useState("");

  const capture = async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) {
      setMessage("Erreur : aucune image capturée");
      return;
    }

    // Convertir l'image en fichier
    const response = await fetch(imageSrc);
    const blob = await response.blob();
    const file = new File([blob], "face.jpg", { type: "image/jpeg" });

    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch("http://localhost:5000/api/users/login-with-face", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (response.ok) {
        setMessage("Connexion réussie !");
        localStorage.setItem("token", data.token); // Stocke le token
      } else {
        setMessage(data.error || "Erreur lors de la connexion");
      }
    } catch (err) {
      setMessage("Erreur serveur : " + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Connexion avec Reconnaissance Faciale</h2>
        <Webcam audio={false} ref={webcamRef} screenshotFormat="image/jpeg" className="mb-4" />
        <button
          onClick={capture}
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Capturer et Se Connecter
        </button>
        {message && <p className="mt-4">{message}</p>}
      </div>
    </div>
  );
};

export default LoginFace;