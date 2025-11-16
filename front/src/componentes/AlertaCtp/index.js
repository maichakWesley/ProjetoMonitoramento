import Alert from 'react-bootstrap/Alert';
import './estilo.css';
import { getAllAlarmesCentral, getAllNewInstances } from '../../servicos/CommunicationDB';
import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import { useLocation } from 'react-router-dom';

function AlertasCtp() {
    const [alarmeCentral, setAllAlarmesCentral] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [instancesComplet, setInstancesComplet] = useState([]);
    const cardsArray = [];
    const dateTimeNow = Date();
    const itemsPerPage = 9;

    // Recuperando parâmetros da URL
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const recoveryAliasid = searchParams.get('id');
    const recoveryAlias = searchParams.get('alias');

    // Separando por alias
    const hostnamescards = recoveryAlias ? recoveryAlias.split(',').map(h => h.split('.')[0]) : [];
    const hostnamescards2 = recoveryAlias ? recoveryAlias.split(',') : [];

    useEffect(() => {
        async function fetchData() {
            await getAC();
        }

        fetchData();
        const intervalId = setInterval(fetchData, 15 * 1000);
        return () => clearInterval(intervalId);
    }, []);

    async function getNewInstances() {
        const instances = await getAllNewInstances();
        setInstancesComplet(instances);
      }
    

    async function getAC() {
        const allAlarmesC = await getAllAlarmesCentral();
        setAllAlarmesCentral(allAlarmesC.reverse());
    }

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

        alarmes.forEach(alarme => {
            const chave = `${alarme.Nome}_${alarme.NomeAlarme}`;
            if (!alarmesAgrupados[chave]) {
                alarmesAgrupados[chave] = [alarme];
            } else {
                alarmesAgrupados[chave].push(alarme);
            }
        });

        return Object.values(alarmesAgrupados);
    }

    // Filtrando os alarmes antes de agrupar
    const filteredAlarmes = alarmeCentral.filter(alarme =>
        (alarme.Tipo === "Ativo" && (
            hostnamescards.includes(alarme.Nome) || hostnamescards2.includes(alarme.VmServico)
        ))
    );

    const groupedAlarmes = agruparAlarmes(filteredAlarmes);
    const isFirstPage = currentPage === 1;
    const isLastPage = currentPage * itemsPerPage >= groupedAlarmes.length;

    const handleNextPage = () => {
        setCurrentPage(prevPage => prevPage + 1);
    };

    const handlePrevPage = () => {
        setCurrentPage(prevPage => prevPage - 1);
    };

    return (
        <div className='alarmesCtp'>
            {groupedAlarmes
                .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
                .map((alarmes, index) => {
                    if (alarmes.length > 0) {
                        const alarmeMaisRecente = alarmes.reduce((anterior, atual) =>
                            new Date(anterior.DateTime) > new Date(atual.DateTime) ? anterior : atual
                        );
                        const nomeAlarmeHTML = `${alarmeMaisRecente.NomeAlarme}`.replace('Currently:', '<b>Currently:</b>');
                        const nomeExas = `${alarmeMaisRecente.Nome}`.includes('exaas') ?
                          `Service: <b>${alarmeMaisRecente.Nome}</b>` :
                          `${alarmeMaisRecente.Nome}`;
                        const valor = `${alarmeMaisRecente.Nome}`.includes('exaas') ? '' : `${alarmeMaisRecente.Value}`;
              
                        return (
                            <Alert key={index} variant='danger'>
                              <span dangerouslySetInnerHTML={{ __html: `${alarmeMaisRecente.DateTime} | ${nomeExas} | ${alarmeMaisRecente.VmServico} | ${nomeAlarmeHTML} ${valor}` }} />
                            </Alert>
                          );
                    } else {
                        return null;
                    }
                })}
            <div style={{ position: 'absolute', left: '40%', top: '102%' }}>
                <Button variant="outline-primary" onClick={handlePrevPage} disabled={isFirstPage}>Anterior</Button>{' '}
                <Button variant="outline-secondary" onClick={handleNextPage} disabled={isLastPage}>Próximo</Button>{' '}
                <div style={{ position: 'relative', left: '-33%', marginTop: '2%' }}>
                    <h6>@Last up date: {dateTimeNow}</h6>
                </div>
            </div>
        </div>
    );
}

export default AlertasCtp;
