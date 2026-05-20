import express from "express";
import { deletePizzaItem, DetailPagePizzaItem, getPizzaItem, postPizzaItem, putPizzaItem } from "../Controllers/PizzaController.js";
import pizzaSandwichRoute from "./PizzaSandwichApi.js";





const pizzaItemRoute = express.Router();

pizzaItemRoute.post("/post", postPizzaItem)
pizzaItemRoute.get("/get", getPizzaItem)
pizzaItemRoute.delete("/delete/:id", deletePizzaItem)
pizzaItemRoute.put("/put/:id", putPizzaItem)
pizzaItemRoute.get("/detail/:id", DetailPagePizzaItem)


export default pizzaItemRoute;