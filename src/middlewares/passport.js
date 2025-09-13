import passport from "passport"
import {Strategy as LocalStrategy}from "passport-local"
import { dataManager } from "../data/fs/manager.js"
import { CreateHash } from "../helpers/hash.helper.js"

passport.use("register", new LocalStrategy(
    { passReqToCallback: true, usernameField: "email" },
    async (req, email, password, done) => {
        try {
            let user = await dataManager.readBy({ email })
            console.log(user)
            if (user) {
                return done(null,null,{message:"Invalid Credintials",statusCode:401})
            }
            req.body.password = CreateHash(password)
            user = await dataManager.createOne(req.body)
            done(null, user)
        } catch (error) {
            done(error)
        }

    }
))