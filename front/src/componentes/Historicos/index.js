import './estilo.css';
import Table from 'react-bootstrap/Table';
import { getAllAlarmesCentral, getHistoricos, postHistorico, updateHistoricos, getAllNewInstances } from '../../servicos/CommunicationDB';
import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';
import { useLocation } from 'react-router-dom';

function Historicos() {
    const dateTimeNow = Date();
    const [alarmeCentral, setAllAlarmesCentral] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 14; // Defina o número de itens por página aqui
    const [loading, setLoading] = useState(true); // Estado para controlar o carregamento

    //itens para criação da instancia 
    const [instancesComplet, setInstancesComplet] = useState([]);
    const cardsArray = [];

    //pegando alias da url
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const recoveryAlias = searchParams.get('alias');

    // Recuperação dos aliases para fazer a lógica de comparação com as VMs, removendo o .br.bosch.com
    const hostnamesurl = recoveryAlias ? recoveryAlias.split(',').map(h => h.split('.')[0]) : [];
    const hostnamesurl2 = recoveryAlias ? recoveryAlias.split(',') : [];

    useEffect(() => {
        async function fetchData() {
            setLoading(true); // Defina o estado de carregamento como verdadeiro antes de buscar os dados
            const [allAlarmes, allHistoricos] = await Promise.all([getAllAlarmesCentral(), getHistoricos()]);
            await getAllAlarmes(allAlarmes, allHistoricos);
            setLoading(false); // Defina o estado de carregamento como falso após buscar os dados
            await getNewInstances();
        }
        fetchData();

        const intervalId = setInterval(fetchData, 15 * 1000);
        return () => clearInterval(intervalId);
    }, []);

    async function getNewInstances() {
        const instances = await getAllNewInstances();
        setInstancesComplet(instances);
      }

    async function getAllAlarmes(allAlarmes, allHistoricos) {
        const uniqueAlarmes = [];
        const processedNomes = {};

        allAlarmes.forEach(alarme => {
            if (!processedNomes[alarme.Nome]) {
                uniqueAlarmes.push(alarme);
                processedNomes[alarme.Nome] = true;
            }
        });

        for (const u of uniqueAlarmes) {
            const historicoExistente = allHistoricos.find(historico => historico.Nome === u.Nome);
            const historicoDesativado = allHistoricos.find(historico => historico.Nome === u.Nome && historico.Tipo === 'Desativado');

            if (!historicoExistente) {
                await postHistorico(u.Nome, u.NomeAlarme, u.Tipo, u.Value, u.VmServico, u.DateTime);
            }

            if (historicoDesativado) {
                const historicoFinal = allAlarmes.find(hu => hu.Nome === historicoDesativado.Nome && hu.Tipo === 'Ativo');

                if (historicoFinal) {
                    const historicoAtivoExistente = allHistoricos.find(historico => historico.Nome === historicoFinal.Nome && historico.Tipo === 'Ativo');

                    if (!historicoAtivoExistente) {
                        await postHistorico(historicoFinal.Nome, historicoFinal.NomeAlarme, historicoFinal.Tipo, historicoFinal.Value, historicoFinal.VmServico, historicoFinal.DateTime);
                    }
                }
            }

            const um = allAlarmes.find(ativoDesativo => ativoDesativo.Nome === u.Nome && ativoDesativo.Tipo === 'Desativado' && ativoDesativo.DateTimeClose);
            const dois = allHistoricos.find(ativoDesativo => ativoDesativo.Nome === u.Nome && ativoDesativo.Tipo === 'Ativo' && !ativoDesativo.DateTimeClose);

            if (um && um.Nome && dois && dois.Nome) {
                const allAlarmesDate = allAlarmes.find(date => date.DateTime === dois.DateTime);
                if (allAlarmesDate.Tipo !== dois.Tipo) {
                    await updateHistoricos(dois._id, um.Tipo, allAlarmesDate.DateTimeClose);
                }
            }
        }

        setAllAlarmesCentral(allHistoricos);
    }

    //logica para pegar as intancias e mostrar na frente do historico
    function agruparInstances() {
        const InstancesAgrupadas = {};
    
        instancesComplet.forEach(instance => {
          const chave = `${instance.Instances.Alias}`;
    
          if (!InstancesAgrupadas[chave]) {
            InstancesAgrupadas[chave] = {
              instances: [],
              status: 'healthy',
            };
          }
    
          InstancesAgrupadas[chave].instances.push(instance);
        });
    
        return InstancesAgrupadas;
      }
    
      const agrupadas = agruparInstances();
    
      for (const a in agrupadas) {
        cardsArray.push(a);
      }

      function alarmesInstanceName(alarmes) {
        const aliasMapping = {};
    
        for (const alias in agrupadas) {
          if (agrupadas.hasOwnProperty(alias)) {
            agrupadas[alias].instances.forEach(instance => {
              const baseHostName = instance.HostName.split('.')[0];
              aliasMapping[baseHostName] = alias;
            });
          }
        }
    
        return alarmes.map(alarme => {
          const instanceName = alarme.Nome.split('_')[0];
          const instanceVmservico = alarme.VmServico.split('.')[0];
          const alias = aliasMapping[instanceName] || aliasMapping[instanceVmservico] || 'Unknown Alias';
    
          return `${alias}`;
        });
      }

    function agruparAlarmes(alarmes) {
        const alarmesAgrupados = {};
        if (alarmes) {
            alarmes.forEach(alarme => {
                const chave = `${alarme.Nome}${alarme.DateTime}`;
                if (!alarmesAgrupados[chave]) {
                    alarmesAgrupados[chave] = [];
                }
                alarmesAgrupados[chave].push(alarme);
            });
        }

        const gruposOrdenados = Object.values(alarmesAgrupados)
            .map(alarmes => alarmes.sort((a, b) => parseDate(b.DateTime) - parseDate(a.DateTime))[0])
            .sort((a, b) => parseDate(b.DateTime) - parseDate(a.DateTime));
        return gruposOrdenados;
    }

    // Filtrando os alarmes antes de agrupar
    const filteredAlarmes = recoveryAlias
        ? alarmeCentral.filter(alarme =>
            hostnamesurl.includes(alarme.Nome) || hostnamesurl2.includes(alarme.VmServico)
        )
        : alarmeCentral;

    // Parse para sempre pegar o incidente mais atual e mostrar na primeira tela
    function parseDate(dateString) {
        const [date, time] = dateString.split(', ');
        const [day, month, year] = date.split('/');
        return new Date(`${year}-${month}-${day}T${time}`);
    }

    function handleNextPage() {
        setCurrentPage(prevPage => prevPage + 1);
    }

    function handlePrevPage() {
        setCurrentPage(prevPage => prevPage - 1);
    }

    const groupedAlarmes = agruparAlarmes(filteredAlarmes);
    const totalPages = Math.ceil(groupedAlarmes.length / itemsPerPage);
    const isFirstPage = currentPage === 1;
    const isLastPage = currentPage === totalPages;

    return (
        <>
            {/* {loading ? (
                <Spinner animation="grow" />
            ) : ( */}
            <>
                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th>Issue</th>
                            <th>Begin</th>
                            <th>End</th>
                        </tr>
                    </thead>
                    <tbody>
                        {groupedAlarmes.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage).map(alarme => {
                            const nomeAlarmeHTML = `${alarme.NomeAlarme}`.replace('Currently:', '<b>Currently:</b>');
                            const nomeExas = alarme.Nome.includes('exaas') ? 
                              `Service: <b> ${alarme.Nome}</b>` : 
                              alarme.Nome;
                            const valor = alarme.Nome.includes('exaas') ? '' : alarme.Value;

                            return (
                                <tr key={alarme._id}>
                                    <td dangerouslySetInnerHTML={{ __html: `${alarmesInstanceName([alarme])} - ${nomeExas} | ${alarme.VmServico}  ${nomeAlarmeHTML} ${valor}` }} />
                                    <td>{alarme.DateTime}</td>
                                    <td>{alarme.Tipo === "Desativado" ? alarme.DateTimeClose : ''}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </Table>

                <div style={{ position: 'absolute', left: '40%', top: '102%' }}>
                    <Button variant="outline-primary" onClick={handlePrevPage} disabled={isFirstPage}>Anterior</Button>{' '}
                    <Button variant="outline-secondary" onClick={handleNextPage} disabled={isLastPage}>Próximo</Button>{' '}
                    <div style={{ position: 'relative', left: '-33%', marginTop: '2%' }}><h6>@Last update: {dateTimeNow.toLocaleString()}</h6></div>
                </div>
            </>
            {/* )} */}
        </>
    );
}

export default Historicos;
