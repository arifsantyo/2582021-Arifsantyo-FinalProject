const regForm = document.getElementById("registration-form");

function setFieldError(inputElement, errorElement, message) {
  errorElement.textContent = message;
  errorElement.classList.remove("hidden");
  inputElement.classList.remove("border-slate-300");
  inputElement.classList.add("border-red-500", "bg-red-50");
}

function clearFieldError(inputElement, errorElement) {
  errorElement.textContent = "";
  errorElement.classList.add("hidden");
  inputElement.classList.remove("border-red-500", "bg-red-50");
  inputElement.classList.add("border-slate-300");
}

regForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let isValid = true;

  const firstNameInput = document.getElementById("first-name");
  const lastNameInput = document.getElementById("last-name");
  const nimInput = document.getElementById("nim");
  const phoneInput = document.getElementById("phone");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  const firstNameErr = document.getElementById("error-first-name");
  const lastNameErr = document.getElementById("error-last-name");
  const nimErr = document.getElementById("error-nim");
  const phoneErr = document.getElementById("error-phone");
  const emailErr = document.getElementById("error-email");
  const passwordErr = document.getElementById("error-password");

  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();
  const nim = nimInput.value.trim();
  const phone = phoneInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  // 1. First Name: required, max 40 characters
  if (firstName === "") {
    setFieldError(firstNameInput, firstNameErr, "First Name is required.");
    isValid = false;
  } else if (firstName.length > 40) {
    setFieldError(firstNameInput, firstNameErr, "First Name must not exceed 40 characters.");
    isValid = false;
  } else {
    clearFieldError(firstNameInput, firstNameErr);
  }

  // 2. Last Name: required, max 40 characters
  if (lastName === "") {
    setFieldError(lastNameInput, lastNameErr, "Last Name is required.");
    isValid = false;
  } else if (lastName.length > 40) {
    setFieldError(lastNameInput, lastNameErr, "Last Name must not exceed 40 characters.");
    isValid = false;
  } else {
    clearFieldError(lastNameInput, lastNameErr);
  }

  // 3. NIM: required, digits only, max 7 digits
  if (nim === "") {
    setFieldError(nimInput, nimErr, "NIM is required.");
    isValid = false;
  } else if (!/^\d+$/.test(nim)) {
    setFieldError(nimInput, nimErr, "NIM must contain digits only.");
    isValid = false;
  } else if (nim.length > 7) {
    setFieldError(nimInput, nimErr, "NIM must not exceed 7 digits.");
    isValid = false;
  } else {
    clearFieldError(nimInput, nimErr);
  }

  // 4. Phone Number: required, digits only, max 15 digits
  if (phone === "") {
    setFieldError(phoneInput, phoneErr, "Phone Number is required.");
    isValid = false;
  } else if (!/^\d+$/.test(phone)) {
    setFieldError(phoneInput, phoneErr, "Phone Number must contain digits only.");
    isValid = false;
  } else if (phone.length > 15) {
    setFieldError(phoneInput, phoneErr, "Phone Number must not exceed 15 digits.");
    isValid = false;
  } else {
    clearFieldError(phoneInput, phoneErr);
  }

  // 5. Email: required, valid format, @unai.edu domain, local part letters/numbers/periods
  const unaiEmailPattern = /^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*@unai\.edu$/;
  if (email === "") {
    setFieldError(emailInput, emailErr, "Email is required.");
    isValid = false;
  } else if (!unaiEmailPattern.test(email)) {
    setFieldError(emailInput, emailErr, "Use a valid @unai.edu email (letters, numbers, and periods only before @unai.edu).");
    isValid = false;
  } else {
    clearFieldError(emailInput, emailErr);
  }

  // 6. Password: 8-16 chars, 1 uppercase, 1 lowercase, 1 number, no symbols or spaces
  if (password === "") {
    setFieldError(passwordInput, passwordErr, "Password is required.");
    isValid = false;
  } else if (!/^[A-Za-z0-9]+$/.test(password)) {
    setFieldError(passwordInput, passwordErr, "Password must not contain symbols or spaces.");
    isValid = false;
  } else if (password.length < 8 || password.length > 16) {
    setFieldError(passwordInput, passwordErr, "Password must be between 8 and 16 characters.");
    isValid = false;
  } else if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
    setFieldError(passwordInput, passwordErr, "Password must include at least one uppercase letter, one lowercase letter, and one number.");
    isValid = false;
  } else {
    clearFieldError(passwordInput, passwordErr);
  }

  if (isValid) {
    alert("Registration Successful");
    regForm.reset();
  }
});