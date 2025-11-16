import mongoose from "mongoose";

const Vms0008Schema = new mongoose.Schema({

    id: { type: mongoose.Schema.Types.ObjectId },
    VmName: { type: String },
    Cpu: { type: Object },
    Men: { type: Object },
    Disck: { type: String },
    Container: { type: String },
    ContainerNaoUsados: {type : String},
    Imgens: { type: Object },
    Date: { type: String }

}, { versionKey: false });

const vmInfo0008 = mongoose.model('VmsInfo01', {}, 'VmsInfo01');
// const vm = mongoose.model('Vms', VmsSchema, 'Vms');

export default vmInfo0008;