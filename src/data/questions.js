/**
 * MathLab Practice Quizzes & Questions
 * Categorized by module: Linear, Quadratic, Composition & Inverse, Linear Programming
 */

export const QUIZZES = {
  linear: [
    {
      id: 'l1',
      question: 'Diberikan persamaan garis 2x - 4y + 8 = 0. Berapakah gradien (m) dari garis tersebut?',
      options: [
        'm = 2',
        'm = 1/2',
        'm = -1/2',
        'm = -2'
      ],
      correctIndex: 1,
      hint: 'Ubah persamaan implisit ke bentuk y = mx + c dengan memindahkan suku x dan konstanta.',
      explanation: 'Ubah 2x - 4y + 8 = 0 menjadi: 4y = 2x + 8 => y = (2/4)x + (8/4) => y = 1/2 x + 2. Koefisien di depan x adalah m = 1/2.'
    },
    {
      id: 'l2',
      question: 'Suatu garis lurus melalui titik P(1, 3) dan memiliki gradien m = -2. Persamaan garis tersebut adalah...',
      options: [
        'y = -2x + 5',
        'y = -2x + 1',
        'y = 2x + 5',
        'y = -2x - 5'
      ],
      correctIndex: 0,
      hint: 'Gunakan rumus y - y1 = m(x - x1) dengan x1=1, y1=3, m=-2.',
      explanation: 'y - 3 = -2(x - 1) => y - 3 = -2x + 2 => y = -2x + 2 + 3 => y = -2x + 5.'
    },
    {
      id: 'l3',
      question: 'Jika suatu garis melalui titik A(0, -6) dan B(3, 0), di manakah garis tersebut memotong sumbu X?',
      options: [
        '(0, -6)',
        '(-6, 0)',
        '(3, 0)',
        '(0, 3)'
      ],
      correctIndex: 2,
      hint: 'Perpotongan sumbu X terjadi saat nilai koordinat y bernilai 0.',
      explanation: 'Titik potong sumbu X adalah titik dengan y = 0. Dari soal, titik B(3, 0) memiliki ordinat y = 0, sehingga titik potong sumbu X berada di (3, 0).'
    }
  ],

  quadratic: [
    {
      id: 'q1',
      question: 'Fungsi kuadrat f(x) = -2x² + 8x - 6 memiliki kurva parabola dengan karakteristik...',
      options: [
        'Terbuka ke atas dengan titik puncak minimum',
        'Terbuka ke bawah dengan titik puncak maksimum',
        'Garis lurus memotong sumbu X',
        'Terbuka ke kanan dengan sumbu simetri mendatar'
      ],
      correctIndex: 1,
      hint: 'Perhatikan tanda koefisien a pada suku ax².',
      explanation: 'Karena nilai koefisien a = -2 < 0 (negatif), maka kurva parabola selalu terbuka ke bawah dan memiliki titik puncak berupa nilai maksimum.'
    },
    {
      id: 'q2',
      question: 'Tentukan koordinat titik puncak dari fungsi kuadrat f(x) = x² - 6x + 5!',
      options: [
        '(3, -4)',
        '(-3, 4)',
        '(3, 4)',
        '(-3, -4)'
      ],
      correctIndex: 0,
      hint: 'Hitung xp = -b / (2a), lalu substitusikan xp ke dalam fungsi f(xp).',
      explanation: 'xp = -(-6)/(2*1) = 6/2 = 3. Nilai yp = f(3) = 3² - 6(3) + 5 = 9 - 18 + 5 = -4. Maka titik puncaknya adalah (3, -4).'
    },
    {
      id: 'q3',
      question: 'Jika persamaan kuadrat memiliki nilai diskriminan D = 0, maka grafik fungsi kuadrat akan...',
      options: [
        'Memotong sumbu X di dua titik berbeda',
        'Tidak menyentuh maupun memotong sumbu X',
        'Menyinggung sumbu X tepat di satu titik',
        'Berupa garis vertikal'
      ],
      correctIndex: 2,
      hint: 'Ingat makna nilai diskriminan D: D > 0 (2 titik), D = 0 (1 titik singgung), D < 0 (tidak memotong).',
      explanation: 'Ketika D = 0, akar-akarnya kembar nyata (x1 = x2), sehingga kurva parabola menyinggung sumbu X tepat di satu titik (titik puncak menempel di sumbu X).'
    }
  ],

  'composition-inverse': [
    {
      id: 'ci1',
      question: 'Diketahui f(x) = 3x - 2 dan g(x) = 2x + 5. Nilai dari (f ∘ g)(1) adalah...',
      options: [
        '19',
        '11',
        '14',
        '21'
      ],
      correctIndex: 0,
      hint: 'Hitung g(1) terlebih dahulu, kemudian hasilnya dimasukkan ke fungsi f.',
      explanation: 'g(1) = 2(1) + 5 = 7. Selanjutnya (f ∘ g)(1) = f(g(1)) = f(7) = 3(7) - 2 = 21 - 2 = 19.'
    },
    {
      id: 'ci2',
      question: 'Jika f(x) = 5x + 10, maka rumus fungsi invers f⁻¹(x) adalah...',
      options: [
        'f⁻¹(x) = 5x - 10',
        'f⁻¹(x) = (x - 10) / 5',
        'f⁻¹(x) = (x + 10) / 5',
        'f⁻¹(x) = 10x - 5'
      ],
      correctIndex: 1,
      hint: 'Misalkan y = 5x + 10, pindahkan 10 ke ruas kiri, lalu bagi dengan 5.',
      explanation: 'y = 5x + 10 => y - 10 = 5x => x = (y - 10)/5. Ganti x menjadi f⁻¹(x) dan y menjadi x, diperoleh f⁻¹(x) = (x - 10)/5.'
    },
    {
      id: 'ci3',
      question: 'Manakah dari pernyataan berikut yang BENAR mengenai komposisi dua fungsi f dan g?',
      options: [
        'Operasi komposisi fungsi selalu komutatif, yaitu (f ∘ g)(x) = (g ∘ f)(x)',
        'Fungsi kuadrat selalu memiliki fungsi invers pada domain seluruh bilangan real',
        'Secara umum (f ∘ g)(x) ≠ (g ∘ f)(x) (tidak selalu komutatif)',
        'Fungsi invers tidak memerlukan syarat fungsi bijektif'
      ],
      correctIndex: 2,
      hint: 'Coba ujilah apakah urutan penerapan dua fungsi yang berbeda menghasilkan hasil yang sama.',
      explanation: 'Komposisi fungsi secara umum TIDAK bersifat komutatif, artinya hasil (f ∘ g)(x) umumnya berbeda dengan (g ∘ f)(x).'
    }
  ],

  'linear-programming': [
    {
      id: 'lp1',
      question: 'Dalam program linear, fungsi yang hendak dimaksimumkan atau diminimumkan dinamakan...',
      options: [
        'Fungsi Kendala',
        'Fungsi Tujuan (Objektif)',
        'Fungsi Batasan Non-Negatif',
        'Fungsi Invers'
      ],
      correctIndex: 1,
      hint: 'Fungsi ini biasanya ditulis sebagai Z(x, y) = ax + by.',
      explanation: 'Fungsi tujuan (objektif) adalah fungsi matematika yang menggambarkan sasaran optimasi, baik untuk memaksimalkan keuntungan laba atau meminimalkan biaya pengeluaran.'
    },
    {
      id: 'lp2',
      question: 'Titik-titik pojok suatu DHP adalah O(0, 0), A(6, 0), B(4, 3), dan C(0, 5). Jika fungsi objektif Z = 300x + 400y, maka nilai maksimumnya adalah...',
      options: [
        '1.800',
        '2.000',
        '2.400',
        '2.500'
      ],
      correctIndex: 2,
      hint: 'Uji nilai Z untuk masing-masing titik sudut: Z(O), Z(A), Z(B), dan Z(C).',
      explanation: 'Z(O) = 0. Z(A) = 300(6) + 400(0) = 1.800. Z(B) = 300(4) + 400(3) = 1.200 + 1.200 = 2.400. Z(C) = 300(0) + 400(5) = 2.000. Nilai tertinggi adalah 2.400 di titik B(4, 3).'
    },
    {
      id: 'lp3',
      question: 'Mengapa syarat x ≥ 0 dan y ≥ 0 hampir selalu disertakan dalam model matematika masalah ekonomi?',
      options: [
        'Karena garis kendala tidak bisa digambar di kuadran negatif',
        'Karena kuantitas barang fisik yang diproduksi tidak mungkin bernilai negatif',
        'Hanya sebagai formalitas rumus',
        'Agar hasil fungsi tujuan selalu nol'
      ],
      correctIndex: 1,
      hint: 'Pikirkan apakah mungkin seorang pengusaha memproduksi -5 unit tas.',
      explanation: 'Dalam konteks kehidupan nyata dan ekonomi, jumlah unit barang yang diproduksi tidak mungkin bernilai minus (non-negatif), sehingga variabel keputusan selalu x ≥ 0 dan y ≥ 0 (hanya berada di Kuadran I).'
    }
  ]
};
