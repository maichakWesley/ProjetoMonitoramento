import Card from 'react-bootstrap/Card';
import './estilo.css';
import { postAlarmesCentral, getAllAlarmesCentral, UpdateAlarmes, getMonitoramentoServicos, DeleteAlarmeCentral } from '../../servicos/CommunicationDB';
import { useEffect, useState } from 'react';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Tooltip from 'react-bootstrap/Tooltip';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
function CardVmsInfos(vm) {

  const vmDateTimeAlarmeCentral = vm.length > 0 ? vm[vm.length - 1].Date : "N/A";
  const vmNameAlarmeCentral = vm.length > 0 ? vm[vm.length - 1].VmName.replace("Static hostname: ", "") : "N/A";
  const [resultadoCpu, setResultadoCpu] = useState([]);
  const [show, setShow] = useState(false);
  const [showimage, setShowimage] = useState(false);

  useEffect(() => {


    async function fetchData() {
      await postAlarmesC();
      await postAlarmesM();
      await postServiceSAlarmes();
      await postAlarmesD(vm);




      date();
      // const allAlarmesCental = await getAllAlarmesCentral();
      // setResultadoCpu(allAlarmesCental);

    }
    fetchData();

    const intervalId = setInterval(fetchData, 15 * 1000);


    return () => clearInterval(intervalId);

  }, [vm]);





  async function postAlarmesC(value) {
    const allAlarmesC = 1;
    // const allAlarmesC = await getAllAlarmesCentral();
    const cpu = "Cpu";
    const tipoAtivo = "Ativo";
    const tipoDesativado = "Desativado";
    const cpuUsagePercentageNumber = parseFloat(value);

    const vmDateTimeAlarmeCentral = new Date(); // Adicione a data e hora do alarme aqui

    // Verifica se o valor da CPU excede o limite de 90% e se nenhum registro do alarme já existe
    if (cpuUsagePercentageNumber >= 90 && !allAlarmesC.some(alarme => alarme.Nome === vmNameAlarmeCentral && alarme.NomeAlarme === cpu && alarme.Tipo === tipoAtivo)) {
      await postAlarmesCentral(vmNameAlarmeCentral, cpu, cpuUsagePercentageNumber, tipoAtivo, vmDateTimeAlarmeCentral);
    }

    // Verifica se o valor da CPU é inferior a 50% para desativar o alarme
    if (cpuUsagePercentageNumber < 89) {
      for (const alarme of allAlarmesC) {
        if (alarme.NomeAlarme === cpu && alarme.Tipo !== tipoDesativado) {
          await UpdateAlarmes(alarme._id, tipoDesativado, date());
          // console.log("aqui1")
        }
      }
    }
  }

  function date() {
    const dateTimeNow = new Date().toLocaleString();
    return dateTimeNow;
  }

  async function postAlarmesM(value) {
    const allAlarmesM = 1;
    // const allAlarmesM = await getAllAlarmesCentral();
    const memoria = "Memoria";
    const tipoAtivo = "Ativo";
    const tipoDesativado = "Desativado";
    const MemoriasagePercentageNumber = parseFloat(value);

    const vmDateTimeAlarmeCentral = new Date(); // Adicione a data e hora do alarme aqui

    // Verifica se o valor da memória excede o limite de 90% e se nenhum registro do alarme já existe
    if (MemoriasagePercentageNumber >= 90 && !allAlarmesM.some(alarme => alarme.Nome === vmNameAlarmeCentral && alarme.NomeAlarme === memoria && alarme.Tipo === tipoAtivo)) {
      await postAlarmesCentral(vmNameAlarmeCentral, memoria, MemoriasagePercentageNumber, tipoAtivo, vmDateTimeAlarmeCentral);
    }

    // Verifica se o valor da memória é inferior a 89% para desativar o alarme
    if (MemoriasagePercentageNumber < 89) {
      for (const alarme of allAlarmesM) {
        if (alarme.NomeAlarme === memoria && alarme.Tipo !== tipoDesativado) {
          await UpdateAlarmes(alarme._id, tipoDesativado, date());
          // console.log("aqui2")
        }
      }
    }
  }

  async function postAlarmesD(vmPromise) {//================================================
    const diskused = "Disk free below 5GB <b>Currently:</b> ";
    const tipo = "Ativo";
    const tipoDesativado = "Desativado";
    const allAlarmesDisk = await getAllAlarmesCentral();
    const allServices = await getMonitoramentoServicos();
    // Esperar pela resolução da Promise que popula vm
    const vm = await vmPromise;

    // Verificar se o nome "Disk" já está cadastrado

    const v = vm.map(m => m.Disck.Avaliable);
    const n = vm.map(n => n.VmName);
    const t = allAlarmesDisk.map(name => name.Nome);
    const tipoOque = allAlarmesDisk.map(tipo => tipo.Tipo);

    // console.log('aqui');

    // console.log('n: ', n[n.length - 1])
    // console.log('t: ', t[t.length - 1])
    const findIgualAlarme = t.find(a => a === n[n.length - 1]);
    // console.log('findIgualAlarme: ', findIgualAlarme)
    if (!findIgualAlarme) {
      // console.log('cadastrar')
      if (v && v.length > 0 && n && n.length > 0) {
        if (v[v.length - 1] <= 5 && n[n.length - 1] !== undefined) {//!alarmesCadastrados.has(diskused) &&
          await postAlarmesCentral(n[n.length - 1], diskused, v[v.length - 1], tipo, '', date());
          // console.log("Alarme Disk cadastrado para: " + n[n.length - 1] + ", Disck.Avaliable: " + v[v.length - 1]);
        }

      }

    }

    const todosDesativados = tipoOque.every(tipo => tipo === 'Desativado');

    // Verifique se todos os alarmes estão desativados e execute a atualização apenas uma vez
    if (findIgualAlarme && v[v.length - 1] >= 5 && n[n.length - 1] !== "undefined" && !todosDesativados) {
      allAlarmesDisk
        .filter(name => name.Nome === n[n.length - 1])
        .forEach(async (id) => {
          await UpdateAlarmes(id._id, tipoDesativado, date());
          // console.log('aqui aaaaa');
        });

      // console.log('idParaDesativas, tipoDesativado, date() ');
    }



  }

  async function postServiceSAlarmes() {//========================================================
    const allServices = await getMonitoramentoServicos();
    const allAlarmesServices = await getAllAlarmesCentral();



    for (const key of allServices) {

      if (key.Replicas !== "1/1" ) { //&& key.Replicas !== "0/0"
        const find = allAlarmesServices.some(s => s.Nome == key.Name);
        if (!find) {

          const tiposA = "Ativo";


          await postAlarmesCentral(key.Name, "is Down", key.Replicas, tiposA, key.VmServico, date());
        }
      }
    }


    const serviceStop = allServices.filter(s => s.Replicas !== "1/1");

    for (const i of serviceStop) {

      const findExitenteAlarme = allAlarmesServices.find(a => a.Nome == i.Name && a.Tipo == "Desativado");
      if (findExitenteAlarme) {
        const findNewAlarme = allAlarmesServices.find(a => a.Nome == i.Name && a.Tipo == "Ativo");

        if (findNewAlarme !== undefined) {

          // console.log("Ativo" + findNewAlarme.Nome + findNewAlarme.DateTime);

        } else {
          const tiposA = "Ativo";
          await postAlarmesCentral(i.Name, "is Down", i.Replicas, tiposA, i.VmServico, date());

        }

        break;
        // console.log("Desativado" + findExitenteAlarme.Nome + findExitenteAlarme.DateTimeClose)
      }


    }



    //se caso o serviço foi removido da vm ele tem que deletar o alarme porque nãop existe mais
    for (const item of allAlarmesServices) {
      const serviceExists = allServices.some(service => service.Name === item.Nome);
      if (!serviceExists && allAlarmesServices.NomeAlarme == "-") {
        await DeleteAlarmeCentral(item._id);
        //Criado para deletar um possivel alarme que tinha no historico de um serviço que não foi solucionado mas foi removido da vm
        console.log("Removendo serviço não existente dos alarmes: " + item.Nome + item._id);

      }

      //desativando alarme se for resolvido 
      for (const k of allServices) {
        if (k.Name == item.Nome) {

          if (k.Replicas == "1/1" && item.Value == "0/0" || item.Value == "0/1") {

            if (item.Tipo !== "Desativado" && k.Replicas == "1/1") {

              const tipo = "Desativado";
              await UpdateAlarmes(item._id, tipo, date());

            }

            break;
          }

        }

      }

    }
  }


  function calculateCpuUsage(cpuString) {


    const cpuUsagePercentage = (100 - cpuString).toFixed(2);
    // postAlarmesC(cpuUsagePercentage);

    return `${cpuUsagePercentage}%`;
  }

  function cpuUsageColor(cpuString) {
    const cpuStringToFloat = parseFloat((100 - cpuString).toFixed(2));

    let bgColor = 'dark';

    if (cpuStringToFloat < 40) {
      bgColor = 'success';
    } else if (cpuStringToFloat >= 40 && cpuStringToFloat < 70) {
      bgColor = 'warning';
    } else {
      bgColor = 'danger';
    }
    return bgColor;
  }

  function calculateMemoryUsage(cpuString) {


    const free = parseFloat(cpuString.Free);
    const swapFree = parseFloat(cpuString.SwapFree);
    const total = parseFloat(cpuString.Total);

    const cpuUsagePercentage = total - swapFree;

    const finalMemoria = cpuUsagePercentage / total * 100;
    // postAlarmesM(finalMemoria.toFixed(2));


    return `${finalMemoria.toFixed(2)}%`;
  }

  function MemoryUsageColor(cpuString) {
    const free = parseFloat(cpuString.Free);
    const swapFree = parseFloat(cpuString.SwapFree);
    const total = parseFloat(cpuString.Total);

    const cpuUsagePercentage = total - swapFree;

    const finalMemoria = cpuUsagePercentage / total * 100;

    let bgColor = 'dark';

    if (finalMemoria.toFixed(2) <= 45) {
      bgColor = 'success';
    } else if (finalMemoria.toFixed(2) >= 45 && finalMemoria.toFixed(2) < 80) {
      bgColor = 'warning';
    } else {
      bgColor = 'danger';
    }
    return bgColor;
  }




  function diskUsageColor(disk) {
    const diskG = disk ? disk.split('G') : '';
    const diskSoma = parseFloat(diskG[0] + diskG[1]);

    // console.log(diskSoma)
    let bgColor = 'dark';
    // console.log(disk)
    if (diskSoma >= 7) {
      bgColor = 'success';
    } else if (diskSoma >= 6) {//&& disk <= 4
      bgColor = 'warning';
    } else {
      bgColor = 'danger';
    }
    return bgColor;
  }

  function handleShowImage() {
    setShowimage(true);
  }

  

  const renderimagesInfos = (props) => (
    <Tooltip style={{ marginLeft: '100%', width: '100%', position: 'absolute' }} id="button-tooltip" {...props}>

      <p>Para mais informações clique aqui</p>

    </Tooltip>
  );

  //para aparecer o que está dentro da imagem
  function renderTooltipImagens() {
    return (
      <div style={{ marginTop: '1%', overflowY: 'auto' }}>
        <Modal

          // showimage, setShowimage
          show={showimage}
          onHide={() => setShowimage(false)}
          dialogClassName="custom-modal" // Aplica classe CSS personalizada
        >

          <Modal.Header closeButton>
            <Modal.Title id="contained-modal-title-vcenter">

            </Modal.Title>
          </Modal.Header>
          <Modal.Body className="grid-example">
            <Container>
              <Row>
                <Col xs={20} md={60}>
                  {vm.length > 0 && vm[vm.length - 1].Imgens && Object.keys(vm[vm.length - 1].Imgens).map((key, index) => (
                    <p>{key}</p>
                  ))}
                </Col>
              </Row>
            </Container>
          </Modal.Body>
          <Modal.Footer>
            <Button onClick={() => setShowimage(false)}>Close</Button>
          </Modal.Footer>

        </Modal>
      </div>

    );

  }
  // <Tooltip id="button-tooltip" {...props}>
  //   {vm.length > 0 && vm[vm.length - 1].Imgens && Object.keys(vm[vm.length - 1].Imgens).map((key, index) => (
  //     <p>{key}</p>
  //   ))}
  // </Tooltip>


  function handleShow() {
    setShow(true);
  }

  const rendercontainerInfos = (props) => (
    <Tooltip style={{ marginLeft: '100%', width: '100%', position: 'absolute' }} id="button-tooltip" {...props}>

      <p>Para mais informações clique aqui</p>

    </Tooltip>
  );

  // <Tooltip style={{marginLeft: '100%', width: '100%', position: 'absolute'}} id="button-tooltip" {...props}>
  //   {vm.length > 0 && vm[vm.length - 1].ContainerNaoUsados.C && Object.keys(vm[vm.length - 1].ContainerNaoUsados.C).map((key, index) => (
  //     <p>{key}</p>
  //   ))}
  // </Tooltip>
  function renderTooltipContainers() {
    return (
      <div style={{ marginTop: '1%', overflowY: 'auto' }}>
        <Modal


          show={show}
          onHide={() => setShow(false)}
          dialogClassName="custom-modal" // Aplica classe CSS personalizada
        >

          <Modal.Header closeButton>
            <Modal.Title id="contained-modal-title-vcenter">

            </Modal.Title>
          </Modal.Header>
          <Modal.Body className="grid-example">
            <Container>
              <Row>
                <Col xs={20} md={60}>
                  {vm.length > 0 && vm[vm.length - 1].ContainerNaoUsados.C && Object.keys(vm[vm.length - 1].ContainerNaoUsados.C).map((key, index) => (
                    <p>{key}</p>
                  ))}
                </Col>
              </Row>
            </Container>
          </Modal.Body>
          <Modal.Footer>
            <Button onClick={() => setShow(false)}>Close</Button>
          </Modal.Footer>

        </Modal>
      </div>

    );
  }




  return (
    <>
      {renderTooltipContainers()}
      {renderTooltipImagens()}

      {/* solução cirada para fazer a cor lateral descer conforme for abrindo os accordion */}
      <div className='color1'>

      </div>

      <div className='color2'>

      </div>

      <div className="cards-container">


        {/* Card para exibir o número de VMs ativas */}
        <Card
          bg={cpuUsageColor(vm.length > 0 ? vm[vm.length - 1].Cpu.Cpu : '')}
          text="white"
          style={{ width: '18rem' }}
          className="mb-2"
        >
          <Card.Header>CPU BUSY: {vm.length > 0 ? vm[vm.length - 1].VmName.replace("Static hostname: ", "") : "N/A"}</Card.Header>
          <Card.Body>

            <Card.Title>  {vm.length > 0 ? calculateCpuUsage(vm[vm.length - 1].Cpu.Cpu) : "N/A"}</Card.Title>
            <Card.Text>Last up date: {vm.length > 0 ? vm[vm.length - 1].Date : "N/A"} </Card.Text>
          </Card.Body>
        </Card>

        {/* Card para exibir o número de serviços */}
        <Card
          bg={MemoryUsageColor(vm.length > 0 ? vm[vm.length - 1].Mem : '')}
          text="white"
          style={{ width: '18rem' }}
          className="mb-2"
        >
          <Card.Header>MEMORY USAGE: </Card.Header>

          <Card.Body>

            <Card.Title>{vm.length > 0 ? calculateMemoryUsage(vm[vm.length - 1].Mem) : "N/A"}</Card.Title>
            <Card.Text>Last up date: {vm.length > 0 ? vm[vm.length - 1].Date : "N/A"} </Card.Text>

          </Card.Body>
        </Card>




        <Card
          bg="dark"
          text="white"
          style={{ width: '18rem' }}
          className="mb-2"
        >
          <Card.Header>CONTAINERS</Card.Header>
          <Card.Body>
            <Card.Title>{vm.length > 0 ? vm[vm.length - 1].Container : "N/A"}</Card.Title>

            <Card.Text>Last up date: {vm.length > 0 ? vm[vm.length - 1].Date : "N/A"} </Card.Text>
          </Card.Body>
        </Card>

        <Card
          bg="dark"
          text="white"
          style={{ width: '18rem' }}
          className="mb-2"
        >


          <OverlayTrigger
            placement="right"
            delay={{ show: 250, hide: 250 }}
            overlay={rendercontainerInfos}
          >
            <Button variant="dark" onClick={handleShow}>
              CONTAINER NÃO USADOS
            </Button>
          </OverlayTrigger>




          <Card.Body>
            <Card.Title>
              {vm.length > 0 && (
                <span data-tip={Object.keys(vm[vm.length - 1].ContainerNaoUsados.C)}>
                  {Object.keys(vm[vm.length - 1].ContainerNaoUsados.C).length}
                </span>
              )}
            </Card.Title>
            <Card.Text>Last up date: {vm.length > 0 ? vm[vm.length - 1].Date : "N/A"} </Card.Text>
          </Card.Body>
        </Card>




        <Card
          bg="dark"
          text="white"
          style={{ width: '18rem' }}
          className="mb-2"
        >

          <OverlayTrigger
            placement="right"
            delay={{ show: 250, hide: 250 }}
            overlay={renderimagesInfos}
          >
            <Button variant="dark" onClick={handleShowImage}>IMAGENS NÃO USADAS</Button>
          </OverlayTrigger>




          <Card.Body>
            <Card.Title>

              {vm.length > 0 && vm[vm.length - 1].Imgens && (
                <span data-tip={Object.keys(vm[vm.length - 1].Imgens)}>
                  {Object.keys(vm[vm.length - 1].Imgens).length - 1}
                </span>

              )}

            </Card.Title>
            <Card.Text>Last up date: {vm.length > 0 ? vm[vm.length - 1].Date : "N/A"}</Card.Text>
          </Card.Body>
        </Card>



        <Card
          bg="dark"
          text="white"
          style={{ width: '18rem' }}
          className="mb-2"
        >
          <Card.Header>UP TIME</Card.Header>
          <Card.Body>

            <Card.Title>{vm.length > 0 ? vm[vm.length - 1].Up : "N/A"} </Card.Title>
            <Card.Text>Last up date: {vm.length > 0 ? vm[vm.length - 1].Date : "N/A"} </Card.Text>
          </Card.Body>
        </Card>



        <Card
          bg={diskUsageColor(vm.length > 0 ? vm[vm.length - 1].Disck.Avaliable : '')}
          text="white"
          style={{ width: '18rem' }}
          className="mb-2"
        >
          <Card.Header>DISK</Card.Header>
          <Card.Body>
            <Card.Title> </Card.Title>

            {/* <h6>DISCK SIZE : {vm.length > 0 ? vm[vm.length - 1].Disck.Siza : "N/A"}</h6>
          <h6>DISCK USED : {vm.length > 0 ? vm[vm.length - 1].Disck.DisckUsed : "N/A"}</h6> */}

            DISK FREE : {vm.length > 0 ? vm[vm.length - 1].Disck.Avaliable.replace("G", "") + " G" : "N/A"}
            {/* <h6>DISCK % : {vm.length > 0 ? vm[vm.length - 1].Disck.Percent + "%" : "N/A"}</h6> */}

            <Card.Text>Last up date: {vm.length > 0 ? vm[vm.length - 1].Date : "N/A"} </Card.Text>
          </Card.Body>
        </Card>

      </div>


    </>

  );
}

export default CardVmsInfos;
