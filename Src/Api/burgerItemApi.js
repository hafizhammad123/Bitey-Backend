import express from "express";
import { deleteBurgerItem, DetailPageBurgerItem, getBurgerItem, postBurgerItem, putBurgerItem } from "../Controllers/BurgerController.js";



const burgerItemRoute = express.Router();

burgerItemRoute.post("/post", postBurgerItem)
burgerItemRoute.get("/get", getBurgerItem)
burgerItemRoute.delete("/delete/:id", deleteBurgerItem)
burgerItemRoute.put("/put/:id", putBurgerItem)
burgerItemRoute.get("/detail/:id",DetailPageBurgerItem)

export default burgerItemRoute;