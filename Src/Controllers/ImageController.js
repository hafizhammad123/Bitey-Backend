import { cloudinaryUploader } from "../Config/Cloudinary.js";


export const uploadImageController = async (req, res) => {
  try {


    // 2️⃣ Upload image to Cloudinary
    const response = await cloudinaryUploader(req.file.buffer);

    // 3️⃣ Response
    res.json({
      message: "Image uploaded completed!",
      imageUrl: response.secure_url,
     
    });

  } catch (error) {
    res.status(500).json({
      message: "Uploading failed",
      error: error.message,
    });
    console.error("Error in uploadImageController:", error);
  }
};                                                                                         