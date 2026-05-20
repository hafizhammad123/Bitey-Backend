import express from "express";
import { DetailPageLasagnaItem, getLasagnaItem, lasagnaItemDelete, postLasagnaItem, putLasagnItem } from "../Controllers/LasagnaController.js";




const lasagnaItemRoute = express.Router();

lasagnaItemRoute.post("/post", postLasagnaItem)
lasagnaItemRoute.get("/get", getLasagnaItem)
lasagnaItemRoute.delete("/delete/:id", lasagnaItemDelete)
lasagnaItemRoute.put("/put/:id", putLasagnItem)
lasagnaItemRoute.get("/detail/:id", DetailPageLasagnaItem)


export default lasagnaItemRoute;