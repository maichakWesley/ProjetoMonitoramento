import Accordion from 'react-bootstrap/Accordion';
import { getMonitoramentoVms, getVmInfo0008, getVmInfo0013, getVmInfoKa02 } from '../../servicos/CommunicationDB';
import { getMonitoramentoServicos } from '../../servicos/CommunicationDB';
import { getMonitoramentoDateTime } from '../../servicos/CommunicationDB';
import { useEffect, useState } from 'react';
import CardVms from '../Card';
import CardVmsInfos from '../CardVmsInfo';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faComment } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import './estilo.css';
import { getAllAlarmesCentral } from '../../servicos/CommunicationDB';
import Button from 'react-bootstrap/Button';
import { useLocation } from 'react-router-dom';


function Accordin() {
  const [vms, setAllVms] = useState([]);
  const [servicos, setAllServico] = useState([]);
  const [dateEtime, setAllDateEtime] = useState([]);
  const [vm0008, setAllVms0008] = useState([]);
  const [alarmeCentral, setAllAlarmesCentral] = useState([]);
  const dateTimeNow = new Date().toString();

  useEffect(() => {
    async function fetchData() {
      await getAllVms();
      await setAllServicos();
      await setAllDateTime();
      await getAllVmsInfo0008();
      await getAC();
      TiposAtivoDesativo();
    }

    fetchData();

    const intervalId = setInterval(fetchData, 15 * 1000);
    return () => clearInterval(intervalId);
  }, []);

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const recoveryAliasid = searchParams.get('id');
  const recoveryAlias = searchParams.get('alias');

  // console.log(recoveryAlias)
  // Recuperação dos aliases para fazer a lógica de comparação com as VMs, removendo o .br.bosch.com
  const hostnamescards = recoveryAlias ? recoveryAlias.split(',').map(h => h.split('.')[0]) : [];

  const processedVm0008 = vm0008.map(vm => ({
    ...vm,
    VmName: vm.VmName.replace('Static hostname: ', '').trim()
  }));

  // console.log(processedVm0008)

  const filteredVms = processedVm0008.filter(vm => hostnamescards.includes(vm.VmName));
  

  // Verificação de segurança ao acessar elementos do array
  const vm01 = hostnamescards[0] ? hostnamescards[0].toString() : 'null';
  const resuktvm01 = filteredVms.filter(e => e.VmName === vm01);

  const vm02 = hostnamescards[1] ? hostnamescards[1].toString() : 'null';
  const resuktvm02 = filteredVms.filter(e => e.VmName === vm02);

  const vm03 = hostnamescards[2] ? hostnamescards[2].toString() : 'null';
  const resuktvm03 = filteredVms.filter(e => e.VmName === vm03);

  async function getAC() {
    const allAlarmesC = await getAllAlarmesCentral();
    setAllAlarmesCentral(allAlarmesC.reverse());
  }

  async function getAllVms() {
    const allVms = await getMonitoramentoVms();
    setAllVms(allVms);
  }

  async function setAllServicos() {
    const allServicos = await getMonitoramentoServicos();
    setAllServico(allServicos);
  }

  async function setAllDateTime() {
    const allDateEtime = await getMonitoramentoDateTime();
    setAllDateEtime(allDateEtime);
  }

  async function getAllVmsInfo0008() {
    const allvm0008 = await getVmInfo0008();
    setAllVms0008(allvm0008);
  }



  function TiposAtivoDesativo() {
    // Ensure filteredVms has at least 3 elements
    if (filteredVms.length >= 3 && filteredVms[0] && filteredVms[1] && filteredVms[2]) {
      // console.log('filteredVms ', filteredVms[0].VmName, filteredVms[1].VmName, filteredVms[2].VmName);
  
      const tiposAtivos = alarmeCentral.filter(key => {
        const nomeSemDominio = key.VmServico && key.VmServico.split('.')[0];
        return key.Tipo === "Ativo" && (
          key.Nome === filteredVms[0].VmName || 
          nomeSemDominio === filteredVms[0].VmName ||
          key.Nome === filteredVms[1].VmName || 
          nomeSemDominio === filteredVms[1].VmName ||
          key.Nome === filteredVms[2].VmName || 
          nomeSemDominio === filteredVms[2].VmName 
        );
      }).map(key => key.Tipo);
  
      alarmeCentral.filter(
        key => 
               key.Nome === filteredVms[0].VmName ||
               key.Nome === filteredVms[1].VmName ||
               key.Nome === filteredVms[2].VmName 
              
              );
      
  
      // console.log('filteredVms[0].VmName ', key.Nome === filteredVms[0].VmName );
      return tiposAtivos[0];
    }
  
    const tiposAtivos = alarmeCentral.filter(key => key.Tipo === "Ativo").map(key => key.Tipo);
    // console.log(alarmeCentral)
    return tiposAtivos[0];
  }

  return (
    <>
      <Accordion defaultActiveKey={['0']} alwaysOpen>
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            DUX Instance <Link to={`/TelaHistorico?alias=${recoveryAlias}`}><li style={{ position: 'absolute', right: '8%', top: '14%', color: 'black' }}>
              <Button variant="outline-secondary">Histórico</Button>
            </li></Link>
            {TiposAtivoDesativo() === "Ativo" ? <Link to={`/TelaAlarmeCtp?alias=${recoveryAlias}`}><li>
              <FontAwesomeIcon icon={faComment} size="2x" color="red" style={{ position: 'absolute', right: '4.9%', top: '15%' }}></FontAwesomeIcon>
            </li></Link> : ""}
          </Accordion.Header>
          <Accordion.Body>
            {CardVms(vms, servicos, dateEtime)}
            
          </Accordion.Body>
        </Accordion.Item>
        <Accordion.Item eventKey="1">
          <Accordion.Header>VM1 Details</Accordion.Header>
          <Accordion.Body>
            {CardVmsInfos(resuktvm01)}
          </Accordion.Body>
        </Accordion.Item>
        <Accordion.Item eventKey="3">
          <Accordion.Header>VM2 Details</Accordion.Header>
          <Accordion.Body>
            {CardVmsInfos(resuktvm02)}
          </Accordion.Body>
        </Accordion.Item>
        <Accordion.Item eventKey="4">
          <Accordion.Header>VM3 Details</Accordion.Header>
          <Accordion.Body>
            {CardVmsInfos(resuktvm03)}
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>

      <div style={{ position: 'absolute', left: '28%', top: '102%' }}>
        <h6>@Last update: {dateTimeNow}</h6>
      </div>
    </>
  );
}

export default Accordin;
