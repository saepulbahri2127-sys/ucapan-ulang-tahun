// 1. Pesan Romantis yang Akan Ditampilkan Bertahap
const namaDoi = "Sayang"; // Ganti dengan nama panggilan doi
const pesanUltah = [
    `Selamat ulang tahun yang ke-20, ${namaDoi}! 🎉💖`,
    "Terima kasih sudah lahir dan mewarnai hari-hariku.",
    "Semoga di usia yang baru ini, kamu selalu diberi kebahagiaan, kesehatan, dan kemudahan dalam meraih mimpi-mimpimu.",
    "Aku bersyukur banget bisa ada di samping kamu sampai detik ini.",
    "I love you today, tomorrow, and always! 🥰✨"
];

let indexPesan = 0;
let indexKarakter = 0;
const elemenTeks = document.getElementById("teks-ucapan");

// 2. Fungsi Efek Ketik (Typing Effect)
function ketikPesan() {
    if (indexPesan < pesanUltah.length) {
        let kalimatSaatIni = pesanUltah[indexPesan];
        
        if (indexKarakter < kalimatSaatIni.length) {
            elemenTeks.innerHTML += kalimatSaatIni.charAt(indexKarakter);
            indexKarakter++;
            setTimeout(ketikPesan, 50); // Kecepatan mengetik (ms)
        } else {
            // Setelah satu kalimat selesai diketik, beri jeda lalu lanjut ke paragraf baru
            elemenTeks.innerHTML += "<br><br>";
            indexPesan++;
            indexKarakter = 0;
            setTimeout(ketikPesan, 800); // Jeda antar kalimat
        }
    } else {
        // Setelah semua pesan selesai diketik, munculkan efek love hujan!
        buatHujanLove();
    }
}

// 3. Fungsi Animasi Hujan Love / Hati di Layar
function buatHujanLove() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart-drop");
        heart.innerHTML = "❤️";
        
        // Posisi acak dari kiri ke kanan
        heart.style.left = Math.random() * 100 + "vw";
        // Ukuran acak
        heart.style.fontSize = Math.random() * 20 + 15 + "px";
        // Durasi jatuh acak
        heart.style.animationDuration = Math.random() * 3 + 2 + "s";
        
        document.body.appendChild(heart);

        // Hapus elemen setelah selesai jatuh biar browser gak berat
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 300);
}

// 4. Jalankan Fungsi Saat Halaman/Tombol Di-klik
document.addEventListener("DOMContentLoaded", () => {
    // Jalankan efek ketik otomatis begitu halaman selesai dimuat
    ketikPesan();
});
