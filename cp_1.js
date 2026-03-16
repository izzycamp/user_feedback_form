const form = document.getElementById("feedback-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const commentsInput = document.getElementById("comments");

const charCount = document.getElementById("char-count");
const validationMessage = document.getElementById("validation-message");
const feedbackDisplay = document.getElementById("feedback-display");
const formContainer = document.getElementById("form-container");

commentsInput.addEventListener("input", () => {
    charCount.textContent = commentsInput.value.length + " characters";
});


form.addEventListener("mouseover", function(event){

    if(event.target.matches("input, textarea")){
        const tooltip = event.target.nextElementSibling;
        tooltip.textContent = event.target.dataset.tooltip;
        tooltip.style.display = "block";
    }

});

form.addEventListener("mouseout", function(event){

    if(event.target.matches("input, textarea")){
        const tooltip = event.target.nextElementSibling;
        tooltip.style.display = "none";
    }

});


form.addEventListener("submit", function(event){

    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const comments = commentsInput.value.trim();

    if(name === "" || email === "" || comments === ""){
        validationMessage.textContent = "All fields must be filled out.";
        return;
    }

    validationMessage.textContent = "";

    const feedbackItem = document.createElement("div");
    feedbackItem.classList.add("feedback-item");

    feedbackItem.innerHTML = `
        <strong>${name}</strong> (${email})
        <p>${comments}</p>
    `;

    feedbackDisplay.appendChild(feedbackItem);

    form.reset();
    charCount.textContent = "0 characters";

});

form.addEventListener("click", function(event){
    event.stopPropagation();
});

formContainer.addEventListener("click", function(){
    console.log("Background clicked");
});