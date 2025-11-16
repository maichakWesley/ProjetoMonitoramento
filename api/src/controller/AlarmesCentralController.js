import AlarmesCentral from "../../model/AlarmesCentral.js"

class AlarmesCentralController {

    static async listarAlarmes(req, res) {
        const resultados = await AlarmesCentral.find({});
        res.status(200).json(resultados);
    }

    static async PostAlarme(req, res) {

        try {
            const newRecord = await AlarmesCentral.create(req.body);
            res.status(200).json({ message: "Criado com sucesso", Alarmes: newRecord });
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` });
        }
    }

    static async UpdateAlarmes(req, res) {

        try {
            const id = req.params.id;
            await AlarmesCentral.findByIdAndUpdate(id, req.body);
            res.status(200).json({ message: 'Alarme atualizada com sucesso' })
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` });
        }
    }

    static async DeleteAlarme(req, res) {

        try {
            const id = req.params.id;
            await AlarmesCentral.findByIdAndDelete(id);
            res.status(200).json({ message: 'Alarme removido com sucesso' });
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` });
        }
    }




}

export default AlarmesCentralController;