import React from 'react';

const Blog = ({ setPage }) => {
    const posts = [
        {
            title: "Melhores pontos de mergulho para o verão",
            date: "10 Jan, 2026",
            category: "Curiosidades",
            img: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            link: "pontos-mergulho"
        },
        {
            title: "Como escolher sua primeira máscara de mergulho",
            date: "05 Jan, 2026",
            category: "Equipamentos",
            img: "https://images.unsplash.com/photo-1603738526300-c0fedf7f900a?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            link: "mascara-mergulho"
        },
        {
            title: "A importância da flutuabilidade perfeita",
            date: "02 Jan, 2026",
            category: "Técnica",
            img: "https://images.unsplash.com/photo-1581771085083-2353cf475ff5?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            link: "flutuabilidade"
        }
    ];

    return (
        <div className="section-padding container">
            <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '40px' }}>Blog Eco Dive</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                {posts.map((post, index) => (
                    <article key={index} className="glass" style={{ borderRadius: '25px', overflow: 'hidden' }}>
                        <div style={{ height: '200px' }}>
                            <img src={post.img} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ padding: '25px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '0.8rem', color: 'var(--teal)' }}>
                                <span>{post.category}</span>
                                <span style={{ color: 'var(--text-muted)' }}>{post.date}</span>
                            </div>
                            <h3 style={{ fontSize: '1.3rem', marginBottom: '20px', lineHeight: '1.4' }}>{post.title}</h3>
                            <button
                                onClick={() => post.link !== '#' ? setPage(post.link) : null}
                                className="gradient-text"
                                style={{ fontWeight: '600', border: 'none', cursor: 'pointer', padding: 0, fontSize: '1rem', backgroundColor: 'transparent' }}
                            >
                                Ler artigo completo
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
};

export default Blog;
