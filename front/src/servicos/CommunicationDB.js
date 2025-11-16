import axios from 'axios';


const monitoramentoVms = axios.create({baseURL: 'http://localhost:300/VmStatus'});
const monitoramentoServicos = axios.create({baseURL: 'http://localhost:300/Monitoramento'});
const monitoramentoDateTime = axios.create({baseURL: 'http://localhost:300/DateTime'});
const vmInfo0008 = axios.create({baseURL: 'http://localhost:300/VmController0001'});
const vmInfo0013 = axios.create({baseURL: 'http://localhost:300/VmController0002'});
const vmInfoKa02 = axios.create({baseURL: 'http://localhost:300/VmController0003'});
const alarmesCentral = axios.create({baseURL: 'http://localhost:300/AlarmesCentral'});
const MensagensTeams = axios.create({baseURL: 'http://localhost:300/TeamsPost'});
const TeamsAlarmesSend = axios.create({baseURL: 'http://localhost:300/TeamsAlarmesSend'});
const NewInstances = axios.create({baseURL: 'http://localhost:300/NewInstance'});
const InstancesAlias = axios.create({baseURL: 'http://localhost:300/InstanceAlias'});
const Historicos = axios.create({baseURL: 'http://localhost:300/Historicos'});

async function getMonitoramentoVms(){
    const response = await monitoramentoVms.get('/');
    return response.data;
}

async function getMonitoramentoServicos(){
    const response = await monitoramentoServicos.get('/');
    return response.data;
}

async function getVmInfo0008(){
    const response = await vmInfo0008.get('/');
    return response.data;
}

async function getVmInfo0013(){
    const response = await vmInfo0013.get('/');
    return response.data;
}

async function getVmInfoKa02(){
    const response = await vmInfoKa02.get('/');
    return response.data;
}

async function getMonitoramentoDateTime(){
    const response = await monitoramentoDateTime.get('/');
    return response.data;
}

async function getAllAlarmesCentral(){
    const response = await alarmesCentral.get('/');
    return response.data;
}

async function getAllAlarmesTeamsSend(){
    const response = await TeamsAlarmesSend.get('/');
    return response.data;
}

async function getAllNewInstances(){
    const response = await NewInstances.get('/');
    return response.data;
}

async function getAllInstancesAlias(){
    const response = await InstancesAlias.get('/');
    return response.data;
}

async function getHistoricos(){
    const response = await Historicos.get('/');
    return response.data;
}

//posts

async function postAlarmesCentral(name, nomeAlarme, value, tipo, vmname, date, dateClose) {
    const data = { Nome: name, NomeAlarme: nomeAlarme, Value: value, Tipo: tipo, VmServico: vmname, DateTime: date, DateTimeClose: dateClose};
    await alarmesCentral.post('/', data);
}

async function postAlarmeTeams(formatted_Card_Payload) {
    const data = {
        text: formatted_Card_Payload.attachments[0].content.body[0].text // Extrai o texto do card
    };
    await MensagensTeams.post('/', data);
}

async function postAlarmesTeamsDb(name, nomeAlarme, vmServico, dateTimeOcorrido, value) {
    const data = { Nome: name, NomeAlarme: nomeAlarme, VmServico: vmServico,  DateTimeOcorrido: dateTimeOcorrido, Value: value };
    await TeamsAlarmesSend.post('/', data);
}

async function postNewInstances(nickName, hostname, os, username, password, alias) {
    const data = {NickName: nickName, HostName: hostname, Os: os, UserName: username, Password: password, Instances: alias};
    await NewInstances.post('/', data);
}

async function postAllInstancesAlias(alias){
    const data = { Alias: alias};
    await InstancesAlias.post('/', data);
   
}

async function postHistorico(nome, nomeAlarme, tipo, value, vmServico, dateTime){
    const data = { Nome: nome, NomeAlarme: nomeAlarme, Value: value, Tipo: tipo,  VmServico: vmServico, DateTime: dateTime};
    await Historicos.post('/', data);
   
}

//put 

async function UpdateAlarmes(id, tipo, dateClose){

    const data = {Tipo : tipo, DateTimeClose: dateClose}
     await alarmesCentral.put(`/${id}`, data);
}

async function updateTeamsAlarme(id, msgEnviada){

    const data = {MsgEnviada: msgEnviada}
     await TeamsAlarmesSend.put(`/${id}`, data);

}

async function UpdateInstances( edid, nickName,edithostname, editos, editusername, editpassword, idinstancesAlias){
   
    const data = { NickName: nickName, HostName: edithostname, Os: editos, UserName: editusername , Password: editpassword, Instances: idinstancesAlias}
     await NewInstances.put(`/${edid}`, data);
     
}

async function updateInstanceAlias(id, alias){

    const data = {Alias: alias}
     await InstancesAlias.put(`/${id}`, data);

}

async function updateHistoricos(id, tipo, dateClose){

    const data = {Tipo : tipo, DateTimeClose: dateClose}
     await Historicos.put(`/${id}`, data);
}


//delet

async function DeleteAlarmeCentral(id){
    await alarmesCentral.delete(id);
}


async function DeleteAlarmeTeams(id){
    await TeamsAlarmesSend.delete(id);
}

async function DeletarInfosTeams(){
    await TeamsAlarmesSend.delete();
}

async function DeletarInstances(id){
    await NewInstances.delete(id);
}

export{

    getMonitoramentoVms,
    getMonitoramentoServicos,
    getVmInfo0008,
    getVmInfo0013,
    getVmInfoKa02,
    getMonitoramentoDateTime,
    getAllAlarmesCentral,
    getAllAlarmesTeamsSend,
    getAllNewInstances,
    getAllInstancesAlias,
    getHistoricos,
    postAlarmesCentral,
    postAlarmeTeams,
    postAlarmesTeamsDb,
    postNewInstances,
    postAllInstancesAlias,
    postHistorico,
    UpdateAlarmes,
    updateTeamsAlarme,
    UpdateInstances,
    updateInstanceAlias,
    updateHistoricos,
    DeleteAlarmeCentral,
    DeleteAlarmeTeams,
    DeletarInfosTeams,
    DeletarInstances

}