import { Router } from "express";
import RutasFile from "./api/RutasFile.js";
import ViewsRouter from "./views/views.routers.js";
import { autenticar } from "../middlewares/autorization.js";
import createuta from "./api/prueba.js";

const rutas =Router()
rutas.use("/", ViewsRouter)
rutas.use("/api",RutasFile)
// rutas.use("/register",createuta)


export default rutas