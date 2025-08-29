import styles from "./Contato.module.css";
import { SiGmail, SiInstagram } from "react-icons/si";
import { FaPhone } from "react-icons/fa";

function Contato(){
  return(

    <div className={styles.contato}>

      
       <h1 className= {styles.titulo}>Contato</h1>

     <div className={styles.conteudo}>
       <a href="https://instagram.com/_izacesar" target="_blank" rel="noopener noreferrer">
        <SiInstagram color="#8bb9c2" style={{ marginRight: "8px" }} />
        _izacesar
       </a>
       <p>
       <FaPhone
        color="#8bb9c2"
        style={{ marginRight: "8px", transform: "scaleX(-1)" }}
       />
       14 99839-3698
       </p>
       <a href="mailto:dasilvacesarizabelly@gmail.com">
        <SiGmail color="#8bb9c2" style={{ marginRight: "8px" }} />
        dasilvacesarizabelly@gmail.com
       </a>
     </div>

    </div>
  );
}
export default Contato 
