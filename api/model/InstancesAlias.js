import mongoose from "mongoose";


const InstanceAlias = new mongoose.Schema({

    id: { type: mongoose.Schema.Types.ObjectId },
    Alias: { type: String, require: true},
   

}, { versionKey: false});

const InstancesAlia = mongoose.model("InstanceAlias", InstanceAlias);

export {InstancesAlia, InstanceAlias }