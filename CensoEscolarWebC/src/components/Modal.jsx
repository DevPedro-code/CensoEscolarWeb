
import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';

function StaticExample({ show, handleClose, onSave }) {
    const [estados, setEstados] = useState([]);
    const [municipios, setMunicipios] = useState([]);

    const [formulario, setFormulario] = useState({
    no_entidade: '',
    co_entidade: '',
    no_uf: '',
    sg_uf: '',
    co_uf: '',
    no_municipio: '',
    co_municipio: '',
    nu_ano_censo: '',
    qt_mat_bas: '',
});



  // Busca os estados e municípios na API
    useEffect(() => {
    Promise.all([
        fetch('http://localhost:5000/estados'),
        fetch('http://localhost:5000/municipios'),
    ])
    .then(async ([resEstados, resMunicipios]) => {
        const dadosEstados = await resEstados.json();
        const dadosMunicipios = await resMunicipios.json();


        setEstados(dadosEstados);
        setMunicipios(dadosMunicipios);
    });
}, []);

  // Atualiza os campos do formulário
    const handleChange = (e) => {
    const { name, value } = e.target;

    setFormulario((anterior) => ({
        ...anterior,
        [name]: value,
    }));
};

  // Seleciona o estado e limpa o município anterior
const handleUfChange = (e) => {
    const idUf = e.target.value;

    const ufSelecionada = estados.find(
        (uf) => String(uf.id) === idUf
    );

    setFormulario((anterior) => ({
        ...anterior,
        co_uf: idUf,
        no_uf: ufSelecionada ? ufSelecionada.nome : '',
        sg_uf: ufSelecionada ? ufSelecionada.sigla : '',
        co_municipio: '',
        no_municipio: '',
    }));
};

  // Filtra os municípios de acordo com o estado selecionado
    const municipiosFiltrados = municipios.filter(
    (municipio) =>
        String(municipio.uf_id) === String(formulario.co_uf)
    );

  // Seleciona o município
    const handleMunicipioChange = (e) => {
    const idMunicipio = e.target.value;
    const municipioSelecionado = municipiosFiltrados.find(
        (municipio) => String(municipio.id) === idMunicipio
    );

    setFormulario((anterior) => ({
        ...anterior,
        co_municipio: idMunicipio,
        no_municipio: municipioSelecionado
            ? municipioSelecionado.nome
            : '',
        }));
    };

  // Envia os dados para o componente principal
    const handleSubmit = async (e) => {
    e.preventDefault();

    if (Object.values(formulario).some((valor) => valor === '')) {
        alert('Preencha todos os campos.');
        return;
    }

    const dados = {
        ...formulario,
        co_entidade: Number(formulario.co_entidade),
        co_uf: Number(formulario.co_uf),
        co_municipio: Number(formulario.co_municipio),
        nu_ano_censo: Number(formulario.nu_ano_censo),
        qt_mat_bas: Number(formulario.qt_mat_bas),
    };

    await onSave(dados);

    setFormulario({
        no_entidade: '',
        co_entidade: '',
        no_uf: '',
        sg_uf: '',
        co_uf: '',
        no_municipio: '',
        co_municipio: '',
        nu_ano_censo: '',
        qt_mat_bas: '',
    });

    handleClose();
};

    return (
    <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
        <Modal.Title>Cadastrar instituição de ensino</Modal.Title>
        </Modal.Header>

    <Modal.Body>
        <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
            <Form.Label>Nome da instituição</Form.Label>
            <Form.Control
                name="no_entidade"
                value={formulario.no_entidade}
                onChange={handleChange}
                placeholder="Digite o nome"
            />
        </Form.Group>

        <Form.Group className="mb-3">
            <Form.Label>Código da instituição</Form.Label>
            <Form.Control
                type="number"
                name="co_entidade"
                value={formulario.co_entidade}
                onChange={handleChange}
            />
            </Form.Group>

            <div className="d-flex gap-2">
            <Form.Group className="mb-3 flex-fill">
                <Form.Label>Estado (UF)</Form.Label>
                <Form.Select
                value={formulario.co_uf}
                onChange={handleUfChange}
            >
                <option value="">Selecione</option>
                {estados.map((uf) => (
                    <option key={uf.id} value={uf.id}>
                    {uf.sigla}
                    </option>
                ))}
                </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3 flex-fill">
                <Form.Label>Município</Form.Label>
                <Form.Select
                value={formulario.co_municipio}
                onChange={handleMunicipioChange}
                disabled={!formulario.co_uf}
                >
                <option value="">Selecione</option>
                {municipiosFiltrados.map((municipio) => (
                    <option key={municipio.id} value={municipio.id}>
                    {municipio.nome}
                    </option>
                ))}
                </Form.Select>
            </Form.Group>
            </div>

        <Form.Group className="mb-3">
            <Form.Label>Ano do censo</Form.Label>
            <Form.Control
                type="number"
                name="nu_ano_censo"
                value={formulario.nu_ano_censo}
                onChange={handleChange}
            />
            </Form.Group>

            <Form.Group className="mb-3">
            <Form.Label>Total de matrículas</Form.Label>
            <Form.Control
                type="number"
                name="qt_mat_bas"
                value={formulario.qt_mat_bas}
                onChange={handleChange}
            />
            </Form.Group>

            <div className="d-flex justify-content-end gap-2">
            <Button
                variant="secondary"
                type="button"
                onClick={handleClose}
            >
                Cancelar
            </Button>

            <Button variant="primary" type="submit">
    Salvar
            </Button>
            </div>
        </Form>
    </Modal.Body>
    </Modal>
    );
}

export default StaticExample;
