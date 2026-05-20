import express from "express";
import { deleteBroastItem, DetailPageBroastItem, getBroastItem, postBroastItem, putBroastItem } from "../Controllers/BroastController.js";




const broastItemRoute = express.Router();

broastItemRoute.post("/post", postBroastItem)
broastItemRoute.get("/get", getBroastItem)
broastItemRoute.delete("/delete/:id", deleteBroastItem)
broastItemRoute.put("/put/:id", putBroastItem)
broastItemRoute.get("/detail/:id", DetailPageBroastItem)


export default broastItemRoute;