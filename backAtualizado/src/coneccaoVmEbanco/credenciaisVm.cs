using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using MongoDB.Bson;

namespace backAtualizado.src.coneccaoVmEbanco
{
    public class credenciaisVm
    {
        System.Timers.Timer timer = new System.Timers.Timer();

        public credenciaisVm()
        {
            timer.Interval = 15 * 1000;
            timer.AutoReset = true;
            timer.Elapsed += async (sender, e) => await TempoParaExecucaoAsync();
        }

        public void IniciarTimer()
        {
            // Inicia o timer
            timer.Start();
        }

        private static async Task TempoParaExecucaoAsync()
        {
            var mongoConccao = new mongoConccao();
            List<BsonDocument> documentos = mongoConccao.LerColecaoInstances();
            
            // Criar um dicionário para armazenar os documentos agrupados pelo Alias
            Dictionary<string, List<BsonDocument>> documentosAgrupados = new Dictionary<string, List<BsonDocument>>();

            // Iterar sobre cada documento e agrupá-los pelo Alias
            foreach (var documento in documentos)
            {
                // Acessar o campo Instances para obter o Alias
                var instances = documento["Instances"];
                var alias = instances["Alias"].AsString;

                // Verificar se o Alias já está presente no dicionário
                if (!documentosAgrupados.ContainsKey(alias))
                {
                    // Se o Alias não existir no dicionário, criar uma nova lista para armazenar os documentos com esse Alias
                    documentosAgrupados[alias] = new List<BsonDocument>();
                }

                // Adicionar o documento à lista correspondente ao Alias no dicionário
                documentosAgrupados[alias].Add(documento);
            }

            // Criar uma lista de tarefas para todas as operações VM
            var tasks = new List<Task>();

            // Iterar sobre cada grupo de documentos e criar tarefas assíncronas para cada VM
            foreach (var grupo in documentosAgrupados)
            {
                Console.WriteLine("Alias: " + grupo.Key);

                foreach (var documento in grupo.Value)
                {
                    // Acessar os campos HostName, UserName e Password
                    var hostName = documento["HostName"].AsString;
                    var userName = documento["UserName"].AsString;
                    var password = documento["Password"].AsString;

                    // // Imprimir os valores dos campos
                    Console.WriteLine($"\tHostName: {hostName}");
                    Console.WriteLine($"\tUserName: {userName}");
                    Console.WriteLine($"\tPassword: {password}");

                    // Criar uma instância de vmConccao e adicionar as tarefas à lista
                    var vm = new vmConccao(hostName, userName, password);
                    tasks.Add(ExecutarAcoesVmAsync(vm));
                }
            }

            // Aguardar todas as tarefas concluírem
            await Task.WhenAll(tasks);
        }

        private static async Task ExecutarAcoesVmAsync(vmConccao vm)
        {
            vm.ListarVms();
            vm.ListartServicos();
            vm.ListarInfos();
            Console.WriteLine($"Executando ações para {vm} às {DateTime.Now}");
        }
    }
}



// vmConccao vm1 = new vmConccao("ct0vm0008.br.bosch.com", "", "");
            // vm1.ListarVms();
            // vm1.ListartServicos();
            // vm1.ListarInfos();
            // Console.WriteLine($"Executando vm1 ação às {DateTime.Now}");

            // vmConccao vm2 = new vmConccao("ct0vm0013.br.bosch.com", "", "");
            // vm2.ListarVms();
            // vm2.ListartServicos();
            // vm2.ListarInfos();
            // Console.WriteLine($"Executando vm2 ação às {DateTime.Now}");

            // vmConccao vm3 = new vmConccao("ca0kafka02.br.bosch.com", "", "");
            // vm3.ListarVms();
            // vm3.ListartServicos();
            // vm3.ListarInfos();
            // Console.WriteLine($"Executando vm3 ação às {DateTime.Now}");