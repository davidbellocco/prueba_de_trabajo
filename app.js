import express, { urlencoded } from "express"
import morgan from "morgan"
import "dotenv/config.js"
import __dirname from "./dirname.js"
import { engine } from "express-handlebars"
import rutas from "./src/routers/app.router.js"
import errorHandler from "./src/helpers/error.handler.js"
import { PathFound } from "./src/helpers/path.handler.js"
import "./src/middlewares/passport.js"; // 👈 registra la estrategia





const server = express()
const port = process.env.PORT || 3000

let ready = () => {
    console.log(`http://localhost:8080/`)
}

server.use(morgan("dev"))
server.use(urlencoded({ extended: true }))
server.use(express.json())
server.use(express.static("public"))

server.engine("handlebars", engine())
server.set("view engine", "handlebars")
server.set("views", __dirname + "/src/views")

server.listen(port, ready)


server.use("/", rutas)
server.use(errorHandler)
server.use(PathFound)






