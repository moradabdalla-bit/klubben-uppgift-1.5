// Hämta element från HTML
const ageInput = document.getElementById('ageInput');
const vipCheck = document.getElementById('vipCheck');
const enterBtn = document.getElementById('enterBtn');

// Lägg till event listener på knappen
enterBtn.addEventListener('click', function() {
    // Hämta värden
    const age = parseInt(ageInput.value);
    const isVIP = vipCheck.checked;
    
    // Kontrollera ålder och VIP-status
    if (age >= 18) {
        alert("Välkommen till Moriska Paviljongen!");
    } else if (age < 18 && isVIP) {
        alert("Välkommen VIP! Du får komma in trots att du är under 18.");
    } else {
        alert("Tyvärr, du måste vara minst 18 år för att komma in.");
    }
});
