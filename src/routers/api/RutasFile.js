import { Router } from "express";
import { ReadBy, ReadById ,CreateUsers, updateId, destroyId, ReadAll} from "../../controller/data.controller.js";


const RutasFile = Router()

RutasFile.get('/lista/', ReadBy);

RutasFile.get('/lista/:id', ReadById)

RutasFile.post("/user",CreateUsers)

RutasFile.put("/update/:id",updateId)

RutasFile.delete("/destroy/:id",destroyId)

RutasFile.get("/pag", ReadAll)
export default RutasFile