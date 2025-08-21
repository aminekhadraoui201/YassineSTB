const axios = require('axios');
const fs = require('fs');
require('dotenv').config();

const subscriptionKey = process.env.AZURE_SUBSCRIPTION_KEY || "714ce515da8c4ed6a10e21cb0696cd47";
const endpoint = 'https://stbfacedetect.cognitiveservices.azure.com/face/v1.0';

// Fonction pour détecter un visage
async function detectFace(imagePath) {
    try {
        const imageBuffer = fs.readFileSync(imagePath);
        const response = await axios.post(
            `${endpoint}/detect?overload=stream&recognitionModel=recognition_01&returnRecognitionModel=True&detectionModel=detection_01`,
            imageBuffer,
            {
                headers: {
                    'Ocp-Apim-Subscription-Key': subscriptionKey,
                    'Content-Type': 'application/octet-stream'
                }
            }
        );
        return response.data[0]?.faceId;
    } catch (error) {
        console.error('Erreur détection :', error.response?.data || error.message);
        throw error;
    }
}

// Fonction pour vérifier deux faceId
async function verifyFaces(faceId1, faceId2) {
    try {
        const response = await axios.post(
            `${endpoint}/verify`,
            { faceId1, faceId2 },
            {
                headers: {
                    'Ocp-Apim-Subscription-Key': subscriptionKey,
                    'Content-Type': 'application/json'
                }
            }
        );
        return response.data;
    } catch (error) {
        console.error('Erreur vérification :', error.response?.data || error.message);
        throw error;
    }
}
// Nouvelle fonction pour vérifier deux images directement
async function verify2(liveImagePath, storedImagePath) {
  try {
    console.log("Verifying faces with verify2:", { liveImagePath, storedImagePath });

    // Validate inputs
    if (!liveImagePath || !storedImagePath) {
      throw new Error(`Invalid image paths: liveImagePath=${liveImagePath}, storedImagePath=${storedImagePath}`);
    }

    // Detect face ID for live image
    const liveFaceId = await detectFace(liveImagePath);
    if (!liveFaceId) {
      throw new Error("No face detected in live image");
    }

    // Detect face ID for stored image
    const storedFaceId = await detectFace(storedImagePath);
    if (!storedFaceId) {
      throw new Error("No face detected in stored image");
    }

    // Verify faces using Azure Face API
    const response = await axios.post(
      `${endpoint}/verify`,
      {
        faceId1: liveFaceId,
        faceId2: storedFaceId,
      },
      {
        headers: {
          "Ocp-Apim-Subscription-Key": subscriptionKey,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Verify2 Response:", response.data);
    return {
      isIdentical: response.data.isIdentical,
      confidence: response.data.confidence,
    };
  } catch (error) {
    console.error("Erreur verify2 :", {
      liveImagePath,
      storedImagePath,
      error: error.response?.data || error.message,
      code: error.code,
    });
    throw new Error(`Failed to verify faces in verify2: ${error.message}`);
  }
}

module.exports = { detectFace, verifyFaces, verify2 };
