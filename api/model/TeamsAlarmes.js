import mongoose from "mongoose";

const TeamsAlarmes = new mongoose.Schema({

    id: { type: mongoose.Schema.Types.ObjectId},
    Nome: { type: String},
    NomeAlarme: { type: String},
    VmServico: {type:String},
    DateTimeOcorrido: { type: String},
    Value: { type: String},
    MsgEnviada: {type: String}
   

}, {versionKey: false});

const TeamsAlarme = mongoose.model('TeamsAlarmes', TeamsAlarmes);

export default TeamsAlarme