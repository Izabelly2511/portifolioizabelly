import { useState } from "react";
import styles from "./Habilidades.module.css";
import { 
  SiReact, 
  SiJavascript, 
  SiHtml5, 
  SiCss3, 
  SiFigma, 
  SiCanva, 
  SiAdobephotoshop, 
  SiMysql, 
  SiDotnet 
} from "react-icons/si";

function Habilidades() {
  const [open, setOpen] = useState({
    frontend: false,
    backend: false,
    designer: false,
  });

  const toggle = (skill) => {
    setOpen((prev) => ({ ...prev, [skill]: !prev[skill] }));
  };

  return (
    <div className={styles.habilidades}>
      <h1 className={styles.titulo}>Habilidades</h1>

      
      <div className={styles.bloco}>
        <button className={styles.botao} onClick={() => toggle("frontend")}>
          FrontEnd <span className={styles.seta}>{open.frontend ? "▲" : "▼"}</span>
        </button>
        {open.frontend && (
          <div className={styles.conteudo}>
            <p><SiReact color="#8bb9c2" style={{ marginRight: "8px" }} />React</p>
            <p><SiJavascript color="#8bb9c2" style={{ marginRight: "8px" }} />JavaScript</p>
            <p><SiHtml5 color="#8bb9c2" style={{ marginRight: "8px" }} />HTML</p>
            <p><SiCss3 color="#8bb9c2" style={{ marginRight: "8px" }} />CSS</p>
          </div>
        )}
      </div>

      
      <div className={styles.bloco}>
        <button className={styles.botao} onClick={() => toggle("backend")}>
          BackEnd <span className={styles.seta}>{open.backend ? "▲" : "▼"}</span>
        </button>
        {open.backend && (
          <div className={styles.conteudo}>
            <p><SiMysql color="#8bb9c2" style={{ marginRight: "8px" }} />MySQL</p>
            <p><SiDotnet color="#8bb9c2" style={{ marginRight: "8px" }} />C#</p>

          </div>
        )}
      </div>

      
      <div className={styles.bloco}>
        <button className={styles.botao} onClick={() => toggle("designer")}>
          Designer <span className={styles.seta}>{open.designer ? "▲" : "▼"}</span>
        </button>
        {open.designer && (
          <div className={styles.conteudo}>
            <p><SiFigma color="#8bb9c2" style={{ marginRight: "8px" }} />Figma</p>
            <p><SiCanva color="#8bb9c2" style={{ marginRight: "8px" }} />Canva</p>
            <p><SiAdobephotoshop color="#8bb9c2" style={{ marginRight: "8px" }} />Photoshop</p>    
          </div>
        )}
      </div>
    </div>
  );
}

export default Habilidades;

