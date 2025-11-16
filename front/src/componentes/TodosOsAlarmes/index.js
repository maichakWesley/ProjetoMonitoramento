import Alert from 'react-bootstrap/Alert';
import './estilo.css';
import { getAllAlarmesCentral, getAllNewInstances } from '../../servicos/CommunicationDB';
import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';

function TelaTodosOsAlarmes() {
  const [alarmeCentral, setAllAlarmesCentral] = useState([]);
  const [textoDigitado, setTextoDigitado] = useState('');
  const [resultadoPesquisa, setResultadoPesquisa] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const cardsArray = [];
  const dateTimeNow = Date();
  const itemsPerPage = 9;


  useEffect(() => {
    async function fetchData() {
      await getAC();
      await getNewInstances();
    }

    fetchData();
    const intervalId = setInterval(fetchData, 15 * 1000);

    return () => clearInterval(intervalId);
  }, []);

  // Recuperando instâncias completas
  const [instancesComplet, setInstancesComplet] = useState([]);

  async function getNewInstances() {
    const instances = await getAllNewInstances();
    setInstancesComplet(instances);
  }

  // Agrupando instâncias pelo alias para facilitar os cards
  function agruparInstances() {
    const InstancesAgrupadas = {};

    instancesComplet.forEach(instance => {
      const chave = `${instance.Instances.Alias}`;

      if (!InstancesAgrupadas[chave]) {
        InstancesAgrupadas[chave] = {
          instances: [],
          status: 'healthy', // Default status is healthy
        };
      }

      InstancesAgrupadas[chave].instances.push(instance);
    });

    return InstancesAgrupadas;
  }






  async function getAC() {
    const allAlarmesC = await getAllAlarmesCentral();
    setAllAlarmesCentral(allAlarmesC.reverse());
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
    saudeCards();
    return alarmesAgrupados;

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



  const handleNextPage = () => {
    setCurrentPage((prevPage) => prevPage + 1);
  };

  const handlePrevPage = () => {
    setCurrentPage((prevPage) => prevPage - 1);
  };

  // Filtrar apenas alarmes ativos
  const alarmesAtivos = alarmeCentral.filter(alarme => alarme.Tipo === 'Ativo');
  const alarmesAgrupados = agruparAlarmes(
    resultadoPesquisa.length > 0 ? resultadoPesquisa : alarmesAtivos
  );

  const totalPages = Math.ceil(
    Object.values(alarmesAgrupados).length / itemsPerPage
  );

  const isFirstPage = currentPage === 1;
  const isLastPage =
    currentPage * itemsPerPage >= Object.values(alarmesAgrupados).length;


  //criando função para lidar com os avisos dos cards, se está alert / healthy / unreachable
  function saudeCards() {
    const agrupadas = agruparInstances();

    for (const alias in agrupadas) {
      if (agrupadas.hasOwnProperty(alias)) {
        agrupadas[alias].status = 'healthy'; // Reset status to healthy before checking alarms

        agrupadas[alias].instances.forEach(instance => {
          for (const alarmes of alarmeCentral) {
            const baseHostName = instance.HostName.split('.')[0];
            // Check if the instance matches the alarm conditions
            if (
              (instance.HostName === alarmes.VmServico || alarmes.Nome === baseHostName) &&
              alarmes.Tipo === 'Ativo'
            ) {
              agrupadas[alias].status = 'alert'; // Change status to alert if any instance has an active alarm
              break; // Exit the loop early since we found an alert
            }
          }
        });
      }
    }

    return agrupadas;
  }

  return (
    <>

      {Object.entries(alarmesAgrupados)
        .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
        .map(([chave, alarmes]) => {
          const alarmeMaisRecente = alarmes.reduce((anterior, atual) => {
            return new Date(anterior.DateTime) > new Date(atual.DateTime) ? anterior : atual;
          });

          const nomeAlarmeHTML = `${alarmeMaisRecente.NomeAlarme}`.replace('Currently:', '<b>Currently:</b>');
          const nomeExas = `${alarmeMaisRecente.Nome}`.includes('exaas') ?
            `Service: <b>${alarmeMaisRecente.Nome}</b>` :
            `${alarmeMaisRecente.Nome}`;
          const valor = `${alarmeMaisRecente.Nome}`.includes('exaas') ? '' : `${alarmeMaisRecente.Value}`;

          return (
            <Alert key={chave} variant='danger'>
              <span dangerouslySetInnerHTML={{ __html: `${alarmeMaisRecente.DateTime} | ${alarmesInstanceName([alarmeMaisRecente])} - ${nomeExas} | ${alarmeMaisRecente.VmServico} | ${nomeAlarmeHTML} ${valor}` }} />
            </Alert>
          );
        })}


      <div style={{ position: 'absolute', left: '40%', top: '102%' }}>
        <Button variant="outline-primary" onClick={handlePrevPage} disabled={isFirstPage}>Anterior</Button>{' '}
        <Button variant="outline-secondary" onClick={handleNextPage} disabled={isLastPage}>Próximo</Button>{' '}
        <div style={{ position: 'relative', left: '-33%', marginTop: '2%' }}><h6>@Last up date: {dateTimeNow}</h6></div>
      </div>
    </>
  );

}

export default TelaTodosOsAlarmes;
