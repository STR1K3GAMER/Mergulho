import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Mergulhos from './pages/Mergulhos'
import Cursos from './pages/Cursos'
import Hospedagem from './pages/Hospedagem'
import ApoioCientifico from './pages/ApoioCientifico'
import PeixeLeao from './pages/PeixeLeao'
import Blog from './pages/Blog'
import Batismo from './pages/Batismo'
import Flutuabilidade from './pages/Flutuabilidade'
import MascaraMergulho from './pages/MascaraMergulho'
import PontosMergulho from './pages/PontosMergulho'
import Naufragios from './pages/Naufragios'
import MergulhoNoturno from './pages/MergulhoNoturno'
import MergulhoProfundo from './pages/MergulhoProfundo'
import MergulhoRecifes from './pages/MergulhoRecifes'
import Footer from './components/Footer'

function App() {
    const [currentPage, setCurrentPage] = useState('home')

    const renderPage = () => {
        switch (currentPage) {
            case 'home': return <Home setPage={setCurrentPage} />
            case 'sobre': return <Sobre />
            case 'mergulhos': return <Mergulhos setPage={setCurrentPage} />
            case 'cursos': return <Cursos />
            case 'hospedagem': return <Hospedagem />
            case 'apoio': return <ApoioCientifico />
            case 'peixe-leao': return <PeixeLeao />
            case 'blog': return <Blog setPage={setCurrentPage} />
            case 'batismo': return <Batismo setPage={setCurrentPage} />
            case 'flutuabilidade': return <Flutuabilidade />
            case 'mascara-mergulho': return <MascaraMergulho />
            case 'pontos-mergulho': return <PontosMergulho />
            case 'mergulho-naufragio': return <Naufragios />
            case 'mergulho-noturno': return <MergulhoNoturno />
            case 'mergulho-profundo': return <MergulhoProfundo />
            case 'mergulho-recifes': return <MergulhoRecifes />
            default: return <Home setPage={setCurrentPage} />
        }
    }

    return (
        <div className="app">
            <Navbar setPage={setCurrentPage} currentPage={currentPage} />
            <main>
                {renderPage()}
            </main>
            <Footer />
        </div>
    )
}

export default App
