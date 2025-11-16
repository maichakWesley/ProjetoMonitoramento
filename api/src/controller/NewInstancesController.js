import { Instances } from "../../model/Instances.js";
import { InstancesAlia } from "../../model/InstancesAlias.js";

class NewInstancesController {

    static async listarInstances(req, res) {
        const resultados = await Instances.find({});
        res.status(200).json(resultados);
    }


    static async PostNewInstances(req, res) {
        const newRecord = req.body;

        try {
            const newRedordFind = await InstancesAlia.findById(newRecord.Instances);
            const newRecordComplet = { ...newRecord, Instances: { ...newRedordFind._doc } };
            const newRecordCompletImbed = await Instances.create(newRecordComplet);
            res.status(200).json({ message: "Criado com sucesso", NewInstances: newRecordCompletImbed });
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` })
        }
    }

    static async UpdateInstance(req, res) {
        const newRecord = req.body;

        try {
            const newRecordFind = await InstancesAlia.findById(newRecord.Instances);
            const newRecordComplet = { ...newRecord, Instances: { ...newRecordFind._doc}};
            const id = req.params.id;
            await Instances.findByIdAndUpdate(id, newRecordComplet); 
            res.status(200).json({ message: 'Intancia atualizada com sucesso', new:  req.body })//newRecordComplet
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` });
        }
    }

    static async DeleteInstance(req, res) {

        try {
            const id = req.params.id;
            await Instances.findByIdAndDelete(id);
            res.status(200).json({ message: 'Instance removido com sucesso' });
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` });
        }
    }


}


export default NewInstancesController;
