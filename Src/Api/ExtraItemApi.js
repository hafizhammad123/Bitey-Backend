import express from "express";
import { deleteExtraItem, DetailPageExtraItem, getExtraItem, postExtraItem, putExtraItem } from "../Controllers/ExtraItemController.js";




const extraItemRoute = express.Router();

extraItemRoute.post("/post", postExtraItem)
extraItemRoute.get("/get", getExtraItem)
extraItemRoute.delete("/delete/:id", deleteExtraItem)
extraItemRoute.put("/put/:id", putExtraItem)
extraItemRoute.get("/detail/:id", DetailPageExtraItem)


export default extraItemRoute;