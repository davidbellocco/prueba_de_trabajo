import { Router } from "express";

const ViewsRouter =Router()

ViewsRouter.get("/",(req,res)=>{
    try {
        return res.status(200).render("menu")
    } catch (error) {
        return res.status(500).send("error")
    }
})


ViewsRouter.get("/find",(req,res)=>{
    try {
        return res.status(200).render("search")
    } catch (error) {
        return res.status(404).json({"TYPE":"ERROR"})
    }
})

ViewsRouter.get("/user",(req,res)=>{
    try {
        return res.status(200).render("users")
        
    } catch (error) {
        return res.status(404).json({"Type":"Error"})
    }
})

ViewsRouter.get("/update",(req,res)=>{
    try {
        return res.status(200).render("update")
        
    } catch (error) {
        return res.status(404).json({"Type":"Error"})
    }
})

ViewsRouter.get("/destroy",(req,res)=>{
    try {
        return res.status(200).render("destroy")
    } catch (error) {
        return res.status(404).json({"Type":"Error"})
    }
})

ViewsRouter.get("/pag",(req,res)=>{
    try {
        return res.status(200).render("pag")
    } catch (error) {
        return res.status(404).json({"type":"error"})
    }
})


export default ViewsRouter