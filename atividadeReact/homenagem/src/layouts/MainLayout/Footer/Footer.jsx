import './Footer.styles.css';

export default function Footer() {
return (
    <footer className="main-footer">
    <div className="footer-content">
        <p className="footer-phrase">"Josué 24:15: "...Eu e a minha casa serviremos ao Senhor.""</p>
        <p className="footer-credits">Desenvolvido com carinho por Alvaro Coelho • Projeto de Homenagem SPA</p>
        <p className="footer-rights">© {new Date().getFullYear()} Todos os direitos reservados.</p>
    </div>
    </footer>
);
}