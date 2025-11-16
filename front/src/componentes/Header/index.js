import './estilo.css';
import imglogo from '../../imagens/Bosch-logo.svg.png';
import { FaUserAstronaut } from "react-icons/fa";
import { GiExitDoor } from "react-icons/gi";
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Header() {
  const [rotate, setRotate] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotate(true);
      setTimeout(() => setRotate(false), 2000); // Duração da animação (2 segundos)
    }, 10000); // Intervalo de 10 segundos

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <h3 className={`custom-font ${rotate ? 'rotate-backwards' : 'stop-rotate'}`}>X</h3>
      <h3 className="custom-font2">Monitoring</h3>
      <img src={imglogo} alt="Logo" className='logo-img'></img> 
      <div className='loginIcon'>
        <FaUserAstronaut size={30}/> 
      </div>
      <div className='login'>
        Adm 
      </div>
      <div className='exit'>
        <Link to='/'><GiExitDoor style={{ color: 'black' }} size={30} /></Link>  
      </div>
    </>
  );
}

export default Header;
