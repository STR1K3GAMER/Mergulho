import React from 'react';

const Footer = () => {
    return (
        <footer className="glass" style={{ marginTop: 'auto', padding: '50px 0', borderTop: '1px solid var(--glass-border)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px' }}>
                    <div>
                        <h3 className="gradient-text" style={{ fontSize: '1.5rem', marginBottom: '20px' }}>ECO DIVE</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            Sua porta de entrada para o mundo subaquático. Experiência, segurança e respeito à natureza.
                        </p>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '20px' }}>Links Rápidos</h4>
                        <ul style={{ listStyle: 'none', fontSize: '0.9rem' }}>
                            <li style={{ marginBottom: '10px' }}><a href="#" style={{ color: 'var(--text-muted)' }}>Mergulhos</a></li>
                            <li style={{ marginBottom: '10px' }}><a href="#" style={{ color: 'var(--text-muted)' }}>Cursos</a></li>
                            <li style={{ marginBottom: '10px' }}><a href="#" style={{ color: 'var(--text-muted)' }}>Blog</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '20px' }}>Contato</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            Email: contato@ecodive.com.br<br />
                            Tel: (11) 99999-9999<br />
                            Endereço: Av. Beira Mar, 1000 - Centro
                        </p>
                    </div>
                </div>
                <div style={{ textAlign: 'center', marginTop: '50px', paddingTop: '20px', borderTop: '1px solid var(--glass-border)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    © 2026 Eco Dive Operadora de Mergulho. Todos os direitos reservados.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
