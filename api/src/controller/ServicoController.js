import servico from "../../model/Servicos.js";

class ServicoController{

    static async listartServicosParados (req, res){
        const resultados = await servico.find({});
        res.status(200).json(resultados);
    }
}

export default ServicoController;
