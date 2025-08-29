import styles from './Projetos.module.css'
import Card from "../../componentes/Card"
import { useEffect, useState } from 'react'
 
function Projetos() {
    const [repositorios, setRepositorios] = useState([])
 
    useEffect(() => {
    const buscaRepositorio = async () => {
        const resposta = (await  fetch ("https://api.github.com/users/Izabelly2511/repos"));
        const dados = await resposta.json();
        setRepositorios(dados);
 
    }
    buscaRepositorio()
}, [])
 
    return(
        <section className={styles.projeto}>
            <h1>Projetos</h1>
              {
                repositorios.length > 0 ? (
                  <section className={styles.lista}>
                      {
                        repositorios.map((repos) =>(
                            <Card 
                            key={repos.id}
                            titulo={repos.name}
                            descricao={repos.description}
                            url={repos.html_url}
                            />
                        ))
                      }
                  </section>

                ) : (
                    <p>Carregando repositórios...</p>
                )
              }
            
        </section>
    )
}
 
export default Projetos