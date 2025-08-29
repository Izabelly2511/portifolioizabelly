import React from "react";
import Menu from "./componentes/Menu";
import Home from "./componentes/Home";
import Sobre from "./componentes/Sobre"
import Rodape from "./componentes/Rodape";
import Contato from "./componentes/Contato";
import Habilidades from "componentes/Habilidades";
import Projetos  from "componentes/Projetos";
import BotaoVoltarAoTopo from"componentes/BotaoVoltarAoTopo";

export default function App() {
  return (
    <>
      <Menu />
      <section id="home"><Home/></section>
      <section id="sobre"><Sobre/></section>
      <section id="habilidades"><Habilidades/></section>
      <section id="projetos"><Projetos/></section>
      <section id="contato"><Contato/></section>
      <Rodape/>
      <BotaoVoltarAoTopo/> 
    
    </>
  );
}
