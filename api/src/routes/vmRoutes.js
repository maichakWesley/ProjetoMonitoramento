import  express  from "express";
import VmController from "../controller/VmController.js";

const routes = express.Router();

routes.get("/VmStatus", VmController.listartServicosParados);
routes.post("/VmStatus", VmController.PostServicosVms);

export default routes;