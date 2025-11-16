import  express  from "express";
import VmController0001 from "../controller/VmController0001.js";


const routes = express.Router();

routes.get("/VmController0001", VmController0001.listarInfos);


export default routes;