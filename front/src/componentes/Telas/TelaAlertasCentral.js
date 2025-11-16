import AlertasCentral from '../AlertasCentral';
import Accordin from '../Accordion';
 import './estilo.css';
import Teams from '../teams';
import Historicos from '../Historicos';
import CardVmsInfos from '../CardVmsInfo';


function TelasAlertasCentral(){
   

    return(
        
         <> 
           <div className='CetralizandoTela'><AlertasCentral/></div> 
           <div style={{ display: 'none' }}>
            {/* são colocados esses caras aqui para que atualizem as telas estando em outras */}
           <Accordin/>
           {/* <CardVmsInfos/> */}
           <Historicos/>
           
           </div>
          <Teams/>
        </>
        
    )
}

export default TelasAlertasCentral;