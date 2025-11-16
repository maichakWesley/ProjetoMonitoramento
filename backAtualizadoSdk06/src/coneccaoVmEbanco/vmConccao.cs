using System;
using Newtonsoft.Json;
using MongoDB.Bson;
using Renci.SshNet; // Importe o namespace necessário para SshClient

namespace backAtualizado.src.coneccaoVmEbanco
{
    public class vmConccao
    {
        public string Host;
        public string UserName;
        public string Password;

        // Construtor da classe
        public vmConccao(string host, string username, string password)
        {
            Host = host;
            UserName = username;
            Password = password;
        }

        // Método para listar as VMs
        public void ListarVms()
        {

            try
            {

                using (var client = new SshClient(Host, UserName, Password))
                {
                    client.Connect();
                    var result = client.RunCommand("docker node ls");

                    // Console.WriteLine("Escrevendo vm no banco mongo...");
                    // Console.WriteLine("Vm: " + result.Result);
                    conversaoJson j = new conversaoJson();
                    j.CriandoJsonVms(result.Result);
                }



            }
            catch (Exception ex)
            {
                Console.WriteLine($"Erro ao conectar: {ex.Message}");
            }

        }


        public void ListartServicos()
        {

            using (var client = new SshClient(Host, UserName, Password))

            {
                try
                {
                     Console.WriteLine($"Tentando conectar ao host: {Host} com o usuário: {UserName}");
                    client.Connect();
                    Console.WriteLine("Todos serviços!");
                    var result = client.RunCommand("docker service ls");
                    // Console.WriteLine("Escrevendo serviços no banco mongo...");
                    // Console.WriteLine("Todos serviços: " + client);
                    conversaoJson j = new conversaoJson();
                    j.CriandoJsonServicos(result.Result, Host);

                }
                catch (Exception ex)
                {
                    Console.WriteLine($"Erro ao conectar: {ex.Message}");
                }
            }

        }

        public void ListarInfos()
        {
            using (var client = new SshClient(Host, UserName, Password))

            {
                try
                {

                    client.Connect();

                    Console.WriteLine("Todos serviços!");
                    var result = client.RunCommand("top -n 1 -b");
                    var result2 = client.RunCommand("hostnamectl");
                    var result3 = client.RunCommand("df -h");
                    var result4 = client.RunCommand("docker ps -q | wc -l");
                    //container não usados
                    var result5 = client.RunCommand("docker ps  --filter status=exited");
                    //imagens não usadas
                    var result6 = client.RunCommand("docker images  --filter dangling=true");

                    // Console.WriteLine("Info vms: " + result2.Result);
                    conversaoJson j = new conversaoJson();
                    j.CriandoJsonVmsInfos(result.Result, result2.Result, result3.Result, result4.Result, result5.Result, result6.Result);


                }
                catch (Exception ex)
                {
                    Console.WriteLine($"Erro ao conectar: {ex.Message}");
                }
            }

        }

    }
}
