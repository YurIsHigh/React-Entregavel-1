import { Header } from './components/Header';
import { Card } from './components/Card';
import { Lista } from './components/Lista';
import { Footer } from './components/Footer';
import './App.css';

export function App() {
  const tecnologiasEstudadas = [
    'JSX e Expressões',
    'Componentes Funcionais',
    'Props e Desestruturação',
    'Renderização de Listas com .map()',
  ];

  return (
    <>
      <Header titulo="Minha Primeira Aplicação React" />

      <main className="conteudo-principal">
        <section className="cards-grid">
          <Card
            categoria="Fundamentos"
            titulo="Componentização"
            descricao="Dividir a interface em peças independentes e reutilizáveis."
          />
          <Card
            categoria="Fluxo de Dados"
            titulo="Props"
            descricao="Passagem de informações de componentes pai para componentes filho."
          />
        </section>

        <Lista
          tituloLista="Conceitos Aplicados neste Projeto:"
          itens={tecnologiasEstudadas}
        />
      </main>

      <Footer texto="Desenvolvido em React + Vite • 2026" />
    </>
  );
}

export default App;