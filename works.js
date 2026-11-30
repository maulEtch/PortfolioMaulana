tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Inter"', 'sans-serif'],
                heading: ['"Plus Jakarta Sans"', 'sans-serif'],
            },
            colors: {
                cream: '#FAF9F6',
                beige: '#F2EFE9',
                charcoal: '#1C1B19',
                slate: '#68645E',
                olive: {
                    DEFAULT: '#4A553B',
                    hover: '#3A432E',
                    soft: '#E7EAE2'
                }
            }
        }
    }
};
const WORKS_DATA = [
    {
        title: 'AI Customer Web Wedding',
        category: 'ai-web',
        categoryName: 'AI Web App',
        icon: 'fa-comments',
        coverImage: 'wedding-preview.jpg',
        fallbackImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
        gallery: [
            {
                src: 'coverWed.png',
                fallback: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
                caption: 'Cover Undangan & Personalisasi Tamu'
            },
            {
                src: 'jepretMoments.png',
                fallback: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
                caption: 'Capture The Moments (Photo Booth Kamera)'
            },
            {
                src: 'RsvpMoments.png',
                fallback: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',
                caption: 'RSVP & Rekap Statistik Kehadiran'
            }
        ],
        summary: 'Website undangan pernikahan interaktif lengkap dengan sapaan tamu otomatis, musik latar, photo booth kamera, dan sistem RSVP.',
        features: [
            'Nama tamu otomatis tampil dan mengisi form lewat link khusus',
            'Jepret kamera atau unggah foto berbingkai emas lalu unduh',
            'Konfirmasi kehadiran dengan rekap tamu dan daftar doa otomatis'
        ],
        demoNote: 'Undangan digital tanpa backend dengan otomatisasi sapaan tamu, rekap RSVP, dan foto momen.'
    },
    {
        title: 'AI Document Summarizer',
        category: 'ai-web',
        categoryName: 'AI Web App',
        icon: 'fa-file-lines',
        summary: 'Alat bantu web untuk merangkum dokumen panjang dan catatan rapat menjadi poin-poin inti yang mudah dipahami.',
        features: [
            'Ekstraksi poin penting dan daftar tindak lanjut (action items)',
            'Tampilan baca dua kolom yang rapi dan bebas gangguan',
            'Dukungan ringkasan dalam Bahasa Indonesia & Inggris'
        ],
        demoNote: 'Mempercepat proses peninjauan laporan panjang menjadi ringkasan padat dalam satu layar.'
    }
];