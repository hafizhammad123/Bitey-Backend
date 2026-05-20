import express from "express";

import { dealiteamDelete, DetailPageDealItem, getDealItem, postDealItem, putDealItem } from "../Controllers/DealController.js";

const dealItemRoute = express.Router();

dealItemRoute.post("/post", postDealItem)
dealItemRoute.get("/get", getDealItem)
dealItemRoute.delete("/delete/:id", dealiteamDelete)
dealItemRoute.put("/put/:id", putDealItem)
dealItemRoute.get("/detail/:id", DetailPageDealItem)

export default dealItemRoute;