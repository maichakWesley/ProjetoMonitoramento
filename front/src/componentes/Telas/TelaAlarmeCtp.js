import AlertasCtp from '../AlertaCtp';
import Accordin from '../Accordion';
 import './estilo.css';
 import Hamburguer from '../Hamburguer';
 import Teams from '../teams';
import Historicos from '../Historicos';
function TelasAlertasCtp(){
   

    return(
        <div>
          <Hamburguer/>
           <div className='CetralizandoTela'><AlertasCtp/></div> 
           <div style={{ display: 'none' }}>
            {/* são colocados esses caras aqui para que atualizem as telas estando em outras */}
           <Accordin/>
           <Historicos/>
           </div>
          <Teams/>
        </div>
        
    )
}

export default TelasAlertasCtp;