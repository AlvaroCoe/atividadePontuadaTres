import SecaoFamilia from './components/SecaoFamilia/SecaoFamilia';
import SecaoIrmas from './components/SecaoIrmas/SecaoIrmas';
import SecaoMae from './components/SecaoMae/SecaoMae';
import SecaoPai from './components/SecaoPai/SecaoPai';
import './Home.styles.css';
//import '/style.css';

export default function Home() {
return (
    <div id="inicio" className="home-wrapper">
      {/* Seção de Entrada / Hero Introdutório */}
    <section className="hero-section">
        <div className="hero-content">
        <h2>Uma Homenagem ao Nosso Bem Maior, Família.</h2>
        <p>Memórias, gratidão e laços eternos que definem quem somos.</p>
        <div className="scroll-indicator">Explore nossa história ↓</div>
        </div>
    </section>

      {/* Renderização das Seções da SPA */}
    <div className="container-sections">
        <SecaoMae />
        <SecaoIrmas />
        <SecaoPai />
        <SecaoFamilia />
    </div>
    </div>
);
}