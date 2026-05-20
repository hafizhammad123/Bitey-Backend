import express from "express";
import { detailOrder, detailOrderMUl, getOrder, postOrder, putOrder } from "../Controllers/OrderController.js";


const orderRouter = express.Router()

orderRouter.post("/post", postOrder)
orderRouter.get("/get", getOrder)
orderRouter.get("/getDetail/:id", detailOrder)
orderRouter.get("/get/:id", detailOrderMUl)

orderRouter.put("/put/:id", putOrder)



export default orderRouter