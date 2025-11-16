import mongoose from "mongoose";

const Historico = new mongoose.Schema({

    id: { type: mongoose.Schema.Types.ObjectId},
    Nome: { type: String},
    NomeAlarme: { type: String},
    Value: { type: String},
    Tipo: {type:String}, // implementado essa situação para fazer logica do alarme sumir da tela principal quando for solucionado
    // os tipos são Ativos, desativos.
    VmServico: {type:String},
    DateTime: { type: String },
    DateTimeClose: { type: String}
    

}, {versionKey: false});

const Historicos = mongoose.model('Historico', Historico);

export default Historicos

