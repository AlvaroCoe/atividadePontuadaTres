import fotoGeral from '../../../../assets/images/foto_geral.jpeg';
import Card from '../../../../components/Card/Card';

export default function SecaoIrmas() {
return (
    <section id="irma" className="home-section text-image-grid reverse">
    <div className="section-visual">
        <Card image={fotoGeral} title="União de Gerações">
        Celebrando momentos felizes com quem amamos no conforto do nosso lar, onde a sabedoria e admiração mútua se manifestam.
        </Card>
    </div>
    <div className="section-text">
        <span className="section-badge">Orgulho Profundo</span>
        <h2>Família que acolhe!</h2>
        <p>
        O conceito mais puro de família transcende as definições puramente biológicas. Família se define pelo convívio pacífico, pelo apoio irrestrito nos piores dias e pelo sorriso compartilhado nas grandes vitórias.
        </p>
        <p>
        Risadas, conversas em família são as coisas mais preciosas que existem. E ao lado de minha linda irmã, da minha mãe e dos que me cercam com amor, compreendo que lar não é um espaço geográfico, mas sim o refúgio seguro gerado pelas pessoas com quem vivemos em eterna harmonia.
        </p>
    
    </div>
    </section>
);
}