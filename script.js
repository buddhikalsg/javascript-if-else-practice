const ageForm = document.getElementById("ageForm");
const myText = document.getElementById("myText");
const resultElement = document.getElementById("resultElement");

ageForm.onsubmit = function(event) {

    event.preventDefault();

    const age = Number(myText.value);

    if (myText.value.trim() === "") {
        resultElement.textContent = "Please enter your age.";
        resultElement.className = "error";
        
    }
    else if (!Number.isInteger(age)) {
        resultElement.textContent = "Please enter a valid whole number.";
        resultElement.className = "error";
    }
    else if (age < 0) {
        resultElement.textContent = "Age cannot be negative.";
        resultElement.className = "error";
    }
    else if (age >= 100) {
        resultElement.textContent = "You are not eligible to enter this site.";
        resultElement.className = "error";
    }
    else if (age >= 18) {
        resultElement.textContent = "You are eligible to enter this site.";
        resultElement.className = "success";
    }
    else {
        resultElement.textContent = "Access denied. You must be 18 or older.";
        resultElement.className = "error";
    }

};

