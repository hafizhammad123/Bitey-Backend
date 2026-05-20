import express from "express";
import { deletePizzaSandwich, DetailPagePizzaSandwichItem, getPizzaSandwich, postPizzaSandwich, putPizzaSandwichItem } from "../Controllers/PizzaSandwichController.js";






const pizzaSandwichRoute = express.Router();

pizzaSandwichRoute.post("/post", postPizzaSandwich)
pizzaSandwichRoute.get("/get", getPizzaSandwich)
pizzaSandwichRoute.delete("/delete/:id", deletePizzaSandwich)
pizzaSandwichRoute.put("/put/:id", putPizzaSandwichItem)
pizzaSandwichRoute.get("/detail/:id", DetailPagePizzaSandwichItem)


export default pizzaSandwichRoute;