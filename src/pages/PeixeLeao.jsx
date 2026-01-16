import React from 'react';

const PeixeLeao = () => {
    return (
        <div className="section-padding container">
            <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
                <div>
                    <h1 className="gradient-text" style={{ fontSize: '3.5rem', marginBottom: '25px' }}>O Desafio do Peixe-Leão</h1>
                    <p style={{ marginBottom: '20px', fontSize: '1.1rem' }}>
                        O peixe-leão (Pterois volitans) é uma espécie invasora que ameaça a biodiversidade dos nossos recifes.
                    </p>
                    <p style={{ marginBottom: '30px' }}>
                        Sem predadores naturais em nossa costa, eles se reproduzem rapidamente e consomem peixes nativos, desequilibrando todo o ecossistema marinho.
                    </p>
                    <div className="glass" style={{ padding: '25px', borderRadius: '20px', borderLeft: '5px solid var(--danger)' }}>
                        <h4 style={{ color: 'var(--danger)', marginBottom: '10px' }}>Ações de Controle</h4>
                        <p style={{ fontSize: '0.9rem' }}>
                            Nossa operadora realiza expedições regulares de avistamento e manejo autorizado, seguindo as diretrizes dos órgãos ambientais.
                        </p>
                    </div>
                </div>
                <div style={{ position: 'relative' }}>
                    <img src="https://images.unsplash.com/photo-1564498199868-dd64aeeb69d7?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Peixe Leão" style={{ borderRadius: '40px', width: '100%' }} />
                    <div className="glass" style={{ position: 'absolute', bottom: '-20px', right: '-20px', padding: '20px', borderRadius: '15px' }}>
                        <strong>Avistou um?</strong><br />
                        <span style={{ fontSize: '0.8rem' }}>Marque a posição e nos avise!</span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PeixeLeao;
