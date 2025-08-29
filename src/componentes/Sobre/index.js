import styles from "./Sobre.module.css"
import minhaFoto from "assets/fotominha2.png"

function Sobre() {
    return (
      <div className={styles.sobre}>

          <div className={styles.imagens}>
            <img 
              className={styles.minhaFoto} 
              src={minhaFoto}
              alt="Foto de Izabelly" 
            />
         </div>

         <div className={styles.apresentacao}>

           <h1 className={styles.titulo}>
            Sobre Mim
           </h1>
           
           <p className={styles.paragrafo}>
             Sou uma mulher incrível, apaixonada por desafios e por tudo o que posso criar. 
             Na programação, eu arraso — adoro transformar linhas de código em soluções 
             criativas, práticas e inteligentes. Tenho um olhar atento aos detalhes e gosto de ver 
             ideias ganhando vida através da tecnologia.
           </p>

           <p className={styles.paragrafo}>
             Nos meus momentos livres, gosto de ler e mergulhar em novas histórias. 
             Também adoro costurar e crochetar, criando peças únicas que carregam minha 
             personalidade e criatividade.
           </p>

           <p className={styles.paragrafo}>
             A moda faz parte de quem eu sou, sendo uma forma de expressar minha autenticidade. 
             Amo filmes que me fazem sonhar e refletir, além das músicas que embalam meus dias 
             e traduzem meus sentimentos.
           </p>

           <p className={styles.paragrafo}>
             Sou, ao mesmo tempo, lógica e criativa, moderna e versátil. Tudo o que faço carrega 
             um pouco de mim — seja um código bem escrito, um livro que me inspira ou uma peça feita à mão.
           </p>

         </div>

      </div>
    );
}

export default Sobre;

  

