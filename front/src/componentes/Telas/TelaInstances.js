import Hamburguer from '../Hamburguer';
import './estilo.css';
import Instances from '../Instances';
import Accordin from '../Accordion';

function TelaInstances(){
   
    
    return(
        <div>
            <Hamburguer/>
            <div className='CetralizandoTela'><Instances/></div>
            <div style={{ display: 'none' }}>
           <Accordin/>
           </div>
        </div>
        
    )
}

export default TelaInstances;