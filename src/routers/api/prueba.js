import { Router } from "express";
import passport from "passport";



const createuta = Router()


createuta.post("/", (req, res, next) => {
  passport.authenticate("register", (err, user, info) => {
    if (err) return next(err);

    if (!user) {
      return res
        .status(info?.statusCode || 400)
        .json({ message: info?.message || "Registration failed" });
    }

    // ✅ Solo respondemos con el usuario registrado, sin iniciar sesión
    res.status(201).json({
      message: "User registered successfully",
      user
    });
  })(req, res, next);
});





export default createuta