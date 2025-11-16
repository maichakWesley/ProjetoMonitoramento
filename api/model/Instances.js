import mongoose from "mongoose";
import { InstanceAlias } from "./InstancesAlias.js";
const Instance = new mongoose.Schema({

    id: { type: mongoose.Schema.Types.ObjectId},
    NickName: {type: String},
    HostName: { type: String},
    Os: { type: String},
    UserName: {type:String},
    Password: {type:String},
    Instances: InstanceAlias

}, {versionKey: false});

const Instances = mongoose.model('Instance', Instance);

export {Instances, Instance}