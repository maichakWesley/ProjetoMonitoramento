import mongoose from "mongoose";

const ServicosSchema = new mongoose.Schema({

    _id: { type: mongoose.Schema.Types.ObjectId},
    ID: { type: String},
    Name: { type:String},
    Mode: { type: String},
    Replicas: { type: String},
    Image: { type: String},
    Date: { type: String}

}, {versionKey: false});

const servico = mongoose.model('Servicos', {}, 'Servicos')

export default servico;