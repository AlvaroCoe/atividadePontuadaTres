//import React from 'react';
import './Header.styles.css';

export default function Header() {
return (
    <header className="main-header">
    <div className="header-container">
        <h1 className="header-logo">Nossa História</h1>
        <nav className="header-nav">
        <a href="#inicio">Introdução 👨‍👩‍👧‍👦</a>
        <a href="#mae">Família Lima 👩‍👩‍👦</a>
        <a href="#irma">Família Coelho 🐇</a>
        <a href="#pai">Eterno Pai👨🏾</a>
        <a href="#familia">Família Ferreira 👩‍❤️‍👨</a>
        </nav>
    </div>
    </header>
);
}