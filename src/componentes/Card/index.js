import styles from './Card.module.css';
import { FaHtml5 } from "react-icons/fa";
import { IoLogoCss3 } from "react-icons/io";
import { IoLogoJavascript } from "react-icons/io5";
import { FaReact } from "react-icons/fa";
import { BsArrowRightCircleFill } from "react-icons/bs";
import { Link } from 'react-router-dom';
 
function Card({titulo, descricao, url}) {
    return(
        <section className={styles.card}>
            <h3>{titulo}</h3>
            <p>{descricao}</p>
            <div className={styles.card_footer}>
                <div className={styles.card_icones}>
                <FaHtml5 />
                <IoLogoCss3 />
                <IoLogoJavascript />
                <FaReact />
                </div>
                <Link to = {url} className={styles.card_botao}>
                <BsArrowRightCircleFill />
                </Link>
            </div>
        </section>
    )
}
 
export default Card