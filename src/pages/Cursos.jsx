import React from 'react';

const Cursos = () => {
    const cursos = [
        {
            name: "Open Water Diver",
            desc: "O curso de mergulho mais popular do mundo. Sua certificação internacional para mergulhar até 18 metros.",
            reqs: "10 anos+, saber nadar, boa saúde.",
            structure: "Teoria online + Piscina + 4 mergulhos no mar."
        },
        {
            name: "Advanced Open Water",
            desc: "Aprimore suas habilidades e ganhe confiança experimentando diferentes especialidades.",
            reqs: "Certificação Open Water.",
            structure: "5 mergulhos de aventura (Navegação, Profundo e +3)."
        },
        {
            name: "Rescue Diver",
            desc: "Aprenda a prevenir e gerenciar problemas e se tornar um mergulhador mais consciente.",
            reqs: "EFR (Primeiros Socorros) e certificação Advanced.",
            structure: "Simulações de resgate e teoria de gerenciamento de estresse."
        },
        {
            name: "Divemaster",
            desc: "O primeiro degrau na carreira profissional. Lidere mergulhos e ajude instrutores.",
            reqs: "Rescue Diver + 40 mergulhos registrados.",
            structure: "Treinamentos práticos, liderança e mapeamento de pontos."
        },
        {
            name: "Enriched Air (Nitrox)",
            desc: "Aumente seu tempo de fundo e diminua os intervalos de superfície com ar enriquecido.",
            reqs: "Certificação Open Water.",
            structure: "Teoria de análise de gás e planejamento de mergulho."
        }
    ];

    return (
        <div className="section-padding container">
            <h1 className="gradient-text" style={{ fontSize: '3.5rem', marginBottom: '10px' }}>Cursos de Mergulho</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '50px' }}>Aprenda com o padrão internacional de ensino.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' }}>
                {cursos.map((curso, index) => (
                    <div key={index} className="glass" style={{ padding: '40px', borderRadius: '30px', position: 'relative' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ fontSize: '1.8rem', color: 'var(--cyan)' }}>{curso.name}</h3>
                        </div>
                        <p style={{ marginBottom: '25px', lineHeight: '1.8' }}>{curso.desc}</p>

                        <div style={{ padding: '20px', background: 'rgba(255,255,255,0.03)', borderRadius: '15px', fontSize: '0.9rem' }}>
                            <p><strong>Pré-requisitos:</strong> <span style={{ color: 'var(--text-muted)' }}>{curso.reqs}</span></p>
                            <p style={{ marginTop: '10px' }}><strong>Estrutura:</strong> <span style={{ color: 'var(--text-muted)' }}>{curso.structure}</span></p>
                        </div>

                        <button className="btn btn-primary" style={{ marginTop: '30px', width: '100%', justifyContent: 'center' }}>Inscrever-se</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Cursos;
