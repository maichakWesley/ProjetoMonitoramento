import Historicos from "../../model/Historico.js";

class HistoricoController {

    static async listarHistoricos(req, res){
        const resultados = await Historicos.find({});
        res.status(200).json(resultados);
    }

    static async PostHistoricos(req, res) {

        try {
            const newRecord = await Historicos.create(req.body);
            res.status(200).json({ message: "Criado com sucesso", Alarmes: newRecord });
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` });
        }
    }

    static async updateHistoricos(req, res) {

        try {
            const id = req.params.id;
            await Historicos.findByIdAndUpdate(id, req.body);
            res.status(200).json({ message: 'Alarme atualizada com sucesso' })
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` });
        }
    }
}

export default HistoricoController;