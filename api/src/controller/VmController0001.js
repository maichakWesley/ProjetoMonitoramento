import VmsInfo01 from "../../model/VmsInfo01.js";

class VmController0001{

    static async listarInfos (req, res){
        const resultados = await VmsInfo01.find({});
        res.status(200).json(resultados);
    }
}

export default VmController0001;