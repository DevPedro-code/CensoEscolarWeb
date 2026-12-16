
import { useEffect, useState } from 'react';
import { Col, Row, Table, Button } from 'react-bootstrap';
import { FaTrash } from 'react-icons/fa';
import StaticExample from '../components/Modal';

const InstituicaoEnsino = () => {
  const [instituicoesEnsino, setInstituicoesEnsino] = useState([]);
  const [aberto, setAberto] = useState(false);

  // Busca as instituições na API
  useEffect(() => {
    fetch('http://localhost:5000/instituicoesensino')
      .then((response) => response.json())
      .then((dados) => {
        setInstituicoesEnsino(dados);
      });
  }, []);

  // Abre e fecha o modal
  const abrirModal = () => setAberto(true);
  const fecharModal = () => setAberto(false);

  // Cadastra uma nova instituição
  const cadastrarHandleClick = async (dados) => {
    const response = await fetch(
      'http://localhost:5000/instituicoesensino',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dados),
      }
    );

    const novaInstituicao = await response.json();

    setInstituicoesEnsino((anteriores) => [
      ...anteriores,
      novaInstituicao,
    ]);
  };

  // Remove uma instituição
  const removerHandleClick = (id) => {
    if (!window.confirm('Deseja realmente remover esta Instituição de Ensino?')) {
      return;
    }

    fetch(`http://localhost:5000/instituicoesensino/${id}`, {
      method: 'DELETE',
    })
      .then(() => {
        setInstituicoesEnsino((anteriores) =>
          anteriores.filter((ie) => String(ie.id) !== String(id))
        );
      });
  };

  // Ordena da maior para a menor quantidade de matrículas
  const top10 = [...instituicoesEnsino]
    .sort((a, b) => b.qt_mat_bas - a.qt_mat_bas)
    .slice(0, 10);

  return (
    <>
      <Row className="pt-4">
        <Col>
          <h2>Top 10 IEs com mais matrículas na Paraíba</h2>
        </Col>
      </Row>

      <div className="mb-3">
        <Button variant="primary" onClick={abrirModal}>
          Cadastrar instituição
        </Button>

        <StaticExample
          show={aberto}
          handleClose={fecharModal}
          onSave={cadastrarHandleClick}
        />
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Nome</th>
            <th>Município</th>
            <th>Matrículas (total)</th>
            <th>Infantil</th>
            <th>Fundamental</th>
            <th>Médio</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {top10.map((instituicaoEnsino, i) => (
            <tr key={instituicaoEnsino.id}>
              <td>{i + 1}</td>
              <td>{instituicaoEnsino.no_entidade}</td>
              <td>{instituicaoEnsino.no_municipio}</td>
              <td>{instituicaoEnsino.qt_mat_bas}</td>
              <td>{instituicaoEnsino.qt_mat_inf ?? 0}</td>
              <td>{instituicaoEnsino.qt_mat_fund ?? 0}</td>
              <td>{instituicaoEnsino.qt_mat_med ?? 0}</td>
              <td>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => removerHandleClick(instituicaoEnsino.id)}
                >
                  <FaTrash />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};

export default InstituicaoEnsino;
