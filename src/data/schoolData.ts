import {
  AnnouncementItem,
  CalendarEvent,
  FacilityItem,
  LogicPuzzle,
  MathExplainer,
  MathQuestion,
  ParentTip,
  StoryBook,
  StudentWork,
  TeacherProfile,
} from '../types/school';

export const SCHOOL_IDENTITY = {
  name: 'MIS Nurul Huda Semparuk',
  shortName: 'MIS Nurul Huda',
  level: 'Madrasah Ibtidaiyah Swasta',
  address: 'Desa Seburing, Kecamatan Semparuk, Kabupaten Sambas, Kalimantan Barat',
  establishedYear: 1979,
  nsm: '111261010013',
  npsn: '60722307',
  headmaster: 'Surian, S.Pd.I.',
  totalStudents: 180,
  maleStudents: 101,
  femaleStudents: 79,
  teacherCount: 8,
  phoneDisplay: '0853-8794-9303',
  phoneRaw: '085387949303',
  whatsappUrl: 'https://wa.me/6285387949303',
  email: 'misnurulhuda.semparuk@gmail.com',
  vision:
    'Terwujudnya generasi Madrasah Ibtidaiyah yang berakhlak karimah, cakap literasi dan numerasi, serta cinta tanah air dan budaya lokal Sambas.',
  missions: [
    'Menanamkan pembiasaan ibadah harian, adab Islami, dan kecintaan terhadap Al-Qur’an sejak kelas awal.',
    'Menyelenggarakan pembelajaran membaca, menulis, dan berhitung yang aktif, kontekstual, serta menyenangkan bagi siswa kelas 1 hingga kelas 6.',
    'Mengembangkan budaya literasi madrasah melalui pojok baca kelas, cerita rakyat Kalimantan Barat, dan karya tulis siswa.',
    'Membangun kemitraan yang hangat antara guru dan orang tua dalam mendampingi tumbuh kembang anak di rumah.',
  ],
  history:
    'Berdiri sejak tahun 1979 di Desa Seburing, Kecamatan Semparuk, MIS Nurul Huda hadir sebagai ikhtiar masyarakat setempat untuk menghadirkan pendidikan dasar berciri khas Islam yang ramah anak. Lebih dari empat dekade mengabdi, madrasah ini terus berbenah memadukan nilai akhlak mulia dengan penguatan kecakapan literasi dan numerasi abad ke-21.',
};

export const TEACHERS: TeacherProfile[] = [
  {
    id: 't-1a',
    name: 'Suriati, S.Pd.',
    role: 'Wali Kelas 1A',
    classLabel: 'Kelas 1A',
    focus: 'Pengenalan huruf, suku kata ceria, dan bilangan dasar',
    greeting: 'Selamat datang anak-anak hebat kelas 1A, mari belajar membaca dan berhitung dengan riang gembira.',
  },
  {
    id: 't-1b',
    name: 'Yuni Alfia, S.Pd.',
    role: 'Wali Kelas 1B',
    classLabel: 'Kelas 1B',
    focus: 'Literasi awal, motorik menulis rapi, dan penjumlahan benda konkret',
    greeting: 'Setiap huruf dan angka yang kita pelajari hari ini adalah langkah awal menuju cita-cita mulia.',
  },
  {
    id: 't-2a',
    name: 'Fitriani, S.Psi.',
    role: 'Wali Kelas 2A',
    classLabel: 'Kelas 2A',
    focus: 'Kelancaran membaca nyaring, karakter anak, dan pengurangan bersusun',
    greeting: 'Belajar paling bermakna terjadi ketika hati merasa tenang, dihargai, dan penuh rasa ingin tahu.',
  },
  {
    id: 't-2b',
    name: 'Nurhasanah, S.Pd.I.',
    role: 'Wali Kelas 2B',
    classLabel: 'Kelas 2B',
    focus: 'Kisah teladan Islami, menulis kalimat sederhana, dan perkalian dasar',
    greeting: 'Mari biasakan membaca satu cerita baik setiap hari dan meneladani akhlak mulia.',
  },
  {
    id: 't-3',
    name: 'Ainiza, S.Pd.I.',
    role: 'Wali Kelas 3',
    classLabel: 'Kelas 3',
    focus: 'Pemahaman bacaan, adab bermuamalah, dan pecahan sederhana',
    greeting: 'Anak kelas 3 selalu semangat bertanya, berdiskusi, dan saling membantu teman di kelas.',
  },
  {
    id: 't-4',
    name: 'Rendi Akbar, S.Pd.',
    role: 'Wali Kelas 4',
    classLabel: 'Kelas 4',
    focus: 'Penulisan cerita pendek, literasi digital, dan logika matematika kontekstual',
    greeting: 'Tulislah gagasanmu dengan berani dan pecahkan soal matematika seperti petualangan yang seru.',
  },
  {
    id: 't-5',
    name: 'Ermawati, S.Pd.',
    role: 'Wali Kelas 5',
    classLabel: 'Kelas 5',
    focus: 'Resensi buku, pemecahan masalah bertingkat, dan bangun ruang',
    greeting: 'Membaca membuka jendela dunia, sedangkan berhitung melatih kita mengambil keputusan dengan cermat.',
  },
  {
    id: 't-6',
    name: 'Jusni, S.Pd.I.',
    role: 'Wali Kelas 6',
    classLabel: 'Kelas 6',
    focus: 'Persiapan kelulusan, penulisan karya ilmiah sederhana, dan penguatan karakter',
    greeting: 'Siapkan diri melangkah ke jenjang berikutnya dengan ilmu yang kokoh dan akhlak yang santun.',
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'fac-1',
    name: 'Ruang Kelas Nyaman & Terang',
    description: 'Delapan rombongan belajar yang tertata rapi dengan sudut baca di setiap kelas dan ventilasi alami.',
    capacityOrNote: 'Kelas 1A–6',
  },
  {
    id: 'fac-2',
    name: 'Perpustakaan & Pojok Literasi',
    description: 'Koleksi buku cerita bergambar, kisah nabi, ensiklopedia anak, dan cerita rakyat Kalimantan Barat.',
    capacityOrNote: '450+ Judul Buku',
  },
  {
    id: 'fac-3',
    name: 'Musholla Madrasah',
    description: 'Pusat pembiasaan shalat dhuha, dzuhur berjamaah, serta setoran hafalan surat pendek setiap pagi.',
    capacityOrNote: 'Kapasitas 150 Jamaah',
  },
  {
    id: 'fac-4',
    name: 'Halaman & Lapangan Upacara',
    description: 'Area bermain aman untuk senam pagi, pramuka, olahraga, dan permainan hitung langkah di luar ruang.',
    capacityOrNote: 'Area Terbuka Hijau',
  },
  {
    id: 'fac-5',
    name: 'Alat Peraga Numerasi',
    description: 'Balok satuan, kartu pecahan, papan perkalian kayu, dan timbangan belajar untuk kelas rendah hingga tinggi.',
    capacityOrNote: 'Media Pembelajaran Aktif',
  },
  {
    id: 'fac-6',
    name: 'Ruang UKS & Kebun Madrasah',
    description: 'Layanan pertolongan pertama yang bersih serta kebun tanaman obat dan buah jeruk binaan siswa.',
    capacityOrNote: 'Madrasah Sehat',
  },
];

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'Pembukaan Tantangan Membaca Bulan Desember & Mading Digital',
    date: '10 Desember 2026',
    category: 'Gerakan Literasi',
    summary:
      'Seluruh siswa kelas 1 hingga kelas 6 diajak menyelesaikan minimal 3 buku cerita di Pojok Literasi Digital dan mengirimkan satu karya terbaik.',
    detail:
      'Dalam rangka menumbuhkan kebiasaan membaca 15 menit setiap pagi, madrasah membuka Tantangan Membaca Bulan Desember. Siswa dapat membaca buku cerita rakyat Kalimantan Barat maupun kisah teladan Islami langsung melalui halaman Pojok Literasi, lalu mencatat progres bacaannya. Karya puisi atau cerpen terpilih akan ditampilkan di Mading Digital Madrasah dan mendapat apresiasi saat apel Senin.',
  },
  {
    id: 'ann-2',
    title: 'Jadwal Pra-Pendaftaran PPDB Tahun Ajaran 2027/2028',
    date: '05 Desember 2026',
    category: 'Informasi PPDB',
    summary:
      'Orang tua calon siswa baru dapat berkonsultasi dan mengisi formulir minat pendaftaran secara daring maupun langsung di ruang tata usaha.',
    detail:
      'MIS Nurul Huda Semparuk membuka layanan konsultasi Penerimaan Peserta Didik Baru (PPDB) untuk gelombang awal. Orang tua dipersilakan menyiapkan fotokopi Akta Kelahiran, Kartu Keluarga, serta menghubungi Bapak Surian, S.Pd.I. atau tim panitia melalui WhatsApp resmi madrasah di nomor 0853-8794-9303.',
  },
  {
    id: 'ann-3',
    title: 'Pekan Asesmen Numerasi Ceria Semester Ganjil',
    date: '01 Desember 2026',
    category: 'Akademik',
    summary:
      'Siswa berlatih soal cerita kontekstual dan teka-teki logika angka melalui Arena Numerasi Interaktif bersama wali kelas masing-masing.',
    detail:
      'Untuk membantu siswa menyukai matematika tanpa rasa tegang, latihan harian minggu ini difokuskan pada pemecahan soal cerita kehidupan sehari-hari di Semparuk—seperti menghitung hasil panen jeruk Sambas, pembagian kue lapis, dan pengukuran keliling halaman sekolah.',
  },
];

export const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'ev-1',
    day: '14',
    month: 'DES',
    weekday: 'Senin',
    title: 'Apel Pagi & Apresiasi Duta Baca Kelas 1–6',
    time: '07.15 – 07.45 WIB',
    location: 'Halaman MIS Nurul Huda',
    participants: 'Seluruh Siswa & Dewan Guru',
    description:
      'Penyerahan piagam Sahabat Pustaka bagi siswa yang telah menuntaskan target membaca bulanan dan membacakan satu puisi karya sendiri.',
  },
  {
    id: 'ev-2',
    day: '17',
    month: 'DES',
    weekday: 'Kamis',
    title: 'Lomba Cerdas Cermat Numerasi Ceria',
    time: '08.30 – 10.30 WIB',
    location: 'Aula & Ruang Kelas 4–6',
    participants: 'Perwakilan Kelas 1A hingga Kelas 6',
    description:
      'Permainan beregu menebak pola bilangan, berhitung cepat, dan menyelesaikan soal cerita pasar rakyat secara sportif.',
  },
  {
    id: 'ev-3',
    day: '19',
    month: 'DES',
    weekday: 'Sabtu',
    title: 'Pertemuan Orang Tua & Konsultasi Rapor Literasi',
    time: '08.00 – 11.00 WIB',
    location: 'Ruang Kelas Masing-masing',
    participants: 'Orang Tua/Wali Siswa & Wali Kelas',
    description:
      'Diskusi hangat bersama wali kelas mengenai perkembangan membaca, berhitung, dan kebiasaan ibadah anak selama satu semester.',
  },
  {
    id: 'ev-4',
    day: '22',
    month: 'DES',
    weekday: 'Selasa',
    title: 'Pentas Dongeng Anak & Pameran Mading',
    time: '08.00 – 10.00 WIB',
    location: 'Teras Perpustakaan Madrasah',
    participants: 'Seluruh Siswa MIS Nurul Huda',
    description:
      'Pementasan kisah teladan Islami dan cerita rakyat Kalimantan Barat oleh siswa kelas 3, 4, dan 5 sebelum libur semester.',
  },
];

export const STORY_BOOKS: StoryBook[] = [
  {
    id: 'book-1',
    title: 'Legenda Batu Ballah di Tanah Sambas',
    author: 'Tim Literasi MIS Nurul Huda',
    gradeGroup: '1-3',
    category: 'Cerita Rakyat Kalbar',
    readMinutes: 4,
    coverImage: '/src/assets/images/story_folklore_kalbar_1797128333093.jpg',
    summary:
      'Kisah rakyat dari pesisir Kalimantan Barat yang mengajarkan pentingnya bertutur kata lembut, patuh kepada orang tua, dan saling menyayangi.',
    moralLesson: 'Berkatalah dengan santun dan hormatilah jerih payah ibu serta ayah setiap hari.',
    paragraphs: [
      'Dahulu kala di sebuah kampung hijau di tepi sungai wilayah Sambas, hiduplah seorang ibu yang sabar bersama anak-anaknya. Setiap pagi, sang ibu mendayung sampan kecil menuju kebun untuk mencari bahan makanan demi keluarganya.',
      'Suatu hari, sang ibu menemukan buah hutan yang harum dan membawanya pulang dengan penuh rasa syukur. Ia berpesan agar anak-anaknya makan dengan tertib dan menyisakan bagian yang sama rata untuk semua anggota keluarga.',
      'Namun, salah seorang anak lupa menjaga sikap dan mengucapkan kata-kata yang kurang sopan ketika melihat pembagian makanan. Hati sang ibu terasa sangat sedih mendengar ucapan yang tergesa-gesa itu.',
      'Dari kisah Batu Ballah yang diceritakan turun-temurun di Kalimantan Barat, kita belajar satu pesan berharga: lidah yang lembut dan hati yang penuh terima kasih jauh lebih berharga daripada harta apa pun. Sejak mengenal kisah ini, siswa di Seburing selalu membiasakan ucapan terima kasih dan maaf dengan tulus.',
    ],
  },
  {
    id: 'book-2',
    title: 'Kejujuran Penjual Susu di Waktu Subuh',
    author: 'Nurhasanah, S.Pd.I.',
    gradeGroup: '1-3',
    category: 'Kisah Teladan Islami',
    readMinutes: 3,
    coverImage: '/src/assets/images/story_islamic_exemplary_1797128335267.jpg',
    summary:
      'Teladan nyata seorang anak perempuan salehah pada masa Khalifah Umar bin Khattab yang takut berbohong meskipun tidak ada orang lain melihat.',
    moralLesson: 'Kejujuran adalah perhiasan terbaik seorang pelajar Muslim, di rumah maupun di madrasah.',
    paragraphs: [
      'Langit masih gelap menjelang subuh ketika seorang ibu dan anak perempuannya bersiap mengolah susu perah untuk dijual di pasar. Sang ibu ingin mencampurkan sedikit air ke dalam wadah susu agar jumlahnya terlihat lebih banyak.',
      'Dengan suara lembut namun tegas, sang anak mengingatkan ibunya bahwa Khalifah Umar telah melarang perbuatan curang seperti itu. Sang ibu menjawab bahwa Umar sedang tidur dan tidak mungkin melihat mereka.',
      'Anak perempuan itu tersenyum tenang dan berkata, "Ibu, jika Khalifah Umar tidak melihat kita, sesungguhnya Allah Yang Maha Melihat selalu menyaksikan setiap perbuatan kita."',
      'Keesokan harinya, kisah kejujuran itu didengar langsung oleh Khalifah Umar yang sangat kagum akan keteguhan iman sang anak. Anak yang jujur akan selalu dipercaya oleh teman, guru, dan keluarga.',
    ],
  },
  {
    id: 'book-3',
    title: 'Panen Jeruk Manis di Kebun Seburing',
    author: 'Suriati, S.Pd.',
    gradeGroup: '1-3',
    category: 'Bacaan Ringan Bergambar',
    readMinutes: 3,
    coverImage: '/src/assets/images/story_daily_life_1797128335314.jpg',
    summary:
      'Tika dan Dani membantu paman memanen jeruk Sambas yang ranum sambil belajar berhitung dan berbagi dengan tetangga sekitar.',
    moralLesson: 'Berbagi rezeki membuat hati gembira dan pekerjaan berat terasa ringan jika dilakukan bersama.',
    paragraphs: [
      'Pagi Sabtu yang cerah, Tika dan adiknya Dani berkunjung ke kebun jeruk milik Paman Hasan di pinggir Desa Seburing. Pohon-pohon jeruk tampak berbuah lebat dengan warna kuning keemasan yang segar.',
      'Paman Hasan mengajak mereka memetik jeruk yang sudah matang dan memasukkannya ke dalam keranjang anyaman. "Satu keranjang berisi sepuluh buah jeruk ya, Nak," pesan Paman Hasan sambil tersenyum.',
      'Tika menghitung dengan teliti: satu, dua, tiga, hingga sepuluh buah dalam satu keranjang. Ternyata mereka berhasil mengisi tiga keranjang penuh! Satu keranjang dibawa pulang, satu keranjang untuk kakek, dan satu keranjang lagi dibagikan kepada tetangga.',
      'Sore harinya, seluruh keluarga menikmati jeruk manis Sambas sambil membaca buku cerita bersama di beranda rumah yang sejuk.',
    ],
  },
  {
    id: 'book-4',
    title: 'Asal Mula Sungai Kapuas & Semangat Persatuan',
    author: 'Rendi Akbar, S.Pd.',
    gradeGroup: '4-6',
    category: 'Cerita Rakyat Kalbar',
    readMinutes: 5,
    coverImage: '/src/assets/images/story_folklore_kalbar_1797128333093.jpg',
    summary:
      'Kisah inspiratif dari pedalaman Kalimantan Barat tentang gotong royong warga menjaga aliran sungai agar tetap bersih dan memberi kehidupan.',
    moralLesson: 'Menjaga alam dan sungai adalah wujud rasa syukur kepada Allah atas tanah air yang subur.',
    paragraphs: [
      'Di tanah Kalimantan Barat yang hijau, aliran sungai adalah nadi kehidupan masyarakat sejak ratusan tahun silam. Perahu sampan berlayar mengangkut hasil kebun, ikan sungai, dan anak-anak yang berangkat menuntut ilmu.',
      'Alkisah, di sebuah perkampungan yang subur, musim kemarau panjang pernah membuat aliran air menyurut. Para tetua kampung tidak saling menyalahkan, melainkan duduk bermusyawarah mencari jalan keluar bersama.',
      'Mereka sepakat membersihkan ranting yang menyumbat hulu, menanam kembali pohon-pohon berakar kuat di tepian, dan berjanji tidak membuang limbah ke aliran air. Anak-anak muda pun bergotong royong menanam bibit bambu dan meranti.',
      'Ketika musim hujan tiba, sungai kembali mengalir jernih dan tenang. Dari cerita masyarakat Kalimantan Barat ini, siswa MIS Nurul Huda diajak menjaga kebersihan parit, sungai, dan halaman madrasah setiap hari.',
    ],
  },
  {
    id: 'book-5',
    title: 'Adab Imam Syafi’i dalam Menuntut Ilmu',
    author: 'Jusni, S.Pd.I.',
    gradeGroup: '4-6',
    category: 'Kisah Teladan Islami',
    readMinutes: 5,
    coverImage: '/src/assets/images/story_islamic_exemplary_1797128335267.jpg',
    summary:
      'Bagaimana kecerdasan dan kerendahan hati Imam Syafi’i saat masih belia membuatnya mampu menghafal ribuan ilmu dan menghormati gurunya.',
    moralLesson: 'Ilmu mudah masuk ke hati yang bersih, tekun mencatat, dan selalu memuliakan guru.',
    paragraphs: [
      'Sejak berusia kanak-kanak, Muhammad bin Idris yang kelak dikenal sebagai Imam Syafi’i sudah tumbuh sebagai anak yatim yang sangat gemar membaca dan menulis. Karena keluarganya hidup sederhana, ia kerap mengumpulkan potongan kulit atau tulang bersih untuk mencatat pelajaran.',
      'Suatu ketika saat belajar di majelis Imam Malik di Madinah, Imam Syafi’i membalik halaman kitabnya dengan sangat pelan agar suara kertas tidak mengganggu konsentrasi gurunya. Sikap santun itu langsung menarik perhatian sang guru.',
      'Ia juga terkenal tidak pernah menyia-nyiakan waktu bermain tanpa manfaat. Setiap malam ia membagi waktunya menjadi tiga bagian: sepertiga untuk menulis ilmu, sepertiga untuk beribadah, dan sepertiga untuk beristirahat.',
      'Kisah ini menginspirasi siswa kelas 4, 5, dan 6 di Semparuk bahwa keterbatasan sarana bukan penghalang untuk berprestasi tinggi selama kita memiliki adab dan ketekunan.',
    ],
  },
  {
    id: 'book-6',
    title: 'Catatan Koperasi Kecil Kelas Lima',
    author: 'Ermawati, S.Pd.',
    gradeGroup: '4-6',
    category: 'Bacaan Ringan Bergambar',
    readMinutes: 4,
    coverImage: '/src/assets/images/story_daily_life_1797128335314.jpg',
    summary:
      'Cerita seru siswa kelas 5 yang belajar mencatat pemasukan, pembagian keuntungan, dan kejujuran lewat warung alat tulis di kelas.',
    moralLesson: 'Kemampuan membaca instruksi dan berhitung teliti sangat berguna dalam kehidupan nyata.',
    paragraphs: [
      'Ibu Ermawati mengajak siswa kelas 5 membuka pojok alat tulis sederhana selama jam istirahat. Ada pensil, penghapus, buku tulis bergaris, dan penggaris yang disusun rapi di atas meja kayu.',
      'Fajar bertugas mencatat barang masuk, sedangkan Aisyah mencatat uang pembayaran dan menghitung kembalian dengan cermat. Pada hari pertama, seorang adik kelas membeli dua buku tulis seharga Rp3.500 per buah dengan uang Rp10.000.',
      'Aisyah langsung menghitung dalam hati: dua kali tiga ribu lima ratus sama dengan tujuh ribu rupiah, sehingga kembaliannya tepat tiga ribu rupiah. Semua transaksi dicatat rapi di buku kas kelas.',
      'Di akhir pekan, seluruh keuntungan kecil itu dimasukkan ke kotak infak kelas untuk membantu teman yang membutuhkan perlengkapan sekolah. Belajar matematika ternyata bisa langsung menebar kebaikan!',
    ],
  },
];

export const INITIAL_STUDENT_WORKS: StudentWork[] = [
  {
    id: 'work-1',
    title: 'Pagi Cerah di Halaman Madrasah',
    studentName: 'Aisyah Humaira',
    className: 'Kelas 4',
    type: 'Puisi',
    dateLabel: '08 Desember 2026',
    excerpt: 'Embun pagi menari di daun palem Seburing, langkah kecil kami menuju kelas yang tenang dan terang...',
    fullText:
      'Embun pagi menari di daun palem Seburing,\nLangkah kecil kami menuju kelas yang tenang dan terang.\nSalam terucap lembut kepada Bapak dan Ibu guru,\nMembuka buku cerita penuh cahaya ilmu.\n\nDi MIS Nurul Huda kami belajar bersama,\nMenulis mimpi dengan akhlak mulia,\nMenghitung angka dengan hati gembira,\nSemoga kelak berguna bagi agama dan bangsa.',
  },
  {
    id: 'work-2',
    title: 'Sepeda Baru untuk Adik',
    studentName: 'Muhammad Rifqi',
    className: 'Kelas 5',
    type: 'Cerpen',
    dateLabel: '04 Desember 2026',
    excerpt: 'Sudah tiga bulan Farhan menabung uang jajan di celengan bambu buatan kakek. Hari ini ia ingin membelikan roda baru...',
    fullText:
      'Sudah tiga bulan Farhan menabung uang jajan di celengan bambu buatan kakek di Semparuk. Setiap hari ia menyisihkan Rp2.000 setelah pulang dari madrasah.\n\nKetika celengan dibuka bersama ayah, ternyata terkumpul uang sebanyak Rp120.000! Farhan tidak membeli mainan untuk dirinya sendiri. Ia mengajak ayah pergi ke bengkel sepeda desa untuk memperbaiki sepeda tua milik adiknya yang bannya sudah tipis.\n\nSaat melihat adiknya tersenyum lebar mencoba sepeda yang kembali mulus, hati Farhan terasa hangat melebihi apa pun.',
  },
  {
    id: 'work-3',
    title: 'Ulasan Buku: Legenda Batu Ballah di Tanah Sambas',
    studentName: 'Nadia Safitri',
    className: 'Kelas 6',
    type: 'Resensi Buku',
    dateLabel: '29 November 2026',
    excerpt: 'Cerita rakyat ini sangat menyentuh hati karena mengingatkan kita agar selalu menjaga ucapan kepada orang tua...',
    fullText:
      'Menurut saya, cerita Legenda Batu Ballah di Tanah Sambas adalah bacaan yang sangat bagus untuk teman-teman kelas 1 sampai kelas 6.\n\nBagian yang paling berkesan adalah ketika sang ibu tetap bekerja keras mendayung sampan demi anak-anaknya. Pesan moralnya sangat jelas: kita harus selalu bersyukur, berbicara lembut, dan tidak menyakiti hati ibu atau ayah.\n\nSaya merekomendasikan buku ini karena bahasanya mudah dipahami dan dekat dengan budaya kita di Sambas.',
  },
  {
    id: 'work-4',
    title: 'Sahabat Pena dan Pohon Jeruk',
    studentName: 'Zaki Pratama',
    className: 'Kelas 3',
    type: 'Puisi',
    dateLabel: '25 November 2026',
    excerpt: 'Satu pensil menulis cerita, dua mata membaca bersama, di bawah pohon jeruk yang rindang...',
    fullText:
      'Satu pensil menulis cerita,\nDua mata membaca bersama,\nDi bawah pohon jeruk yang rindang,\nKami berlatih berhitung riang.\n\nSatu tambah dua menjadi tiga,\nIlmu bertambah hati pun lega.',
  },
];

export const MATH_QUESTIONS: MathQuestion[] = [
  // Kelas 1-3
  {
    id: 'mq-1',
    gradeGroup: '1-3',
    topic: 'Penjumlahan Kontekstual',
    contextTag: 'Kebun Seburing',
    question:
      'Di halaman MIS Nurul Huda ada 14 pot bunga hijau dan 12 pot bunga kuning. Berapa jumlah seluruh pot bunga tersebut?',
    options: ['24 pot', '26 pot', '28 pot', '25 pot'],
    correctIndex: 1,
    explanation: '14 + 12 = (10 + 10) + (4 + 2) = 20 + 6 = 26 pot bunga.',
  },
  {
    id: 'mq-2',
    gradeGroup: '1-3',
    topic: 'Pengurangan Sederhana',
    contextTag: 'Pojok Baca Kelas',
    question:
      'Rak buku kelas 2A berisi 35 buku cerita. Sebanyak 12 buku sedang dipinjam siswa. Berapa sisa buku yang masih ada di rak?',
    options: ['23 buku', '22 buku', '27 buku', '21 buku'],
    correctIndex: 0,
    explanation: '35 - 12 = 23 buku. Kita kurangkan satuannya dulu (5 - 2 = 3), lalu puluhannya (30 - 10 = 20).',
  },
  {
    id: 'mq-3',
    gradeGroup: '1-3',
    topic: 'Perkalian Dasar',
    contextTag: 'Buah Jeruk Sambas',
    question:
      'Ibu membeli 4 keranjang kecil jeruk Sambas. Setiap keranjang berisi 6 buah jeruk. Berapa jumlah seluruh buah jeruk?',
    options: ['18 buah', '20 buah', '24 buah', '28 buah'],
    correctIndex: 2,
    explanation: '4 kelompok berisi 6 buah sama dengan 6 + 6 + 6 + 6 = 4 × 6 = 24 buah jeruk.',
  },
  {
    id: 'mq-4',
    gradeGroup: '1-3',
    topic: 'Mengenal Waktu & Ibadah',
    contextTag: 'Kegiatan Harian',
    question:
      'Kegiatan membaca pagi dimulai pukul 07.00 dan berlangsung selama 30 menit. Pukul berapakah kegiatan membaca selesai?',
    options: ['07.15', '07.30', '07.45', '08.00'],
    correctIndex: 1,
    explanation: 'Dari pukul 07.00 ditambah 30 menit menjadi pukul 07.30.',
  },
  {
    id: 'mq-5',
    gradeGroup: '1-3',
    topic: 'Nilai Uang Rupiah',
    contextTag: 'Kantin Sehat',
    question:
      'Rina membeli satu penghapus seharga Rp1.500 dan satu pensil seharga Rp2.500. Berapa total uang yang harus dibayar Rina?',
    options: ['Rp3.000', 'Rp3.500', 'Rp4.000', 'Rp4.500'],
    correctIndex: 2,
    explanation: 'Rp1.500 + Rp2.500 = Rp4.000.',
  },
  // Kelas 4-6
  {
    id: 'mq-6',
    gradeGroup: '4-6',
    topic: 'Operasi Hitung Campuran',
    contextTag: 'Data Siswa Madrasah',
    question:
      'MIS Nurul Huda memiliki 101 siswa putra dan 79 siswa putri. Jika seluruh siswa dibagi rata ke dalam 6 tingkatan kelas, berapa rata-rata siswa per tingkat?',
    options: ['28 siswa', '30 siswa', '32 siswa', '34 siswa'],
    correctIndex: 1,
    explanation: 'Total siswa = 101 + 79 = 180 siswa. Kemudian 180 ÷ 6 = 30 siswa per tingkat.',
  },
  {
    id: 'mq-7',
    gradeGroup: '4-6',
    topic: 'Pecahan & Pembagian Adil',
    contextTag: 'Kuliner Khas Sambas',
    question:
      'Sebuah kue lapis legit dipotong menjadi 12 bagian sama besar. Jika Fatimah mengambil 3 potong untuk adiknya, pecahan berapakah yang diambil Fatimah?',
    options: ['1/3', '1/4', '1/6', '2/5'],
    correctIndex: 1,
    explanation: '3 dari 12 bagian ditulis 3/12. Jika disederhanakan dengan membagi pembilang dan penyebut dengan 3, hasilnya 1/4.',
  },
  {
    id: 'mq-8',
    gradeGroup: '4-6',
    topic: 'Keliling Bangun Datar',
    contextTag: 'Lapangan Madrasah',
    question:
      'Lapangan upacara berbentuk persegi panjang memiliki panjang 24 meter dan lebar 16 meter. Berapakah keliling lapangan tersebut?',
    options: ['40 meter', '64 meter', '80 meter', '96 meter'],
    correctIndex: 2,
    explanation: 'Keliling persegi panjang = 2 × (panjang + lebar) = 2 × (24 + 16) = 2 × 40 = 80 meter.',
  },
  {
    id: 'mq-9',
    gradeGroup: '4-6',
    topic: 'Persentase & Diskon',
    contextTag: 'Toko Buku Semparuk',
    question:
      'Harga sebuah kamus anak adalah Rp40.000. Karena pekan literasi, toko memberi potongan harga 25%. Berapa harga kamus setelah diskon?',
    options: ['Rp30.000', 'Rp32.000', 'Rp35.000', 'Rp28.000'],
    correctIndex: 0,
    explanation: 'Diskon 25% dari Rp40.000 = 1/4 × 40.000 = Rp10.000. Jadi harga bayar = 40.000 - 10.000 = Rp30.000.',
  },
  {
    id: 'mq-10',
    gradeGroup: '4-6',
    topic: 'Jarak, Kecepatan & Waktu',
    contextTag: 'Perjalanan ke Sekolah',
    question:
      'Zaid bersepeda dari rumah menuju MIS Nurul Huda sejauh 3 km dengan waktu tempuh 15 menit. Jika jarak diperpanjang menjadi 6 km dengan kecepatan tetap, berapa menit waktu tempuhnya?',
    options: ['20 menit', '25 menit', '30 menit', '45 menit'],
    correctIndex: 2,
    explanation: '6 km adalah dua kali lipat dari 3 km, sehingga waktunya juga dua kali lipat: 2 × 15 menit = 30 menit.',
  },
];

export const LOGIC_PUZZLES: LogicPuzzle[] = [
  {
    id: 'lp-1',
    gradeGroup: '1-3',
    title: 'Lompatan Angka Katak Sungai',
    instruction: 'Perhatikan pola lompatan angka berikut, lalu pilih angka yang tepat untuk mengisi kotak kosong.',
    sequence: [2, 4, 6, null, 10],
    choices: [7, 8, 9],
    answer: 8,
    hint: 'Setiap melangkah ke kanan, angkanya selalu bertambah 2.',
    explanation: 'Pola bilangan genap bertambah +2 setiap langkah: 2, 4, 6, 8, 10.',
  },
  {
    id: 'lp-2',
    gradeGroup: '1-3',
    title: 'Barisan Kelipatan Lima',
    instruction: 'Temukan angka yang hilang pada deretan kotak bilangan di bawah ini.',
    sequence: [5, 10, null, 20, 25],
    choices: [12, 15, 18],
    answer: 15,
    hint: 'Hitung dengan kelipatan lima seperti jari satu tangan.',
    explanation: 'Setiap kotak bertambah 5: 5 + 5 = 10, 10 + 5 = 15, 15 + 5 = 20.',
  },
  {
    id: 'lp-3',
    gradeGroup: '4-6',
    title: 'Pola Tangga Bilangan Bertingkat',
    instruction: 'Amati selisih antar angka yang semakin membesar. Angka berapakah yang mengisi kotak kosong?',
    sequence: [3, 6, 10, 15, null],
    choices: [20, 21, 22],
    answer: 21,
    hint: 'Selisihnya berturut-turut adalah +3, +4, +5, lalu selanjutnya...',
    explanation: '3 (+3) → 6 (+4) → 10 (+5) → 15 (+6) → 21.',
  },
  {
    id: 'lp-4',
    gradeGroup: '4-6',
    title: 'Kode Lipat Ganda Bilangan',
    instruction: 'Setiap kotak ke kanan nilainya dikalikan dua. Pilih nilai yang tepat untuk melengkapi barisan!',
    sequence: [3, 6, 12, null, 48],
    choices: [18, 24, 36],
    answer: 24,
    hint: 'Kalikan bilangan ketiga (12) dengan angka 2.',
    explanation: '12 × 2 = 24, dan 24 × 2 = 48. Ini disebut barisan geometri kelipatan dua.',
  },
];

export const MATH_EXPLAINERS: MathExplainer[] = [
  {
    id: 'exp-1',
    title: 'Perkalian Mudah dengan Kelompok Benda',
    gradeGroup: '1-3',
    durationLabel: '4 Langkah Visual',
    summary: 'Memahami arti 3 × 4 bukan sekadar hafalan, melainkan penjumlahan berulang dari 3 keranjang berisi 4 jeruk.',
    steps: [
      {
        label: 'Langkah 1: Siapkan Kelompok',
        narration: 'Bayangkan kita punya 3 keranjang di kebun jeruk Seburing. Angka pertama (3) menunjukkan banyaknya keranjang.',
        equation: '3 keranjang × ? jeruk',
        visualType: 'groups',
        visualData: { groupCount: 3, itemsPerGroup: 1, stepNote: 'Ada 3 keranjang kosong yang siap diisi.' },
      },
      {
        label: 'Langkah 2: Isi Setiap Keranjang',
        narration: 'Sekarang kita isi setiap keranjang dengan tepat 4 buah jeruk manis yang sama banyaknya.',
        equation: '4 + 4 + 4',
        visualType: 'groups',
        visualData: { groupCount: 3, itemsPerGroup: 4, stepNote: 'Setiap keranjang berisi 4 butir jeruk.' },
      },
      {
        label: 'Langkah 3: Hitung Gabungan',
        narration: 'Keranjang pertama dan kedua berjumlah 8 jeruk. Ditambah keranjang ketiga menjadi 12 jeruk seluruhnya.',
        equation: '3 × 4 = 12',
        visualType: 'groups',
        visualData: { groupCount: 3, itemsPerGroup: 4, stepNote: 'Total seluruh jeruk adalah 12 buah.' },
      },
    ],
  },
  {
    id: 'exp-2',
    title: 'Mengenal Pecahan Lewat Kue Lapis',
    gradeGroup: '1-3',
    durationLabel: '3 Langkah Visual',
    summary: 'Belajar membedakan pembilang dan penyebut menggunakan potongan kue yang dibagi sama besar.',
    steps: [
      {
        label: 'Langkah 1: Satu Loyang Utuh',
        narration: 'Satu buah kue utuh belum dipotong bernilai 1 bagian penuh. Sebelum berbagi, kita potong menjadi bagian sama besar.',
        equation: '1 Loyang Utuh',
        visualType: 'fraction',
        visualData: { shadedParts: 4, totalParts: 4, stepNote: '4 dari 4 bagian masih lengkap.' },
      },
      {
        label: 'Langkah 2: Ambil Satu Potong',
        narration: 'Jika kue dipotong menjadi 4 bagian sama rata dan kamu mengambil 1 potong, maka bagianmu adalah 1 per 4.',
        equation: '1 / 4 (Seperempat)',
        visualType: 'fraction',
        visualData: { shadedParts: 1, totalParts: 4, stepNote: '1 bagian terpilih dari total 4 potongan.' },
      },
      {
        label: 'Langkah 3: Ambil Tiga Potong',
        narration: 'Jika 3 potong dibagikan kepada teman sekelas, maka bagian yang dibagikan bernilai 3 per 4.',
        equation: '3 / 4 (Tiga Perempat)',
        visualType: 'fraction',
        visualData: { shadedParts: 3, totalParts: 4, stepNote: 'Pembilang = 3 (bagian diambil), Penyebut = 4 (total potongan).' },
      },
    ],
  },
  {
    id: 'exp-3',
    title: 'Pembagian Adil Langkah demi Langkah',
    gradeGroup: '4-6',
    durationLabel: '3 Langkah Visual',
    summary: 'Cara cepat memahami pembagian 96 ÷ 4 dengan memecah puluhan dan satuan secara logis.',
    steps: [
      {
        label: 'Langkah 1: Pecah Nilai Tempat',
        narration: 'Angka 96 dapat kita pecah menjadi bilangan yang mudah dibagi 4, yaitu 80 dan 16.',
        equation: '96 = 80 + 16',
        visualType: 'division',
        visualData: { dividend: 96, divisor: 4, stepNote: 'Memilih 80 karena 80 adalah kelipatan 4 yang dekat.' },
      },
      {
        label: 'Langkah 2: Bagi Masing-masing Bagian',
        narration: 'Bagilah 80 dengan 4 hasilnya 20. Lalu bagilah sisa 16 dengan 4 hasilnya 4.',
        equation: '(80 ÷ 4) + (16 ÷ 4) = 20 + 4',
        visualType: 'division',
        visualData: { dividend: 96, divisor: 4, stepNote: '20 kelompok dari puluhan + 4 kelompok dari satuan.' },
      },
      {
        label: 'Langkah 3: Jumlahkan Hasilnya',
        narration: 'Gabungkan kedua hasil bagi tersebut. Jadi 96 dibagi 4 tepat sama dengan 24 tanpa sisa!',
        equation: '96 ÷ 4 = 24',
        visualType: 'division',
        visualData: { dividend: 96, divisor: 4, stepNote: 'Cek ulang: 24 × 4 = 96. Tepat sekali!' },
      },
    ],
  },
  {
    id: 'exp-4',
    title: 'Keliling Halaman Persegi Panjang',
    gradeGroup: '4-6',
    durationLabel: '3 Langkah Visual',
    summary: 'Memahami konsep keliling bangun datar dengan membayangkan berjalan mengelilingi tepi lapangan sekolah.',
    steps: [
      {
        label: 'Langkah 1: Ukur Panjang & Lebar',
        narration: 'Halaman baca memiliki sisi panjang 12 meter dan sisi lebar 8 meter. Sisi yang berhadapan sama panjang.',
        equation: 'p = 12 m, l = 8 m',
        visualType: 'perimeter',
        visualData: { length: 12, width: 8, stepNote: 'Ada 2 sisi panjang (12 m) dan 2 sisi lebar (8 m).' },
      },
      {
        label: 'Langkah 2: Jumlahkan Keempat Sisi',
        narration: 'Keliling berarti jarak berjalan menyusuri seluruh pinggiran luarnya: 12 + 8 + 12 + 8.',
        equation: 'K = 12 + 8 + 12 + 8',
        visualType: 'perimeter',
        visualData: { length: 12, width: 8, stepNote: 'Setiap sisi dijumlahkan satu kali mengelilingi tepi.' },
      },
      {
        label: 'Langkah 3: Rumus Ringkas Keliling',
        narration: 'Lebih cepatnya, kita jumlahkan dulu panjang dan lebar (12 + 8 = 20), lalu kalikan 2 menjadi 40 meter.',
        equation: 'K = 2 × (12 + 8) = 40 m',
        visualType: 'perimeter',
        visualData: { length: 12, width: 8, stepNote: 'Total jarak mengelilingi halaman adalah 40 meter.' },
      },
    ],
  },
];

export const PARENT_TIPS: ParentTip[] = [
  {
    id: 'tip-1',
    gradeGroup: '1-3',
    pillar: 'Literasi',
    title: 'Membaca Nyaring 10 Menit Sebelum Tidur',
    description:
      'Bacakan cerita dengan intonasi hangat sambil menunjuk kata demi kata. Tanyakan tokoh mana yang paling disukai anak untuk melatih daya ingatnya.',
    dailyAction: 'Pilih 1 cerita ringan dari Pojok Literasi setiap malam.',
  },
  {
    id: 'tip-2',
    gradeGroup: '1-3',
    pillar: 'Numerasi',
    title: 'Berhitung dengan Benda Nyata di Dapur',
    description:
      'Libatkan anak menghitung jumlah gelas, sendok, atau buah jeruk sebelum makan. Latihan konkret membuat anak memahami angka tanpa takut salah.',
    dailyAction: 'Ajak anak mengelompokkan benda 2-an atau 5-an.',
  },
  {
    id: 'tip-3',
    gradeGroup: '4-6',
    pillar: 'Literasi',
    title: 'Menceritakan Ulang Isi Bacaan dengan Bahasa Sendiri',
    description:
      'Setelah anak selesai membaca buku, mintalah ia menceritakan kembali awal, inti, dan hikmah cerita dalam tiga kalimat sederhana.',
    dailyAction: 'Diskusikan nilai akhlak dari bacaan setiap akhir pekan.',
  },
  {
    id: 'tip-4',
    gradeGroup: '4-6',
    pillar: 'Numerasi',
    title: 'Belajar Belanja Hemat & Pecahan Saat ke Pasar',
    description:
      'Beri kesempatan anak menghitung total belanjaan harian, uang kembalian, atau pembagian kue di rumah menggunakan pecahan sederhana.',
    dailyAction: 'Latih perkiraan total harga sebelum membayar di kasir.',
  },
];

export const PPDB_INFO = {
  academicYear: '2027/2028',
  waveName: 'Gelombang Awal & Konsultasi Orang Tua',
  period: 'Desember 2026 – Juni 2027',
  requirements: [
    'Berusia minimal 6 tahun pada bulan Juli tahun ajaran berjalan (prioritas 7 tahun).',
    'Menyerahkan fotokopi Akta Kelahiran calon peserta didik (2 lembar).',
    'Menyerahkan fotokopi Kartu Keluarga (KK) terbaru (2 lembar).',
    'Pas foto berwarna ukuran 3×4 cm sebanyak 4 lembar.',
    'Fotokopi ijazah/surat keterangan RA atau TK (apabila ada).',
  ],
  steps: [
    {
      step: '01. Konsultasi & Pengambilan Formulir',
      detail: 'Orang tua dapat menghubungi panitia lewat WhatsApp 0853-8794-9303 atau mengisi formulir minat online di halaman ini.',
    },
    {
      step: '02. Penyerahan Berkas di Madrasah',
      detail: 'Membawa berkas fotokopi persyaratan ke ruang tata usaha MIS Nurul Huda di Desa Seburing pada hari kerja pukul 07.30–12.00 WIB.',
    },
    {
      step: '03. Silaturahmi & Pemetaan Kesiapan Belajar',
      detail: 'Pertemuan hangat antara guru, orang tua, dan calon siswa untuk mengenal minat baca-tulis tanpa tes yang membebani anak.',
    },
  ],
};
