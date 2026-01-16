import React, { useEffect } from 'react';

const Naufragios = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="naufragios-page">
            <section className="hero flex-center" style={{ height: '60vh', background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://img.redbull.com/images/c_fill,g_auto,w_1200,h_600/f_auto,q_auto/redbullcom/2014/07/24/1331666440327_2/naufr%C3%A1gio-de-kittiwake.jpg") center/cover no-repeat' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 style={{ fontSize: '3.5rem' }} className="gradient-text">Mergulho em Naufrágios</h1>
                    <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '20px auto', fontWeight: '300' }}>
                        Uma viagem no tempo através da história submersa
                    </p>
                </div>
            </section>

            <section className="section-padding container">
                <div style={{ maxWidth: '900px', margin: '0 auto', fontSize: '1.1rem', lineHeight: '1.8' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '30px', color: 'var(--cyan)' }}>A História do Mergulho em Naufrágios</h2>

                    <p style={{ marginBottom: '20px' }}>
                        O mergulho em naufrágios é uma das modalidades mais fascinantes do mergulho recreativo e técnico. Explorar embarcações que repousam no fundo do mar é como viajar no tempo, unindo aventura, história e preservação marinha. Ao longo dos anos, essa prática evoluiu de simples explorações curiosas para uma atividade segura, regulamentada e amplamente praticada no mundo todo.
                    </p>

                    <h3 style={{ fontSize: '1.8rem', marginTop: '40px', marginBottom: '20px', color: 'var(--cyan)' }}>Início: curiosidade e exploração</h3>
                    <p style={{ marginBottom: '20px' }}>
                        Desde os primórdios da navegação, embarcações afundam por acidentes, batalhas ou condições naturais. Durante séculos, esses naufrágios permaneceram inacessíveis, despertando apenas a curiosidade de pescadores e exploradores.
                    </p>
                    <p style={{ marginBottom: '20px' }}>
                        Com o surgimento dos primeiros equipamentos de mergulho no início do século XX, especialmente com o desenvolvimento do regulador autônomo na década de 1940, tornou-se possível explorar o fundo do mar de forma mais segura e prolongada. As primeiras explorações de naufrágios eram feitas com equipamentos rudimentares e sem técnicas definidas.
                    </p>

                    <h3 style={{ fontSize: '1.8rem', marginTop: '40px', marginBottom: '20px', color: 'var(--cyan)' }}>Anos 1950–1970: o nascimento do mergulho recreativo</h3>
                    <p style={{ marginBottom: '20px' }}>
                        Com a popularização do mergulho autônomo, surgiram os primeiros mergulhadores recreativos interessados em explorar naufrágios próximos à costa. Nessa fase, o foco era a descoberta e a aventura, muitas vezes sem planejamento adequado ou treinamento específico.
                    </p>
                    <p style={{ marginBottom: '20px' }}>
                        A ausência de padrões de segurança tornava essas explorações arriscadas, mas elas foram fundamentais para despertar o interesse global pelos naufrágios submersos.
                    </p>

                    <h3 style={{ fontSize: '1.8rem', marginTop: '40px', marginBottom: '20px', color: 'var(--cyan)' }}>Anos 1980–1990: evolução técnica e segurança</h3>
                    <p style={{ marginBottom: '20px' }}>
                        A partir da década de 1980, o mergulho em naufrágios começou a se tornar mais técnico e estruturado. Surgiram cursos específicos, técnicas de penetração segura, uso de carretilhas, lanternas e planejamento detalhado de mergulho.
                    </p>
                    <p style={{ marginBottom: '20px' }}>
                        Nesse período, as certificadoras internacionais passaram a estabelecer normas claras, transformando o mergulho em naufrágios em uma atividade mais segura e acessível para mergulhadores treinados.
                    </p>

                    <h3 style={{ fontSize: '1.8rem', marginTop: '40px', marginBottom: '20px', color: 'var(--cyan)' }}>Naufrágios como recifes artificiais</h3>
                    <p style={{ marginBottom: '20px' }}>
                        Com o passar do tempo, percebeu-se que muitos naufrágios se transformavam em verdadeiros recifes artificiais, abrigando grande diversidade de vida marinha. Essa descoberta reforçou a importância da preservação desses locais, não apenas como patrimônio histórico, mas também como ecossistemas vivos.
                    </p>
                    <p style={{ marginBottom: '20px' }}>
                        Alguns países passaram a afundar embarcações de forma controlada, criando pontos de mergulho planejados e sustentáveis.
                    </p>

                    <h3 style={{ fontSize: '1.8rem', marginTop: '40px', marginBottom: '20px', color: 'var(--cyan)' }}>Era moderna: tecnologia e preservação</h3>
                    <p style={{ marginBottom: '20px' }}>
                        Atualmente, o mergulho em naufrágios combina tecnologia avançada e consciência ambiental. Computadores de mergulho, misturas gasosas, rebreathers e técnicas avançadas permitem explorações mais profundas e seguras.
                    </p>
                    <p style={{ marginBottom: '20px' }}>
                        Ao mesmo tempo, há um forte foco na preservação histórica e ambiental. Os naufrágios são tratados como sítios arqueológicos subaquáticos, onde a regra principal é observar sem tocar.
                    </p>

                    <h3 style={{ fontSize: '1.8rem', marginTop: '40px', marginBottom: '20px', color: 'var(--cyan)' }}>O futuro do mergulho em naufrágios</h3>
                    <p style={{ marginBottom: '20px' }}>
                        O futuro do mergulho em naufrágios está ligado à educação, à tecnologia e à sustentabilidade. O treinamento adequado, o respeito aos limites do mergulhador e a preservação dos naufrágios garantem que essas verdadeiras cápsulas do tempo continuem sendo exploradas de forma responsável pelas próximas gerações.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default Naufragios;
