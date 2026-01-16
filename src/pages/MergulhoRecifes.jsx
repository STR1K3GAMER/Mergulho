import React, { useEffect } from 'react';

const MergulhoRecifes = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="section-padding container">
            <h1 className="gradient-text" style={{ fontSize: '3.5rem', marginBottom: '20px' }}>Mergulho em Recifes</h1>

            <div className="glass" style={{ padding: '40px', marginBottom: '40px', borderRadius: '30px' }}>
                <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text-light)', marginBottom: '30px' }}>
                    Explore um dos ambientes mais ricos e coloridos do oceano. O mergulho em recifes é uma experiência encantadora, perfeita para quem deseja observar de perto a diversidade da vida marinha em cenários naturais de tirar o fôlego.
                </p>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)', marginBottom: '20px' }}>
                    Recifes são verdadeiros jardins subaquáticos, repletos de cores, formas e movimentos. Cada mergulho oferece encontros com peixes tropicais, tartarugas, raias e inúmeras outras espécies que fazem desses ambientes um espetáculo vivo e em constante transformação.
                </p>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>
                    Com acompanhamento de instrutores certificados e foco total em segurança e preservação ambiental, o mergulho em recifes proporciona uma experiência memorável, acessível e visualmente impressionante.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px', marginBottom: '60px' }}>
                {/* Iniciante */}
                <div className="glass" style={{ padding: '30px', borderRadius: '25px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '5px',
                        background: 'linear-gradient(90deg, var(--teal), var(--blue))'
                    }}></div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        🐠 Mergulho em Recifes – Iniciante
                    </h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                        Ideal para quem está começando ou deseja um mergulho tranquilo e contemplativo. Essa modalidade é realizada em áreas rasas e protegidas, com excelente visibilidade e pouca correnteza, garantindo conforto e segurança.
                    </p>
                    <h4 style={{ color: 'var(--teal)', marginBottom: '15px' }}>O que esperar:</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {['Mergulho calmo e relaxante', 'Recifes rasos e cheios de vida', 'Introdução à observação da vida marinha', 'Acompanhamento próximo de instrutores'].map((item, i) => (
                            <li key={i} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span style={{ color: 'var(--teal)' }}>•</span> {item}
                            </li>
                        ))}
                    </ul>
                    <p style={{ marginTop: '20px', fontStyle: 'italic', color: 'var(--text-light)' }}>
                        Uma experiência perfeita para iniciar no mergulho ou simplesmente apreciar a beleza natural do oceano com tranquilidade.
                    </p>
                </div>

                {/* Avançado */}
                <div className="glass" style={{ padding: '30px', borderRadius: '25px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '5px',
                        background: 'linear-gradient(90deg, var(--blue), var(--purple))'
                    }}></div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        🐠 Mergulho em Recifes – Avançado
                    </h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                        Voltado para mergulhadores experientes que desejam explorar recifes mais profundos e complexos. Essa experiência permite maior autonomia e acesso a áreas menos exploradas, com ainda mais diversidade marinha.
                    </p>
                    <h4 style={{ color: 'var(--blue)', marginBottom: '15px' }}>O que esperar:</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {['Exploração de recifes mais profundos', 'Maior variedade de espécies marinhas', 'Técnicas avançadas de flutuabilidade e navegação', 'Experiência imersiva e enriquecedora'].map((item, i) => (
                            <li key={i} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span style={{ color: 'var(--blue)' }}>•</span> {item}
                            </li>
                        ))}
                    </ul>
                    <p style={{ marginTop: '20px', fontStyle: 'italic', color: 'var(--text-light)' }}>
                        Ideal para quem busca evolução técnica, aventura e contato intenso com o ambiente marinho.
                    </p>
                </div>
            </div>

            <div className="glass" style={{ padding: '40px', borderRadius: '30px', textAlign: 'center' }}>
                <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '30px' }}>✨ Por que escolher o Mergulho em Recifes?</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
                    {[
                        'Alta diversidade de vida marinha',
                        'Ambientes naturais deslumbrantes',
                        'Experiência acessível e segura',
                        'Instrutores qualificados e foco em preservação'
                    ].map((item, i) => (
                        <div key={i} style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '15px' }}>
                            {item}
                        </div>
                    ))}
                </div>
                <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>
                    Mergulhe em um mundo de cores, vida e emoção. Agende seu mergulho em recifes e viva o oceano de forma única.
                </p>
                <a href="https://wa.me/5582991040856" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '15px 40px' }}>
                    Agendar Agora
                </a>
            </div>
        </div>
    );
};

export default MergulhoRecifes;
