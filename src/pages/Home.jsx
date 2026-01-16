import React from 'react';

const Home = ({ setPage }) => {
    return (
        <div className="home-page">
            <section className="hero flex-center" style={{ height: '90vh', background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80") center/cover no-repeat', position: 'relative' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 style={{ fontSize: '4rem', marginBottom: '20px' }} className="gradient-text">MERGULHE NO DESCONHECIDO</h1>
                    <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 30px', fontWeight: '300' }}>
                        Descubra a beleza oculta dos oceanos com a operadora de mergulho mais segura e profissional da região.
                    </p>
                    <div className="flex-center" style={{ gap: '20px' }}>
                        <button className="btn btn-primary" onClick={() => setPage('batismo')}>Começar Agora</button>
                        <button className="btn btn-outline" onClick={() => setPage('mergulhos')}>Ver Mergulhos</button>
                    </div>
                </div>
            </section>

            {/* 1. Integração com a Home: Destaque Batismo */}
            <section style={{ background: 'var(--mid-night)', padding: '100px 0', borderBottom: '1px solid var(--glass-border)' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '60px', alignItems: 'center' }}>
                    <div style={{ borderRadius: '40px', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)' }}>
                        <img src="https://www.civitatis.com/f/maldivas/maafushi/galeria/big/buceo-pez-payaso.jpg" alt="Batismo de Mergulho" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div>
                        <div style={{ color: 'var(--cyan)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '15px', fontSize: '0.9rem' }}>Experimente o Novo</div>
                        <h2 style={{ fontSize: '3rem', marginBottom: '25px', lineHeight: '1.2' }}>Seu Primeiro Mergulho Começa Aqui</h2>
                        <p style={{ fontSize: '1.15rem', marginBottom: '35px', color: 'var(--text-muted)', lineHeight: '1.8' }}>
                            O <strong>Batismo de Mergulho</strong> é ideal para quem nunca teve contato com o cilindro. Sem necessidade de certificação, você explorará o fundo do mar com um instrutor particular ao seu lado.
                        </p>
                        <button className="btn btn-primary" onClick={() => setPage('batismo')}>Saiba Mais sobre o Batismo</button>
                    </div>
                </div>
            </section>

            <section className="section-padding container">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '2.5rem' }}>Nossos Serviços</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Experiências completas para todos os níveis</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                    <div className="glass" style={{ padding: '30px', borderRadius: '20px' }}>
                        <img src="https://img.freepik.com/fotos-gratis/retrato-subaquatico-de-um-mergulhador-explorando-o-mundo-marinho_23-2151456212.jpg?semt=ais_hybrid&w=740&q=80" alt="Mergulhos de Lazer" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px', marginBottom: '20px' }} />
                        <h3>Mergulhos de Lazer</h3>
                        <p style={{ color: 'var(--text-muted)', margin: '15px 0' }}>Pontos incríveis, naufrágios históricos e recifes vibrantes para mergulhadores certificados.</p>
                        <a href="#mergulhos" onClick={(e) => { e.preventDefault(); setPage('mergulhos'); }} className="gradient-text" style={{ fontWeight: '600' }}>Saber mais →</a>
                    </div>
                    <div className="glass" style={{ padding: '30px', borderRadius: '20px' }}>
                        <img src="https://static.wixstatic.com/media/a38961_d9377f3c743d43d0bdb71cdb0350014d~mv2.jpg/v1/fill/w_560,h_500,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/a38961_d9377f3c743d43d0bdb71cdb0350014d~mv2.jpg" alt="Cursos PADI" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px', marginBottom: '20px' }} />
                        <h3>Cursos PADI</h3>
                        <p style={{ color: 'var(--text-muted)', margin: '15px 0' }}>Do iniciante ao profissional, aprenda com os melhores instrutores da região.</p>
                        <a href="#cursos" onClick={(e) => { e.preventDefault(); setPage('cursos'); }} className="gradient-text" style={{ fontWeight: '600' }}>Saber mais →</a>
                    </div>
                    <div className="glass" style={{ padding: '30px', borderRadius: '20px' }}>
                        <img src="https://www.tangol.com/Fotos/Tours/buceo-bautismo-en-buzios_6502_202202011107560.Mobile.JPG" alt="Batismo de Mergulho" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px', marginBottom: '20px' }} />
                        <h3>Batismo de Mergulho</h3>
                        <p style={{ color: 'var(--text-muted)', margin: '15px 0' }}>Sua primeira experiência subaquática com total segurança e acompanhamento.</p>
                        <a href="#batismo" onClick={(e) => { e.preventDefault(); setPage('batismo'); }} className="gradient-text" style={{ fontWeight: '600' }}>Ver Página do Batismo →</a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
