import DateTimeServicos from "../../model/DateTime.js"

class DateTimeController{

    static async listartDateTime (req, res){
        const resultados = await DateTimeServicos.find({});
        res.status(200).json(resultados);
    }
}

export default DateTimeController;