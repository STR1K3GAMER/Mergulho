import React from 'react';

const PontosMergulho = () => {
    return (
        <div className="section-padding container">
            <section style={{ maxWidth: '800px', margin: '0 auto' }}>
                <img
                    src="https://images.unsplash.com/photo-1583212292454-1fe6229603b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Melhores pontos de mergulho para o verão"
                    style={{ width: '100%', borderRadius: '25px', marginBottom: '40px', maxHeight: '500px', objectFit: 'cover' }}
                />

                <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '30px', lineHeight: '1.2' }}>
                    Melhores Pontos de Mergulho para o Verão
                </h1>

                <div className="glass" style={{ padding: '40px', borderRadius: '25px' }}>
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '25px' }}>
                        O verão é uma das melhores épocas para praticar mergulho, graças às águas mais quentes, maior visibilidade e condições ideais para explorar o mundo subaquático. Seja para iniciantes ou mergulhadores experientes, escolher o ponto certo faz toda a diferença para aproveitar ao máximo a experiência.
                    </p>

                    <h2 style={{ color: 'var(--teal)', fontSize: '1.8rem', marginTop: '40px', marginBottom: '20px' }}>Por que o verão é ideal para mergulhar?</h2>
                    <p style={{ marginBottom: '20px' }}>
                        Durante o verão, a temperatura da água é mais agradável, reduzindo a necessidade de roupas térmicas mais espessas. Além disso, o mar costuma apresentar melhor visibilidade, permitindo observar com mais clareza a vida marinha, recifes, naufrágios e formações naturais.
                    </p>
                    <p style={{ marginBottom: '25px' }}>
                        Outro fator positivo é a maior incidência de vida marinha ativa, tornando os mergulhos ainda mais interessantes.
                    </p>

                    <h2 style={{ color: 'var(--teal)', fontSize: '1.8rem', marginTop: '40px', marginBottom: '20px' }}>Pontos de mergulho em águas calmas</h2>
                    <p style={{ marginBottom: '20px' }}>
                        Locais com águas calmas e pouca correnteza são ideais para iniciantes e para quem busca mergulhos tranquilos no verão. Enseadas protegidas, ilhas próximas à costa e áreas com fundo arenoso oferecem segurança e facilidade de acesso.
                    </p>
                    <p style={{ marginBottom: '25px' }}>
                        Esses pontos costumam ser excelentes para batismo de mergulho e cursos básicos.
                    </p>

                    <h2 style={{ color: 'var(--teal)', fontSize: '1.8rem', marginTop: '40px', marginBottom: '20px' }}>Recifes e áreas de vida marinha abundante</h2>
                    <p style={{ marginBottom: '20px' }}>
                        Recifes de corais e formações rochosas são ótimos destinos no verão. A visibilidade elevada permite observar peixes coloridos, tartarugas, raias e outros animais marinhos com mais detalhes.
                    </p>
                    <p style={{ marginBottom: '25px' }}>
                        Esses locais também são ideais para fotografia subaquática, já que a luz natural é mais intensa nessa época do ano.
                    </p>

                    <h2 style={{ color: 'var(--teal)', fontSize: '1.8rem', marginTop: '40px', marginBottom: '20px' }}>Naufrágios</h2>
                    <p style={{ marginBottom: '20px' }}>
                        O verão também é uma ótima época para explorar naufrágios, especialmente em regiões onde o mar fica mais estável. Esses pontos oferecem uma experiência única, combinando história e biodiversidade, já que muitos naufrágios se transformam em recifes artificiais ao longo do tempo.
                    </p>
                    <p style={{ marginBottom: '25px' }}>
                        É importante que o mergulho em naufrágios seja feito respeitando o nível de certificação do mergulhador.
                    </p>

                    <h2 style={{ color: 'var(--teal)', fontSize: '1.8rem', marginTop: '40px', marginBottom: '20px' }}>Pontos de mergulho costeiros e ilhas</h2>
                    <p style={{ marginBottom: '20px' }}>
                        Ilhas e regiões costeiras costumam oferecer excelentes pontos de mergulho no verão. A proximidade com a costa facilita o acesso, e a diversidade de locais permite mergulhos rasos ou mais profundos, atendendo diferentes níveis de experiência.
                    </p>
                    <p style={{ marginBottom: '25px' }}>
                        Além disso, muitos desses locais contam com infraestrutura turística e operadoras de mergulho, garantindo segurança e suporte.
                    </p>

                    <h2 style={{ color: 'var(--teal)', fontSize: '1.8rem', marginTop: '40px', marginBottom: '20px' }}>Dicas para aproveitar melhor os mergulhos de verão</h2>
                    <ul style={{ listStyle: 'disc', paddingLeft: '20px', marginBottom: '25px' }}>
                        <li style={{ marginBottom: '10px' }}>Planeje os mergulhos para o período da manhã, quando o mar costuma estar mais calmo</li>
                        <li style={{ marginBottom: '10px' }}>Hidrate-se bem e proteja-se do sol</li>
                        <li style={{ marginBottom: '10px' }}>Respeite os limites de profundidade e tempo</li>
                        <li style={{ marginBottom: '10px' }}>Mergulhe sempre acompanhado e com orientação profissional</li>
                    </ul>
                </div>
            </section>
        </div>
    );
};

export default PontosMergulho;
