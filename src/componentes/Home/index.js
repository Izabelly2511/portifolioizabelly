import styles from "./Home.module.css";
import minhaFoto from 'assets/fotominha.png';
function Home() {
  return (
    <div className={styles.home}>
      <div className={styles.apresentacao}>
        <h1 className={styles.titulo}>
          Olá, eu sou a Izabelly!
        </h1>
        <p className={styles.paragrafo}>
          Seja bem vindo(a) ao meu portifolio
        </p>
      </div>
      
      <div className={styles.imagens}>
        
        <img 
          className={styles.minhaFoto} 
          src={minhaFoto}
          alt="Foto de Izabelly" 
        />
      </div>
    </div>
  );
}

export default Home;

