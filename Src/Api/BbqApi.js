import express from "express";
import { deleteBbqItem, DetailPageBbqItem, getBbqItem, postBbqItem, putBbqItem } from "../Controllers/BbqController.js";




const bbqItemRoute = express.Router();

bbqItemRoute.post("/post", postBbqItem)
bbqItemRoute.get("/get", getBbqItem)
bbqItemRoute.delete("/delete/:id", deleteBbqItem)
bbqItemRoute.put("/put/:id", putBbqItem)
bbqItemRoute.get("/detail/:id", DetailPageBbqItem)


export default bbqItemRoute;