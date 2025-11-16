import Alert from 'react-bootstrap/Alert';
import './estilo.css';
import { getAllAlarmesCentral, getAllNewInstances } from '../../servicos/CommunicationDB';
import { useEffect, useState } from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

function AlertasCentral() {
  const [alarmeCentral, setAllAlarmesCentral] = useState([]);
  const [textoDigitado, setTextoDigitado] = useState('');
  const [resultadoPesquisa, setResultadoPesquisa] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const cardsArray = [];
  const dateTimeNow = Date();

  useEffect(() => {
    async function fetchData() {
      await getAC();
      await getNewInstances();
    }

    fetchData();
    const intervalId = setInterval(fetchData, 15 * 1000);

    return () => clearInterval(intervalId);
  }, []);

  const [instancesComplet, setInstancesComplet] = useState([]);

  async function getNewInstances() {
    const instances = await getAllNewInstances();
    setInstancesComplet(instances);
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

  const itemsPerPage = (8 - cardsArray.length);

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

  function handleSearch() {
    if (textoDigitado.trim() !== '') {
      const textoPesquisa = textoDigitado.trim().toLocaleLowerCase();
      const resultado = alarmeCentral.filter((a) => a.Tipo === 'Ativo' && a.NomeAlarme.toLocaleLowerCase() === textoPesquisa
        || a.Nome.toLocaleLowerCase() === textoPesquisa
        || a.VmServico.toLocaleLowerCase() === textoPesquisa
        || a.DateTime.toLocaleLowerCase() === textoPesquisa
      );
      setResultadoPesquisa(resultado);
    } else {
      setResultadoPesquisa([]);
    }
  }

  const handleNextPage = () => {
    setCurrentPage((prevPage) => prevPage + 1);
  };

  const handlePrevPage = () => {
    setCurrentPage((prevPage) => prevPage - 1);
  };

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

  function saudeCards() {
    const agrupadas = agruparInstances();

    for (const alias in agrupadas) {
      if (agrupadas.hasOwnProperty(alias)) {
        agrupadas[alias].status = 'healthy';

        agrupadas[alias].instances.forEach(instance => {
          for (const alarmes of alarmeCentral) {
            const baseHostName = instance.HostName.split('.')[0];
            if (
              (instance.HostName === alarmes.VmServico || alarmes.Nome === baseHostName) &&
              alarmes.Tipo === 'Ativo'
            ) {
              agrupadas[alias].status = 'alert';
              break;
            }
          }
        });
      }
    }

    return agrupadas;
  }

  return (
    <>
      <div className="card-container">
        {Object.entries(saudeCards()).map(([alias, { instances, status }]) => (
          <div className='cardInfoVms' key={alias}>
            <Card
              bg={status === 'alert' ? 'danger' : 'success'}
              text='white'
              style={{ width: '18rem', textAlign: 'center' }}
              className="mb-2"
            >
              <Card.Header><h5>{alias}</h5></Card.Header>
              <Card.Body>
                <Card.Title> </Card.Title>
                <Card.Text style={{ textAlign: 'center', fontSize: '20px' }}>
                  {status === 'alert' ? 'Alert' : 'Healthy'}
                </Card.Text>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>

      <div className='Pesquisa'>
        <InputGroup className="mb-3">
          <Form.Control
            placeholder="Pesquisa alarme"
            aria-label="Recipient's username"
            aria-describedby="basic-addon2"
            onBlur={(e) => setTextoDigitado(e.target.value)}
          />
          <Button variant="outline-secondary" id="button-addon2" onClick={handleSearch}>
            Button
          </Button>
        </InputGroup>
      </div>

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

export default AlertasCentral;
