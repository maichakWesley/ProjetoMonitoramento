import express from "express";
import axios from "axios";

const url = 'https://bosch.webhook.office.com/webhookb2/7119143b-8bc5-4bd8-8da6-7f78f0f8bcba@0ae51e19-07c8-4e4b-bb6d-648ee58410f4/IncomingWebhook/42f3383e9c954b58b37b72c13ee42583/5f4ab09b-5e15-41c9-92ce-5266a8d6853b';

const routes = express.Router();

routes.get("/TeamsPost", async (req, res) => {
    try {
        const response = await axios.post(url, req.body);
        res.status(response.status).json(response.data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

routes.post("/TeamsPost", async (req, res) => {
    try {
        const response = await axios.post(url, req.body);
        res.status(response.status).json(response.data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default routes;
