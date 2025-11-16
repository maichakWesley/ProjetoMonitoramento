using System;
using MongoDB.Bson;
using System.Text.RegularExpressions;
using MongoDB.Bson.IO;
using MongoDB.Driver;
using Amazon.Util;



namespace backAtualizado.src.coneccaoVmEbanco
{


    public class conversaoJson
    {

        public void CriandoJsonVms(string result)
        {
            var mongoConccao = new mongoConccao();
            var documents = mongoConccao.ReadMongoVM();
            var currentDate = DateTime.Now;

            var formjson = result.Trim().Split('\n')
                .Select(line => Regex.Split(line.Trim(), @"\s{2,}"))
                .Where(cols => cols.Length >= 5 && (cols[3] == "Active" || cols[3] != "Active"))
                .Select(cols => new BsonDocument
                {
            { "ID", cols[0] },
            { "HostName", cols[1] },
            { "Status", cols[2] },
            { "Availability", cols[3] },
            { "ManagerStatus", cols[4] },
            { "Date", currentDate.ToString("dd/MM/yyyy HH:mm:ss") }
                }).ToList();

            var activeVMs = formjson.Where(vm => vm["Availability"] == "Active").ToList();

            foreach (var newDocument in activeVMs)
            {
                // Console.WriteLine($"valor: ------- {newDocument}\n");

                var existingDocument = documents.FirstOrDefault(d => d.Contains("HostName") && d["HostName"] == newDocument["HostName"]);

                if (existingDocument != null)
                {
                    // Console.WriteLine($"existingDocument : ------- {existingDocument}\n");

                    if (existingDocument["Availability"] != newDocument["Availability"] || existingDocument["ManagerStatus"] != newDocument["ManagerStatus"] || existingDocument["Date"] != newDocument["Date"])
                    {
                        mongoConccao.UpdateMongoVms(newDocument);
                        Console.WriteLine("Updated VMs.");
                    }
                    else
                    {
                        // Console.WriteLine("Documento já está atualizado no banco de dados.");
                    }
                }
                else
                {
                    mongoConccao.InsertMongoVM(formjson.Where(vm => vm["Availability"] == "Active").ToList());
                    Console.WriteLine("Inserted new document.");
                }
            }
        }

        public void CriandoJsonServicos(string result, string Host)
        {
            var mongoConccao = new mongoConccao();
            var documents = mongoConccao.ReadMongoService();
            var currentDate = DateTime.Now;

            var formjson = result.Trim().Split('\n')
                .Select(line => line.Trim().Split(new[] { ' ', '\t' }, StringSplitOptions.RemoveEmptyEntries))
                .Where(cols => cols.Length >= 5 && (cols[3] == "0/0" || cols[3] == "0/1" || cols[3] == "1/1"))
                .Select(cols => new BsonDocument
                {
                            { "ID", cols[0] },
                            { "Name", cols[1] },
                            { "Mode", cols[2] },
                            { "Replicas", cols[3] },
                            { "Image", cols[4] },
                            {"VmServico", Host},
                            { "Date", currentDate.ToString("dd/MM/yyyy HH:mm:ss") }
                }).ToList();




            foreach (var newDocument in formjson)
            {
                var existingDocument = documents.FirstOrDefault(d => d.Contains("Name") && d["Name"] == newDocument["Name"]);

                if (existingDocument != null)
                {
                    if (existingDocument["Replicas"] != newDocument["Replicas"])
                    {

                        // Se as réplicas forem diferentes, atualize o documento no banco de dados
                        mongoConccao.UpdateMongoServicos(newDocument);

                        Console.WriteLine("Updated Serviços.");
                    }
                    else
                    {
                        // Console.WriteLine("Documento já está cadastrado no banco de dados.");
                    }
                }
                else
                {
                    mongoConccao.InsertMongoServicos(formjson);
                    Console.WriteLine("Inserindo Serviços.");
                    // Se o documento não existir, insira-o no banco de dados
                    // mongoConccao.RemoverTodosServicos();
                }



            }
            //------------------------------------------------------------------

            var servicosBanco = mongoConccao.ReadMongoService();
            var servicosBancoSet = new HashSet<(string Name, string VmServico)>();
             var servicosFormjson = new HashSet<(string Name, string VmServico)>();

            // Adicionar todos os serviços do banco ao HashSet
            foreach (var servico in servicosBanco)
            {
                var servicoName = servico["Name"].AsString;
                var servicoVmServico = servico["VmServico"].AsString;
                servicosBancoSet.Add((servicoName, servicoVmServico));
                // Console.WriteLine($"Não está no banco {servicosBancoSet} ------  -------- ");

            }

            foreach (var doc in formjson)
            {
                var docName = doc["Name"].AsString;
                var docVmServico = doc["VmServico"].AsString;
                servicosFormjson.Add((docName, docVmServico));
                // Console.WriteLine($"Não está no banco {servicosBancoSet} ------  -------- ");

            }



            // Verificar serviços recebidos do formjson
            foreach (var docs in formjson)
            {
                if (docs.Contains("Name") && docs.Contains("VmServico"))
                {
                    var docsName = docs["Name"].AsString;
                    var docsVmServico = docs["VmServico"].AsString;

                    foreach (var servico in servicosBanco)
                    {
                        var servicoName = servico["Name"].AsString;
                        var servicoVmServico = servico["VmServico"].AsString;

                        if (!servicosBancoSet.Contains((docsName, docsVmServico)) && servicoName != docsName && servicoVmServico == docsVmServico)
                        {
                            //  Console.WriteLine($"Não está no banco {servicoVmServico} ------{servicoName } -------- ");

                            // Verificar se o serviço está presente em qualquer VM do grupo
                            Console.WriteLine($"Não está no banco {docsName} ------ {docsVmServico} -------- Serviços removidos para atualização");
                            System.Console.WriteLine($"{formjson.Count} formjson contagem + contagem serviços banco {servicosBancoSet.Count}");

                            mongoConccao.RemoverTodosServicos();

                        }

                        if(!servicosFormjson.Contains((servicoName, servicoVmServico)) && docsName != servicoName  && docsVmServico == servicoVmServico)
                        {
                            Console.WriteLine($"Não está jason {servicoName} ------ {servicoVmServico} -------- Serviços removidos para atualização");
                            mongoConccao.RemoverTodosServicos();
                        }

                        // Console.WriteLine($"Não está no banco {servicosBancoSet} ------  -------- ");

                    }



                }
            }






        }


        public void CriandoJsonVmsInfos(string result, string result2, string result3, string result4, string result5, string result6)
        {
            var mongoConccao = new mongoConccao();
            var currentDate = DateTime.Now;
            var imagensNotUsed = new BsonDocument();
            var containerNotUsed = new BsonDocument();
            var documentsInfos = mongoConccao.ReadMongoInfos();


            // Dividir a saída em linhas e filtrar apenas as linhas relevantes
            var lines = result.Trim().Split('\n')
                              .Where(line => line.Contains("%Cpu(s):") || line.Contains("KiB Mem") || line.Contains("KiB Swap"));

            var lines2 = result2.Trim().Split('\n')
                               .Where(line => line.Contains("Static hostname:"));

            var lines3 = result3.Trim().Replace(" ", "").Split('\n')
                               .Where(line => line.Contains("/dev/mapper/rootvg-varvol"));

            var line4 = result4.Trim();

            var line5 = result.Trim().Split('\n')
                              .Where(line => line.Contains("up"));

            var disckFree = lines3.FirstOrDefault(line => line.Contains("/dev/mapper/rootvg-varvol"));

            var vmName = lines2.FirstOrDefault(line => line.Contains("Static hostname:"));

            var cpuInfo = lines.FirstOrDefault(line => line.Contains("%Cpu(s):"));
            var memInfo = lines.FirstOrDefault(line => line.Contains("KiB Mem"));

            var vmUp = line5.FirstOrDefault(line => line.Contains("up"));

            var kibSwap = lines.FirstOrDefault(line => line.Contains("KiB Swap:"));



            if (cpuInfo == null || memInfo == null)
            {
                Console.WriteLine("Informações de CPU ou memória não encontradas na saída.");
                return;
            }

            // Extrair o valor de CPU da linha relevante usando expressões regulares
            var cpuValueMatch = Regex.Match(cpuInfo, @"\d+\.\d+\sid");
            var cpuValue = cpuValueMatch.Success ? cpuValueMatch.Value.Split(' ')[0] : "N/A";

            var meninfoTotal = Regex.Match(memInfo, @"\d+\stotal");
            var meninfoTotalValue = meninfoTotal.Success ? meninfoTotal.Value.Split(' ')[0] : "N/A";

            var meninfFree = Regex.Match(memInfo, @"\d+\sfree");
            var meninfoFreeValue = meninfFree.Success ? meninfFree.Value.Split(' ')[0] : "N/A";

            var meninfUsed = Regex.Match(memInfo, @"\d+\sused");
            var meninfoUsedValue = meninfUsed.Success ? meninfUsed.Value.Split(' ')[0] : "N/A";

            var swapFree = Regex.Match(kibSwap, @"\d+\savail");
            var swapFreeValue = swapFree.Success ? swapFree.Value.Split(' ')[0] : "N/A";

            var diskNameMatch = Regex.Match(disckFree, @"\/dev\/\w+");
            var diskName = diskNameMatch.Success ? diskNameMatch.Value.Trim() : "N/A";

            var diskSizeMatch = Regex.Match(disckFree, @"\d+\s*[a-zA-Z]+");
            var diskSize = diskSizeMatch.Success ? diskSizeMatch.Value.Trim() : "N/A";

            var diskUsedMatch = Regex.Match(disckFree, @"(?<=\d+G)\d+(\.\d+)?G");
            var diskUsed = diskUsedMatch.Success ? diskUsedMatch.Value.Trim() : "N/A";


            var diskAvailableMatch = Regex.Match(disckFree, @"(?<=\d+G)(\d+(\.\d+)?G)(?=\d+%\/var)");
            var diskAvailable = diskAvailableMatch.Success ? diskAvailableMatch.Value.Trim() : "N/A";



            //             Console.WriteLine($"Avaliable Disk: {diskAvailable} -----------");
            // Console.WriteLine($"diskNameMatch Disk: {diskNameMatch } -----------");
            // Console.WriteLine($"diskSizeMatch Disk: {diskSizeMatch } -----------");
            // Console.WriteLine($"diskUsedMatch Disk: {diskUsedMatch} -----------");
            //             Console.WriteLine($"DisckFree: {disckFree} --------------------");

            var diskUsedPercentMatch = Regex.Match(disckFree, @"\d+(?=%)");
            var diskUsedPercent = diskUsedPercentMatch.Success ? diskUsedPercentMatch.Value.Trim() : "N/A";

            var upMatch = Regex.Match(vmUp, @"up\s+\d+\s+days|up\s+\d+\s+day");
            var upInfo = upMatch.Success ? upMatch.Value : "N/A";


            //imagens não usadas
            foreach (var item in result6.Trim().Split('\n'))
            {
                imagensNotUsed.Add(new BsonElement(item, item));

            }

            foreach (var c in result5.Trim().Split('\n'))
            {
                containerNotUsed.Add(new BsonElement(c, c));

            }

            // Criar um objeto JSON com as informações extraídas
            var jsonDocument = new BsonDocument
            {
                { "VmName", vmName }, // Adicionando o nome da VM como um valor
                { "Cpu", new BsonDocument { { "Cpu", cpuValue } } },
                { "Mem", new BsonDocument{  {"Total", meninfoTotalValue},
                                            {"Free", meninfoFreeValue},
                                            {"Used", meninfoUsedValue},
                                            {"SwapFree", swapFreeValue}}
                                            },
                { "Disck", new BsonDocument {{"Name", diskName},
                                            {"Siza", diskSize},
                                            {"DisckUsed", diskUsed},
                                            {"Avaliable",  diskAvailable},
                                            {"Percent", diskUsedPercent} }},
                { "Container", line4 },
                {"ContainerNaoUsados", new BsonDocument {{"C", containerNotUsed}}},
                {"Up", upInfo},
                {"Imgens",  imagensNotUsed },
                { "Date", currentDate.ToString("dd/MM/yyyy HH:mm:ss") }
             };

            // Converter o objeto JSON em uma string formatada
            var documents = new List<BsonDocument> { jsonDocument };

            // Inserir os documentos em coleções diferentes do MongoDB

            var NameVm = vmName.Length > 17 ? vmName.Substring(17) : vmName;
            // System.Console.WriteLine("-----------teste: " + NameVm);
            // System.Console.WriteLine("-----------teste completo: " + vmName);


            if (!documentsInfos.Any())
            {
                mongoConccao.InsertMongoVmsInfos01(documents);
                Console.WriteLine("Banco de dados vazio. Documento inserido.");
            }
            else
            {
                // Verificar se já existem registros para cada VmName e atualizar se necessário
                foreach (var document in documents)
                {
                    string vmNameToInsert = document["VmName"].AsString;

                    int count = documentsInfos.Count(d => d["VmName"].AsString == vmNameToInsert);

                    Console.WriteLine("------aqui-------Name " + vmNameToInsert + " Count: " + count);

                    if (count < 1)
                    {
                        mongoConccao.InsertMongoVmsInfos01(new List<BsonDocument> { document });
                        Console.WriteLine("Inserted document for " + vmNameToInsert);
                    }
                    else
                    {
                        mongoConccao.UpdateMongoInfos(document);
                        Console.WriteLine("Updated document for " + vmNameToInsert);
                    }
                }
            }






        }





    }
}