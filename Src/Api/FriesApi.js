import express from "express";
import { DetailPageFriesItem, friesItemDelete, getFriesItem, postFriesItem, putFiresItem } from "../Controllers/FriesController.js";





const friesItemRoute = express.Router();

friesItemRoute.post("/post", postFriesItem)
friesItemRoute.get("/get", getFriesItem)
friesItemRoute.delete("/delete/:id", friesItemDelete)
friesItemRoute.put("/put/:id", putFiresItem)
friesItemRoute.get("/detail/:id", DetailPageFriesItem)


export default friesItemRoute;