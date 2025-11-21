const btnSubmit = document.getElementById("btnEnviar");
console.log(btnSubmit);

const secaoNome = document.querySelector(".divNome");
const secaoEmail = document.querySelector(".divEmail");
const secaoPassword = document.querySelector(".secaoPassword");
const secaoPassConfirm = document.querySelector(".secaoConfirm");

const inputNome = document.querySelector("#nome");
const inputEmail = document.getElementById("email");
const passwordInitial = document.getElementById("senha");
const passwordConfirm = document.getElementById("password-confirm");

btnSubmit.addEventListener("click", (e) => {
  e.preventDefault();

  const resultNome = validadorNome(inputNome.value.trim());
  console.log(resultNome);

  const resultadoEmail = validadorEmail(inputEmail.value.trim());
  console.log(resultadoEmail);

  const resultadoPassword = validarPassword(
    passwordInitial.value.trim(),
    passwordConfirm.value.trim()
  );
  console.log(resultadoPassword);

  if (resultNome && resultadoEmail && resultadoPassword) {
    inputNome.value = "";
    inputEmail.value = "";
    passwordInitial.value = "";
    passwordConfirm.value = "";

    setTimeout(() => {
        inputNome.classList.remove("sucess");
        inputEmail.classList.remove("sucess");
        passwordInitial.classList.remove("sucess");
        passwordConfirm.classList.remove("sucess");
    }, 2000);
    
    setTimeout(() => {
        alert("Formulário enviado com sucesso!");
    }, 1000);

    
  }
  
});

// -------------------------------------------------------------------------

const validadorNome = (valor) => {
  const msgExistente = secaoNome.querySelector(".msg-error");
  if (msgExistente) msgExistente.remove();

  inputNome.classList.remove("error", "sucess");

  if (valor === "") {
    inputNome.classList.add("error");
    const p = document.createElement("p");
    p.textContent = "O nome do usuário é obrigatório.";
    p.classList.add("msg-error");
    secaoNome.appendChild(p);
    return false;
  } else {
    inputNome.classList.add("sucess");
    return valor;
  }
};

// --------------------------------------------------------------------------

const validadorEmail = (valorEmail) => {
  const msgExistente = secaoEmail.querySelector(".msg-error");
  if (msgExistente) msgExistente.remove();

  inputEmail.classList.remove("error", "sucess");

  if (!valorEmail.includes("@") || !valorEmail.includes(".")) {
    inputEmail.classList.add("error");
    const p = document.createElement("p");
    p.textContent = "Por favor, insira um email válido.";
    p.classList.add("msg-error");
    secaoEmail.appendChild(p);

    return false;
  } else {
    inputEmail.classList.add("sucess");
    return valorEmail;
  }
};

// --------------------------------------------------------------------------

const validarPassword = (password, confirm) => {
  const msgExistente = secaoPassword.querySelector(".msg-error");
  const msgExistente2 = secaoPassConfirm.querySelector(".msg-error");

  if (msgExistente) msgExistente.remove();
  if (msgExistente2) msgExistente2.remove();

  passwordInitial.classList.remove("error", "sucess");
  passwordConfirm.classList.remove("error", "sucess");

  if (password === "" || confirm === "") {
    passwordInitial.classList.add("error");
    passwordConfirm.classList.add("error");
    const p = document.createElement("p");

    p.textContent = "O campo de senha deve ser preenchido.";
    p.classList.add("msg-error");
    secaoPassword.appendChild(p);

    const p2 = document.createElement("p");
    p2.textContent = "Confirmar senha deve ser preenchido.";
    p2.classList.add("msg-error");
    secaoPassConfirm.appendChild(p2);

    return false;
  }

  if (password !== confirm) {
    passwordInitial.classList.add("error");
    passwordConfirm.classList.add("error");
    const p = document.createElement("p");

    p.textContent = "As senhas estão diferentes.";
    p.classList.add("msg-error");
    secaoPassword.appendChild(p);

    const p2 = document.createElement("p");
    p2.textContent = "As senhas estão diferentes.";
    p2.classList.add("msg-error");
    secaoPassConfirm.appendChild(p2);

    return false;
  }

  if(password.length < 6){
     passwordInitial.classList.add("error");
     passwordConfirm.classList.add("error");
     const p = document.createElement("p");

     p.textContent = "Deve conter no mínimo 6 caracteres.";
     p.classList.add("msg-error");
     secaoPassword.appendChild(p);
     return false;
  }

  passwordInitial.classList.add("sucess");
  passwordConfirm.classList.add("sucess");

  return { password, confirm };
};
