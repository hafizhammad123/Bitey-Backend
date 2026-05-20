import express from "express";
import { delPopularItem, DetailPagePopularItem, getPopularItem, postPopularItem, putPopularItem } from "../Controllers/PopularItemController.js";


const popularItemRoute = express.Router()

popularItemRoute.post("/post", postPopularItem)
popularItemRoute.get("/get", getPopularItem)
popularItemRoute.delete("/del:id", delPopularItem)
popularItemRoute.put("/put/:id", putPopularItem)
popularItemRoute.get("/detail/:id", DetailPagePopularItem)


export default popularItemRoute;