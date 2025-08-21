import React, { useState } from "react";
import Webcam from "react-webcam";

const Register = () => {
  const [step, setStep] = useState(1);
  const [userId, setUserId] = useState(null);
  const [formData, setFormData] = useState({ nom: "", prenom: "", dateNaissance: "", motDePasse: "", email: "", tel: "", adresse: "", codePostale: "", ville: "", cin: "" });
  const [cinImage, setCinImage] = useState(null);
  const [faceImage, setFaceImage] = useState(null);
  const [message, setMessage] = useState("");

  const webcamRef = React.useRef(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleStep1 = async () => {
    const response = await fetch("http://localhost:5000/api/users/register-step1", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const data = await response.json();
    if (response.ok) {
      setUserId(data.userId);
      setStep(2);
    } else {
      setMessage(data.error || "Erreur à l'étape 1");
    }
  };

  const handleStep2 = async () => {
    console.log(userId);
    if (!cinImage) {
      setMessage("Veuillez sélectionner une image CIN");
      return;
    }

    const formDataStep2 = new FormData();
    formDataStep2.append("userId", userId);
    formDataStep2.append("cin", formData.cin || "12345678");
    formDataStep2.append("imageCin", cinImage); // Ajoute le fichier sélectionné

    try {
      const response = await fetch("http://localhost:5000/api/users/register-step2", {
        method: "POST",
        body: formDataStep2,
      });
      const data = await response.json();
      if (response.ok) {
        setStep(3);
      } else {
        setMessage(data.error || "Erreur à l'étape 2");
      }
    } catch (err) {
      setMessage("Erreur serveur : " + err.message);
    }
  };

  const handleStep3 = async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) {
      setMessage("Erreur : aucune image capturée");
      return;
    }

    fetch(imageSrc)
      .then((res) => res.blob())
      .then((blob) => {
        const file = new File([blob], "face.jpg", { type: "image/jpeg" });
        const formDataStep3 = new FormData();
        formDataStep3.append("userId", userId);
        formDataStep3.append("image", file);

        fetch("http://localhost:5000/api/users/register-step3", {
          method: "POST",
          body: formDataStep3,
        })
          .then((response) => response.json())
          .then((data) => {
            if (response.ok) {
              setMessage("Compte activé !");
              localStorage.setItem("token", data.token);
            } else {
              setMessage(data.error || "Erreur à l'étape 3");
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
        {step === 1 && (
          <>
            <h2 className="text-2xl font-bold mb-4">Étape 1 : Informations Personnelles</h2>
            <input name="nom" value={formData.nom} onChange={handleChange} placeholder="Nom" className="w-full p-2 mb-2 border rounded" />
            <input name="prenom" value={formData.prenom} onChange={handleChange} placeholder="Prénom" className="w-full p-2 mb-2 border rounded" />
            <input name="dateNaissance" value={formData.dateNaissance} onChange={handleChange} placeholder="Date de naissance (YYYY-MM-DD)" className="w-full p-2 mb-2 border rounded" />
            <input name="motDePasse" value={formData.motDePasse} onChange={handleChange} placeholder="Mot de passe" className="w-full p-2 mb-2 border rounded" />
            <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="w-full p-2 mb-2 border rounded" />
            <input name="tel" value={formData.tel} onChange={handleChange} placeholder="Téléphone" className="w-full p-2 mb-2 border rounded" />
            <input name="adresse" value={formData.adresse} onChange={handleChange} placeholder="Adresse" className="w-full p-2 mb-2 border rounded" />
            <input name="codePostale" value={formData.codePostale} onChange={handleChange} placeholder="Code postal" className="w-full p-2 mb-2 border rounded" />
            <input name="ville" value={formData.ville} onChange={handleChange} placeholder="Ville" className="w-full p-2 mb-2 border rounded" />
            <input name="cin" value={formData.cin} onChange={handleChange} placeholder="CIN" className="w-full p-2 mb-2 border rounded" />
            <button onClick={handleStep1} className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">Suivant</button>
          </>
        )}
        {step === 2 && (
          <>
            <h2 className="text-2xl font-bold mb-4">Étape 2 : Téléchargement de la CIN</h2>
            <input type="file" onChange={(e) => setCinImage(e.target.files[0])} className="w-full p-2 mb-4 border rounded" />
            <button onClick={handleStep2} className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">Suivant</button>
          </>
        )}
        {step === 3 && (
          <>
            <h2 className="text-2xl font-bold mb-4">Étape 3 : Reconnaissance Faciale</h2>
            <Webcam audio={false} ref={webcamRef} screenshotFormat="image/jpeg" className="mb-4" />
            <button onClick={handleStep3} className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600">Activer le Compte</button>
          </>
        )}
        {message && <p className="mt-4">{message}</p>}
      </div>
    </div>
  );
};

export default Register;