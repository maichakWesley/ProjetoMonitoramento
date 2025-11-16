import  express  from "express";
import AlarmesCentralController from "../controller/AlarmesCentralController.js";

const routes = express.Router();

routes.get("/AlarmesCentral", AlarmesCentralController.listarAlarmes);
routes.post("/AlarmesCentral", AlarmesCentralController.PostAlarme);
routes.put("/AlarmesCentral/:id", AlarmesCentralController.UpdateAlarmes);
routes.delete("/AlarmesCentral/:id", AlarmesCentralController.DeleteAlarme);
          

export default routes;