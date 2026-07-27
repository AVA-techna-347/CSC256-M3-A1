const submitBtn = document.querySelectorAll('.submitBtn');
//ERROR: submitBtn.innerHTML = "submit";
submitBtn.forEach(btn => {
    btn.textContent = "Submit";
})

//===[Functions]===\\

// Get Name
function getName(){
    let getInput = document.getElementById("inName").value.trim();
    let output = document.getElementById("outName");
    if (getInput){
        output.style.color = "#70c8ff";
        output.innerHTML = getInput;
        document.getElementById("inName").value = "";
    }else{
        output.style.color = "#df77ff";
        output.textContent = "(!) Please enter valid information";
    }
    
// Get Major
}function getMajor(){
    let getInput = document.getElementById("inMajor").value.trim();
    let output = document.getElementById("outMajor");
    if (getInput){
        output.style.color = "#70c8ff";
        output.innerHTML = getInput;
        document.getElementById("inMajor").value = "";
    }else{
        output.style.color = "#df77ff";
        output.textContent = "(!) Please enter valid information";
    }

// Get D.o.I
}function getDOI(){
    let getInput = document.getElementById("inDOI").value.trim();
    let output = document.getElementById("outDOI");
    if (getInput){
        output.style.color = "#70c8ff";
        output.innerHTML = getInput;
        document.getElementById("inDOI").value = "";
    }else{
        output.style.color = "#df77ff";
        output.textContent = "(!) Please enter valid information";
    }

// Get D.o.G
}function getDOG(){
    let getInput = document.getElementById("inDOG").value.trim();
    let output = document.getElementById("outDOG");
    if (getInput){
        output.style.color = "#70c8ff";
        output.innerHTML = getInput;
        document.getElementById("inDOG").value = "";
    }else{
        output.style.color = "#df77ff";
        output.textContent = "(!) Please enter valid information";
    }

// Get Email
}function getEmail(){
    let getInput = document.getElementById("inEmail").value.trim();
    let output = document.getElementById("outEmail");
    if (getInput){
        output.style.color = "#70c8ff";
        output.innerHTML = getInput;
        document.getElementById("inEmail").value = "";
    }else{
        output.style.color = "#df77ff";
        output.textContent = "(!) Please enter valid information";
    }

// Open UAT
}function confirmOpen(event, url) {
    event.preventDefault(); // Stop the default link action
    alert("This is a link to an external site");
    // Open the link after alert
    window.location.href = url;
}