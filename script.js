document.addEventListener('DOMContentLoaded', function() {
    const buyButtons = document.querySelectorAll('.buy-button');
    const mobileBuyNow = document.getElementById('mobileBuyNow');
    const whatsappNumber = '085882652943'; // Nomor WhatsApp Anda

    // Fungsi untuk membuat pesan WhatsApp
    function createWhatsAppLink(productName) {
        const message = `Halo Timepiece, saya tertarik dengan produk *${productName}*. Bisakah saya mendapatkan informasi lebih lanjut mengenai ketersediaan dan harga?`;
        // Encode URI untuk memastikan spasi dan karakter khusus aman
        const encodedMessage = encodeURIComponent(message);
        return `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    }

    // Event listener untuk tombol 'Beli Sekarang' di Product Card
    buyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.getAttribute('data-name');
            const whatsappLink = createWhatsAppLink(productName);
            
            // Arahkan ke WhatsApp
            window.open(whatsappLink, '_blank');
        });
    });

    // Event listener untuk Tombol Fixed Bottom Mobile
    // Di sini, kita akan mengarahkan ke WhatsApp untuk pertanyaan umum, karena ini adalah tombol umum.
    if (mobileBuyNow) {
        mobileBuyNow.addEventListener('click', function(e) {
            e.preventDefault();
            const defaultMessage = `Halo Timepiece, saya ingin bertanya tentang koleksi jam tangan mewah Anda.`;
            const encodedDefaultMessage = encodeURIComponent(defaultMessage);
            const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodedDefaultMessage}`;
            
            window.open(whatsappLink, '_blank');
        });
    }

    // Sederhana Mobile Menu Toggle (Pengembangan lebih lanjut diperlukan di CSS)
    const menuToggle = document.querySelector('.menu-toggle');
    const desktopNav = document.querySelector('.desktop-nav');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            // Anda perlu menambahkan logika CSS untuk menampilkan/menyembunyikan menu di mobile
            // Misalnya: desktopNav.classList.toggle('active');
            alert('Fungsi menu mobile toggle siap dikembangkan!');
        });
    }

    // Opsi: Menambahkan animasi scroll reveal atau paralaks ringan untuk kesan mewah
    // Untuk saat ini, kita fokus pada fungsionalitas utama.

});