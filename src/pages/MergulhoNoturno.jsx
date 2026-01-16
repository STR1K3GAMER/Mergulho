import React, { useEffect } from 'react';

const MergulhoNoturno = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="section-padding container">
            <h1 className="gradient-text" style={{ fontSize: '3.5rem', marginBottom: '20px' }}>Mergulho Noturno</h1>

            <div className="glass" style={{ padding: '40px', marginBottom: '40px', borderRadius: '30px' }}>
                <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text-light)', marginBottom: '30px' }}>
                    Descubra o oceano sob uma nova luz e viva uma experiência que vai muito além do comum. Quando o sol se põe, o mar revela um espetáculo único, onde a vida marinha ganha novos movimentos, cores e comportamentos que só podem ser vistos à noite.
                </p>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)', marginBottom: '20px' }}>
                    O mergulho noturno é uma experiência envolvente, emocionante e inesquecível, perfeita para quem busca algo diferente e marcante. Com o auxílio de lanternas subaquáticas, cada detalhe do fundo do mar se transforma em uma verdadeira descoberta, criando momentos de conexão profunda com o oceano.
                </p>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>
                    Guiado por instrutores certificados e seguindo rigorosos padrões de segurança, este mergulho é planejado para oferecer conforto, confiança e máximo aproveitamento da experiência.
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
                        🌙 Mergulho Noturno – Iniciante
                    </h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                        Ideal para mergulhadores certificados que estão realizando seu primeiro mergulho noturno. Essa experiência é cuidadosamente conduzida, com briefing completo, ambiente controlado e acompanhamento próximo dos instrutores.
                    </p>
                    <h4 style={{ color: 'var(--teal)', marginBottom: '15px' }}>O que esperar:</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {['Mergulho tranquilo e seguro', 'Introdução ao uso de lanternas subaquáticas', 'Observação de criaturas noturnas de forma leve e acessível', 'Sensação única de descoberta e encantamento'].map((item, i) => (
                            <li key={i} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span style={{ color: 'var(--teal)' }}>•</span> {item}
                            </li>
                        ))}
                    </ul>
                    <p style={{ marginTop: '20px', fontStyle: 'italic', color: 'var(--text-light)' }}>
                        Uma excelente oportunidade para dar o primeiro passo no mergulho noturno e viver o oceano de uma forma totalmente nova.
                    </p>
                </div>

                {/* Avançado */}
                <div className="glass" style={{ padding: '30px', borderRadius: '25px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '5px',
                        background: 'linear-gradient(90deg, var(--blue), var(--purple))'
                    }}></div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        🌙 Mergulho Noturno – Avançado
                    </h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                        Voltado para mergulhadores mais experientes que buscam uma experiência intensa e exploratória. Esse mergulho permite maior interação com o ambiente noturno, explorando áreas mais profundas e observando comportamentos marinhos raros.
                    </p>
                    <h4 style={{ color: 'var(--blue)', marginBottom: '15px' }}>O que esperar:</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {['Exploração mais completa do ambiente subaquático', 'Observação de vida marinha noturna em plena atividade', 'Experiência imersiva, técnica e emocionante', 'Maior autonomia, sempre com suporte profissional'].map((item, i) => (
                            <li key={i} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span style={{ color: 'var(--blue)' }}>•</span> {item}
                            </li>
                        ))}
                    </ul>
                    <p style={{ marginTop: '20px', fontStyle: 'italic', color: 'var(--text-light)' }}>
                        Uma experiência marcante para quem deseja elevar o nível do mergulho e viver o oceano noturno em sua forma mais impressionante.
                    </p>
                </div>
            </div>

            <div className="glass" style={{ padding: '40px', borderRadius: '30px', textAlign: 'center' }}>
                <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '30px' }}>✨ Por que escolher o Mergulho Noturno?</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
                    {[
                        'Experiência única e memorável',
                        'Contato com a vida marinha noturna',
                        'Instrutores experientes e segurança total',
                        'Emoção, aventura e conexão com o oceano'
                    ].map((item, i) => (
                        <div key={i} style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '15px' }}>
                            {item}
                        </div>
                    ))}
                </div>
                <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>
                    Viva o oceano sob uma nova luz. Agende seu mergulho noturno e transforme sua experiência subaquática.
                </p>
                <a href="https://wa.me/5582991040856" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '15px 40px' }}>
                    Agendar Agora
                </a>
            </div>
        </div>
    );
};

export default MergulhoNoturno;
