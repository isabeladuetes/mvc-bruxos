import dados from "../models/dados.js";
const { pocoes } = dados;

//Dentro dos controllers é omde fica o verbos
// Rota para pegar todos os bruxos
const getAllPocoes = (req, res) => {
    let resultado = pocoes;

  res.status(200).json({
    total: resultado.length,
    data: resultado,
    });
};

//Criar a rota do GetById - Bruxos
const getPocoesById = (req, res) => {
  let id = req.params.id;
  id = parseInt(id);
  const pocao = pocoes.find((p) => p.id === id);

  if (pocao) {
    res.status(200).json(pocao);
  } else {
    res.status(404).json({
      mensagem: "Poção não encontrado!",
    });
  }
};

export { getAllPocoes, getPocoesById };