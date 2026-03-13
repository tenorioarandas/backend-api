const express = require("express");
const router = express.Router();

let profissionais = [];

function validarDados({ nome, email, telefone, mensagem }) {
  if (!nome || nome.length < 3) {
    return "Nome deve ter no mínimo 3 caracteres";
  }

  const emailRegex = /\S+@\S+\.\S+/;
  if (!emailRegex.test(email)) {
    return "Email inválido";
  }

  const telefoneRegex = /^\d{10,11}$/;
  if (!telefoneRegex.test(telefone)) {
    return "Telefone deve ter 10 ou 11 números";
  }

  if (mensagem && mensagem.length > 500) {
    return "Mensagem deve ter no máximo 500 caracteres";
  }

  return null;
}

router.get("/", (req, res) => {
  res.json(profissionais);
});

router.post("/", (req, res) => {
  const erro = validarDados(req.body);

  if (erro) {
    return res.status(400).json({ erro });
  }

  const novoProfissional = {
    id: profissionais.length + 1,
    ...req.body,
  };

  profissionais.push(novoProfissional);

  res.status(201).json({
    mensagem: "Profissional cadastrado com sucesso",
    profissional: novoProfissional,
  });
});

module.exports = router;
