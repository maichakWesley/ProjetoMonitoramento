import TeamsAlarme from "../../model/TeamsAlarmes.js";

class TeamsAlarmeController {

    static async listarAlarmesTeams(req, res) {
        const resultados = await TeamsAlarme.find({});
        res.status(200).json(resultados);
    }

    static async PostAlarmeTeams(req, res) {

        try {
            const newRecord = await TeamsAlarme.create(req.body);
            res.status(200).json({ message: "Criado com sucesso", Alarmes: newRecord });
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` })
        }
    }

    static async updateAlarmesTeams(req, res) {

        try {
            const id = req.params.id;
            await TeamsAlarme.findByIdAndUpdate(id, req.body);
            res.status(200).json({ message: 'Alarme atualizada com sucesso' })

        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` })
        }
    }


    static async deleteAlarmeTeams(req, res) {
        try {
            const id = req.params.id;
            await TeamsAlarme.findByIdAndDelete(id);
            res.status(200).json({ message: 'Alarme removido com sucesso' });
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` });
        }
    }

    static async deleteAllTeamsAlarmes(req, res) {
        try {
            // Remove todos os registros da coleção TeamsAlarmes
            await TeamsAlarme.deleteMany({});
            res.status(200).json({ message: 'Todos os registros da coleção TeamsAlarmes foram removidos com sucesso' });
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` });
        }
    }

}



export default TeamsAlarmeController;

