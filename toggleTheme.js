// Credit: Microsoft Edge search

//===[Variables]===\\

const body = document.body;
let button = document.querySelectorAll("button");
const toggleBtn = document.getElementById('themeBtn');
let header = document.querySelectorAll("header");
// Load saved theme from localStorage
const savedTheme = localStorage.getItem('theme');

//===[Programming]===\\

if (savedTheme) {
    body.className = savedTheme;
    button.forEach(btn => {
        btn.className = savedTheme;
    })
    header.forEach(hdr => {
        hdr.className = savedTheme;
    })
    updateButtonText();
}else{
    body.className = "dark";
    button.forEach(btn => {
        btn.className = "dark";
    })
    header.forEach(hdr => {
        hdr.className = "dark";
    })
    updateButtonText();
}

// Toggle theme on button click
toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark');
    body.classList.toggle('light');
    
    // Save current theme
    localStorage.setItem('theme', body.className);

    // toggle button theme and save
    button.forEach(btn =>{
        btn.classList.toggle('light');
        btn.classList.toggle('dark');
        localStorage.setItem('theme', btn.className);
    })
    header.forEach(hdr => {
        hdr.classList.toggle('light');
        hdr.classList.toggle('dark');
        localStorage.setItem('theme', hdr.className);
    })
    
    updateButtonText();
});

//===[Functions]===\\

// Update button text based on current theme
function updateButtonText() {
    if (body.classList.contains('dark')) {
        toggleBtn.textContent = 'Switch to Light Mode';
    } else {
        toggleBtn.textContent = 'Switch to Dark Mode';
    }
}