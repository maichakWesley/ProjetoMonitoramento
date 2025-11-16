import  express  from "express";
import Historicos from "../controller/HistoricoController.js";

const routes = express.Router();

routes.get("/Historicos", Historicos.listarHistoricos);
routes.post("/Historicos", Historicos.PostHistoricos);
routes.put("/Historicos/:id", Historicos.updateHistoricos);
// routes.delete("/Historicos/:id", AlarmesCentralController.DeleteAlarme);
          

export default routes;