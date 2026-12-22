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

// ========== 3. Reglas de validación ==========

const callsignPattern = /^[A-Za-z0-9_-]+$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateCallsign() {
    const value = callsignInput.value.trim();

    if (value === "") {
        return { message: "Enter a callsign", status: "Required" };
    }
    if (value.length < 3) {
        return { message: "Use at least 3 characters", status: "Too short" };
    }
    if (value.length > 20) {
        return { message: "Use 20 characters or fewer", status: "Too long" };
    }
    if (!callsignPattern.test(value)) {
        return { message: "Use only letters, numbers, _ or -", status: "Invalid" };
    }
    return null;
}

function validateEmail() {
    const value = emailInput.value.trim();

    if (value === "") {
        return { message: "Enter your email", status: "Required" };
    }
    if (!emailPattern.test(value)) {
        return { message: "Enter a valid email, like you@example.com", status: "Malformed" };
    }
    return null;
}

function validatePassword() {
    const value = passwordInput.value;

    if (value === "") {
        return { message: "Enter a password", status: "Required" };
    }
    if (value.length < 8) {
        return { message: "Use at least 8 characters", status: "Too short" };
    }
    return null;
}

function validateConfirm() {
    const value = confirmInput.value;

    if (value === "") {
        return { message: "Confirm your password", status: "Required" };
    }
    if (value !== passwordInput.value) {
        return { message: "Passwords don't match", status: "Mismatch" };
    }
    return null;
}

function validateTerms() {
    if (!termsInput.checked) {
        return { message: "Accept the terms to continue", status: "Required" };
    }
    return null;
}

// ========== 4. Revisar un campo y mostrar el resultado ==========

function checkField(input, validate) {
    const error = validate();

    if (error) {
        showError(input, error.message);
    } else {
        clearError(input);
    }

    input.classList.toggle("field__input--valid", error === null);
    setStatus(input, error ? error.status : "OK", error ? "error" : "ok");

    return error === null;
}

// ========== 5. Cuándo validar: eventos ==========

const fields = [
    { input: callsignInput, validate: validateCallsign },
    { input: emailInput, validate: validateEmail },
    { input: passwordInput, validate: validatePassword },
    { input: confirmInput, validate: validateConfirm },
];

fields.forEach(({ input, validate }) => {
    input.addEventListener("blur", () => {
        if (input.value === "") {
            return;
        }
        input.dataset.checked = "true";
        checkField(input, validate);
    });

    input.addEventListener("input", () => {
        if (input.dataset.checked) {
            checkField(input, validate);
        }
    });
});

passwordInput.addEventListener("input", () => {
    if (confirmInput.dataset.checked) {
        checkField(confirmInput, validateConfirm);
    }
});

termsInput.addEventListener("change", () => {
    clearError(termsInput);
    setStatus(
        termsInput,
        termsInput.checked ? "OK" : "Required",
        termsInput.checked ? "ok" : ""
    );
});

// ========== 6. Mostrar u ocultar la contraseña ==========

const toggleButtons = document.querySelectorAll(".field__toggle");

function setPasswordVisible(button, visible) {
    const input = document.getElementById(button.getAttribute("aria-controls"));
    const icon = button.querySelector("img");

    input.type = visible ? "text" : "password";
    button.setAttribute("aria-pressed", String(visible));
    icon.src = visible
        ? "./assets/images/icon-eye-off.svg"
        : "./assets/images/icon-eye.svg";
}

toggleButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const isVisible = button.getAttribute("aria-pressed") === "true";
        setPasswordVisible(button, !isVisible);
    });
});

// ========== 7. Medidor de fuerza ==========

const passwordField = passwordInput.closest(".field");
const strengthBars = document.querySelectorAll(".strength__bar");
const strengthLabel = document.querySelector("#password-strength");
const strengthNames = ["", "Weak", "Fair", "Good", "Strong"];

function getStrength(password) {
    if (password === "") {
        return 0;
    }
    if (password.length < 8) {
        return 1;
    }

    let score = 0;

    if (password.length >= 8) {
        score++;
    }
    if (password.length >= 12) {
        score++;
    }
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) {
        score++;
    }
    if (/[0-9]/.test(password)) {
        score++;
    }
    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    }

    return Math.min(score, 4);
}

function updateStrength() {
    const score = getStrength(passwordInput.value);
    const name = strengthNames[score];

    strengthBars.forEach((bar, index) => {
        bar.classList.toggle("strength__bar--filled", index < score);
    });

    strengthLabel.textContent = name;
    passwordField.dataset.strength = name.toLowerCase();
}

passwordInput.addEventListener("input", updateStrength);

// ========== 8. Panel Operator ID ==========

const operatorId = document.querySelector("#operator-id");
const operatorReady = document.querySelector("#operator-ready");

const statusIds = {
    callsign: "status-callsign",
    email: "status-email",
    password: "status-password",
    "confirm-password": "status-confirm",
    terms: "status-terms",
};

function setStatus(input, text, state) {
    const status = document.getElementById(statusIds[input.id]);
    status.textContent = text;
    status.dataset.state = state;
    updateOperator();
}

function updateOperator() {
    const okCount = document.querySelectorAll('.operator__status[data-state="ok"]').length;
    operatorReady.textContent = `${okCount}/${inputs.length} ready`;
    operatorReady.classList.toggle("operator__ready--complete", okCount === inputs.length);

    const callsignOk = document.getElementById("status-callsign").dataset.state === "ok";
    operatorId.textContent = callsignOk ? callsignInput.value.trim() : "Unassigned";
    operatorId.classList.toggle("operator__id--empty", !callsignOk);
}

// ========== 9. Envío del formulario ==========

const submitButton = document.querySelector(".form__submit");
const loginText = document.querySelector(".signup__login");
const success = document.querySelector("#success");
const successTitle = document.querySelector("#success-title");
const successName = document.querySelector("#success-name");

const allFields = [...fields, { input: termsInput, validate: validateTerms }];

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const invalidInputs = [];

    allFields.forEach(({ input, validate }) => {
        input.dataset.checked = "true";
        if (!checkField(input, validate)) {
            invalidInputs.push(input);
        }
    });

    if (invalidInputs.length > 0) {
        invalidInputs[0].focus();
        formStatus.textContent = invalidInputs.length === 1
            ? "1 field needs attention"
            : `${invalidInputs.length} fields need attention`;
        return;
    }

    formStatus.textContent = "";
    submitForm();
});

function submitForm() {
    toggleButtons.forEach((button) => setPasswordVisible(button, false));

    fields.forEach(({ input }) => {
        input.readOnly = true;
    });
    termsInput.disabled = true;
    toggleButtons.forEach((button) => {
        button.disabled = true;
    });

    submitButton.disabled = true;
    submitButton.textContent = "Transmitting_";

    setTimeout(showSuccess, 1500);
}

function showSuccess() {
    successName.textContent = callsignInput.value.trim();

    form.hidden = true;
    loginText.hidden = true;
    success.hidden = false;

    successTitle.focus();

    operatorReady.textContent = "Provisioned";
    document.querySelectorAll(".operator__status").forEach((status) => {
        status.textContent = "Locked";
    });

    
}
