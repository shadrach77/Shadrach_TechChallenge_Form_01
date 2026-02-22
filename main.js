const nameInput = document.getElementById("name");
const nameInputGroup = document.getElementById("form-group-name");
const emailInput = document.getElementById("email");
const emailInputGroup = document.getElementById("form-group-email");
const genderInputGroup = document.getElementById("form-group-gender");
const form = document.querySelector("form");
const formSubmitButton = document.getElementById("form-submit-button");

//Append error to a form group element
const showError = (groupElement, message) => {
  const errorDiv = document.createElement("div");
  errorDiv.classList.add("error-message");

  const img = document.createElement("img");
  img.src = "./images/alert-icon.svg";
  img.alt = "alert-icon";
  errorDiv.appendChild(img);

  const text = document.createElement("span");
  text.textContent = message;
  errorDiv.appendChild(text);

  groupElement.appendChild(errorDiv);
};

//Clear error in a group element
const clearErrors = (groupElement) => {
  groupElement
    .querySelectorAll(".error-message")
    .forEach((element) => element.remove());
};

//Validate if name is filled
const validateName = () => {
  clearErrors(nameInputGroup);
  if (nameInput.value.trim() === "") {
    showError(nameInputGroup, "Name is required");
    return false;
  }
  return true;
};

nameInput.addEventListener("keyup", () => {
  validateName();
});

//Validat if email is valid through regex and whether it's filled
const validateEmail = () => {
  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  clearErrors(emailInputGroup);

  const value = emailInput.value.trim();

  if (value === "") {
    showError(emailInputGroup, "Email is required");
    return false;
  } else if (!emailRegex.test(value)) {
    showError(emailInputGroup, "Email is invalid");
    return false;
  }
  return true;
};

emailInput.addEventListener("keyup", () => {
  validateEmail();
});

//Show error on submit if gender is not picked
form.addEventListener("submit", (e) => {
  clearErrors(genderInputGroup);

  //Recheck is name and email already valid. If not, prevent form from submitting.
  const isNameValid = validateName();
  const isEmailValid = validateEmail();

  if (!isNameValid || !isEmailValid) {
    e.preventDefault();
  }

  if (!document.querySelector('input[name="gender"]:checked')) {
    e.preventDefault();
    showError(genderInputGroup, "Please select a gender");
  }
});

//Hide any gender error on changes
document.querySelectorAll('input[name="gender"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    clearErrors(genderInputGroup);
  });
});
