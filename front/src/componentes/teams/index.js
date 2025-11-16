import React, { useEffect, useState } from 'react';
import { postAlarmeTeams, getAllAlarmesCentral, getMonitoramentoVms, getAllAlarmesTeamsSend, postAlarmesTeamsDb, updateTeamsAlarme, DeletarInfosTeams, getAllNewInstances } from '../../servicos/CommunicationDB';
import Button from 'react-bootstrap/Button';

function Teams() {
    const allAlarmesAtivos = [];
    const nomesAlarmesCentralUnicos = new Set();

    useEffect(() => {
        async function fetchData() {
            console.log("Fetching data...");
            await verificarNovosAlarmes();
            await MensagemTeams();
            // await getNewInstances();
        }

        async function deleteRecordsDaily() {
            console.log("Deleting records daily...");
            await DeletarInfosTeams();
        }

        const now = new Date();
        const millisUntil830 = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 8, 30, 0, 0) - now;
        const millisUntil830Tomorrow = millisUntil830 < 0 ? millisUntil830 + 24 * 60 * 60 * 1000 : millisUntil830;

        const timeoutId = setTimeout(async () => {
            await deleteRecordsDaily();

            setInterval(async () => {
                await deleteRecordsDaily();
            }, 24 * 60 * 60 * 1000); // Repete a cada 24 horas
        }, millisUntil830Tomorrow);

        const intervalId = setInterval(fetchData, 5 * 1000);

        return () => {
            clearInterval(intervalId);
            clearTimeout(timeoutId);
        };
    }, []);

    async function verificarNovosAlarmes() {
        try {
            const allAlarmes = await getAllAlarmesCentral();
            const vms = await getMonitoramentoVms();

            allAlarmes.forEach(alarme => {
                if (alarme.Nome && alarme.Tipo === "Ativo" && !nomesAlarmesCentralUnicos.has(alarme.Nome)) {
                    nomesAlarmesCentralUnicos.add(alarme.Nome);
                    allAlarmesAtivos.push(alarme);
                }
            });

            await inserirAlarmeTeams();
        } catch (error) {
            console.error("Error in verificarNovosAlarmes:", error);
        }
    }

    async function inserirAlarmeTeams() {
        try {
            const allAlarmesTeams = await getAllAlarmesTeamsSend();
            const uniqueAlarmsSet = new Set(allAlarmesTeams.map(alarm => `${alarm.Nome}-${alarm.NomeAlarme}-${alarm.VmServico}-${alarm.Value}`));

            for (const alarmesarray of allAlarmesAtivos) {
                const alarmKey = `${alarmesarray.Nome}-${alarmesarray.NomeAlarme}-${alarmesarray.VmServico}-${alarmesarray.Value}`;

                if (!uniqueAlarmsSet.has(alarmKey) && alarmesarray.MsgEnviada !== "Sim") {
                    await postAlarmesTeamsDb(alarmesarray.Nome, alarmesarray.NomeAlarme, alarmesarray.VmServico, alarmesarray.DateTime, alarmesarray.Value);
                    uniqueAlarmsSet.add(alarmKey); // Add the alarm to the set after processing
                }
            }
        } catch (error) {
            console.error("Error in inserirAlarmeTeams:", error);
        }
    }

    async function MensagemTeams() {
        try {
            const allAlarmesTeams = await getAllAlarmesTeamsSend();
            const instances = await getAllNewInstances();
            // console.log(instances)

            for (const alarme of allAlarmesTeams) {
                if (alarme.MsgEnviada === "Sim") {
                    continue; // Pula o alarme se já foi enviado
                }

                let matchedInstance = instances.find(instance => 
                    (instance.HostName && (alarme.Nome === instance.HostName.split('.')[0] || alarme.VmServico === instance.HostName))
                );

                let aliasText = (matchedInstance && matchedInstance.Instances && matchedInstance.Instances.Alias) ? matchedInstance.Instances.Alias : 'Unknown Alias';
                
                const nomeExas = alarme.Nome.includes('exaas') ? 
                              `Service: <b> ${alarme.Nome}</b>` : 
                              alarme.Nome; 
                const valor = alarme.Nome.includes('exaas') ? '' : alarme.Value;     

                let formatted_Card_Payload = {
                    "type": "message",
                    "attachments": [
                        {
                            "contentType": "application/vnd.microsoft.card.adaptive",
                            "content": {
                                "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
                                "type": "AdaptiveCard",
                                "version": "1.2",
                                "body": [
                                    {
                                        "type": "TextBlock",
                                        "text": `<b>ISSUE ON EDGE: ${aliasText} - ${alarme.DateTimeOcorrido}</b>  <br></br> ${aliasText}: ${nomeExas} ${alarme.NomeAlarme} ${valor}`
                                    }
                                ]
                            }
                        }
                    ]
                };

                await postAlarmeTeams(formatted_Card_Payload);
                await updateTeamsAlarme(alarme._id, "Sim"); // Marca o alarme como enviado
            }
        } catch (error) {
            console.error("Error in MensagemTeams:", error);
        }
    }

    return null;
}

export default Teams;
