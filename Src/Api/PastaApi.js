import express from "express";
import { DetailPagePastaItem, getPastaItem, pastaItemDelete, postPastaItem, putPastaItem } from "../Controllers/PastaController.js";



const pastaItemRoute = express.Router();

pastaItemRoute.post("/post", postPastaItem)
pastaItemRoute.get("/get", getPastaItem)
pastaItemRoute.delete("/delete/:id", pastaItemDelete)
pastaItemRoute.put("/put/:id", putPastaItem)
pastaItemRoute.get("/detail/:id", DetailPagePastaItem)


export default pastaItemRoute;