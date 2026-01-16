import React from 'react';

const ApoioCientifico = () => {
    return (
        <div className="section-padding container">
            <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '20px' }}>Apoio Científico</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '50px', color: 'var(--text-muted)' }}>Compromisso real com a preservação marinha.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginBottom: '60px' }}>
                <div className="glass" style={{ padding: '40px', borderRadius: '30px' }}>
                    <img src="https://environment.fiu.edu/aquarius/missions-research/_assets/water-monitoring-aquarius.jpeg" alt="Monitoramento" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '20px', marginBottom: '20px' }} />
                    <h3 style={{ borderBottom: '2px solid var(--teal)', paddingBottom: '10px', marginBottom: '20px' }}>Monitoramento</h3>
                    <p>Apoiamos universidades e institutos de pesquisa no monitoramento da saúde dos recifes de coral locais.</p>
                </div>
                <div className="glass" style={{ padding: '40px', borderRadius: '30px' }}>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/29/Underwater_photograph_of_a_recreational_scuba_diver_in_Playa_del_Carmen_2006.jpg" alt="Logística" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '20px', marginBottom: '20px' }} />
                    <h3 style={{ borderBottom: '2px solid var(--teal)', paddingBottom: '10px', marginBottom: '20px' }}>Logística</h3>
                    <p>Oferecemos suporte logístico e embarcações para expedições científicas e coleta de dados subaquáticos.</p>
                </div>
                <div className="glass" style={{ padding: '40px', borderRadius: '30px' }}>
                    <img src="https://www.blackturtledive.com/wp-content/uploads/2023/05/blackturtledive.com-conservation-diver-invertebrate-survey-on-koh-tao-thailand-jpg.webp" alt="Educação" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '20px', marginBottom: '20px' }} />
                    <h3 style={{ borderBottom: '2px solid var(--teal)', paddingBottom: '10px', marginBottom: '20px' }}>Educação</h3>
                    <p>Promovemos palestras e workshops sobre biologia marinha para conscientizar nossos mergulhadores.</p>
                </div>
            </div>

            <div className="glass" style={{ padding: '50px', borderRadius: '40px', textAlign: 'center' }}>
                <h2 style={{ marginBottom: '20px' }}>Seja um Mergulhador Consciente</h2>
                <p style={{ maxWidth: '700px', margin: '0 auto 30px' }}>
                    Cada mergulho é uma oportunidade de observar, mas também de proteger. Seguimos rigorosamente as normas de "não toque, não leve" em todas as nossas operações.
                </p>
                <button className="btn btn-outline">Nossas Iniciativas Ambientais</button>
            </div>
        </div>
    );
};

export default ApoioCientifico;
