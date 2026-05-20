import express from "express";
import { delPizzaSfItem, DetailPagePizzaSfItem, getPizzaSfItem, postPizzaSfItem } from "../Controllers/PizzaSfController.js";




const pizzaSfItemRoute = express.Router();

pizzaSfItemRoute.post("/post", postPizzaSfItem)
pizzaSfItemRoute.get("/get", getPizzaSfItem)
pizzaSfItemRoute.delete("/delete/:id", delPizzaSfItem)
pizzaSfItemRoute.get("/detail/:id", DetailPagePizzaSfItem)


export default pizzaSfItemRoute;