const inputNome = document.querySelector("#nome");
const inputEmail = document.querySelector("#emailUser");
const inputSenha = document.querySelector("#senha");
const inputConfirmaSenha = document.querySelector("#confirmaSenha");
const enviar = document.querySelector(".btnEnviar");
const formulario = document.querySelector(".form");

const handleInputNome = () => {
  const divName = document.querySelector(".divNome");
  const erroExistente = divName.querySelector(".msgError");
  if (erroExistente) erroExistente.remove();

  if (!inputNome.value.trim()) {
    inputNome.classList.add("error");

    const msgErro = document.createElement("p");
    msgErro.innerText = "O nome de usuário é obrigatório.";
    msgErro.classList.add("msgError");

    divName.appendChild(msgErro);
    return false;
  }

  inputNome.classList.remove("error");
  return true;
};

const handleInputEmail = () => {
  const divMail = document.querySelector(".divEmail");

  const erroExistente = divMail.querySelector(".msgError");
  if (erroExistente) erroExistente.remove();

  if (!inputEmail.value.trim()) {
    inputEmail.classList.add("error");
    const msgErro = document.createElement("p");
    msgErro.innerText = "O Email é obrigatório.";
    msgErro.classList.add("msgError");

    divMail.appendChild(msgErro);
    return false;
  }
  return true;
};

const handleInputSenha = () => {
  const divPass = document.querySelector(".divSenha");

  const erroExistente = divPass.querySelector(".msgError");
  if (erroExistente) erroExistente.remove();

  if (!inputSenha.value.trim()) {
    inputSenha.classList.add("error");
    const msgErro = document.createElement("p");
    msgErro.innerText = "A senha é obrigatória.";
    msgErro.classList.add("msgError");

    divPass.appendChild(msgErro);
    return false;
  }
  return true;
};

const handleInputConfirma = () => {
  const divConfirma = document.querySelector(".confirmaSenha");

  const erroExistente = divConfirma.querySelector(".msgError");
  if (erroExistente) erroExistente.remove();

  if (!inputConfirmaSenha.value.trim()) {
    inputConfirmaSenha.classList.add("error");
    const msgErro = document.createElement("p");
    msgErro.innerText = "A senha é obrigatória.";
    msgErro.classList.add("msgError");

    divConfirma.appendChild(msgErro);
    return false;
  }
  return true;
};

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  const nomeValido = handleInputNome();
  const emailValido = handleInputEmail();
  const senhaValida = handleInputSenha();
  const confirmaValida = handleInputConfirma();

  if (nomeValido && emailValido && senhaValida && confirmaValida) {
    console.log("Formulário enviado com sucesso 🚀");
    const dados = {
      nome: inputNome.value,
      email: inputEmail.value,
      senha: inputSenha.value,
      confirma: inputConfirmaSenha.value,
    };
    console.log(dados);
  } else {
    console.log("Formulário inválido ❌");
  }

  inputNome.value = "";
  inputEmail.value = "";
  inputSenha.value = "";
  inputConfirmaSenha.value = ""; 
});

inputNome.addEventListener("input", () => {
  if (inputNome.value.trim()) {
    inputNome.classList.remove("error");

    const divName = document.querySelector(".divNome");
    const erroExistente = divName.querySelector(".msgError");

    if (erroExistente) erroExistente.remove();
  }
});

inputEmail.addEventListener("input", () => {
  if (inputEmail.value.trim()) {
    inputEmail.classList.remove("error");

    const divMail = document.querySelector(".divEmail");
    const erroExistente = divMail.querySelector(".msgError");

    if (erroExistente) erroExistente.remove();
  }
});

inputSenha.addEventListener("input", () => {
  if (inputSenha.value.trim()) {
    inputSenha.classList.remove("error");

    const divPass = document.querySelector(".divSenha");
    const erroExistente = divPass.querySelector(".msgError");

    if (erroExistente) erroExistente.remove();
  }
});

inputConfirmaSenha.addEventListener("input", () => {
  if (inputConfirmaSenha.value.trim()) {
    inputConfirmaSenha.classList.remove("error");

    const divConfirma = document.querySelector(".confirmaSenha");
    const erroExistente = divConfirma.querySelector(".msgError");

    if (erroExistente) erroExistente.remove();
  }
});
