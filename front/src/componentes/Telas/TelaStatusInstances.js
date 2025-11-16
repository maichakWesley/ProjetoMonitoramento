import Hamburguer from '../Hamburguer';
import Accordin from '../Accordion';
import './estilo.css';
import Teams from '../teams';

function TelaCtp() {


    return (
        <>

            {/* <div className='test'>
                asd
            </div> */}

            <>
                < Hamburguer />
                <div className='CetralizandoTela'><Accordin /></div>
            </>

            <Teams/>
        </>
    )
}

export default TelaCtp;