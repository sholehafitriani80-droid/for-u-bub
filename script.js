/* =========================================
   DATA PASANGAN
========================================= */

// Ganti nama di sini
const namaPasangan = "Kaisar Amin Hutagalung";


// =========================================
// MENAMPILKAN NAMA
// =========================================

const nameElement =
    document.getElementById("name");

nameElement.textContent =
    namaPasangan;


// =========================================
// MEMBUAT HATI TERBANG
// =========================================

function createFloatingHeart() {

    const heart =
        document.createElement("div");

    heart.classList.add(
        "floating-heart"
    );


    // Posisi horizontal acak

    heart.style.left =
        Math.random() * 100 + "vw";


    // Ukuran acak

    const size =
        3 + Math.random() * 4;

    heart.style.width =
        size + "px";

    heart.style.height =
        size + "px";


    // Kecepatan animasi

    const duration =
        8 + Math.random() * 7;

    heart.style.animationDuration =
        duration + "s";


    // Masukkan ke halaman

    document.body.appendChild(
        heart
    );


    // Hapus setelah selesai

    setTimeout(() => {

        heart.remove();

    }, duration * 1000);

}


// =========================================
// JALANKAN ANIMASI
// =========================================

// Hati muncul setiap 1,2 detik

setInterval(
    createFloatingHeart,
    1200
);


// Hati pertama muncul setelah 0,5 detik

setTimeout(
    createFloatingHeart,
    500
);