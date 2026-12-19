import { useState, useEffect } from 'react'
import { Container, Header, Content, Navbar, Input, Loader, Pagination, DateRangePicker } from 'rsuite';
import { Table } from 'rsuite';
import {ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

function Tempestades() {
  const { Column, HeaderCell, Cell } = Table;

  const [dadosTempestades, setDadosTempestades] = useState([]);
  const [carregando, setCarregando] = useState(true);
  useEffect(() => {
    fetch('http://localhost:8000/tempestades_solares')
        .then(resposta => resposta.json())
        .then(dados => setDadosTempestades(dados))
        .catch(erro => console.error('Erro ao buscar tempestades solares:', erro))
        .finally(() => setCarregando(false));
  }, []);
  
  const [filtraClasse, setFiltraClasse] = useState('');
  const [intervaloData, setIntervaloData] = useState(null);

  const dadosFiltrados = dadosTempestades.filter(tempestade => {

    const classeTempestade = String(tempestade['classe_completa'] || '').toLowerCase();
    const buscaClasse = (filtraClasse || '').toLowerCase();
    const bateuClasse = classeTempestade.includes(buscaClasse);

    let bateuData = true;

    if (intervaloData && intervaloData[0] && intervaloData[1]) {
      const dataInicioFiltro = new Date(intervaloData[0]);

      const dataFimFiltro = new Date(intervaloData[1]);
      dataFimFiltro.setHours(23, 59, 59, 999);

      const dataSelecionada = new Date(tempestade['data_inicio'].replace(' ', 'T'));

      bateuData = dataSelecionada >= dataInicioFiltro && dataSelecionada <= dataFimFiltro;
    }
     
    return bateuClasse && bateuData;
  });

  const [paginaAtual, setPaginaAtual] = useState(1);
  const [itensPorPagina, setItensPorPagina] = useState(10);
  const indiceInicial = (paginaAtual - 1) * itensPorPagina;
  const indiceFinal = indiceInicial + itensPorPagina;
  const dadosPaginados = dadosFiltrados.slice(indiceInicial, indiceFinal);

  const contagem = dadosFiltrados.reduce((acumulador, tempestade) => {
    const classe = tempestade['classe_principal'] || 'Desconhecida';
    if (acumulador[classe]) {
      acumulador[classe] += 1;
    }
    else {
      acumulador[classe] = 1;
    }
    return acumulador;
  }, {});
  
  const dadosGrafico = Object.keys(contagem).map(classe => ({
      classe: classe,
      quantidade: contagem[classe]
    }));

  return (
    <div className="Tempestades">
      <Container>
        <Header>
          <Navbar>
            <Navbar.Brand>Tempestades Solares</Navbar.Brand>
          </Navbar>
        </Header>
        <Content>
        {carregando ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
            <Loader size="lg" content="Carregando dados das tempestades solares..." />
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px', marginBottom: '10px', padding: '10px'}}>
              <Input placeholder="Buscar a classe da tempestade..." 
              value={filtraClasse} 
              onChange={valor_digitado => setFiltraClasse(valor_digitado)} 
              width={300} height={36} />
              <DateRangePicker
                placeholder="Filtrar por data inicial e final"
                value={intervaloData}
                onChange={(intervalo) => {
                  setIntervaloData(intervalo);
                }}
                style={{ width: 300 }}
              />
            </div>
            <div>
              <ResponsiveContainer width="95%" height={200} style={{ display:'flex', marginLeft: '10px'}}>
                <BarChart data={dadosGrafico}>
                  <XAxis dataKey="classe" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="quantidade" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ padding: '10px' }}>
              <Table data={dadosPaginados} autoWidth autoHeight style={{ borderRadius: '4px', overflow: 'hidden' }}>
                <Column width={205} align="center">
                  <HeaderCell>Classe da Tempestade</HeaderCell>
                  <Cell dataKey="classe_completa" />
                </Column>
                <Column width={300} align="center">
                  <HeaderCell>Data de Início</HeaderCell>
                    <Cell>
                      {rowData => new Date(rowData['data_inicio']).toLocaleString()}
                    </Cell>
                </Column>
                <Column width={300} align="center">
                  <HeaderCell>Data do Pico</HeaderCell>
                    <Cell>
                      {rowData => new Date(rowData['data_pico']).toLocaleString()}
                    </Cell>
                </Column>
                <Column width={300} align="center">
                  <HeaderCell>Data do Fim</HeaderCell>
                    <Cell>
                      {rowData => new Date(rowData['data_fim']).toLocaleString()}
                    </Cell>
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

export default Tempestades
