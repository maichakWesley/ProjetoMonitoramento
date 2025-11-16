import  express  from "express";
import ServicoController from "../controller/ServicoController.js";

const routes = express.Router();

routes.get("/Monitoramento", ServicoController.listartServicosParados);


export default routes;