import React from 'react';

const Hospedagem = () => {
    return (
        <div className="section-padding container">
            <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '30px' }}>Hospedagem</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px' }}>
                <div>
                    <img src="https://encantosdesantacatarina.com.br/wp-content/uploads/2021/03/Palace-praia-hotel-731x481.png" alt="Resort" style={{ borderRadius: '30px', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h2 style={{ marginBottom: '20px' }}>Conforto e Proximidade</h2>
                    <p style={{ marginBottom: '20px' }}>
                        Temos parcerias exclusivas com as melhores pousadas e hotéis da região, garantindo que você esteja a poucos passos do centro de mergulho.
                    </p>
                    <ul style={{ listStyle: 'none', marginBottom: '30px' }}>
                        <li style={{ marginBottom: '10px' }}>✓ Piscinas para treinamento</li>
                        <li style={{ marginBottom: '10px' }}>✓ Área para lavagem de equipamentos</li>
                        <li style={{ marginBottom: '10px' }}>✓ Café da manhã incluso</li>
                        <li style={{ marginBottom: '10px' }}>✓ Traslado para o barco</li>
                    </ul>
                    <button className="btn btn-primary">Ver Opções Disponíveis</button>
                </div>
            </div>

            <div style={{ marginTop: '80px' }}>
                <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '40px', textAlign: 'center' }}>Nossas Recomendações</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                    {/* Eco Dive Resort */}
                    <div className="glass" style={{ borderRadius: '25px', overflow: 'hidden', padding: '0' }}>
                        <div style={{ height: '200px' }}>
                            <img src="https://www.greenpearls.com/wp-content/uploads/2017/02/MER.Jürgen.Freund.11-1024x683.jpg" alt="Eco Dive Resort" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ padding: '25px' }}>
                            <h3 style={{ marginBottom: '10px', color: 'var(--teal)' }}>Eco Dive Resort</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '15px', fontSize: '0.9rem' }}>
                                A opção definitiva para quem busca luxo e conveniência. Localizado de frente para o mar, com deck exclusivo de saída para os barcos.
                            </p>
                            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '20px', fontSize: '0.85rem', color: 'var(--text-light)' }}>
                                <li style={{ marginBottom: '5px' }}>• Piscina com vista infinita</li>
                                <li style={{ marginBottom: '5px' }}>• Spa e Centro de Massagem</li>
                                <li style={{ marginBottom: '5px' }}>• Restaurante Gastronômico</li>
                            </ul>
                            <button className="btn btn-outline" style={{ width: '100%' }}>Ver Detalhes</button>
                        </div>
                    </div>

                    {/* Pousada do Golfinho */}
                    <div className="glass" style={{ borderRadius: '25px', overflow: 'hidden', padding: '0' }}>
                        <div style={{ height: '200px' }}>
                            <img src="https://guiaviajarmelhor.com.br/wp-content/uploads/2023/05/pousdas-em-buzios-9.jpg" alt="Pousada do Golfinho" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ padding: '25px' }}>
                            <h3 style={{ marginBottom: '10px', color: 'var(--blue)' }}>Pousada do Golfinho</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '15px', fontSize: '0.9rem' }}>
                                O equilíbrio perfeito entre conforto e custo-benefício. Ambiente familiar, aconchegante e a apenas 5 minutos de caminhada da operadora.
                            </p>
                            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '20px', fontSize: '0.85rem', color: 'var(--text-light)' }}>
                                <li style={{ marginBottom: '5px' }}>• Café da manhã tropical</li>
                                <li style={{ marginBottom: '5px' }}>• Apartamentos com varanda</li>
                                <li style={{ marginBottom: '5px' }}>• Área de convivência</li>
                            </ul>
                            <button className="btn btn-outline" style={{ width: '100%' }}>Ver Detalhes</button>
                        </div>
                    </div>

                    {/* Hostel Mergulhador */}
                    <div className="glass" style={{ borderRadius: '25px', overflow: 'hidden', padding: '0' }}>
                        <div style={{ height: '200px' }}>
                            <img src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Hostel Mergulhador" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ padding: '25px' }}>
                            <h3 style={{ marginBottom: '10px', color: 'var(--purple)' }}>Hostel Mergulhador</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '15px', fontSize: '0.9rem' }}>
                                Ideal para grupos e mochileiros. Uma atmosfera vibrante para conhecer outros mergulhadores e compartilhar histórias do mar.
                            </p>
                            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '20px', fontSize: '0.85rem', color: 'var(--text-light)' }}>
                                <li style={{ marginBottom: '5px' }}>• Quartos compartilhados e privativos</li>
                                <li style={{ marginBottom: '5px' }}>• Cozinha comunitária</li>
                                <li style={{ marginBottom: '5px' }}>• Área de Churrasco</li>
                            </ul>
                            <button className="btn btn-outline" style={{ width: '100%' }}>Ver Detalhes</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hospedagem;
