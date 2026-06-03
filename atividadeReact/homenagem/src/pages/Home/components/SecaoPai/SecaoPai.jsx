import Card from '../../../../components/Card/Card';
import fotoIAPai from '../../../../assets/images/foto_ia_pai.jpeg';
import fotoPaiAntiga from '../../../../assets/images/foto_pai_antiga.jpeg';


export default function SecaoPai() {
return (
    <section id="pai" className="home-section focus-section">
    <div className="focus-header">
        <span className="section-badge special">Homenagem Especial</span>
        <h2>Alvaro Luis Santos Coelho</h2>
        <p className="subtitle">Saudade eterna eternizada através da tecnologia</p>
    </div>
    
    <div className="pai-cards-grid">
        <Card image={fotoPaiAntiga} title="A Memória Viva">
        Nosso eterno pai, cujo sorriso espontâneo e bondade nos braços deixaram um legado imorredouro até sua partida em 2020.
        </Card>

        <Card image={fotoIAPai} title="A Tecnologia a Serviço do Afeto">
        A imagem acima foi reconstruída com o auxílio da Inteligência Artificial. Juntamos as peças da saudade e pudemos vivenciar a sensação reconfortante de ter nosso pai integrado fisicamente a momentos que ele não pôde estar de corpo presente.
        </Card>
    </div>

    <div className="ai-reflection-box">
        <h3>Uma Reflexão sobre IA e Memória</h3>
        <p>
        Muito além de ferramentas frias ou algoritmos, a Inteligência Artificial hoje nos proporciona um espaço sagrado de reconexão e cura. Ela nos permite abraçar visualmente quem já partiu, transformando a ausência em retratos palpáveis de carinho, mantendo as lembranças nítidas para as futuras gerações e confortando nossos corações diante da saudade.
        </p>
    </div>
    </section>
);
}