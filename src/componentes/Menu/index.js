import styles from './Menu.module.css';
 
function Menu(){
 
    return (
        <header>
            <nav className={styles.navegacao}>
                <a href='#home'>Home</a>
                <a href='#sobre'>Sobre Mim</a>
                <a href='#habilidades'>Habilidades</a>
                <a href='#projetos'>Projetos</a>
                <a href='#contato'>Contato</a>

            </nav>
        </header>
    )
}
export default Menu
