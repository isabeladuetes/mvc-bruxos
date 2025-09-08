import dados from "../models/dados.js";
const { animais } = dados;

//Dentro dos controllers é omde fica o verbos
// Rota para pegar todos os bruxos
const getAllAnimais = (req, res) => {
    let resultado = animais;

  res.status(200).json({
    total: resultado.length,
    data: resultado,
    });
};

//Criar a rota do GetById - Bruxos
const getAnimaisById = (req, res) => {
  let id = req.params.id;
  id = parseInt(id);
  const animal = animais.find((a) => a.id === id);

  if (animal) {
    res.status(200).json(animal);
  } else {
    res.status(404).json({
      mensagem: "Animal não encontrado!",
    });
  }
};

export { getAllAnimais, getAnimaisById };