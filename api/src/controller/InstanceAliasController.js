import { InstancesAlia } from "../../model/InstancesAlias.js";

class InstancesAliasController {

    static async listarInstancesAlias(req, res){
        const resultados = await InstancesAlia.find({});
        res.status(200).json(resultados);
    }


    static async PostInstancesAlias(req, res) {
        try {
            const newRecord = await InstancesAlia.create(req.body);
            res.status(200).json({ message: "Criado com sucesso", NewInstancesAlias: newRecord });
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` })
        }
    }

    static async UpdateInstanceAlias(req, res) {
        try {
            const id = req.params.id;
            await InstancesAlia.findByIdAndUpdate(id, req.body); 
            res.status(200).json({ message: 'Intancia atualizada com sucesso', new:  req.body })
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` })
        }
    }
}


export default InstancesAliasController;
