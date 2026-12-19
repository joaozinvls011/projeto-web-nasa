import { useState, useEffect } from 'react'
import { Container, Header, Content, Navbar, Input, Loader, Pagination, DatePicker } from 'rsuite';
import { Table } from 'rsuite';
import {ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

function Asteroides() {
  const { Column, HeaderCell, Cell } = Table;
  
  const [dadosAsteroides, setDadosAsteroides] = useState([]);
  const [carregando, setCarregando] = useState(true);
  useEffect(() => {
    fetch('http://localhost:8000/asteroides')
      .then(resposta => resposta.json())
      .then(dados => setDadosAsteroides(dados))
      .catch(erro => console.error('Erro ao buscar asteroides:', erro))
      .finally(() => setCarregando(false));
  }, []);

  const [filtraNome, setFiltraNome] = useState('');
  const [dataAproximacao, setDataAproximacao] = useState(null);  
  const dadosFiltrados = dadosAsteroides.filter(asteroide => {
    const nomeAsteroide = String(asteroide['nome'] || '').toLowerCase();
    
    const buscaNome = (filtraNome || '').toLowerCase();
    
    const bateuNome = nomeAsteroide.includes(buscaNome);

    let bateuData = true;

    if (dataAproximacao) {
      const dataSelecionada = new Date(`${asteroide['data_aproximacao']}T00:00:00`);

      bateuData = dataSelecionada.toDateString() === dataAproximacao.toDateString();
    }

    return bateuNome && bateuData;
  });

  const [paginaAtual, setPaginaAtual] = useState(1);
  const [itensPorPagina, setItensPorPagina] = useState(10);
  const indiceInicial = (paginaAtual - 1) * itensPorPagina;
  const indiceFinal = indiceInicial + itensPorPagina;
  const dadosPaginados = dadosFiltrados.slice(indiceInicial, indiceFinal);

  const dadosGrafico = dadosFiltrados.map(asteroide => ({
    Nome: asteroide['nome'],
    Diametro: asteroide['diametro_maximo_m']
  }));

  return (
    <div className="Asteroides">
      <Container>
        <Header>
          <Navbar>
            <Navbar.Brand>Asteróides</Navbar.Brand>
          </Navbar>
        </Header>
        <Content>
        {carregando ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
            <Loader size="lg" content="Carregando dados dos asteroides..." />
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px', padding: '10px'}}>
              <Input placeholder="Buscar nome do asteroide..." 
              value={filtraNome} 
              onChange={valor_digitado => setFiltraNome(valor_digitado)} 
              width={300} height={36} />
              <DatePicker placeholder="Selecione a data de aproximação"
              value={dataAproximacao}
              onChange={valor_selecionado => setDataAproximacao(valor_selecionado)}
              style={{ width: 300 }} />
            </div>
            <div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dadosGrafico} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <XAxis dataKey="Nome" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="Diametro" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ padding: '10px'}}>
              <Table data={dadosPaginados} autoWidth autoHeight style={{ borderRadius: '4px', overflow: 'hidden' }}>
                <Column width={355} align="center">
                  <HeaderCell>Nome do Asteroide</HeaderCell>
                  <Cell dataKey="nome" />
                </Column>
                <Column width={375} align="center">
                  <HeaderCell>Data de Aproximação</HeaderCell>
                  <Cell>{(asteroide) => new Date(asteroide['data_aproximacao']).toLocaleDateString()}</Cell>
                </Column>
                <Column width={375} align="center">
                  <HeaderCell>Diâmetro Máximo (m)</HeaderCell>
                  <Cell dataKey="diametro_maximo_m" />
                </Column>
              </Table>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', padding: '20px 0' }}>
              <Pagination
                prev
                next
                first
                last
                maxButtons={5}
                pages={Math.ceil(dadosFiltrados.length / itensPorPagina)}
                activePage={paginaAtual}
                onSelect={setPaginaAtual}
              />
            </div>
          </div>
        )}
        </Content>
      </Container>
    </div>
  )
}

export default Asteroides
