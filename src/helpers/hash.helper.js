import {compareSync, hashSync, genSaltSync} from "bcrypt";

const CreateHash =(password)=>{
    const salt =genSaltSync(10)
    const hashear = hashSync(password,salt)
    return hashear
}

const VerifyHash = (BodyPassword, MongoPassword)=>{
    const verify =compareSync(BodyPassword,MongoPassword)
    return verify
}

export {CreateHash,VerifyHash}