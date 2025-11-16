import mongoose from "mongoose";

const DateTimaSchema = new mongoose.Schema({

    _id: { type: mongoose.Schema.Types.ObjectId},
    DataAtualizacao: { type: String}
    

}, {versionKey: false});

const DateTimeServicos = mongoose.model('UltimaAtualizacao', {}, 'UltimaAtualizacao')

export default DateTimeServicos;