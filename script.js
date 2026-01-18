function getName() {
    return document.getElementById("nameInput").value.trim();
}

function goYes() {
    let name = getName();
    if(name === "") {
        showAlert("Oops!", "Please enter your name!");
        return;
    }
    localStorage.setItem("crushName", name);
    window.location.href = "yes.html";
}

function goNo() {
    let name = getName();
    if(name === "") {
        showAlert("Oops!", "Please enter your name!");
        return;
    }
    localStorage.setItem("crushName", name);
    window.location.href = "no.html";
}

function showAlert(title, text){
    document.getElementById("alertTitle").innerText = title;
    document.getElementById("alertText").innerText = text;
    new bootstrap.Modal(document.getElementById("alertModal")).show();
}
