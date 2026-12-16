const FORM_ID = "1FAIpQLSe0dPDBtuz7EjGJ76DWgYxIAWEW8Yww1_2YY2eQ5Zz4PXaWzA";

const form = document.getElementById("contestForm");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!form.reportValidity()) {
        return;
    }

    const letter = document.getElementById("letter").value;
    const brand = document.getElementById("brand").value.trim();

    if (!brand.toUpperCase().startsWith(letter)) {
        message.textContent =
            "Brand name must start with " + letter;
        message.className = "error";
        return;
    }

    form.action =
        `https://docs.google.com/forms/d/e/${FORM_ID}/formResponse`;

    form.method = "POST";

    // Open Google's confirmation page in the same tab
    form.target = "_self";

    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";

    form.submit();
});