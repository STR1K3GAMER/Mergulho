import React from 'react';

const Mergulhos = ({ setPage }) => {
    const diveTypes = [
        {
            id: "batismo",
            name: "Batismo de Mergulho",
            desc: "Sua primeira vez respirando sob a água. Uma experiência mágica e segura acompanhada por instrutores.",
            img: "https://images.unsplash.com/photo-1544551763-8dd44758c2dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            level: "Iniciante"
        },
        {
            id: "naufragio",
            name: "Mergulho em Naufrágios",
            desc: "Explore a história submersa em navios antigos que hoje servem de santuário para a vida marinha.",
            img: "https://img.redbull.com/images/c_fill,g_auto,w_1200,h_600/f_auto,q_auto/redbullcom/2014/07/24/1331666440327_2/naufr%C3%A1gio-de-kittiwake.jpg",
            level: "Avançado"
        },
        {
            name: "Mergulho Noturno",
            desc: "Descubra o oceano sob uma nova luz. Veja criaturas que só aparecem quando o sol se põe.",
            img: "https://letsdive.com.br/wp-content/uploads/2020/08/especializacao-mergulho-noturno.jpg",
            level: "Avançado/Especialidade"
        },
        {
            name: "Mergulho Profundo",
            desc: "Desça além dos 30 metros e explore o azul profundo e silencioso com total controle.",
            img: "https://deepseabonaire.com/wp-content/uploads/2018/03/carcenot-alexjean.jpg",
            level: "Avançado"
        },
        {
            name: "Mergulho em Recifes",
            desc: "Cores vibrantes e biodiversidade extrema em jardins de corais repletos de vida marinha local.",
            img: "https://images.unsplash.com/photo-1546500840-ae38253aba9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            level: "Todos os níveis"
        }
    ];

    return (
        <div className="section-padding container">
            <h1 className="gradient-text" style={{ fontSize: '3.5rem', marginBottom: '10px' }}>Nossos Mergulhos</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '50px' }}>Explore o extraordinário com quem entende do assunto.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
                {diveTypes.map((dive, index) => (
                    <div key={index} className="glass" style={{ borderRadius: '25px', overflow: 'hidden' }}>
                        <div style={{ height: '240px' }}>
                            <img src={dive.img} alt={dive.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ padding: '30px' }}>
                            <div style={{ color: 'var(--teal)', fontWeight: '600', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '10px' }}>
                                {dive.level}
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>{dive.name}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '20px' }}>{dive.desc}</p>
                            <button
                                className="btn btn-outline"
                                style={{ padding: '8px 20px', fontSize: '0.8rem' }}
                                onClick={() => {
                                    if (dive.id === "batismo") setPage('batismo');
                                    else if (dive.id === "naufragio") setPage('mergulho-naufragio');
                                    else if (dive.name === "Mergulho Noturno") setPage('mergulho-noturno');
                                    else if (dive.name === "Mergulho Profundo") setPage('mergulho-profundo');
                                    else if (dive.name === "Mergulho em Recifes") setPage('mergulho-recifes');
                                }}
                            >
                                {dive.id === "batismo" ? "Ver Página do Batismo" : dive.id === "naufragio" ? "Ver História" : dive.name === "Mergulho Noturno" ? "Ver Detalhes" : dive.name === "Mergulho Profundo" ? "Ver Detalhes" : dive.name === "Mergulho em Recifes" ? "Ver Detalhes" : "Ver Mais"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Mergulhos;
