import './estilo.css';
import { useState } from 'react';
import Header from '../Header';
import { Link } from 'react-router-dom';
import { MdAddHomeWork } from "react-icons/md";
import { HiMiniBellAlert } from "react-icons/hi2";
import { BsClockHistory } from "react-icons/bs";
import { RiInstanceLine } from "react-icons/ri";
import { VscLayers } from "react-icons/vsc";

function Hamburguer() {
    const [active, setMode] = useState(false);
    const toggleMode = () => {
        setMode(!active);
    };

    return (
        <div className='div1e'>
            <div className={active ? 'menu menuOpen' : 'menu menuClose'}>
                <div className='MovimentoX'>
                    {/* <VscLayers style={{ marginLeft: '40%' }} size={40} /> */}
                </div>

                <div className='HomeBackgroud' >
                    <Link to='/TelasAlertasCentral'><MdAddHomeWork style={{ marginLeft: '20%', color: 'white' }} className='menuIcon' size={40} /></Link>
                    <Link to='/TelasAlertasCentral' className='linksHome' ><li> Home</li></Link>
                </div>
                <div className='StanceBackgroud'>
                    <Link to='/Instances'><RiInstanceLine style={{ marginLeft: '20%', color: 'white' }} size={40} className='menuIcon' /></Link>
                    <Link to='/Instances' className='linksInstances'><li>Instances</li></Link>
                </div>

                <div className='AlertBackgroud'>
                   <Link to='/TelaAlarmes'><HiMiniBellAlert style={{ marginLeft: '20%', color: 'white' }} size={40} className='menuIcon' /></Link>
                    <Link to='/TelaAlarmes' className='linksAlerts'><li>Alerts</li></Link>
                </div>

                <div className='HistoryBackgroud'>
                    <Link to='/TelaHistorico'><BsClockHistory style={{ marginLeft: '20%', color: 'white' }} size={40} className='menuIcon' /></Link>
                    <Link to='/TelaHistorico' className='linksHistory'><li>History</li></Link>
                </div>


            </div>



            <div className={active ? 'icon iconActive' : 'icon'} onClick={toggleMode}>

                <div className='hamburguer hamburguerIcon'></div>
                {/* Adicionando a div para o fundo do ícone do hamburger */}
                <div className='iconBackground' onClick={toggleMode}></div>

            </div>





            <div className='divHedar'>

                <div className='hedarName'>
                    <Header />
                </div>
            </div>

        </div>
    );
}

export default Hamburguer;
