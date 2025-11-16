import vm from "../../model/Vms.js";

class VmController{

    static async listartServicosParados (req, res){
        const resultados = await vm.find({});
        res.status(200).json(resultados);
        
    }

    static async PostServicosVms(req, res){
        try {
            
            const newRecord = await vm.create(req.body);
            res.status(200).json({ message: "Criado com sucesso", VMs: newRecord}); 
        } catch (error) {
            res.status(500).json({message: `${error.message} - falha na requisição`})
        }
    }
}

export default VmController;