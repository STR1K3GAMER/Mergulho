import React, { useEffect } from 'react';

const MergulhoProfundo = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="section-padding container">
            <h1 className="gradient-text" style={{ fontSize: '3.5rem', marginBottom: '20px' }}>Mergulho Profundo</h1>

            <div className="glass" style={{ padding: '40px', marginBottom: '40px', borderRadius: '30px' }}>
                <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text-light)', marginBottom: '30px' }}>
                    Vá além do comum e explore as profundezas do oceano. O mergulho profundo é uma experiência intensa, emocionante e repleta de descobertas, ideal para quem deseja elevar o nível do mergulho e vivenciar o mar em sua forma mais impressionante.
                </p>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)', marginBottom: '20px' }}>
                    À medida que a profundidade aumenta, o ambiente se transforma: a luz muda, os sons desaparecem e a sensação de imersão se torna ainda mais marcante. Cada descida revela paisagens subaquáticas únicas, formações impressionantes e encontros memoráveis com a vida marinha.
                </p>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>
                    Realizado sempre com planejamento cuidadoso, acompanhamento profissional e rigorosos padrões de segurança, o mergulho profundo oferece uma experiência exclusiva para quem busca aventura com responsabilidade.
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
                        🌊 Mergulho Profundo – Iniciante
                    </h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                        Indicado para mergulhadores certificados que estão dando os primeiros passos em maiores profundidades. Essa modalidade é conduzida de forma controlada, com briefing detalhado e acompanhamento próximo dos instrutores, garantindo segurança e confiança durante toda a experiência.
                    </p>
                    <h4 style={{ color: 'var(--teal)', marginBottom: '15px' }}>O que esperar:</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {['Introdução ao mergulho em maiores profundidades', 'Planejamento simples e orientado', 'Controle de flutuabilidade e consumo de ar', 'Experiência segura, confortável e inesquecível'].map((item, i) => (
                            <li key={i} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span style={{ color: 'var(--teal)' }}>•</span> {item}
                            </li>
                        ))}
                    </ul>
                    <p style={{ marginTop: '20px', fontStyle: 'italic', color: 'var(--text-light)' }}>
                        Uma excelente oportunidade para evoluir no mergulho e ganhar mais confiança explorando novos limites.
                    </p>
                </div>

                {/* Avançado */}
                <div className="glass" style={{ padding: '30px', borderRadius: '25px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '5px',
                        background: 'linear-gradient(90deg, var(--blue), var(--purple))'
                    }}></div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        🌊 Mergulho Profundo – Avançado
                    </h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                        Projetado para mergulhadores experientes que desejam explorar profundidades maiores e ambientes mais desafiadores. Essa experiência oferece maior autonomia, técnicas avançadas e exploração de locais exclusivos.
                    </p>
                    <h4 style={{ color: 'var(--blue)', marginBottom: '15px' }}>O que esperar:</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {['Mergulhos mais profundos e técnicos', 'Planejamento avançado e controle de tempo e ar', 'Ambientes subaquáticos impressionantes', 'Experiência intensa, técnica e altamente recompensadora'].map((item, i) => (
                            <li key={i} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span style={{ color: 'var(--blue)' }}>•</span> {item}
                            </li>
                        ))}
                    </ul>
                    <p style={{ marginTop: '20px', fontStyle: 'italic', color: 'var(--text-light)' }}>
                        Perfeito para quem busca desafios, evolução técnica e uma conexão ainda mais profunda com o oceano.
                    </p>
                </div>
            </div>

            <div className="glass" style={{ padding: '40px', borderRadius: '30px', textAlign: 'center' }}>
                <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '30px' }}>✨ Por que escolher o Mergulho Profundo?</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
                    {[
                        'Experiência diferenciada e exclusiva',
                        'Evolução técnica e pessoal no mergulho',
                        'Instrutores certificados e segurança total',
                        'Emoção, desafio e superação'
                    ].map((item, i) => (
                        <div key={i} style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '15px' }}>
                            {item}
                        </div>
                    ))}
                </div>
                <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>
                    Desça mais fundo, explore novos horizontes e viva o oceano em sua forma mais intensa. Agende seu mergulho profundo e leve sua experiência subaquática a outro nível.
                </p>
                <a href="https://wa.me/5582991040856" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '15px 40px' }}>
                    Agendar Agora
                </a>
            </div>
        </div>
    );
};

export default MergulhoProfundo;
