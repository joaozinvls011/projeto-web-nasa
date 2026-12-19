import { useState, useEffect } from 'react'
import { Container, Header, Content, Navbar, Input, Loader, Pagination } from 'rsuite';
import { Table } from 'rsuite';
import {ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';

function Exoplanetas() {
  const { Column, HeaderCell, Cell } = Table;

  const [dadosExoplanetas, setDadosExoplanetas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  useEffect(() => {
    fetch('http://localhost:8000/planetas')
        .then(resposta => resposta.json())
        .then(dados => setDadosExoplanetas(dados))
        .catch(erro => console.error('Erro ao buscar exoplanetas:', erro))
        .finally(() => setCarregando(false));
  }, []);

  const [filtraNome, setFiltraNome] = useState('');
  const [filtraEstrelaMae, setFiltraEstrelaMae] = useState('');
  const [filtraAnoDescoberta, setFiltraAnoDescoberta] = useState('');
  const dadosFiltrados = dadosExoplanetas.filter(exoplaneta => {
    const nomePlaneta = String(exoplaneta['nome'] || '').toLowerCase();
    const estrelaMae = String(exoplaneta['estrela_mae'] || '').toLowerCase();
    const anoDescoberta = String(exoplaneta['ano_descoberta'] || '').toLowerCase();

    const buscaNome = (filtraNome || '').toLowerCase();
    const buscaEstrelaMae = (filtraEstrelaMae || '').toLowerCase();
    const buscaAnoDescoberta = (filtraAnoDescoberta || '').toLowerCase();

    const bateuNome = nomePlaneta.includes(buscaNome);
    const bateuEstrelaMae = estrelaMae.includes(buscaEstrelaMae);
    const bateuAnoDescoberta = anoDescoberta.includes(buscaAnoDescoberta);

    return bateuNome && bateuEstrelaMae && bateuAnoDescoberta;
  });

  const [paginaAtual, setPaginaAtual] = useState(1);
  const [itensPorPagina, setItensPorPagina] = useState(10);
  const indiceInicial = (paginaAtual - 1) * itensPorPagina;
  const indiceFinal = indiceInicial + itensPorPagina;
  const dadosPaginados = dadosFiltrados.slice(indiceInicial, indiceFinal);

  const contagemAno = dadosFiltrados.reduce((acumulador, exoplaneta) => {
    const ano = exoplaneta['ano_descoberta'];
    if (acumulador[ano]) {
      acumulador[ano] += 1;
    } else {
      acumulador[ano] = 1;
    }
    return acumulador;
  }, {});

  const dadosGrafico = Object.keys(contagemAno).map(ano => ({
    Ano: ano,
    Quantidade: contagemAno[ano]
  }));

  return (
    <div className="Exoplanetas">
      <Container>
        <Header>
          <Navbar>
            <Navbar.Brand>Exoplanetas</Navbar.Brand>
          </Navbar>
        </Header>
        <Content>
        {carregando ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
            <Loader size="lg" content="Carregando dados dos exoplanetas..." />
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px', padding: '10px'}}>
              <Input placeholder="Buscar nome do exoplaneta..." 
              value={filtraNome} 
              onChange={valor_digitado => setFiltraNome(valor_digitado)} 
              width={300} height={36} />
              <Input placeholder="Buscar nome da estrela-mãe..." 
              value={filtraEstrelaMae} 
              onChange={valor_digitado => setFiltraEstrelaMae(valor_digitado)} 
              width={300} height={36} />
              <Input placeholder="Buscar ano de descoberta..." 
              value={filtraAnoDescoberta} 
              onChange={valor_digitado => setFiltraAnoDescoberta(valor_digitado)} 
              width={300} height={36}/>
            </div>
            <div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dadosGrafico} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <XAxis dataKey="Ano" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="Quantidade" stroke="#8884d8" />
                </LineChart>
              </ResponsiveContainer>        
            </div>
            <div style={{ padding: '10px'}}>
              <Table data={dadosPaginados} autoWidth autoHeight style={{ borderRadius: '4px', overflow: 'hidden' }}>
                <Column width={300} align="center">
                  <HeaderCell>Nome dos Planetas</HeaderCell>
                  <Cell dataKey="nome" />
                </Column>
                <Column width={300} align="center">
                  <HeaderCell>Estrela Mãe</HeaderCell>
                  <Cell dataKey="estrela_mae" />
                </Column>
                <Column width={205} align="center">
                  <HeaderCell>Ano da Descoberta</HeaderCell>
                  <Cell dataKey="ano_descoberta" />
                </Column>
                <Column width={300} align="center">
                  <HeaderCell>Raio do Planeta</HeaderCell>
                  <Cell dataKey="raio_planeta" />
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

export default Exoplanetas
