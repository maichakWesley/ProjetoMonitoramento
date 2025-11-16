import React, { useEffect, useState } from 'react';
import Table from 'react-bootstrap/Table';
import { FaFontAwesomeAlt, FaPencilAlt, FaRegEye } from "react-icons/fa";
import { VscTrash } from "react-icons/vsc";
import { FcPlus } from "react-icons/fc";
import { Link } from 'react-router-dom';
import { getAllNewInstances, getMonitoramentoServicos } from '../../servicos/CommunicationDB';

function Instances() {

  useEffect(() => {

    async function fetchData() {

      await getNewInstances();
      // await getServicos();
      // await getInstancesAlias();

    }

    fetchData();

  });

  const [instancesComplet, setInstancesComplet] = useState([]);
  const [allServicos, setServicos] = useState([]);

  //pegando as intancias e agrupando para criar a tabela 
  async function getNewInstances() {

    try {
      const instances = await getAllNewInstances();
      setInstancesComplet(instances);
    } catch (error) {
      console.error('Error fetching new instances:', error);
    }

  }

  useEffect(() => {
    if (allServicos.length === 0) {
      getServicos();
    }
  }, [allServicos]);


  //pegando os serviços para criar os status Alert - Healthy - Unreachable
  async function getServicos() {

    try {
      const servicos = await getMonitoramentoServicos();
      setServicos(servicos);
    } catch (error) {
      console.error('Error fetching services:', error);
    }

  }

  // console.log(allServicos)


  //agrupando as intancias
  function agruparInstances() {
    const InstancesAgrupadas = {};

    instancesComplet.forEach(instance => {
      const chave = `${instance.Instances.Alias}`;

      if (!InstancesAgrupadas[chave]) {
        InstancesAgrupadas[chave] = [];
      }

      InstancesAgrupadas[chave].push(instance);
    });

    // console.log('InstancesAgrupadas: ', InstancesAgrupadas);
    return InstancesAgrupadas;
  }

  const groupedInstances = agruparInstances();

  function alertasLocas(alias) {
    // Iterar sobre as instâncias e verificar se pelo menos um serviço está fora
    for (let instance of groupedInstances[alias]) {
      const servicesFound = allServicos.filter(service => service.VmServico === instance.HostName);
      const servicosfora = servicesFound.filter(r => r.Replicas === '0/0' || r.Replicas === '0/1');
  
      // Se encontrarmos pelo menos um serviço fora, retornamos 'Alerta'
      if (servicosfora.length > 0) {
        return 'Alert';
      }
    }
  
    // Se nenhum serviço estiver fora, retornamos 'Saudável'
    return 'Healthy';
  }
  return (
    <>

      <div style={{ marginTop: '3%', marginLeft: '3%' }}>

        <h4>Instances</h4>


      </div>
      <div style={{ position: 'absolute', marginLeft: '88%', marginTop: '-3%' }}>
        <Link to='/EditInstances' className='links' ><FcPlus size={40} /></Link>
      </div>

      <div style={{ marginTop: '2%', marginLeft: '7.5%', width: '85%' }}>


        <Table striped bordered hover>
          <thead>
            <tr>

              <th>Instances Name</th>
              <th>Serves</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {Object.keys(agruparInstances()).map(alias => (
              <React.Fragment key={alias}>
                <tr>
                  <td>{alias}</td>

                  <td>{groupedInstances[alias].length + ' / ' + groupedInstances[alias].length}</td>
                  <td>
                    {alertasLocas(alias)}
                  </td>
                  {/* <td>{allServicos.filter(f => f.VmServico === groupedInstances[alias].map(instance => instance.HostName)).map(s => s.Replicas)}Alert - Healthy - Unreachable</td> */}
                  <td>
                    {/* {agruparInstances()[alias].map(instance => ( */}
                    <React.Fragment >
                      <Link to={`/EditInstances?alias=${[...new Set(agruparInstances()[alias].map(instance => instance.Instances.Alias))].join(',')}&id=${[...new Set(agruparInstances()[alias].map(instance => instance.Instances._id))].join(',')}`} className='links' style={{ cursor: 'pointer', marginLeft: '5%', listStyle: 'none', color: 'black' }}>
                        <FaPencilAlt size={25} />
                      </Link>
                      <Link to={`/TelaStatusInstances?alias=${[...new Set(agruparInstances()[alias].map(instance => instance.HostName))].join(',')}&id=${[...new Set(agruparInstances()[alias].map(instance => instance._id))].join(',')}`}>
                        <FaRegEye size={25} style={{ cursor: 'pointer', marginLeft: '5%', listStyle: 'none', color: 'black' }} />
                      </Link>
                      <VscTrash style={{ cursor: 'pointer', marginLeft: '5%' }} size={25} color='red' />
                    </React.Fragment>
                    {/* ))} */}
                  </td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </Table>
      </div>
    </>
  );
}

export default Instances;
