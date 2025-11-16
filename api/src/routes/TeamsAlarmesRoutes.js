import TeamsAlarmeController from "../controller/TeamsAlarmeController.js";
import  express  from "express";

const routes = express.Router();

routes.get("/TeamsAlarmesSend", TeamsAlarmeController.listarAlarmesTeams);
routes.post("/TeamsAlarmesSend", TeamsAlarmeController.PostAlarmeTeams);
routes.put("/TeamsAlarmesSend/:id", TeamsAlarmeController.updateAlarmesTeams);
routes.delete("/TeamsAlarmesSend/:id", TeamsAlarmeController.deleteAlarmeTeams);
routes.delete("/TeamsAlarmesSend", TeamsAlarmeController.deleteAllTeamsAlarmes);

export default routes;
