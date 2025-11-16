import Card from 'react-bootstrap/Card';
import React, { useEffect, useState } from 'react';
import './estilo.css';
import { useLocation } from 'react-router-dom';

  function CardVms(vms, servicos, dateEtime) {

    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const recoveryAliasid = searchParams.get('id');
    const recoveryAlias = searchParams.get('alias');
   
    //recovery alias para fazer a logica de comparação com as vms aqui foi removido o .br.bosch.com
  const hostnamesvms = recoveryAlias ? recoveryAlias.split(',').map(h => h.split('.')[0]) : [];
    //recovery alias para fazer a logica de filtro com o serviço
    const hostnamesservicos = recoveryAlias ? recoveryAlias.split(',') : [];

  // Filtro VMs 
  const filteredVms = vms.filter(vm => hostnamesvms.includes(vm.HostName));
// Filtro Serviços
  const filterservicos = servicos.filter(servico => hostnamesservicos.includes(servico.VmServico))


  return (
    <div className="cards-container">
      {/* Card para exibir o número de VMs ativas */}
      <Card
        bg="dark"
        text="white"
        style={{ width: '18rem' }}
        className="mb-2"
      >
        <Card.Header>VMS</Card.Header>
        <Card.Body>
          <Card.Title>{filteredVms.filter((off) => off.Availability === "Active" - off.Availability != "Active").length} / {filteredVms.length}</Card.Title>
          <Card.Text>Ultima atualização: <p>{vms.length > 0 ? vms[vms.length - 1].Date : "N/A"}</p> </Card.Text>
        </Card.Body>
      </Card>

      {/* Card para exibir o número de serviços */}
      <Card
        bg="dark"
        text="white"
        style={{ width: '18rem' }}
        className="mb-2"
      >
        <Card.Header>SERVICES</Card.Header>
        
        <Card.Body>
        <Card.Title>{Math.abs(filterservicos.filter((replicate) => replicate.Replicas === "0/0" || replicate.Replicas === "0/1").length - filterservicos.length)} / {filterservicos.length}</Card.Title>
        <Card.Text>Ultima atualização: <p>{vms.length > 0 ? vms[vms.length - 1].Date : "N/A"}</p>  </Card.Text>

        </Card.Body>
      </Card>

   
    </div>
  );
}

export default CardVms;
