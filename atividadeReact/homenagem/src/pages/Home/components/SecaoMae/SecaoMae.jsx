import fotoOriginal from '../../../../assets/images/foto_original.jpeg';
import Card from '../../../../components/Card/Card';

export default function SecaoMae() {
return (
    <section id="mae" className="home-section text-image-grid">
    <div className="section-text">
        <span className="section-badge">Minha Base</span>
        <h2>Minha família!</h2>
        <p>
        Agradecer a você, minha mãe, é reconhecer a maior força da minha vida. Você assumiu com bravura e resiliência o papel de mãe e pai, lutando diariamente contra as adversidades para sempre me proporcionar o melhor futuro possível.
        </p>
        <p>
        Sua garra moldou quem eu sou hoje. Suas renúncias em prol da nossa família são lições vivas de amor incondicional que guiarão meus passos para sempre.
        </p>
        <p>
        E irmã, quero registrar aqui a admiração imensa que tenho por você. Sua inteligência viva e sagaz é algo extraordinário, que ilumina nossos dias e inspira todos ao seu redor.
        </p>
    </div>
    <div className="section-visual">
        <Card image={fotoOriginal} title="Nossa Estrutura">
        O registro do nosso cotidiano, preenchido pelo cuidado, carinho e dedicação incansável da nossa grande guerreira.
        </Card>
    </div>
    </section>
);
}