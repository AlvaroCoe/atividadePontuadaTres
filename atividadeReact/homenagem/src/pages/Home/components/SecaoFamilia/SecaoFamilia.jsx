import fotoNamorada from '../../../../assets/images/foto_namorada.jpeg';
import Card from '../../../../components/Card/Card';

export default function SecaoFamilia() {
return (
    <section id="familia" className="home-section text-image-grid">
    <div className="section-text">
        <span className="section-badge">Laços Escolhidos</span>
        <h2>Amor para a vida!</h2>
        <p>
        O conceito mais puro de família transcende as definições puramente biológicas. Família se define pelo convívio pacífico, pelo apoio irrestrito nos piores dias e pelo sorriso compartilhado nas grandes vitórias.
        </p>
        <p>
        Ao lado de minha linda namorada, da minha mãe posso dizer que sou muito feliz em tê-las em minha vida. Compreendo que com elas o mundo pode ser um lugar mais leve, onde o amor e a harmonia se manifestam em cada gesto, em cada palavra e em cada sorriso compartilhado.
        </p>
    </div>
    <div className="section-visual">
        <Card image={fotoNamorada} title="Harmonia Perfeita">
        Eu, minha linda namorada e minha mãe. Rostos que sorriem juntos e corações que compartilham a caminhada da vida.
        </Card>
    </div>
    </section>
);
}