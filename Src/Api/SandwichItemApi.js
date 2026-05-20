import express from "express";
import { deleteSandwichItem, DetailPageSandwichItem, getSandwichItem, postSandwichItem, putSandwichItem } from "../Controllers/SandwichController.js";





const sandwichItemRoute = express.Router();

sandwichItemRoute.post("/post", postSandwichItem)
sandwichItemRoute.get("/get", getSandwichItem)
sandwichItemRoute.delete("/delete/:id", deleteSandwichItem)
sandwichItemRoute.put("/put/:id", putSandwichItem)
sandwichItemRoute.get("/detail/:id", DetailPageSandwichItem)


export default sandwichItemRoute;