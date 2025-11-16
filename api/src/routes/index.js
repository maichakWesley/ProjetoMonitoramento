import express from "express";
import servicosR from "./servicoRoutes.js";
import vmR from "./vmRoutes.js";
import cors from 'cors';
import datetimeServicoVms from "./dateTimeRoutes.js";
import vmInfosRoutes from "./vmInfosRoutes.js";
import alarmesCentralRoutes from "./AlarmesCentralRoutes.js";
import TeamsRoutes from "./TeamsRoutes.js";
import TeamsAlarmeRoutes from "./TeamsAlarmesRoutes.js";
import NewInstancesRoutes from "./NewInstancesRoutes.js";
import InstanceAlias from "./InstanciesAliasRoutes.js";
import Historicos from './HistoricoRoutes.js';


const routes = (app) => {
    app.use(cors({ origin: '*' }));
    
    app.route("/").get((req, res) => res.status(200).send("Monitoramento"));
    app.use(express.json(), servicosR, vmR, datetimeServicoVms, vmInfosRoutes, alarmesCentralRoutes, TeamsRoutes, TeamsAlarmeRoutes, NewInstancesRoutes, InstanceAlias, Historicos  );
};

export default routes;
