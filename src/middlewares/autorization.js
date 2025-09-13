
export function autenticar(req, res, next) {
    const token = req.headers.authorization;
  
    if (token === "Bearer secreto123") {
      next(); // autorización válida, continúa
    } else {
      res.status(403).json({ error: "Acceso no autorizado" });
    }
  }
  