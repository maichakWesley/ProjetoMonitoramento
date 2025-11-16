import  express  from "express";
import DateTimeController from "../controller/DateTimeController.js";

const routes = express.Router();

routes.get("/DateTime", DateTimeController.listartDateTime);


export default routes;