import React, { useEffect, useState, useRef } from 'react';
import Table from 'react-bootstrap/Table';
import { FaPencilAlt } from "react-icons/fa";
import { VscTrash } from "react-icons/vsc";
import { FcPlus } from "react-icons/fc";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import './estilo.css';
import { useLocation } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import { postNewInstances, postAllInstancesAlias, getAllNewInstances, getAllInstancesAlias, UpdateInstances, updateInstanceAlias, DeletarInstances } from '../../servicos/CommunicationDB';
import { v4 as uuidv4 } from 'uuid';
import Spinner from 'react-bootstrap/Spinner';

function EditInstances() {


  useEffect(() => {

    async function fetchData() {

      await getNewInstances();

      // await getNewInstancesTeste();
      // handleSaveEditContinue()



    }

    fetchData();

  }, []);


  const [show, setShow] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [userNameDisabled, setUserNameDisabled] = useState(true);
  const [passwordDisabled, setPasswordDisabled] = useState(true);

  const [alias, setAlias] = useState('');
  const [hostname, setHostname] = useState('');
  const [os, setOs] = useState('rhel7-x64');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [IdAlias, setIdAlias] = useState('');

  //criado para conter os valores de Edit server

  const [editNickName, setAliasEdit] = useState('');
  const [edid, setEditid] = useState('');
  const [editos, setEditOs] = useState('rhel7-x64');
  const [edithostname, setEditHostname] = useState('');
  const [editusername, setEditUsername] = useState('');
  const [editpassword, setEditPassword] = useState('');



  const [allInstances, setAllInstances] = useState([]);
  const [allAlias, setallAlias] = useState([]);
  // Adicione um estado para controlar a exibição do modal de alias quando não preenchido
  const [showAlertModal, setShowAlertModal] = useState(false);
  //recuperando os dados sessionStoragem 
  const [InstanceDataSession, setInstanceDataSession] = useState([]);

  // const [recoveryAliasIdSlice, setrecoveryAliasIdSlice] = useState('');
  // const [recoveryAliasSlice, setrecoveryAliasSlice] = useState('');

  const [tempEdits, setTempEdits] = useState({});
  // teste
  const allServicesEmbedteste = useRef([]);
  const arrayTeste = useRef([]);

  const [editAtivado, setEditAtivado] = useState(false); // Usando useState para editAtivado

  const [isLoading, setIsLoading] = useState(false); // New state for loading

  const handleClose = () => setShow(false);

  //criado para quando recarregar a pagina ou entrar nela mostrar os dados a primeira vez já
  useEffect(() => {
    if (allInstances.length > 0) {
      tabelaedit();
    }
  }, [allInstances]);

  async function handleShow() {
    await getAllAlias();
    setShow(true);

  }




  async function handleSaveEdit() {

    if (!alias && !recoveryAlias) {
      setShowAlertModal(true);
      return;
    }


    setIsLoading(true); // Set loading to true when the request starts
    try {
      const allAliasE = await getAllInstancesAlias();
      const allservicesEmbed = await getAllNewInstances();

      if (!alias) {
        await updateInstanceAlias(recoveryAliasid, recoveryAlias);
      } else {
        await updateInstanceAlias(recoveryAliasid, alias);
      }

      for (const Alias of allAliasE) {
        if (Alias.Alias === recoveryAlias && alias !== '' && editAtivado === false) {
          for (const serviceEmbed of allservicesEmbed) {
            if (recoveryAlias === serviceEmbed.Instances.Alias) {
              await UpdateInstances(serviceEmbed._id, serviceEmbed.NickName, serviceEmbed.HostName, serviceEmbed.Os, serviceEmbed.UserName, serviceEmbed.Password, Alias);
            }
          }
        } else {
          const allservicesEmbedFilter = allservicesEmbed.filter(e => e.Instances.Alias === recoveryAlias);
          for (const serviceFilter of allservicesEmbedFilter) {
            allServicesEmbedteste.current[serviceFilter._id] = serviceFilter;
          }
          for (const teste of arrayTeste.current) {
            if (teste.edid === allServicesEmbedteste.current[teste.edid]._id) {
              allServicesEmbedteste.current[teste.edid].NickName = teste.editNickName;
              allServicesEmbedteste.current[teste.edid].HostName = teste.edithostname;
              allServicesEmbedteste.current[teste.edid].Os = teste.editos;
              allServicesEmbedteste.current[teste.edid].UserName = teste.editusername;
              allServicesEmbedteste.current[teste.edid].Password = teste.editpassword;
              allServicesEmbedteste.current[teste.edid].Instances = allAliasE.filter(a => a.Alias === recoveryAlias).map(e => ({
                Alias: e.Alias,
                _id: e._id
              }))[0];
            }
          }
        }
      }
      for (const key in allServicesEmbedteste.current) {
        const element = allServicesEmbedteste.current[key];
        delay(10);
        await UpdateInstances(element._id, element.NickName, element.HostName, element.Os, element.UserName, element.Password, element.Instances);
      }
      setShowEdit(false);
    } catch (error) {
      console.error("Error updating instance:", error);
    } finally {
      setIsLoading(false);  // Set loading to false when the request finishes
    }
  }


  function handleSaveEditContinue() {


    for (const atualizandoTabela of Object.values(tempEdits)) {
      if (atualizandoTabela._id === edid) {
        atualizandoTabela.NickName = editNickName
        atualizandoTabela.HostName = edithostname
        atualizandoTabela.Os = editos
        atualizandoTabela.UserName = editusername
        atualizandoTabela.Password = editpassword
        arrayTeste.current.push({ edid, editNickName, edithostname, editos, editusername, editpassword });
      }

    }
    setShowEdit(false);
  }

  function handleCloseEdit() {
    setShowEdit(false);


  }

  async function handleShowEdit(id, nickName, hostname, userName, password) {
    await getAllAlias();


    setEditAtivado(true); // Usando setEditAtivado para atualizar o estado
    setEditid(id);
    setAliasEdit(nickName);
    setEditHostname(hostname);
    setEditUsername(userName);
    setEditPassword(password);
    setShowEdit(true);

  }

  const handleChangesCredentialsClick = () => {
    setUserNameDisabled(!userNameDisabled);
    setPasswordDisabled(!passwordDisabled);
  }

  async function PostAllAlias() {

    if (!alias) {
      setShowAlertModal(true);
      return;
    }
    // Primeiro, poste o novo alias e espere a operação completar
    await postAllInstancesAlias(alias);

    // Em seguida, obtenha todos os aliases atualizados
    const updatedAliases = await getAllInstancesAlias();
    setallAlias(updatedAliases);

    // Itere sobre os aliases atualizados para encontrar o ID correspondente ao novo alias
    for (const instanceEmbed of updatedAliases) {
      if (instanceEmbed.Alias === alias) {
        // console.log('alias: ' + instanceEmbed._id);

        // Itere sobre os dados da sessão para postar novas instâncias com atraso
        for (const element of InstanceDataSession) {
          await postNewInstances(element.Alias, element.HostName, element.Os, element.UserName, element.Password, instanceEmbed._id);
          console.log(element.HostName);
          await delay(10); // Aguarda 1 segundo antes de continuar para o próximo elemento
        }

        break; // Saia do loop após encontrar e processar o alias correspondente

      }
    }

    reload();
  }

  // Função para adicionar um atraso
  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function reload() {
    sessionStorage.setItem('instanceData', []);
    window.location.reload();
  }



  async function PostNewInstance() {
    const id = uuidv4();
    // Prepare os dados da instância
    const instanceJson = {
      'id': id,
      'HostName': hostname,
      'Os': os,
      'UserName': username,
      'Password': password,
      'Alias': IdAlias
    };

    // Recupera os dados existentes do sessionStorage
    let existingData = sessionStorage.getItem('instanceData');

    // Inicializa o array de instâncias, se não existir
    let instanceArray = existingData ? JSON.parse(existingData) : [];

    // Adiciona a nova instância ao array
    instanceArray.push(instanceJson);

    // Armazena o array atualizado no sessionStorage
    sessionStorage.setItem('instanceData', JSON.stringify(instanceArray));

    // Verifica se os dados foram armazenados corretamente
    const DataSession = JSON.parse(sessionStorage.getItem('instanceData'));

    setInstanceDataSession(DataSession);


    // Chama a função de fechar o modal (se houver)
    handleClose();
  }

  function deleteSessionStorage(id) {
    // Recupera os dados existentes do sessionStorage
    let existingData = JSON.parse(sessionStorage.getItem('instanceData'));

    // Filtra o array para remover o item com o ID correspondente
    let updatedData = existingData.filter(element => element.id !== id);

    // Atualiza o sessionStorage com o array modificado
    sessionStorage.setItem('instanceData', JSON.stringify(updatedData));

    // Atualiza o estado local se necessário (exemplo)
    setInstanceDataSession(updatedData);
  }


  async function getAllAlias() {

    const allAlias = await getAllInstancesAlias();
    setallAlias(allAlias);

  }

  async function getNewInstances() {

    const allInstancesn = await getAllNewInstances();
    setAllInstances(allInstancesn);
    tabelaedit();
  }

  function tabelaedit() {

    const tabelacomFiltro = allInstances.filter(alias => alias.Instances.Alias === recoveryAlias);


    for (const instance of tabelacomFiltro) {
      setTempEdits(prevEdits => {
        const newEdits = {
          ...prevEdits,
          [instance._id]: {
            _id: instance._id,
            NickName: instance.NickName,
            HostName: instance.HostName,
            UserName: instance.UserName,
            Password: instance.Password,
            Os: instance.Os,
            Instances: instance.Instances
          }
        };


        return newEdits;
      });
    }



  }



  async function deleteInstace(id) {

    await DeletarInstances(id);

  }


  //função criada para fazer o filtro comforme recebermos o valor na url passada pela tela Intance

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const recoveryAliasid = searchParams.get('id');
  const recoveryAlias = searchParams.get('alias');


  return (
    <>
      <div style={{ marginTop: '3%', marginLeft: '3%' }}>
        <h4>New/Edit Instances</h4>

        <div style={{ position: 'absolute', marginLeft: '85%', marginTop: '-3%', cursor: 'pointer' }}>
          <FcPlus size={40} onClick={handleShow} />

        </div>

        <div style={{ marginTop: '3%', marginLeft: '4.5%' }}>
          <h5>Name: </h5>
          <Form.Group className="mb-3" style={{ width: '40%', position: 'relative', left: '6%', marginTop: '-2.5%' }} >

            <Form.Control type="username" placeholder="Alias name ex: Edge Ctp" value={alias ? alias : recoveryAlias} onChange={(e) => setAlias(e.target.value)} />
            <Form.Text className="text-muted">
              Frindly name provided by user.
            </Form.Text>

          </Form.Group>

          {/* <Button variant="primary" onClick={handleSaveEdit} style={{ position: 'absolute', left: '83.5%', marginTop: '35%', width: '7%' }}>
            Save2
          </Button> */}

          <Button
            variant="primary"
            onClick={handleSaveEdit}
            style={{ position: 'absolute', left: '83.5%', marginTop: '35%', width: '7%' }}
            disabled={isLoading}  // Disable the button when loading
          >
            {isLoading ? (
              <>
                <Spinner
                  as="span"
                  animation="grow"
                  size="sm"
                  role="status"
                  aria-hidden="true"
                />
                Loading...
              </>
            ) : (
              "Save"
            )}
          </Button>
          {
            recoveryAlias ? recoveryAlias !== null : <Button variant="primary" onClick={PostAllAlias} style={{ position: 'absolute', left: '83.5%', marginTop: '35%', width: '7%' }}>
              Save
            </Button>


          }

        </div>
      </div>
      <div style={{ marginTop: '1%', marginLeft: '7.5%', width: '85%', maxHeight: '50vh', overflowY: 'auto' }}>
        <h4>Servers</h4>

        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Alias</th>
              <th>HostName</th>
              <th>Os</th>
              <th>UserName</th>
            </tr>
          </thead>

          <tbody>

            {Object.values(tempEdits).map(e =>
              <tr key={e._id}>
                <td>{e.NickName}</td>
                <td>{e.HostName}</td>
                <td>{e.Os}</td>
                <td>{e.UserName}</td>

                <td>
                  <FaPencilAlt style={{ cursor: 'pointer', marginLeft: '5%' }} size={25} onClick={() => handleShowEdit(e._id, e.NickName, e.HostName, e.UserName, e.Password)} />
                  <VscTrash style={{ cursor: 'pointer', marginLeft: '8%' }} size={25} color='red' onClick={() => deleteInstace(e._id)} />
                </td>
              </tr>

            )}


            {InstanceDataSession.map(instanceSession =>
              <tr key={instanceSession.id}>
                <td>{instanceSession.Alias}</td>
                <td>{instanceSession.HostName}</td>
                <td>{instanceSession.Os}</td>
                <td>{instanceSession.UserName}</td>
                <td>
                  <FaPencilAlt style={{ cursor: 'pointer', marginLeft: '5%' }} size={25} onClick={() => handleShowEdit()} />
                  <VscTrash style={{ cursor: 'pointer', marginLeft: '8%' }} size={25} color='red' onClick={() => deleteSessionStorage(instanceSession.id)} />
                </td>
                <td></td>
              </tr>
            )}


          </tbody>
        </Table>

      </div>
      {/* 
Começo do modal para add um novo server  */}
      <Modal show={show} onHide={() => setShow(false)} dialogClassName="custom-modal">
        <Modal.Header closeButton>
          <Modal.Title>New Server</Modal.Title>
        </Modal.Header>
        <Modal.Body>

          <Form>

            <Form.Group className="mb-3">
              <Form.Label>Alias</Form.Label>

              <Form.Control type="alias" placeholder="Enter Alias" value={IdAlias} onChange={(e) => setIdAlias(e.target.value)} />

            </Form.Group>




            <Form.Group className="mb-3" controlId="formBasicHostname">
              <Form.Label>HostName</Form.Label>
              <Form.Control type="hostname" placeholder="Enter hostname" value={hostname} onChange={(e) => setHostname(e.target.value)} />

            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicForm">
              <Form.Label>Os</Form.Label>
              <Form.Select aria-label="Default select example" value={os} onChange={(e) => setOs(e.target.value)}>

                <option value="1">Rhel7-x64</option>
                <option value="2">Windows</option>
                <option value="3">Others</option>
              </Form.Select>

            </Form.Group>



            <Form.Group className="mb-3" controlId="formBasicUsername">
              <Form.Label>UserName</Form.Label>
              <Form.Control type="username" placeholder="Enter Username" value={username} onChange={(e) => setUsername(e.target.value)} />

            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </Form.Group>
          </Form>





        </Modal.Body>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>




        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={PostNewInstance}>
            Confirm
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Começo do Edit modal serve */}

      <Modal show={showEdit} onHide={() => setShowEdit(false)} dialogClassName="custom-modal">
        <Modal.Header closeButton>
          <Modal.Title>Edit Server</Modal.Title>
        </Modal.Header>
        <Modal.Body>

          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Alias</Form.Label>
              <Form.Control type="hostname" placeholder="Enter Alias" value={editNickName} onChange={(e) => setAliasEdit(e.target.value)} />

            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicHostnameEdit">
              <Form.Label>HostName</Form.Label>
              <Form.Control type="hostname" placeholder="Enter hostname" value={edithostname} onChange={(e) => setEditHostname(e.target.value)} />

            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicHostnameFomr">
              <Form.Label>Os</Form.Label>
              <Form.Select aria-label="Default select example" value={editos} onChange={(e) => setEditOs(e.target.value)}>

                <option value="1">Rhel7-x64</option>
                <option value="2">Windows</option>
                <option value="3">Others</option>
              </Form.Select>

            </Form.Group>



            <Form.Group className="mb-3" controlId="formBasicUsername" >
              <Form.Label>UserName</Form.Label>
              <Form.Control type="username" placeholder="Enter Username" disabled={userNameDisabled} value={editusername} onChange={(e) => setEditUsername(e.target.value)} />

            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword" >
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" placeholder="Password" disabled={passwordDisabled} value={editpassword} onChange={(e) => setEditPassword(e.target.value)} />
            </Form.Group>
          </Form>

        </Modal.Body>
        <Button variant="outline-secondary" style={{ marginLeft: '10%', width: '80%' }} onClick={handleChangesCredentialsClick}>Changes Credentials</Button>{' '}
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>






        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseEdit}>
            Close
          </Button>
          <Button variant="primary" onClick={handleSaveEditContinue}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Modal para alerta quando não for preenchido o alias */}

      <Modal show={showAlertModal} onHide={() => setShowAlertModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Falha</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <p>Inserir Alias.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAlertModal(false)}>Close</Button>
        </Modal.Footer>
      </Modal>


    </>
  );
}

export default EditInstances;
