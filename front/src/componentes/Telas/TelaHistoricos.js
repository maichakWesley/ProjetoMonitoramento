import Hamburguer from '../Hamburguer';
import './estilo.css';
import Historicos from '../Historicos';
import Accordin from '../Accordion';
import Teams from '../teams';

function TelaHistoricos(){
   
    
    return(
        <div>
            <Hamburguer/>
            <div className='CetralizandoTela'><Historicos/></div>
            <div style={{ display: 'none' }}>
           <Accordin/>
           </div>
           <Teams/>
        </div>
        
    )
}

export default TelaHistoricos;