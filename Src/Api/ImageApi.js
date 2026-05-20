import express from "express"
import upload from "../‏middelware/Multer.js"
import { uploadImageController } from "../Controllers/ImageController.js"

const uploadImage = express.Router()

uploadImage.post("/upload",  upload.single("image"), uploadImageController)


export default uploadImage;