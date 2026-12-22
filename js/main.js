// ========== 1. Elementos del HTML ==========

const form = document.querySelector(".form");

const callsignInput = document.querySelector("#callsign");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const confirmInput = document.querySelector("#confirm-password");
const termsInput = document.querySelector("#terms");

const formStatus = document.querySelector("#form-status");

const inputs = [callsignInput, emailInput, passwordInput, confirmInput, termsInput];

// ========== 2. Mensajes de ayuda y de error ==========

function getMessage(input) {
    return document.querySelector(`#${input.id}-message`);
}

inputs.forEach((input) => {
    const message = getMessage(input);
    message.dataset.hint = message.textContent;
});

function showError(input, text) {
    const message = getMessage(input);
    message.textContent = text;
    message.classList.add("field__message--error");
    input.setAttribute("aria-invalid", "true");
}

function clearError(input) {
    const message = getMessage(input);
    message.textContent = message.dataset.hint;
    message.classList.remove("field__message--error");
    input.removeAttribute("aria-invalid");
}