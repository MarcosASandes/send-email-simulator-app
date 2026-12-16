document.addEventListener("DOMContentLoaded", function () {
  const contact = {
    email: "",
    emailCC: "",
    subject: "",
    message: "",
  };

  // Seleccionar los elementos del DOM
  const inputEmail = document.querySelector("#txtEmail");
  const inputEmailCc = document.querySelector("#txtEmailCC");
  const inputSubject = document.querySelector("#txtSubject");
  const inputMessage = document.querySelector("#txtMessage");
  const form = document.querySelector(".form");
  const spinner = document.querySelector(".spinner");
  const response = document.querySelector(".response");
  const responseMessage = document.querySelector(".response__message");

  // Mensajes de error
  const errorMessageEmail = document.querySelector(".error--email");
  const errorMessageEmailCC = document.querySelector(".error--emailCC");
  const errorMessageSubject = document.querySelector(".error--subject");
  const errorContentMessage = document.querySelector(".error--message");

  // Botón de reset
  const resetBtn = document.querySelector(".content__form__cta__reset");
  const submitBtn = document.querySelector(".content__form__cta__submit");

  inputEmail.addEventListener("blur", validateInput);
  inputEmailCc.addEventListener("blur", validateInput);
  inputSubject.addEventListener("blur", validateInput);
  inputMessage.addEventListener("blur", validateInput);
  resetBtn.addEventListener("click", cleanForm);
  form.addEventListener("submit", sendEmail);

  const messageValidationReturn = {
    emailMessage: "El campo de email es obligatorio",
    emailInvalidMessage: "El email dado es inválido",
    subjectMessage: "El campo de asunto es obligatorio",
    contentMessage: "El campo de mensaje es obligatorio",
  };

  function sendEmail(e) {
    e.preventDefault();

    response.style.display = "flex";
    spinner.style.display = "block";
    responseMessage.textContent = "Se está enviando el mail...";

    setTimeout(() => {
      spinner.style.display = "none";
      responseMessage.textContent = "El mail se ha enviado correctamente.";

      setTimeout(() => {
        response.style.display = "none";
        cleanForm();
      }, 3000);
    }, 5000);
  }

  function validateInput(e) {
    const inputId = e.target.getAttribute("id");

    switch (inputId) {
      case "txtEmail":
        if (e.target.value.trim().length < 1) {
          contact.email = "";
          showDisplay("email");
        } else {
          if (!validateEmail(e.target.value)) {
            contact.email = e.target.value;
            showDisplay("emailInvalid");
          } else {
            contact.email = e.target.value;
            hideDisplay("email");
          }
        }
        break;
      case "txtEmailCC":
        contact.emailCC = e.target.value.trim();

        if (checkEmpty(contact.emailCC)) {
          hideDisplay("emailCC");
        } else if (!validateEmail(contact.emailCC)) {
          showDisplay("emailCC");
        } else {
          hideDisplay("emailCC");
        }
        break;
      case "txtSubject":
        if (e.target.value.trim().length < 1) {
          contact.subject = "";
          showDisplay("subject");
        } else {
          contact.subject = e.target.value;
          hideDisplay("subject");
        }
        break;
      case "txtMessage":
        if (e.target.value.trim().length < 1) {
          contact.message = "";
          showDisplay("content");
        } else {
          contact.message = e.target.value;
          hideDisplay("content");
        }
        break;
      default:
        console.log("Ha ocurrido un error");
        break;
    }

    changeSubmitDisability();
  }

  function cleanForm() {
    inputEmail.value = "";
    inputEmailCc.value = "";
    inputSubject.value = "";
    inputMessage.value = "";
    contact.email = "";
    contact.subject = "";
    contact.message = "";
    contact.emailCC = "";
    errorMessageEmail.style.display = "none";
    errorMessageEmailCC.style.display = "none";
    errorMessageSubject.style.display = "none";
    errorContentMessage.style.display = "none";
    changeSubmitDisability();
  }

  function showDisplay(type) {
    if (type === "email") {
      errorMessageEmail.textContent = messageValidationReturn.emailMessage;
      errorMessageEmail.style.display = "block";
    }

    if (type === "emailCC") {
      errorMessageEmailCC.textContent =
        messageValidationReturn.emailInvalidMessage;
      errorMessageEmailCC.style.display = "block";
    }

    if (type === "subject") {
      errorMessageSubject.textContent = messageValidationReturn.subjectMessage;
      errorMessageSubject.style.display = "block";
    }

    if (type === "content") {
      errorContentMessage.textContent = messageValidationReturn.contentMessage;
      errorContentMessage.style.display = "block";
    }

    if (type === "emailInvalid") {
      errorMessageEmail.textContent =
        messageValidationReturn.emailInvalidMessage;
      errorMessageEmail.style.display = "block";
    }
  }

  function hideDisplay(type) {
    if (type === "email") {
      errorMessageEmail.style.display = "none";
    }

    if (type === "emailCC") {
      errorMessageEmailCC.style.display = "none";
    }

    if (type === "subject") {
      errorMessageSubject.style.display = "none";
    }

    if (type === "content") {
      errorContentMessage.style.display = "none";
    }
  }

  function validateEmail(email) {
    const regex = /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/;
    const result = regex.test(email);
    return result;
  }

  function changeSubmitDisability() {
    if (
      !checkEmpty(contact.email) &&
      validateEmail(contact.email) &&
      !checkEmpty(contact.subject) &&
      !checkEmpty(contact.message) &&
      (checkEmpty(contact.emailCC) || validateEmail(contact.emailCC))
    ) {
      submitBtn.removeAttribute("disabled");
    } else {
      submitBtn.setAttribute("disabled", "true");
    }
  }

  function checkEmpty(text) {
    return text.length < 1 ? true : false;
  }
});
