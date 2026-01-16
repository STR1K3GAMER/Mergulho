import React from 'react';

const Sobre = () => {
    return (
        <div className="section-padding container">
            <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '30px' }}>Nossa História</h1>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', alignItems: 'center' }}>
                <div>
                    <p style={{ marginBottom: '20px' }}>
                        Fundada em 2010, a Eco Dive nasceu da paixão compartilhada pelo oceano e pelo desejo de proteger o ecossistema marinho.
                    </p>
                    <p style={{ marginBottom: '40px' }}>
                        Nossa missão é proporcionar experiências de mergulho inesquecíveis, mantendo os mais altos padrões de segurança e respeito ao meio ambiente.
                    </p>
                    <div className="glass" style={{ padding: '30px', borderRadius: '20px', marginTop: '40px' }}>
                        <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '30px', textAlign: 'center' }}>Nossas Embarcações</h2>
                        <p style={{ textAlign: 'center', marginBottom: '50px', color: 'var(--text-muted)' }}>
                            Conheça nossa frota projetada para diferentes estilos e necessidades.
                        </p>

                        {/* Estilo Luxo */}
                        <div style={{ marginBottom: '60px' }}>
                            <h3 style={{ fontSize: '2rem', color: 'var(--teal)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                🛥️ Estilo Luxo
                            </h3>
                            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-light)', marginBottom: '30px' }}>
                                Nossas embarcações foram projetadas para oferecer uma experiência de mergulho sofisticada, confortável e segura. Equipadas com tecnologia de ponta, oxigênio de emergência e ampla estrutura a bordo, proporcionam estabilidade, conforto e exclusividade em cada saída ao mar. Cada detalhe foi pensado para que você aproveite o mergulho com tranquilidade e alto padrão de atendimento.
                            </p>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                                <img src="https://cdn.shopify.com/s/files/1/2554/1812/files/dive_boat-1_1600x.jpg?v=1533665789" alt="Embarcação de Luxo 1" style={{ borderRadius: '15px', height: '200px', width: '100%', objectFit: 'cover' }} />
                                <img src="https://images.squarespace-cdn.com/content/v1/56ba3c9520c6479e7f77cfac/1463249987743-RCYXG5MET7WDTVFKXPWQ/DiveBoat%2BLR2000.jpg?format=2500w" alt="Embarcação de Luxo 2" style={{ borderRadius: '15px', height: '200px', width: '100%', objectFit: 'cover' }} />
                                <img src="https://littlecayman.com/wp-content/uploads/2024/05/PVP_2500-233.jpg" alt="Embarcação de Luxo 3" style={{ borderRadius: '15px', height: '200px', width: '100%', objectFit: 'cover' }} />
                            </div>
                            <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', listStyle: 'none', padding: 0 }}>
                                {['Embarcação moderna com design sofisticado', 'Espaço amplo e organizado', 'Barco estável e tecnológico', 'Conforto e segurança premium'].map((item, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)' }}><span style={{ color: 'var(--teal)' }}>✓</span> {item}</li>
                                ))}
                            </ul>
                        </div>

                        {/* Estilo Aventura */}
                        <div style={{ marginBottom: '60px' }}>
                            <h3 style={{ fontSize: '2rem', color: 'var(--blue)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                🌊 Estilo Aventura
                            </h3>
                            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-light)', marginBottom: '30px' }}>
                                Nossas embarcações são feitas para quem busca aventura, emoção e contato direto com o oceano. Totalmente equipadas para operações de mergulho, oferecem segurança, praticidade e fácil acesso à água. Com oxigênio de emergência, tecnologia de navegação e espaço ideal para equipamentos, nossos barcos são o ponto de partida para experiências subaquáticas inesquecíveis.
                            </p>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                                <img src="https://images.squarespace-cdn.com/content/v1/56ba3c9520c6479e7f77cfac/1463249987743-RCYXG5MET7WDTVFKXPWQ/DiveBoat%2BLR2000.jpg?format=2500w" alt="Embarcação Aventura 1" style={{ borderRadius: '15px', height: '200px', width: '100%', objectFit: 'cover' }} />
                                <img src="https://littlecayman.com/wp-content/uploads/2024/05/PVP_2500-233.jpg" alt="Embarcação Aventura 2" style={{ borderRadius: '15px', height: '200px', width: '100%', objectFit: 'cover' }} />
                                <img src="https://cdn.shopify.com/s/files/1/2554/1812/files/dive_boat-1_1600x.jpg?v=1533665789" alt="Embarcação Aventura 3" style={{ borderRadius: '15px', height: '200px', width: '100%', objectFit: 'cover' }} />
                            </div>
                            <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', listStyle: 'none', padding: 0 }}>
                                {['Preparada para grandes aventuras', 'Plataforma ideal para mergulho', 'Estrutura robusta e segura', 'Prontos para explorar'].map((item, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)' }}><span style={{ color: 'var(--blue)' }}>✓</span> {item}</li>
                                ))}
                            </ul>
                        </div>

                        {/* Estilo Família */}
                        <div>
                            <h3 style={{ fontSize: '2rem', color: 'var(--purple)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                👨‍👩‍👧‍👦 Estilo Família
                            </h3>
                            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-light)', marginBottom: '30px' }}>
                                Pensando no conforto e na segurança de toda a família, nossas embarcações oferecem um ambiente acolhedor e bem estruturado para todos os níveis de mergulhadores. Equipadas com oxigênio de emergência, áreas de descanso e fácil acesso ao mar, garantem tranquilidade para adultos, crianças e iniciantes aproveitarem o passeio com total segurança.
                            </p>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                                <img src="https://littlecayman.com/wp-content/uploads/2024/05/PVP_2500-233.jpg" alt="Embarcação Família 1" style={{ borderRadius: '15px', height: '200px', width: '100%', objectFit: 'cover' }} />
                                <img src="https://cdn.shopify.com/s/files/1/2554/1812/files/dive_boat-1_1600x.jpg?v=1533665789" alt="Embarcação Família 2" style={{ borderRadius: '15px', height: '200px', width: '100%', objectFit: 'cover' }} />
                                <img src="https://images.squarespace-cdn.com/content/v1/56ba3c9520c6479e7f77cfac/1463249987743-RCYXG5MET7WDTVFKXPWQ/DiveBoat%2BLR2000.jpg?format=2500w" alt="Embarcação Família 3" style={{ borderRadius: '15px', height: '200px', width: '100%', objectFit: 'cover' }} />
                            </div>
                            <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', listStyle: 'none', padding: 0 }}>
                                {['Confortável e segura para todos', 'Ambiente tranquilo para iniciantes', 'Espaço para relaxar', 'Segurança em cada saída'].map((item, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)' }}><span style={{ color: 'var(--purple)' }}>✓</span> {item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
                <div style={{ borderRadius: '30px', overflow: 'hidden', height: '400px' }}>
                    <img src="https://images.unsplash.com/photo-1582967788606-a171c1080cb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Barco de Mergulho" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
            </div>
        </div>
    );
};

export default Sobre;
