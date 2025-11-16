using System;

namespace backAtualizado
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("------------ Serviço Monitoramento Vms ---------------");

            // Criando uma instância da classe credenciaisVm
            var credenciais = new backAtualizado.src.coneccaoVmEbanco.credenciaisVm();

            // Iniciando o timer da classe credenciaisVm
            credenciais.IniciarTimer();
            
            // Mantém o programa em execução para que o timer possa continuar operando
            Console.ReadLine();
        }
    }
}
