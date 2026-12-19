import { useState, useEffect } from 'react'
import './App.css'
import Exoplanetas from './paginas/Exoplanetas';
import Asteroides from './paginas/Asteroides';
import Tempestades from './paginas/Tempestades';
import { Container, Header, Content, Loader, Navbar, Nav } from 'rsuite';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const [asteroides, setAsteroides] = useState([]);
  const [exoplanetas, setExoplanetas] = useState([]);
  const [tempestades, setTempestades] = useState([]); 
  const [carregandoAsteroides, setCarregandoAsteroides] = useState(true);
  const [carregandoPlanetas, setCarregandoPlanetas] = useState(true);
  const [carregandoTempestades, setCarregandoTempestades] = useState(true);

  useEffect(() => {
      fetch('http://localhost:8000/asteroides')
        .then(resposta => resposta.json())
        .then(dados => setAsteroides(dados))
        .catch(erro => console.error('Erro ao buscar asteroides:', erro))
        .finally(() => setCarregandoAsteroides(false));
      fetch('http://localhost:8000/planetas')
        .then(resposta => resposta.json())
        .then(dados => setExoplanetas(dados))
        .catch(erro => console.error('Erro ao buscar exoplanetas:', erro))
        .finally(() => setCarregandoPlanetas(false));
      fetch('http://localhost:8000/tempestades_solares')
        .then(resposta => resposta.json())
        .then(dados => setTempestades(dados))
        .catch(erro => console.error('Erro ao buscar tempestades solares:', erro))
        .finally(() => setCarregandoTempestades(false));
    }, []);

    const carregando = carregandoAsteroides || carregandoPlanetas || carregandoTempestades;

  
  return (
    <div className="App">
      <Container>
        <Header>
          <Navbar>
            <Navbar.Brand>Dados da NASA</Navbar.Brand>
            <Nav activeKey={activeTab} onSelect={setActiveTab}>
              <Nav.Item eventKey="home">Home</Nav.Item>
              <Nav.Item eventKey="asteroides">Asteróides</Nav.Item>
              <Nav.Item eventKey="exoplanetas">Exoplanetas</Nav.Item>
              <Nav.Item eventKey="tempestades">Tempestades Solares</Nav.Item>
            </Nav>
          </Navbar>
        </Header>
        <Content>
          {activeTab === 'home' && (
            <div>
              <h1>Bem-vindo ao Site de Dados da NASA</h1>
              <div style={{ marginTop: '20px', textAlign: 'center' }}>
                <p>Este site apresenta informações sobre asteroides, exoplanetas e tempestades solares. 
                  Explore as abas acima para acessar os dados e realizar buscas específicas.</p>
              </div><br />

              {carregando ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <Loader content="Carregando dados..." />
                </div>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'space-around', gap: '20px', backgroundColor: '#1a1d24', padding: '20px' }}>
                  <div style={{ borderRight: '1px solid #ccc', paddingRight: '20px' }}>
                    <h6>Asteróides</h6>
                    <p>Quantidade de Asteróides: {asteroides.length}</p>
                    <p>{asteroides.length > 0 ? `Último asteroide registrado: ${asteroides[0]['nome']}` : 'Nenhum asteroide registrado.'}</p>
                    <p>{asteroides.length > 0 ? `Data de Aproximação: ${new Date(asteroides[0]['data_aproximacao']).toLocaleDateString()}` : 'Nenhuma data de aproximação registrada.'}</p>
                    <br />
                  </div>
                  <div>
                    <h6>Exoplanetas</h6>
                    <p>Quantidade de Exoplanetas: {exoplanetas.length}</p>
                    <p>{exoplanetas.length > 0 ? `Último exoplaneta registrado: ${exoplanetas[0]['nome']}` : 'Nenhum exoplaneta registrado.'}</p>
                    <p>{exoplanetas.length > 0 ? `Ano de descoberta: ${exoplanetas[0]['ano_descoberta']}` : 'Nenhum ano registrado.'}</p>
                    <br />
                  </div>
                  <div style={{ borderLeft: '1px solid #ccc', paddingLeft: '20px' }}>
                    <h6>Tempestades Solares</h6>
                    <p>Quantidade de Tempestades Solares: {tempestades.length}</p>
                    <p>{tempestades.length > 0 ? `Última tempestade solar: ${tempestades[0]['classe_completa']}` : 'Nenhuma tempestade solar registrada.'}</p>
                    <p>{tempestades.length > 0 ? `Início: ${new Date(tempestades[0]['data_inicio']).toLocaleString()}` : 'Nenhum início registrado.'}</p>
                    <p>{tempestades.length > 0 ? `Fim: ${new Date(tempestades[0]['data_fim']).toLocaleString()}` : 'Nenhum fim registrado.'}</p>
                    <br />
                  </div>
                </div>
              )}

              <br />
              <div style={{ marginTop: '20px', textAlign: 'center' }}>
                <p>Abaixo estão informações simples sobre cada categoria presente no site. 
                  Todas as informações são obtidas a partir de dados fornecidos pela NASA.</p>
              </div>
            </div>
          )}
          {activeTab === 'exoplanetas' && (
            <Exoplanetas />
          )}
          {activeTab === 'asteroides' && (
            <Asteroides />
          )}
          {activeTab === 'tempestades' && (
            <Tempestades />
          )}
        </Content>
      </Container>
    </div>
  )
}

export default App
