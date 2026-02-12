/**
 * Fungsi untuk mengubah nama user secara dinamis
 */
function replaceName() {
    const nameElement = document.getElementById("user-name");
    if (nameElement) {
        nameElement.innerText = "Nizar Abdul";
    }
}

/**
 * Fungsi validasi form pesan
 */
function validateForm() {
    const form = document.forms["message-form"];
    const nama = form["nama"].value;
    const email = form["email"].value;
    const telepon = form["telepon"].value;
    const pesan = form["pesan"].value;

    if (nama === "" || email === "" || telepon === "" || pesan === "") {
        alert("Mohon lengkapi semua kolom formulir.");
        return false; 
    }

    displayResult(nama, email, telepon, pesan);
    return false; 
}

/**
 * Fungsi untuk menampilkan hasil input ke UI
 */
function displayResult(nama, email, telepon, pesan) {
    const resultContainer = document.getElementById("result-container");
    
    document.getElementById("res-nama").innerText = nama;
    document.getElementById("res-email").innerText = email;
    document.getElementById("res-tel").innerText = telepon;
    document.getElementById("res-pesan").innerText = pesan;

    resultContainer.style.display = "block";
    
    // Reset form setelah submit
    document.forms["message-form"].reset();

    // Scroll otomatis ke kotak hasil
    resultContainer.scrollIntoView({ behavior: 'smooth' });
}

/**
 * Inisialisasi fungsi saat DOM selesai dimuat
 */
document.addEventListener("DOMContentLoaded", function() {
    replaceName();
});
