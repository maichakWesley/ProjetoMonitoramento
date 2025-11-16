import  express  from "express";
import NewInstancesController from "../controller/NewInstancesController.js";

const routes = express.Router();

routes.get("/NewInstance", NewInstancesController.listarInstances);
routes.post("/NewInstance", NewInstancesController.PostNewInstances);
routes.put("/NewInstance/:id", NewInstancesController.UpdateInstance);
routes.delete("/NewInstance/:id", NewInstancesController.DeleteInstance);

export default routes;