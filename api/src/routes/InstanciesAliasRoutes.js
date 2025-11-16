import  express  from "express";
import InstancesAliasController from "../controller/InstanceAliasController.js";

const routes = express.Router();

routes.get("/InstanceAlias", InstancesAliasController.listarInstancesAlias);
routes.post("/InstanceAlias", InstancesAliasController.PostInstancesAlias);
routes.put("/InstanceAlias/:id", InstancesAliasController.UpdateInstanceAlias);

export default routes;