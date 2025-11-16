import Hamburguer from '../Hamburguer';
import './estilo.css';
import EditInstances from '../EditInstances';
import Accordin from '../Accordion';
import Historicos from '../Historicos';

function TelaEditInstaces(){
   
    
    return(
        <div>
            <Hamburguer/>
            <div className='CetralizandoTela'><EditInstances/></div>
            <div style={{ display: 'none' }}>
            {/* são colocados esses caras aqui para que atualizem as telas estando em outras --- aqui não está sendo atualizado automatico ainda, não vi necessidade*/}
           <Accordin/>
           <Historicos />
           </div>
        </div>
        
    )
}

export default TelaEditInstaces;