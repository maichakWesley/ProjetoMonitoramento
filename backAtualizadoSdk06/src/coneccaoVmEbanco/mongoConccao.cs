using System;
using MongoDB.Driver;
using MongoDB.Bson;

namespace backAtualizado.src.coneccaoVmEbanco
{
    public class mongoConccao
    {

        private IMongoCollection<BsonDocument> _collectionVM;
        private IMongoCollection<BsonDocument> _collectionServicos;
        private IMongoCollection<BsonDocument> _UltimaAtulizacaoServicoEvm;
        private IMongoCollection<BsonDocument> _VmsInfos01; //cpu memoria disco etc
        private IMongoCollection<BsonDocument> _VmsInfos02; //cpu memoria disco etc
        private IMongoCollection<BsonDocument> _VmsInfos03; //cpu memoria disco etc
        private IMongoCollection<BsonDocument> _Instances;


        public mongoConccao()
        {



            // Conexão com o servidor MongoDB (assumindo que o MongoDB está em localhost na porta padrão)
            try
            {//imagem 2.9 aparentemente deu certo
                var client = new MongoClient("mongodb://localhost:27017");//'mongodb://mongodb:27017/Monitoramento' - "mongodb://10.21.157.13:27018/Monitoramento"

                var database = client.GetDatabase("Monitoramento");
                _collectionVM = database.GetCollection<BsonDocument>("Vms");
                _collectionServicos = database.GetCollection<BsonDocument>("Servicos");
                // _UltimaAtulizacaoServicoEvm = database.GetCollection<BsonDocument>("UltimaAtualizacao");
                _VmsInfos01 = database.GetCollection<BsonDocument>("VmsInfo01");
                // _VmsInfos02 = database.GetCollection<BsonDocument>("VmsInfo02");
                // _VmsInfos03 = database.GetCollection<BsonDocument>("VmsInfo03");
                //lendo coleção com os documentos inderidos no banco, contendo login, user e senha 
                _Instances = database.GetCollection<BsonDocument>("instances");

            }
            catch (Exception ex)
            {
                Console.WriteLine("porque " + ex);
                throw;
            }



        }
        //------------ comando para ler os dados de Instancia, login, user e senha
        public List<BsonDocument> LerColecaoInstances()
        {
            return _Instances.Find(new BsonDocument()).ToList();
        }

        //------------ comandos para listar as vms e inserir----------------
        public void InsertMongoVM(List<BsonDocument> documents)
        {
            _collectionVM.InsertMany(documents);
        }

        public List<BsonDocument> ReadMongoVM()
        {

            return _collectionVM.Find(new BsonDocument()).ToList();

        }

        public void UpdateMongoVms(BsonDocument newDocumentVm)
        {
            var filter = Builders<BsonDocument>.Filter.Eq("HostName", newDocumentVm["HostName"]);
            _collectionVM.ReplaceOne(filter, newDocumentVm);
        }

        //------------------ comando para listar seviços --------------------
        public void InsertMongoServicos(List<BsonDocument> documents)
        {
            _collectionServicos.InsertMany(documents);
        }

        public List<BsonDocument> ReadMongoService()
        {

            return _collectionServicos.Find(new BsonDocument()).ToList();

        }

        public void UpdateMongoServicos(BsonDocument newDocument)
        {
            var filter = Builders<BsonDocument>.Filter.Eq("ID", newDocument["ID"]);
            _collectionServicos.ReplaceOne(filter, newDocument);
        }

        public void RemoverByIdServico(ObjectId id)
        {
            var filtro = Builders<BsonDocument>.Filter.Eq("_id", id);
            _collectionServicos.DeleteOne(filtro);
        }

        public void RemoverTodosServicos()
        {
            _collectionServicos.DeleteMany(new BsonDocument());
        }


        //--------------------comando para inserir infos----------------------
        public void InsertMongoVmsInfos01(List<BsonDocument> documents)
        {
            _VmsInfos01.InsertMany(documents);
        }

        public List<BsonDocument> ReadMongoInfos()
        {

            return _VmsInfos01.Find(new BsonDocument()).ToList();

        }

        public void UpdateMongoInfos(BsonDocument newDocument)
        {
            var filter = Builders<BsonDocument>.Filter.Eq("VmName", newDocument["VmName"]);
            _VmsInfos01.ReplaceOne(filter, newDocument);
        }

        // public void InsertMongoVmsInfos02(List<BsonDocument> documents)
        // {
        //     _VmsInfos02.InsertMany(documents);
        // }

        // public void InsertMongoVmsInfos03(List<BsonDocument> documents)
        // {
        //     _VmsInfos03.InsertMany(documents);
        // }



    }
}