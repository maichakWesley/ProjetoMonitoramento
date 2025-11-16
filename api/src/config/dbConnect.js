
import mongoose from "mongoose";

//pego direto do site do mongoose

conectaNaDatabase().catch(err => console.log(err));

async function conectaNaDatabase(){
    await mongoose.connect('mongodb://localhost:27017/Monitoramento')//mongodb://127.0.0.1:27017/Monitoramento - 'mongodb://mongodb:27017/Monitoramento'
                            
    return mongoose.connection;
}

export default conectaNaDatabase;