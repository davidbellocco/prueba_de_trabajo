import { UsersManager } from "../data/fs/manager.js"

class DataService{
    createone =async(data)=> await UsersManager.createOne(data)
    readAll = async() => await UsersManager.readAll()
    readBy = async(filter)=> await UsersManager.readBy(filter)
    readId = async(id)=> await UsersManager.readById(id)
    update =async(id,data) => await UsersManager.updateById(id,data)
    destroy = async(id) => await UsersManager.destroyById(id)
}

const ServiceData = new DataService()
export default ServiceData