import React, { useState, useEffect } from 'react';
import styles from './BotaoVoltarAoTopo.module.css';
import { BsArrowUpCircleFill } from "react-icons/bs"; // seta para cima

const BotaoVoltarAoTopo = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const VoltarAoTopo = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <>
      {isVisible && (
        <button onClick={VoltarAoTopo} className={styles.botao}>
          <BsArrowUpCircleFill size={50} />
        </button>
      )}
    </>
  );
};

export default BotaoVoltarAoTopo;


