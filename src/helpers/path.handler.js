const PathFound = ((req,res,next)=>{
    const menssage ="not found"
    const script ={
        method: req.method,
        url: req.url,
        error: menssage
    }
    
    res.status(404).send(script)
})

export {PathFound}