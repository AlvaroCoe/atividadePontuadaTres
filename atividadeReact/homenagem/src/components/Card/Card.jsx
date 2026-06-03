import "./Card.styles.css";

export default function Card({ image, title, children }) {
return (
    <div className="custom-card">
    {image && (
        <div className="card-image-wrapper">
        <img
            src={image}
            alt={title || "Imagem de memória"}
            className="card-image"
        />
        </div>
    )}
    <div className="card-content">
        {title && <h3 className="card-title">{title}</h3>}
        <div className="card-text">{children}</div>
    </div>
    </div>
);
}
