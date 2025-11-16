import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TelaStatusInstances from './componentes/Telas/TelaStatusInstances';
import TelasAlertasCtp from './componentes/Telas/TelaAlarmeCtp';
import TelaHistoricos from './componentes/Telas/TelaHistoricos';
import Teams from './componentes/teams/index.js';
import TelaInstances from './componentes/Telas/TelaInstances.js';
import TelaEditInstaces from './componentes/Telas/TelaEditInstances.js';
import TelaInicialXmonitoring from './componentes/TelaInicialXmonitoring/index.js';
import TelaAlarmeCentral2 from './componentes/Telas/TelaAlarmeCentral2.js';
import TelaTodosOsAlarmes from './componentes/Telas/TelaTodosAlarmes.js';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />}></Route>
        <Route path='/TelasAlertasCentral' element={<TelaAlarmeCentral2/>}></Route>
        <Route path='/TelaStatusInstances' element={<TelaStatusInstances/>}></Route>
        <Route path='/TelaAlarmeCtp' element={<TelasAlertasCtp/>}></Route>
        <Route path='/TelaAlarmes' element={<TelaTodosOsAlarmes/>}></Route>
        <Route path='/TelaHistorico' element={<TelaHistoricos/>}></Route>
        <Route path='/Instances' element={<TelaInstances/>}></Route>
        <Route path='/EditInstances' element={<TelaEditInstaces/>}></Route>
        <Route path='/Xmonitoring' element={<TelaInicialXmonitoring/>}></Route>
       <Route path='/Teams' element={<Teams/>}></Route> 
        
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
