import mongoose from "mongoose";

const VmsSchema = new mongoose.Schema({

    id: { type: mongoose.Schema.Types.ObjectId},
    ID: { type: String},
    HostName: { type:String},
    Status: { type: String},
    Availability: { type: String},
    ManagerStatus: { type: String},
    Date: { type: String}

}, {versionKey: false});

const vm = mongoose.model('Vms', {}, 'Vms');
// const vm = mongoose.model('Vms', VmsSchema, 'Vms');

export default vm;