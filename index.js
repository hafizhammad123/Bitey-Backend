import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectionDb from "./Src/Config/db.js";
import popularItemRoute from "./Src/Api/PopularItemApi.js";
import uploadImage from "./Src/Api/ImageApi.js";
import dealItemRoute from "./Src/Api/DealItemApi.js";
import burgerItemRoute from "./Src/Api/burgerItemApi.js";
import broastItemRoute from "./Src/Api/Broast.js";
import sandwichItemRoute from "./Src/Api/SandwichItemApi.js";
import pizzaItemRoute from "./Src/Api/PizzaApi.js";
import pizzaSfItemRoute from "./Src/Api/PizzaSfApi.js";
import pizzaSandwichRoute from "./Src/Api/PizzaSandwichApi.js";
import pastaItemRoute from "./Src/Api/PastaApi.js";
import lasagnaItemRoute from "./Src/Api/LasagnaApi.js";
import bbqItemRoute from "./Src/Api/BbqApi.js";
import rollItemRoute from "./Src/Api/RollApi.js";
import friesItemRoute from "./Src/Api/FriesApi.js";
import extraItemRoute from "./Src/Api/ExtraItemApi.js";
import orderRouter from "./Src/Api/OrderApi.js";
import { initSocket } from "./Socket.js";
import http from "http";

dotenv.config();

const app = express()
const PROT = process.env.PROT || 5000

const server = http.createServer(app);



// Db Connection//
connectionDb()

app.use(cors())
app.use(express.json())

// INIT SOCKET
initSocket(server);

server.listen(PROT, () => {
    console.log(`Server is runing Prot Number  ${PROT}  🚨🚨`);
})


// <!-- Routes --> //
app.use("/api/image", uploadImage)
app.use("/api/popularItem", popularItemRoute)
app.use("/api/dealItem", dealItemRoute)
app.use("/api/burgerItem", burgerItemRoute)
app.use("/api/broastItem", broastItemRoute)
app.use("/api/sandwichItem", sandwichItemRoute)
app.use("/api/pizzaItem", pizzaItemRoute)
app.use("/api/pizzaSfItem", pizzaSfItemRoute)
app.use("/api/pizzaSandwich", pizzaSandwichRoute)
app.use("/api/pastaItem", pastaItemRoute)
app.use("/api/lasagnaItem", lasagnaItemRoute)
app.use("/api/friesItem", friesItemRoute)
app.use("/api/bbqItem", bbqItemRoute)
app.use("/api/rollItem", rollItemRoute)
app.use("/api/extraItem", extraItemRoute)
app.use("/api/order", orderRouter)