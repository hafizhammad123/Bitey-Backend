import express from "express";
import { deleteRollItem, DetailPageRollItem, getRollItem, postRollItem, putRollItem } from "../Controllers/RollController.js";





const rollItemRoute = express.Router();

rollItemRoute.post("/post", postRollItem)
rollItemRoute.get("/get", getRollItem)
rollItemRoute.delete("/delete/:id", deleteRollItem)
rollItemRoute.put("/put/:id", putRollItem)
rollItemRoute.get("/detail/:id", DetailPageRollItem)


export default rollItemRoute;