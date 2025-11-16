import Hamburguer from '../Hamburguer';
import './estilo.css';
import Historicos from '../Historicos';
import Accordin from '../Accordion';
import TodosOsAlarmes from '../TodosOsAlarmes';

function TelaTodosOsAlarmes(){
   
    
    return(
        <div>
            <Hamburguer/>
            <div className='CetralizandoTela'><TodosOsAlarmes/></div>
            <div style={{ display: 'none' }}>
           <Accordin/>
           <Historicos/>
           </div>
        </div>
        
    )
}

export default TelaTodosOsAlarmes;