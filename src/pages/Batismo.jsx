import React from 'react';

const Batismo = ({ setPage }) => {
    return (
        <div className="batismo-page">
            {/* 1. Hero Section */}
            <section className="hero flex-center" style={{ height: '80vh', background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1544551763-77ef2d0ca02c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80") center/cover no-repeat' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '20px' }} className="gradient-text">Sua Primeira Experiência de Mergulho com Segurança e Emoção</h1>
                    <p style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto 30px', fontWeight: '300' }}>
                        Descubra a sensação de respirar debaixo d'água e explore um novo mundo com a supervisão dos melhores profissionais.
                    </p>
                    <button className="btn btn-primary" onClick={() => window.open('https://wa.me/5511999999999', '_blank')}>Agende seu Batismo de Mergulho</button>
                </div>
            </section>

            {/* 2. O que é o Batismo */}
            <section className="section-padding container">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>O que é o Batismo de Mergulho?</h2>
                        <p style={{ marginBottom: '20px', fontSize: '1.1rem' }}>
                            O batismo é um programa projetado especificamente para quem <strong>nunca mergulhou</strong> e quer experimentar a atividade sem precisar de um curso longo de certificação.
                        </p>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Você não precisa de experiência prévia ou saber nadar como um atleta. Toda a atividade é realizada em águas calmas e acompanhada 100% do tempo por um instrutor certificado que cuidará de toda a parte técnica para você apenas aproveitar a vista.
                        </p>
                    </div>
                    <div style={{ borderRadius: '30px', overflow: 'hidden' }}>
                        <img src="https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Instrutor e aluno" />
                    </div>
                </div>
            </section>

            {/* 3. Como funciona */}
            <section style={{ background: 'rgba(255,255,255,0.02)', padding: '100px 0' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '60px', fontSize: '2.5rem' }}>Como funciona a experiência</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px' }}>
                        {[
                            { step: "1", title: "Briefing", desc: "Instruções básicas de segurança e sinais de comunicação em terra." },
                            { step: "2", title: "Equipamento", desc: "Vestimos a roupa, máscara, nadadeiras e o cilindro de ar." },
                            { step: "3", title: "Adaptação", desc: "Primeiros minutos na superfície para se acostumar a respirar pelo regulador." },
                            { step: "4", title: "O Mergulho", desc: "Descida suave e acompanhada para explorar o recife por até 40 min." },
                            { step: "5", title: "Finalização", desc: "Retorno ao barco, lanche e entrega do certificado de experiência." }
                        ].map((item, i) => (
                            <div key={i} className="glass" style={{ padding: '30px', borderRadius: '20px', textAlign: 'center', position: 'relative' }}>
                                <div style={{ position: 'absolute', top: '-20px', left: '50%', transform: 'translateX(-50%)', background: 'var(--teal)', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>{item.step}</div>
                                <h3 style={{ marginTop: '10px', marginBottom: '15px' }}>{item.title}</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Para quem é indicado & 6. Duração/Profundidade */}
            <section className="section-padding container">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px' }}>
                    <div className="glass" style={{ padding: '40px', borderRadius: '30px' }}>
                        <h3 style={{ marginBottom: '20px', color: 'var(--cyan)' }}>Para quem é indicado</h3>
                        <ul style={{ listStyle: 'none' }}>
                            <li style={{ marginBottom: '12px' }}>✓ Iniciantes curiosos (Zero experiência)</li>
                            <li style={{ marginBottom: '12px' }}>✓ Idade mínima: 10 anos</li>
                            <li style={{ marginBottom: '12px' }}>✓ Estar em boas condições de saúde</li>
                            <li style={{ marginBottom: '12px' }}>✓ Quem busca uma aventura segura e inesquecível</li>
                        </ul>
                    </div>
                    <div className="glass" style={{ padding: '40px', borderRadius: '30px' }}>
                        <h3 style={{ marginBottom: '20px', color: 'var(--cyan)' }}>Detalhes Técnicos</h3>
                        <p style={{ marginBottom: '10px' }}><strong>Duração total:</strong> Aprox. 3 horas (incluindo navegação e briefing)</p>
                        <p style={{ marginBottom: '10px' }}><strong>Tempo de fundo:</strong> 30 a 40 minutos sob a água</p>
                        <p style={{ marginBottom: '10px' }}><strong>Profundidade máx:</strong> 8 a 10 metros</p>
                        <p style={{ marginBottom: '10px' }}><strong>Local:</strong> Recifes costeiros de águas cristalinas</p>
                    </div>
                </div>
            </section>

            {/* 5. O que está incluso */}
            <section style={{ textAlign: 'center', padding: '100px 0', borderTop: '1px solid var(--glass-border)' }}>
                <div className="container">
                    <h2 style={{ marginBottom: '50px' }}>O que está incluso no pacote</h2>
                    <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '40px' }}>
                        {["Equipamento Completo", "Instrutor Privativo", "Lanche e Água no Barco", "Fotos e Vídeos Sub", "Certificado de Participação"].map((item, i) => (
                            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(148, 210, 189, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '15px', color: 'var(--cyan)' }}>✓</div>
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. Viva esta emoção (Seção de Imagens Impactantes) */}
            <section className="section-padding container">
                <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '20px' }}>Viva esta emoção</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>A segurança do acompanhamento profissional com a magia do mundo subaquático.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '30px' }}>
                    <div style={{ position: 'relative', borderRadius: '40px', overflow: 'hidden', height: '600px', boxShadow: '0 25px 50px rgba(0,0,0,0.5)' }}>
                        <img
                            src="https://images.unsplash.com/photo-1540351071155-e5d9e8c7cc75?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            alt="Primeiro mergulho com instrutor"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <div style={{ position: 'absolute', bottom: '0', left: '0', width: '100%', padding: '40px', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))' }}>
                            <h3 style={{ fontSize: '1.8rem', color: 'white' }}>Segurança Total</h3>
                            <p style={{ color: 'rgba(255,255,255,0.8)' }}>O instrutor guia cada movimento seu, garantindo tranquilidade.</p>
                        </div>
                    </div>
                    <div style={{ position: 'relative', borderRadius: '40px', overflow: 'hidden', height: '600px', boxShadow: '0 25px 50px rgba(0,0,0,0.5)' }}>
                        <img
                            src="https://images.unsplash.com/photo-1544551763-8dd44758c2dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                            alt="Alegria sob a água"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <div style={{ position: 'absolute', bottom: '0', left: '0', width: '100%', padding: '40px', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))' }}>
                            <h3 style={{ fontSize: '1.8rem', color: 'white' }}>Encantamento Puro</h3>
                            <p style={{ color: 'rgba(255,255,255,0.8)' }}>A expressão de quem descobre um novo universo pela primeira vez.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 8. CTA Final */}
            <section className="section-padding" style={{ background: 'linear-gradient(to top, var(--deep-ocean), transparent)' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.8rem', marginBottom: '20px' }}>Pronto para o azul?</h2>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '40px' }}>Não deixe para amanhã a experiência que mudará sua forma de ver o mundo.</p>
                    <button className="btn btn-primary" onClick={() => window.open('https://wa.me/5511999999999', '_blank')}>Reservar Meu Batismo Agora</button>
                </div>
            </section>
        </div>
    );
};

export default Batismo;
