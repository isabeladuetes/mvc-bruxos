import dados from "../models/dados.js";
const { bruxos } = dados;

//Dentro dos controllers é omde fica o verbos
// Rota para pegar todos os bruxos
const getAllBruxos = (req, res) => {
    let resultado = bruxos;

  res.status(200).json({
    total: resultado.length,
    data: resultado,
    });
};

//Criar a rota do GetById - Bruxos
const getBruxoById = (req, res) => {
  let id = req.params.id;
  id = parseInt(id);
  const bruxo = bruxos.find((b) => b.id === id);

  if (bruxo) {
    res.status(200).json(bruxo);
  } else {
    res.status(404).json({
      mensagem: "Bruxos não encontrado!",
    });
  }
};

export { getAllBruxos, getBruxoById };