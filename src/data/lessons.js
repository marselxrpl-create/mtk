/**
 * MathLab Curriculum Data & Lessons
 * Covers Linear, Quadratic, Composition/Inverse, and Linear Programming
 */

export const MODULES_INFO = [
  {
    id: 'linear',
    title: 'Fungsi Linear',
    subtitle: 'Persamaan Garis, Gradien & Titik Potong',
    desc: 'Pelajari konsep gradien, hubungan dua variabel, serta visualisasikan pergeseran garis lurus secara dinamis.',
    icon: 'TrendingUp',
    color: '#5577FF',
    badge: 'Dasar Aljabar',
    path: '/linear'
  },
  {
    id: 'quadratic',
    title: 'Fungsi Kuadrat',
    subtitle: 'Parabola, Diskriminan & Titik Puncak',
    desc: 'Pahami bentuk kurva parabola, arah membuka kurva, pengaruh diskriminan D, serta titik ekstrim maksimum/minimum.',
    icon: 'Activity',
    color: '#9168F5',
    badge: 'Kurva Non-Linear',
    path: '/quadratic'
  },
  {
    id: 'composition-inverse',
    title: 'Komposisi & Invers',
    subtitle: 'Operasi Fungsi Majemuk & Pembalikan',
    desc: 'Eksplorasi gabungan dua fungsi (f ∘ g) dan fungsi kebalikan (f⁻¹) menggunakan kalkulator langkah bertahap yang aman.',
    icon: 'Shuffle',
    color: '#48D9B0',
    badge: 'Analisis Fungsi',
    path: '/composition-inverse'
  },
  {
    id: 'linear-programming',
    title: 'Program Linear',
    subtitle: 'Optimasi Produksi, DHP & Titik Pojok',
    desc: 'Pecahkan persoalan dunia nyata untuk memaksimalkan keuntungan usaha dengan batasan bahan baku dan jam kerja.',
    icon: 'Target',
    color: '#F59E0B',
    badge: 'Aplikasi Terapan',
    path: '/linear-programming'
  }
];

export const LINEAR_LESSON = {
  id: 'linear',
  title: 'Fungsi Linear',
  heroDesc: 'Fungsi linear merupakan relasi matematika berderajat satu yang membentuk garis lurus pada bidang koordinat Cartesius.',
  sections: [
    {
      id: 'pengertian',
      title: '1. Pengertian & Bentuk Umum',
      content: 'Fungsi linear adalah fungsi polinomial yang variabel bebasnya berderajat satu (pangkat tertinggi dari x adalah 1). Jika digambarkan dalam bidang koordinat Cartesius, grafiknya akan selalu membentuk garis lurus tak berhingga di kedua arah.',
      formulas: [
        { label: 'Bentuk Eksplisit', latex: 'f(x) = ax + b \\quad \\text{atau} \\quad y = mx + c' },
        { label: 'Bentuk Implisit', latex: 'Ax + By + C = 0' }
      ],
      notes: [
        'a atau m disebut Gradien (kemiringan garis).',
        'b atau c disebut Konstanta (titik potong garis terhadap sumbu Y pada koordinat (0, b)).',
        'x adalah variabel bebas (independent variable), y atau f(x) adalah variabel terikat.'
      ]
    },
    {
      id: 'gradien',
      title: '2. Makna Gradien (m)',
      content: 'Gradien mengukur seberapa curam kemiringan suatu garis lurus. Gradien didefinisikan sebagai rasio perubahan nilai vertikal (Δy) terhadap perubahan nilai horizontal (Δx).',
      formulas: [
        { label: 'Rumus Gradien 2 Titik', latex: 'm = \\frac{\\Delta y}{\\Delta x} = \\frac{y_2 - y_1}{x_2 - x_1}' },
        { label: 'Sudut Kemiringan', latex: 'm = \\tan(\\alpha)' }
      ],
      notes: [
        'Jika m > 0, garis miring ke kanan atas (fungsi naik / monoton naik).',
        'Jika m < 0, garis miring ke kiri atas (fungsi turun).',
        'Jika m = 0, garis horizontal sejajar sumbu X (fungsi konstan).',
        'Jika garis vertikal, gradien tidak terdefinisi (pembagian dengan nol).'
      ]
    },
    {
      id: 'persamaan-garis',
      title: '3. Menentukan Persamaan Garis',
      content: 'Terdapat dua metode utama untuk menyusun persamaan fungsi linear berdasarkan informasi yang diketahui:',
      formulas: [
        { label: 'Diketahui 1 Titik (x₁, y₁) & Gradien m', latex: 'y - y_1 = m(x - x_1)' },
        { label: 'Diketahui 2 Titik (x₁, y₁) dan (x₂, y₂)', latex: '\\frac{y - y_1}{y_2 - y_1} = \\frac{x - x_1}{x_2 - x_1}' }
      ]
    }
  ],
  example: {
    title: 'Contoh Soal Kontekstual & Pembahasan',
    question: 'Tentukan persamaan garis yang melalui titik A(2, 5) dan titik B(4, 11). Berapakah titik potong garis tersebut terhadap sumbu X dan sumbu Y?',
    steps: [
      {
        step: 'Langkah 1: Hitung gradien (m)',
        latex: 'm = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{11 - 5}{4 - 2} = \\frac{6}{2} = 3',
        desc: 'Kemiringan garis adalah 3, artinya setiap x bertambah 1 satuan, y bertambah 3 satuan.'
      },
      {
        step: 'Langkah 2: Susun persamaan garis menggunakan titik A(2, 5)',
        latex: 'y - y_1 = m(x - x_1) \\implies y - 5 = 3(x - 2)',
        desc: 'Kalikan secara distributif ruas kanan:'
      },
      {
        step: 'Langkah 3: Sederhanakan ke bentuk eksplisit f(x) = ax + b',
        latex: 'y - 5 = 3x - 6 \\implies y = 3x - 6 + 5 \\implies y = 3x - 1',
        desc: 'Maka fungsi linearnya adalah f(x) = 3x - 1.'
      },
      {
        step: 'Langkah 4: Tentukan titik potong sumbu koordinat',
        latex: '\\text{Titik potong sumbu Y } (x=0) \\implies y = 3(0) - 1 = -1 \\implies (0, -1)',
        desc: 'Dan untuk titik potong sumbu X (y=0): 3x - 1 = 0 => 3x = 1 => x = 1/3, sehingga koordinatnya adalah (1/3, 0).'
      }
    ]
  }
};

export const QUADRATIC_LESSON = {
  id: 'quadratic',
  title: 'Fungsi Kuadrat',
  heroDesc: 'Fungsi kuadrat adalah fungsi polinomial berderajat dua yang menghasilkan kurva simetris berbentuk parabola.',
  sections: [
    {
      id: 'bentuk-umum',
      title: '1. Bentuk Umum & Peran Koefisien',
      content: 'Persamaan fungsi kuadrat memiliki variabel bebas dengan pangkat tertinggi dua.',
      formulas: [
        { label: 'Bentuk Umum', latex: 'f(x) = ax^2 + bx + c, \\quad a \\neq 0' }
      ],
      notes: [
        'Koefisien a: Menentukan arah dan kelebaran parabola. Jika a > 0, parabola terbuka ke atas (memiliki titik minimum). Jika a < 0, parabola terbuka ke bawah (memiliki titik maksimum). Semakin besar |a|, parabola semakin ramping.',
        'Koefisien b: Bersama a menentukan letak sumbu simetri parabola.',
        'Konstanta c: Menentukan titik potong parabola dengan sumbu Y di koordinat (0, c).'
      ]
    },
    {
      id: 'diskriminan',
      title: '2. Makna Diskriminan (D)',
      content: 'Diskriminan menentukan banyaknya perpotongan kurva parabola dengan sumbu X.',
      formulas: [
        { label: 'Rumus Diskriminan', latex: 'D = b^2 - 4ac' }
      ],
      notes: [
        'D > 0: Parabola memotong sumbu X di DUA titik berbeda (memiliki dua akar real berbeda).',
        'D = 0: Parabola menyinggung sumbu X di SATU titik (memiliki akar kembar / titik puncak menyentuh sumbu X).',
        'D < 0: Parabola TIDAK memotong sumbu X sama sekali (akar imajiner). Jika a > 0 maka definit positif (selalu di atas sumbu X), jika a < 0 maka definit negatif.'
      ]
    },
    {
      id: 'titik-puncak',
      title: '3. Titik Puncak & Sumbu Simetri',
      content: 'Titik puncak (vertex) adalah titik balik kurva parabola, yang menjadi nilai ekstrim (tertinggi atau terendah).',
      formulas: [
        { label: 'Sumbu Simetri (x_p)', latex: 'x_p = -\\frac{b}{2a}' },
        { label: 'Nilai Ekstrim (y_p)', latex: 'y_p = -\\frac{D}{4a} = f(x_p)' },
        { label: 'Koordinat Puncak', latex: 'P(x_p, y_p) = \\left(-\\frac{b}{2a}, -\\frac{b^2 - 4ac}{4a}\\right)' }
      ]
    },
    {
      id: 'akar-akar',
      title: '4. Akar-Akar Persamaan Kuadrat',
      content: 'Akar-akar persamaan kuadrat adalah absis titik potong kurva dengan sumbu X (saat f(x) = 0).',
      formulas: [
        { label: 'Rumus Kuadratik (ABC)', latex: 'x_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}' }
      ]
    }
  ],
  example: {
    title: 'Contoh Soal & Pembahasan',
    question: 'Diberikan fungsi kuadrat f(x) = x² - 4x - 5. Tentukan titik potong sumbu koordinat, koordinat titik puncak, dan sumbu simetrinya!',
    steps: [
      {
        step: 'Langkah 1: Identifikasi nilai koefisien',
        latex: 'a = 1, \\quad b = -4, \\quad c = -5',
        desc: 'Karena a = 1 > 0, maka kurva parabola terbuka ke atas dan memiliki titik minimum.'
      },
      {
        step: 'Langkah 2: Hitung nilai Diskriminan (D)',
        latex: 'D = b^2 - 4ac = (-4)^2 - 4(1)(-5) = 16 + 20 = 36',
        desc: 'Karena D = 36 > 0, kurva memotong sumbu X di dua titik nyata yang berlainan.'
      },
      {
        step: 'Langkah 3: Cari titik potong sumbu X (f(x) = 0)',
        latex: 'x^2 - 4x - 5 = 0 \\implies (x - 5)(x + 1) = 0 \\implies x_1 = 5, \\; x_2 = -1',
        desc: 'Titik potong sumbu X berada di (5, 0) dan (-1, 0).'
      },
      {
        step: 'Langkah 4: Hitung koordinat titik puncak (x_p, y_p)',
        latex: 'x_p = -\\frac{b}{2a} = -\\frac{-4}{2(1)} = 2, \\quad y_p = -\\frac{D}{4a} = -\\frac{36}{4(1)} = -9',
        desc: 'Titik balik minimum berada di (2, -9), dan persamaan sumbu simetrinya adalah garis vertikal x = 2.'
      }
    ]
  }
};

export const COMPOSITION_INVERSE_LESSON = {
  id: 'composition-inverse',
  title: 'Komposisi dan Invers Fungsi',
  heroDesc: 'Operasi komposisi memetakan output suatu fungsi menjadi input bagi fungsi lain, sedangkan invers mengembalikan hasil pemetaan ke asal mulanya.',
  sections: [
    {
      id: 'komposisi',
      title: '1. Komposisi Fungsi',
      content: 'Komposisi fungsi adalah penggabungan dua fungsi f dan g secara berurutan sehingga menghasilkan fungsi baru.',
      formulas: [
        { label: 'Komposisi (f ∘ g)(x)', latex: '(f \\circ g)(x) = f(g(x))' },
        { label: 'Komposisi (g ∘ f)(x)', latex: '(g \\circ f)(x) = g(f(x))' }
      ],
      notes: [
        'Tidak Bersifat Komutatif: Pada umumnya, (f ∘ g)(x) ≠ (g ∘ f)(x).',
        'Bersifat Asosiatif: (f ∘ (g ∘ h))(x) = ((f ∘ g) ∘ h)(x).',
        'Fungsi Identitas I(x) = x berlaku: (f ∘ I)(x) = (I ∘ f)(x) = f(x).'
      ]
    },
    {
      id: 'invers',
      title: '2. Fungsi Invers',
      content: 'Fungsi invers f⁻¹ adalah fungsi yang membalikkan pemetaan dari fungsi asal f. Jika f(x) = y, maka f⁻¹(y) = x.',
      formulas: [
        { label: 'Definisi Invers', latex: 'f(a) = b \\iff f^{-1}(b) = a' },
        { label: 'Sifat Komposisi Invers', latex: '(f \\circ f^{-1})(x) = (f^{-1} \\circ f)(x) = x' }
      ],
      notes: [
        'Syarat keberadaan invers: Suatu fungsi hanya memiliki fungsi invers jika fungsi tersebut merupakan fungsi BIJEKTIF (korespondensi satu-satu sekaligus surjektif).',
        'Fungsi kuadrat pada seluruh bilangan real tidak memiliki invers karena bukan fungsi satu-satu (satu nilai y bisa dihasilkan oleh dua nilai x yang berbeda), kecuali domainnya dibatasi.'
      ]
    },
    {
      id: 'langkah-invers',
      title: '3. Langkah Mencari Rumus Invers',
      content: 'Untuk menentukan f⁻¹(x) dari suatu fungsi f(x):',
      formulas: [
        { label: 'Langkah 1', latex: '\\text{Ubah } f(x) \\text{ menjadi variabel } y: \\quad y = f(x)' },
        { label: 'Langkah 2', latex: '\\text{Lakukan manipulasi aljabar untuk menyatakan } x \\text{ dalam } y: \\quad x = g(y)' },
        { label: 'Langkah 3', latex: '\\text{Ganti } x \\text{ dengan } f^{-1}(x) \\text{ dan ganti variabel } y \\text{ dengan } x.' }
      ]
    }
  ],
  example: {
    title: 'Contoh Soal Komposisi & Invers',
    question: 'Diketahui f(x) = 2x + 3 dan g(x) = 4x - 1. Tentukan rumus (f ∘ g)(x) dan invers dari fungsi f(x)!',
    steps: [
      {
        step: 'Langkah 1: Hitung (f ∘ g)(x)',
        latex: '(f \\circ g)(x) = f(g(x)) = f(4x - 1)',
        desc: 'Substitusikan g(x) ke dalam rumus f(x):'
      },
      {
        step: 'Langkah 2: Operasikan perkalian distributif',
        latex: '= 2(4x - 1) + 3 = 8x - 2 + 3 = 8x + 1',
        desc: 'Sehingga hasil komposisinya adalah (f ∘ g)(x) = 8x + 1.'
      },
      {
        step: 'Langkah 3: Tentukan invers f⁻¹(x)',
        latex: 'y = 2x + 3 \\implies y - 3 = 2x \\implies x = \\frac{y - 3}{2}',
        desc: 'Ubah x menjadi f⁻¹(x) dan y menjadi x:'
      },
      {
        step: 'Langkah 4: Hasil akhir fungsi invers',
        latex: 'f^{-1}(x) = \\frac{x - 3}{2} \\quad \\text{atau} \\quad f^{-1}(x) = \\frac{1}{2}x - \\frac{3}{2}',
        desc: 'Dapat diverifikasi bahwa f(f⁻¹(x)) = 2((x-3)/2) + 3 = x - 3 + 3 = x.'
      }
    ]
  }
};

export const LINEAR_PROGRAMMING_LESSON = {
  id: 'linear-programming',
  title: 'Program Linear',
  heroDesc: 'Metode optimasi matematika untuk memaksimumkan keuntungan atau meminimumkan biaya dengan memanfaatkan sistem pertidaksamaan linear dan analisis daerah penyelesaian.',
  sections: [
    {
      id: 'komponen',
      title: '1. Komponen Utama Program Linear',
      content: 'Setiap masalah program linear terdiri atas tiga komponen fundamental:',
      formulas: [
        { label: '1. Variabel Keputusan', latex: 'x, y \\ge 0 \\quad (\\text{syarat non-negatif})' },
        { label: '2. Fungsi Tujuan (Objektif)', latex: 'Z(x, y) = ax + by \\quad (\\text{Maksimumkan / Minimumkan})' },
        { label: '3. Sistem Kendala (Constraints)', latex: 'a_1 x + b_1 y \\le c_1, \\quad a_2 x + b_2 y \\le c_2' }
      ]
    },
    {
      id: 'dhp',
      title: '2. Daerah Himpunan Penyelesaian (DHP)',
      content: 'DHP adalah wilayah pada kuadran pertama yang memenuhi seluruh pertidaksamaan kendala secara simultan. Batas-batas DHP dibentuk oleh garis pembatas kendala.',
      formulas: [
        { label: 'Metode Titik Pojok', latex: 'Z_{\\text{opt}} = \\max / \\min \\{ Z(x_k, y_k) \\mid (x_k, y_k) \\in \\text{Titik Sudut DHP} \\}' }
      ],
      notes: [
        'Teorema Dasar Program Linear menyatakan bahwa nilai optimum selalu tercapai pada salah satu titik pojok (titik sudut) daerah penyelesaian yang tertutup (bounded).',
        'Langkah penyelesaian: Gambarkan garis batas, arsir DHP, tentukan koordinat seluruh titik sudut DHP melalui eliminasi/substitusi, substitusikan titik-titik tersebut ke fungsi objektif Z, lalu bandingkan hasilnya.'
      ]
    }
  ],
  caseStudy: {
    title: 'Studi Kasus Wajib: Optimasi Usaha Kerajinan / Produksi',
    context: 'Sebuah unit usaha kriya siswa SMK memproduksi dua jenis barang unggulan: Produk A (Tas Kulit Sintetis) dan Produk B (Ransel Kanvas). Setiap unit memerlukan bahan baku kain dan waktu perakitan mesin.',
    table: [
      { item: 'Produk A (x)', bahan: '2 meter', waktu: '1 jam', laba: 'Rp 40.000' },
      { item: 'Produk B (y)', bahan: '1 meter', waktu: '3 jam', laba: 'Rp 50.000' },
      { item: 'Kapasitas Tersedia', bahan: 'Maks. 10 meter', waktu: 'Maks. 15 jam', laba: 'Z = 40.000x + 50.000y' }
    ],
    model: {
      constraints: [
        { label: 'Kendala Bahan Baku', latex: '2x + y \\le 10' },
        { label: 'Kendala Waktu Kerja', latex: 'x + 3y \\le 15' },
        { label: 'Kendala Non-Negatif', latex: 'x \\ge 0, \\quad y \\ge 0' }
      ],
      objective: { label: 'Fungsi Tujuan Keuntungan', latex: 'Z(x, y) = 40.000x + 50.000y' }
    },
    cornerPoints: [
      { name: 'O', x: 0, y: 0, zLatex: '40.000(0) + 50.000(0) = 0', value: 0, note: 'Tidak memproduksi apapun' },
      { name: 'A', x: 5, y: 0, zLatex: '40.000(5) + 50.000(0) = 200.000', value: 200000, note: 'Titik potong garis 2x + y = 10 dengan sumbu X' },
      { name: 'B', x: 3, y: 4, zLatex: '40.000(3) + 50.000(4) = 120.000 + 200.000 = 320.000', value: 320000, isOptimal: true, note: 'Titik potong kedua garis kendala (Eliminasi)' },
      { name: 'C', x: 0, y: 5, zLatex: '40.000(0) + 50.000(5) = 250.000', value: 250000, note: 'Titik potong garis x + 3y = 15 dengan sumbu Y' }
    ],
    intersectionProof: {
      title: 'Penentuan Koordinat Titik Pojok B (Titik Potong)',
      steps: [
        'Eliminasi x dari kedua persamaan kendala: Kalikan persamaan (2) dengan 2 sehingga 2x + 6y = 30.',
        'Kurangkan persamaan baru dengan persamaan (1): (2x + 6y) - (2x + y) = 30 - 10 => 5y = 20 => y = 4.',
        'Substitusikan y = 4 ke persamaan (1): 2x + 4 = 10 => 2x = 6 => x = 3.',
        'Maka titik potong B adalah (3, 4).'
      ]
    },
    conclusion: 'Keuntungan maksimum yang diperoleh usaha kriya adalah Rp 320.000, yang dicapai dengan memproduksi 3 unit Produk A dan 4 unit Produk B.'
  }
};
