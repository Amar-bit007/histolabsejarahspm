export type Flashcard = { term: string; definition: string };
export type MCQ = { question: string; options: string[]; answer: number; explanation?: string };
export type MatchPair = { left: string; right: string };
export type TimelineEvent = { year: string; title: string; description: string };
export type EssayQuestion = { question: string; modelAnswer: string };

export type Topic = {
  id: string;
  form: 4 | 5;
  title: string;
  tagline: string;
  emoji: string;
  colorVar: string;
  intro: string;
  notes: { heading: string; body: string }[];
  timeline: TimelineEvent[];
  flashcards: Flashcard[];
  mcq: MCQ[];
  matching: { instruction: string; pairs: MatchPair[] };
  essays: EssayQuestion[];
};

export const topics: Topic[] = [
  {
    id: "ciri-negara-bangsa",
    form: 4,
    title: "Ciri-ciri Negara Bangsa",
    tagline: "Asas pembentukan sebuah negara berdaulat",
    emoji: "🏛️",
    colorVar: "topic-bangsa",
    intro:
      "Negara bangsa ialah sebuah negara berdaulat yang mempunyai rakyat, wilayah, kerajaan dan kedaulatan. Ia adalah unit politik moden yang penting dalam dunia hari ini.",
    notes: [
      {
        heading: "Definisi Negara Bangsa",
        body: "Negara bangsa merujuk kepada sebuah negara yang mempunyai sempadan tertentu, rakyat yang menetap, kerajaan yang sah dan diakui kedaulatannya oleh negara lain. Konsep ini muncul di Eropah selepas Perjanjian Westphalia (1648).",
      },
      {
        heading: "Empat Ciri Utama",
        body: "1) Wilayah — kawasan geografi yang jelas sempadannya. 2) Rakyat — penduduk yang taat setia. 3) Kerajaan — institusi yang mentadbir. 4) Kedaulatan — kuasa tertinggi tanpa campur tangan luar.",
      },
      {
        heading: "Ciri Tambahan",
        body: "Lambang negara (bendera, jata, lagu kebangsaan), perlembagaan bertulis, sistem ekonomi, bahasa kebangsaan dan undang-undang yang seragam memperkukuh identiti negara bangsa.",
      },
      {
        heading: "Kepentingan",
        body: "Negara bangsa menjamin perpaduan rakyat, kestabilan politik, kemajuan ekonomi serta pengiktirafan antarabangsa. Ia melindungi hak rakyat dan memastikan keamanan dalam negara.",
      },
    ],
    timeline: [
      { year: "1648", title: "Perjanjian Westphalia", description: "Konsep negara bangsa moden mula diperkenalkan di Eropah." },
      { year: "1776", title: "Kemerdekaan Amerika Syarikat", description: "Contoh awal negara bangsa berdasarkan perlembagaan." },
      { year: "1789", title: "Revolusi Perancis", description: "Memperkukuh idea kedaulatan rakyat dan nasionalisme." },
      { year: "1957", title: "Kemerdekaan Persekutuan Tanah Melayu", description: "Pembentukan negara bangsa Malaysia." },
      { year: "1963", title: "Pembentukan Malaysia", description: "Tanah Melayu, Sabah, Sarawak dan Singapura bergabung." },
    ],
    flashcards: [
      { term: "Kedaulatan", definition: "Kuasa tertinggi sesebuah negara tanpa campur tangan kuasa luar." },
      { term: "Wilayah", definition: "Kawasan geografi dengan sempadan yang jelas dimiliki sebuah negara." },
      { term: "Westphalia", definition: "Perjanjian 1648 yang melahirkan konsep negara bangsa moden." },
      { term: "Perlembagaan", definition: "Undang-undang tertinggi yang menjadi panduan pemerintahan negara." },
      { term: "Rakyat", definition: "Penduduk tetap yang memberi taat setia kepada negara." },
      { term: "Kerajaan", definition: "Institusi yang mentadbir negara dan melaksanakan undang-undang." },
      { term: "Nasionalisme", definition: "Semangat cintakan bangsa dan negara sendiri." },
      { term: "Bendera", definition: "Lambang rasmi negara yang melambangkan kedaulatan." },
      { term: "Jata Negara", definition: "Lambang rasmi yang melambangkan identiti dan keagungan negara." },
      { term: "Lagu Kebangsaan", definition: "Lagu rasmi yang menyemarakkan semangat patriotik rakyat." },
      { term: "Bahasa Kebangsaan", definition: "Bahasa rasmi yang menjadi alat perpaduan rakyat." },
      { term: "Identiti Nasional", definition: "Ciri-ciri yang membezakan satu negara bangsa daripada yang lain." },
      { term: "Demokrasi", definition: "Sistem pemerintahan yang memberi kuasa kepada rakyat." },
      { term: "Monarki Berperlembagaan", definition: "Sistem raja berpandukan perlembagaan, diamalkan di Malaysia." },
      { term: "Patriotisme", definition: "Sikap setia dan sayang kepada tanah air." },
      { term: "Revolusi Perancis", definition: "Revolusi 1789 yang memperkukuh idea kedaulatan rakyat." },
      { term: "Sempadan", definition: "Garis pemisah yang menentukan kawasan kuasa sesebuah negara." },
      { term: "Pengiktirafan", definition: "Pengakuan negara lain terhadap kewujudan sesebuah negara berdaulat." },
      { term: "Undang-undang", definition: "Peraturan yang mengikat rakyat dan menjamin keadilan." },
      { term: "Kewarganegaraan", definition: "Status sah seseorang sebagai rakyat sesebuah negara." },
    ],
    mcq: [
      {
        question: "Antara berikut, yang manakah BUKAN ciri utama negara bangsa?",
        options: ["Wilayah", "Rakyat", "Syarikat multinasional", "Kedaulatan"],
        answer: 2,
        explanation: "Syarikat multinasional bukan ciri pembentukan negara bangsa.",
      },
      {
        question: "Perjanjian manakah dianggap melahirkan konsep negara bangsa moden?",
        options: ["Perjanjian Pangkor", "Perjanjian Westphalia", "Perjanjian Versailles", "Perjanjian Burney"],
        answer: 1,
      },
      {
        question: "Apakah maksud kedaulatan negara?",
        options: [
          "Kuasa tertinggi tanpa campur tangan luar",
          "Kuasa raja sahaja",
          "Kuasa parlimen sahaja",
          "Kuasa tentera",
        ],
        answer: 0,
      },
      {
        question: "Lambang negara seperti bendera dan lagu kebangsaan berfungsi untuk...",
        options: ["Hiburan", "Mengukuhkan jati diri dan perpaduan", "Tarikan pelancong", "Iklan"],
        answer: 1,
      },
    
      {
        question: "Apakah konsep utama yang menjadi asas pembentukan Negara Bangsa moden selepas Perjanjian Westphalia?",
        options: ["Imperialis dan kolonialisme", "Kedaulatan dan sempadan wilayah", "Perpaduan agama dan budaya", "Sistem feudal dan monarki mutlak"],
        answer: 1,
        explanation: "Perjanjian Westphalia pada tahun 1648 dianggap sebagai permulaan konsep negara bangsa moden yang menegaskan kedaulatan negara dan sempadan wilayah yang jelas.",
      },
      {
        question: "Mengapakah ciri rakyat yang taat setia penting dalam pembentukan negara bangsa?",
        options: ["Untuk meningkatkan pendapatan negara melalui cukai", "Untuk mengukuhkan kestabilan politik dan perpaduan", "Untuk memastikan negara mendapat pengiktirafan antarabangsa", "Untuk membolehkan negara menguasai wilayah lain"],
        answer: 1,
        explanation: "Kesetiaan rakyat adalah elemen kritikal yang menjamin perpaduan dan kestabilan politik sesebuah negara bangsa, membolehkan kerajaan berfungsi dengan berkesan.",
      },
      {
        question: "Wilayah yang jelas sempadannya merupakan salah satu ciri utama negara bangsa. Apakah kesan ketiadaan ciri ini?",
        options: ["Ekonomi negara akan berkembang pesat", "Pergolakan sempadan dan konflik wilayah akan berlaku", "Pengiktirafan antarabangsa akan meningkat", "Kerajaan akan menjadi lebih cekap"],
        answer: 1,
        explanation: "Sempadan wilayah yang tidak jelas boleh menjadi punca utama pertikaian dan konflik antara negara, menjejaskan kedaulatan dan kestabilan.",
      },
      {
        question: "Apakah peranan utama kerajaan dalam konteks negara bangsa?",
        options: ["Sebagai entiti yang menguruskan perdagangan sahaja", "Sebagai institusi yang mentadbir dan membuat dasar untuk rakyat", "Sebagai wakil negara dalam sukan antarabangsa", "Sebagai penjaga adat dan tradisi semata-mata"],
        answer: 1,
        explanation: "Kerajaan memainkan peranan penting sebagai institusi yang bertanggungjawab mentadbir negara, menggubal undang-undang, dan menyediakan perkhidmatan awam untuk kesejahteraan rakyat.",
      },
      {
        question: "Mengapakah kedaulatan dianggap sebagai kuasa tertinggi sebuah negara tanpa campur tangan luar?",
        options: ["Kerana ia membolehkan campur tangan dalam hal ehwal negara lain", "Kerana ia adalah jaminan kemerdekaan dan kebebasan sesebuah negara", "Kerana ia hanya melibatkan aspek ekonomi", "Kerana ia adalah faktor penentu kekayaan sesebuah negara"],
        answer: 1,
        explanation: "Kedaulatan adalah prinsip asas yang memastikan sesebuah negara mempunyai kuasa penuh untuk menguruskan hal ehwal dalaman dan luarnya tanpa dikawal oleh kuasa asing.",
      },
      {
        question: "Selain empat ciri utama, apakah fungsi perlembagaan bertulis dalam sesebuah negara bangsa?",
        options: ["Sebagai rujukan untuk festival kebudayaan", "Sebagai dokumen yang menggariskan kuasa kerajaan dan hak rakyat", "Sebagai panduan dalam pertandingan sukan", "Sebagai rekod sejarah tokoh terkemuka"],
        answer: 1,
        explanation: "Perlembagaan bertulis adalah dokumen tertinggi yang menentukan struktur kerajaan, pembahagian kuasa, serta hak dan tanggungjawab warganegara, menjamin kedaulatan undang-undang.",
      },
      {
        question: "Bagaimanakah lambang negara seperti bendera dan jata negara memperkukuh identiti negara bangsa?",
        options: ["Dengan menggalakkan persaingan ekonomi antara rakyat", "Dengan menjadi simbol perpaduan dan kebanggaan bersama", "Dengan memudahkan proses urus niaga antarabangsa", "Dengan menarik pelaburan asing"],
        answer: 1,
        explanation: "Lambang-lambang negara berfungsi sebagai penanda visual yang menyatukan rakyat di bawah satu identiti kebangsaan dan membangkitkan rasa bangga terhadap negara.",
      },
      {
        question: "Apakah kepentingan bahasa kebangsaan dalam pembentukan identiti negara bangsa?",
        options: ["Untuk memudahkan komunikasi diplomatik sahaja", "Sebagai alat komunikasi utama yang menyatukan pelbagai kaum", "Untuk tujuan kesusasteraan dan budaya semata-mata", "Untuk menarik pelancong asing"],
        answer: 1,
        explanation: "Bahasa kebangsaan adalah medium komunikasi yang penting yang menyatukan rakyat berbilang kaum dan budaya, membentuk identiti dan perpaduan nasional.",
      },
      {
        question: "Apakah yang akan berlaku sekiranya sebuah negara bangsa tidak diiktiraf kedaulatannya oleh negara lain?",
        options: ["Negara tersebut akan menjadi lebih kuat", "Negara tersebut akan menghadapi masalah dalam hubungan antarabangsa dan ekonomi", "Rakyat akan hidup dalam kemewahan", "Sempadan negara akan menjadi lebih stabil"],
        answer: 1,
        explanation: "Ketiadaan pengiktirafan kedaulatan oleh negara lain boleh menyebabkan pengasingan diplomatik, halangan ekonomi, dan cabaran dalam hubungan antarabangsa.",
      },
      {
        question: "Mengapakah sistem ekonomi yang seragam penting bagi sesebuah negara bangsa?",
        options: ["Untuk memastikan semua rakyat mempunyai tahap kekayaan yang sama", "Untuk mengawal inflasi dan menjamin kestabilan ekonomi", "Untuk membolehkan negara mengimport semua keperluan dari luar", "Untuk hanya tertumpu kepada sektor pertanian"],
        answer: 1,
        explanation: "Sistem ekonomi yang seragam membantu dalam pengurusan sumber negara, perancangan pembangunan, dan pengagihan kekayaan, sekaligus menyumbang kepada kestabilan dan kemajuan.",
      },
      {
        question: "Konsep negara bangsa moden mula muncul di Eropah selepas peristiwa penting. Apakah peristiwa tersebut?",
        options: ["Revolusi Perancis", "Perjanjian Westphalia", "Perang Dunia Pertama", "Pembentukan Pertubuhan Bangsa-Bangsa Bersatu"],
        answer: 1,
        explanation: "Konsep negara bangsa moden muncul di Eropah selepas Perjanjian Westphalia pada tahun 1648.",
      },
      {
        question: "Apakah yang dimaksudkan dengan 'wilayah' dalam konteks ciri-ciri negara bangsa?",
        options: ["Penempatan sementara penduduk nomad", "Kawasan geografi yang mempunyai sempadan jelas", "Tanah jajahan yang dikuasai oleh kuasa asing", "Kawasan perairan antarabangsa"],
        answer: 1,
        explanation: "Wilayah merujuk kepada kawasan geografi yang jelas sempadannya, merupakan salah satu ciri utama negara bangsa.",
      },
      {
        question: "Antara berikut, yang manakah merupakan salah satu ciri tambahan yang memperkukuhkan identiti negara bangsa?",
        options: ["Penguasaan teknologi moden", "Sistem ketenteraan yang kuat", "Perlembagaan bertulis", "Sumber semula jadi yang banyak"],
        answer: 2,
        explanation: "Perlembagaan bertulis adalah antara ciri tambahan yang memperkukuhkan identiti negara bangsa, selain lambang negara dan bahasa kebangsaan.",
      },
      {
        question: "Mengapakah kestabilan politik merupakan salah satu kepentingan utama kewujudan negara bangsa?",
        options: ["Untuk menggalakkan campur tangan asing", "Untuk memastikan pemerintahan kuku besi", "Untuk menjamin perpaduan dan keamanan negara", "Untuk mengehadkan hak asasi rakyat"],
        answer: 2,
        explanation: "Negara bangsa menjamin kestabilan politik yang penting untuk perpaduan dan keamanan dalam negara.",
      },
      {
        question: "Apakah peranan utama 'kerajaan' dalam konteks ciri negara bangsa?",
        options: ["Badan ekonomi utama negara", "Institusi yang mentadbir negara", "Organisasi sukarela masyarakat", "Kumpulan penentang kerajaan"],
        answer: 1,
        explanation: "Kerajaan adalah institusi yang mentadbir sesebuah negara bangsa secara sah.",
      },
      {
        question: "Sekiranya sesebuah negara tidak mempunyai rakyat yang taat setia, apakah kesan yang mungkin berlaku kepada negara bangsa tersebut?",
        options: ["Peningkatan kuasa tentera", "Kemajuan ekonomi yang pesat", "Kekaburan identiti dan ancaman kedaulatan", "Pengiktirafan antarabangsa yang meluas"],
        answer: 2,
        explanation: "Rakyat yang taat setia penting untuk perpaduan dan kestabilan. Ketiadaan sifat ini boleh mengancam identiti dan kedaulatan negara.",
      },
      {
        question: "Apakah tujuan adanya 'undang-undang yang seragam' dalam sesebuah negara bangsa?",
        options: ["Mewujudkan jurang sosial", "Menjamin keadilan dan ketenteraman awam", "Mengawal selia aktiviti perniagaan sahaja", "Memberikan kuasa mutlak kepada pemerintah"],
        answer: 1,
        explanation: "Undang-undang yang seragam berfungsi untuk menjamin keadilan dan ketenteraman awam bagi semua rakyat dalam sebuah negara bangsa.",
      },
      {
        question: "Di manakah konsep negara bangsa moden ini mula berkembang pesat?",
        options: ["Asia Tenggara", "Afrika", "Eropah", "Amerika Selatan"],
        answer: 2,
        explanation: "Konsep negara bangsa moden muncul di Eropah selepas Perjanjian Westphalia.",
      },
      {
        question: "Apakah yang dijamin oleh negara bangsa terhadap rakyat melalui pengiktirafan antarabangsa?",
        options: ["Had kebebasan bersuara", "Perlindungan hak asasi dan keselamatan", "Kadar cukai yang tinggi", "Pengasingan budaya"],
        answer: 1,
        explanation: "Negara bangsa yang diiktiraf antarabangsa dapat melindungi hak rakyat dan memastikan keamanan dalam negara, termasuk perlindungan hak asasi dan keselamatan.",
      },
      {
        question: "Apakah maksud 'rakyat' dalam konteks ciri negara bangsa?",
        options: ["Sekumpulan pengembara tanpa tempat tinggal", "Penduduk yang taat setia kepada negara", "Warga asing yang tinggal sementara", "Golongan elit yang berkuasa"],
        answer: 1,
        explanation: "Rakyat merujuk kepada penduduk yang taat setia kepada negara, merupakan salah satu ciri utama negara bangsa.",
      },
      {
        question: "Konsep negara bangsa yang merujuk kepada sebuah negara berdaulat dengan sempadan tertentu, rakyat, kerajaan sah, dan kedaulatan yang diiktiraf mula muncul di Eropah. Apakah peristiwa penting yang menjadi titik tolak kemunculan konsep ini?",
        options: ["Revolusi Perancis", "Perjanjian Westphalia", "Perang Dunia Pertama", "Pembentukan Pertubuhan Bangsa-Bangsa Bersatu"],
        answer: 1,
        explanation: "Konsep negara bangsa moden mula muncul di Eropah selepas Perjanjian Westphalia pada tahun 1648.",
      },
      {
        question: "Antara berikut, yang manakah merupakan ciri utama yang membezakan negara bangsa daripada entiti politik lain?",
        options: ["Sistem ekonomi yang maju", "Lambang negara yang unik", "Kedaulatan tanpa campur tangan luar", "Mempunyai tentera yang kuat"],
        answer: 2,
        explanation: "Kedaulatan yang bermaksud kuasa tertinggi tanpa campur tangan luar adalah salah satu ciri utama negara bangsa yang membezakannya daripada entiti politik lain.",
      },
      {
        question: "Sebuah negara bangsa yang kuat dan stabil amat bergantung kepada kesetiaan rakyatnya. Apakah kepentingan utama aspek 'rakyat yang taat setia' terhadap negara bangsa?",
        options: ["Memastikan pembangunan infrastruktur yang pesat", "Menjamin perpaduan dan kestabilan politik", "Meningkatkan hubungan diplomatik dengan negara luar", "Memperkukuhkan sistem ekonomi pasaran bebas"],
        answer: 1,
        explanation: "Rakyat yang taat setia adalah tunjang kepada perpaduan dan kestabilan politik sesebuah negara bangsa, yang seterusnya menjayakan agenda pembangunan negara.",
      },
      {
        question: "Selain ciri utama seperti wilayah, rakyat, kerajaan, dan kedaulatan, apakah ciri tambahan yang menjadi pelengkap kepada identiti sesebuah negara bangsa?",
        options: ["Penubuhan syarikat multinasional", "Penggunaan mata wang antarabangsa", "Perlembagaan bertulis dan undang-undang yang seragam", "Keanggotaan dalam pakatan ketenteraan serantau"],
        answer: 2,
        explanation: "Perlembagaan bertulis dan undang-undang yang seragam adalah antara ciri tambahan yang memperkukuhkan identiti dan struktur pemerintahan sesebuah negara bangsa.",
      },
      {
        question: "Mengapakah pengiktirafan antarabangsa penting bagi sesebuah negara bangsa?",
        options: ["Untuk memastikan negara tersebut mempunyai sumber asli yang banyak", "Untuk menjamin perpaduan rakyat dan kestabilan politik", "Untuk membolehkan negara tersebut menyertai sukan antarabangsa", "Untuk mengesahkan kedaulatan negara dan hubungan diplomatik"],
        answer: 3,
        explanation: "Pengiktirafan antarabangsa adalah penting kerana ia mengesahkan kedaulatan sesebuah negara bangsa di mata dunia dan membolehkannya menjalinkan hubungan diplomatik dengan negara lain.",
      },
      {
        question: "Apakah kesan terhadap sesebuah negara bangsa jika tiada kerajaan yang sah dan berkesan?",
        options: ["Peningkatan dalam kadar pengangguran", "Keruntuhan ekonomi dan ketiadaan undang-undang", "Penurunan taraf pendidikan rakyat", "Peningkatan dalam kadar jenayah siber"],
        answer: 1,
        explanation: "Ketiadaan kerajaan yang sah dan berkesan boleh membawa kepada keruntuhan ekonomi, ketiadaan undang-undang, dan kekacauan dalam negara, yang mengancam kestabilan negara bangsa.",
      },
    ],
    matching: {
      instruction: "Padankan ciri negara bangsa dengan maksudnya.",
      pairs: [
        { left: "Wilayah", right: "Sempadan geografi yang jelas" },
        { left: "Rakyat", right: "Penduduk tetap yang taat setia" },
        { left: "Kerajaan", right: "Institusi pentadbiran negara" },
        { left: "Kedaulatan", right: "Kuasa tertinggi tanpa campur tangan luar" },
        { left: "Perlembagaan", right: "Undang-undang tertinggi negara" },
      ],
    },
    essays: [
      {
        question: "Jelaskan empat ciri utama sebuah negara bangsa.",
        modelAnswer:
          "Pertama, wilayah — sempadan geografi yang jelas dan diiktiraf. Kedua, rakyat — penduduk tetap yang taat setia. Ketiga, kerajaan — institusi yang mentadbir negara secara sah. Keempat, kedaulatan — kuasa tertinggi tanpa campur tangan kuasa asing.",
      },
      {
        question: "Mengapakah perlembagaan penting kepada sebuah negara bangsa?",
        modelAnswer:
          "Perlembagaan menjadi undang-undang tertinggi, memberi panduan pemerintahan, melindungi hak rakyat, menjamin keadilan, mengelakkan penyalahgunaan kuasa serta mengukuhkan kestabilan politik.",
      },
      {
        question: "Huraikan kepentingan wilayah sebagai ciri negara bangsa.",
        modelAnswer:
          "Wilayah ialah kawasan geografi yang jelas sempadannya — daratan, perairan dan ruang udara. Wilayah memberi tempat tinggal kepada rakyat, sumber ekonomi dan kawasan kuasa kerajaan. Sempadan yang jelas mengelakkan pertikaian dengan negara jiran. Wilayah perlu dipertahankan daripada pencerobohan. Tanpa wilayah, sesebuah negara tidak boleh wujud secara sah dalam undang-undang antarabangsa. Pengiktirafan PBB juga memerlukan wilayah yang ditakrifkan jelas.",
      },
      {
        question: "Jelaskan peranan rakyat dalam pembentukan negara bangsa.",
        modelAnswer:
          "Rakyat ialah penduduk tetap yang memberi taat setia kepada negara. Tanpa rakyat, negara tiada makna. Rakyat menjadi penggerak ekonomi, mempertahankan negara dan mengekalkan kebudayaan. Kewarganegaraan memberi hak dan tanggungjawab. Perpaduan rakyat menjadi kunci kestabilan. Identiti nasional, bahasa kebangsaan dan nilai bersama menyatupadukan rakyat berbilang kaum dalam satu negara bangsa.",
      },
      {
        question: "Bincangkan peranan kerajaan dalam negara bangsa.",
        modelAnswer:
          "Kerajaan ialah institusi yang mentadbir negara secara sah. Tugasnya menggubal dan melaksanakan undang-undang, menjaga keamanan, memungut cukai, menyediakan perkhidmatan awam dan mempertahankan negara. Kerajaan boleh dipilih secara demokrasi atau berbentuk monarki. Tiga cabang kerajaan — eksekutif, perundangan dan kehakiman — memastikan semakan dan imbangan. Kerajaan yang sah dan berkesan menjamin pengiktirafan antarabangsa.",
      },
      {
        question: "Huraikan konsep kedaulatan dalam negara bangsa.",
        modelAnswer:
          "Kedaulatan ialah kuasa tertinggi sesebuah negara membuat keputusan tanpa campur tangan luar. Terbahagi kepada kedaulatan dalaman (kuasa atas rakyat dan wilayah) dan kedaulatan luaran (bebas daripada kawalan negara lain). Kedaulatan diperoleh menerusi pengiktirafan negara lain. Perjanjian Westphalia 1648 mengasaskan prinsip kedaulatan moden. Kedaulatan dilambangkan oleh bendera, lagu kebangsaan dan jata negara. Tanpa kedaulatan, negara tidak benar-benar merdeka.",
      },
      {
        question: "Jelaskan kepentingan lambang negara dalam memperkukuh identiti negara bangsa.",
        modelAnswer:
          "Lambang negara seperti bendera, jata dan lagu kebangsaan mencerminkan identiti dan jati diri sesebuah negara. Bendera Jalur Gemilang melambangkan persekutuan, agama Islam, raja, perpaduan kaum dan harapan. Jata Negara mengandungi unsur sejarah dan negeri-negeri. Lagu Negaraku menyemarakkan semangat patriotik. Lambang ini digunakan dalam upacara rasmi, sukan antarabangsa dan acara negara. Penghormatan kepada lambang ialah penghormatan kepada kedaulatan.",
      },
      {
        question: "Bincangkan kepentingan perlembagaan kepada negara bangsa.",
        modelAnswer:
          "Perlembagaan ialah undang-undang tertinggi yang menjadi panduan pemerintahan. Memberi rangka kerja struktur kerajaan dan pembahagian kuasa. Melindungi hak asasi rakyat. Mengelakkan penyalahgunaan kuasa pemerintah. Memberi kestabilan undang-undang dan politik. Perlembagaan Persekutuan Malaysia 1957 menjadi kontrak sosial yang menyatupadukan rakyat berbilang kaum. Pindaan perlembagaan memerlukan majoriti dua per tiga di Parlimen, menjamin tidak diubah secara semberono.",
      },
      {
        question: "Huraikan ciri-ciri negara bangsa Malaysia.",
        modelAnswer:
          "Malaysia mempunyai wilayah yang jelas — Semenanjung, Sabah dan Sarawak. Rakyat berbilang kaum (Melayu, Cina, India dan Bumiputera) yang taat setia. Kerajaan Persekutuan dengan sistem Demokrasi Berparlimen dan Raja Berperlembagaan. Kedaulatan diiktiraf antarabangsa sejak merdeka 1957. Bendera Jalur Gemilang, Jata Negara dan lagu Negaraku sebagai lambang. Bahasa Melayu sebagai bahasa kebangsaan. Islam sebagai agama Persekutuan. Rukun Negara sebagai ideologi negara. Perlembagaan Persekutuan sebagai undang-undang tertinggi.",
      },
      {
        question: "Jelaskan kepentingan Perjanjian Westphalia 1648 dalam sejarah negara bangsa.",
        modelAnswer:
          "Perjanjian Westphalia 1648 menamatkan Perang Tiga Puluh Tahun di Eropah dan mengasaskan konsep negara bangsa moden. Mengiktiraf kedaulatan setiap negara dalam wilayahnya. Memperkenalkan prinsip tidak campur tangan dalam hal ehwal negara lain. Mengiktiraf kesamaan undang-undang antara negara berdaulat. Membentuk asas undang-undang antarabangsa moden. Konsep Westphalia ini kemudiannya menjadi rujukan pengasasan PBB dan sistem antarabangsa hari ini.",
      },
    ],
  },

  {
    id: "kesultanan-melayu-melaka",
    form: 4,
    title: "Kesultanan Melayu Melaka",
    tagline: "Kemuncak ketamadunan Melayu abad ke-15",
    emoji: "⚔️",
    colorVar: "topic-melaka",
    intro:
      "Kesultanan Melayu Melaka diasaskan oleh Parameswara sekitar tahun 1400. Melaka muncul sebagai pusat perdagangan antarabangsa dan pusat penyebaran Islam di Alam Melayu.",
    notes: [
      {
        heading: "Pengasasan Melaka",
        body: "Parameswara, putera dari Palembang, mendarat di Melaka selepas berundur dari Temasik. Beliau memilih Melaka kerana lokasi strategik di Selat Melaka, pelabuhan semula jadi yang dalam, dan bekalan air bersih.",
      },
      {
        heading: "Sistem Pemerintahan",
        body: "Sultan adalah ketua kerajaan tertinggi. Pembesar Empat Lipatan terdiri daripada Bendahara, Penghulu Bendahari, Temenggung dan Laksamana. Sistem ini disokong oleh Hukum Kanun Melaka dan Undang-undang Laut Melaka.",
      },
      {
        heading: "Kegemilangan Ekonomi",
        body: "Melaka menjadi entrepot — pertemuan pedagang dari China, India, Arab, Parsi dan Kepulauan Melayu. Mata wang timah diperkenalkan. Cukai yang adil dan kemudahan gudang menarik pedagang.",
      },
      {
        heading: "Penyebaran Islam",
        body: "Pengislaman raja seperti Megat Iskandar Shah mempercepatkan penerimaan Islam. Melaka menjadi pusat pengajian Islam dan menyebarkan Islam ke seluruh Kepulauan Melayu.",
      },
      {
        heading: "Kejatuhan Melaka",
        body: "Pada 1511, Portugis di bawah Alfonso de Albuquerque menakluk Melaka. Faktor kejatuhan termasuk perpecahan pembesar, pengkhianatan, kelemahan pertahanan dan ketibaan kuasa Eropah.",
      },
    ],
    timeline: [
      { year: "1400", title: "Pengasasan Melaka", description: "Parameswara mengasaskan kerajaan Melaka." },
      { year: "1409", title: "Hubungan dengan China", description: "Laksamana Cheng Ho melawat Melaka; perlindungan dari Siam." },
      { year: "1414", title: "Pengislaman Raja", description: "Megat Iskandar Shah memeluk Islam." },
      { year: "1456", title: "Era Tun Perak", description: "Bendahara Tun Perak memperkukuh empayar Melaka." },
      { year: "1500", title: "Kemuncak Empayar", description: "Melaka menguasai Semenanjung dan Sumatera Timur." },
      { year: "1511", title: "Kejatuhan Melaka", description: "Portugis menakluk Melaka di bawah Alfonso de Albuquerque." },
    ],
    flashcards: [
      { term: "Parameswara", definition: "Pengasas Kesultanan Melayu Melaka sekitar tahun 1400." },
      { term: "Bendahara", definition: "Pembesar tertinggi selepas sultan; ketua pentadbiran." },
      { term: "Laksamana", definition: "Ketua angkatan tentera laut Melaka." },
      { term: "Hukum Kanun Melaka", definition: "Undang-undang bertulis yang mengatur pemerintahan dan masyarakat Melaka." },
      { term: "Entrepot", definition: "Pelabuhan pengumpul barang dagangan dari pelbagai negara." },
      { term: "Tun Perak", definition: "Bendahara terkenal yang memperkukuh kekuatan ketenteraan Melaka." },
      { term: "Temenggung", definition: "Pembesar yang menjaga keamanan dan keselamatan dalam negeri." },
      { term: "Penghulu Bendahari", definition: "Pembesar yang mengurus hal kewangan dan harta sultan." },
      { term: "Syahbandar", definition: "Pegawai pelabuhan yang mengurus hal ehwal pedagang asing." },
      { term: "Undang-undang Laut Melaka", definition: "Peraturan pelayaran dan perdagangan di pelabuhan Melaka." },
      { term: "Sultan Mansur Shah", definition: "Sultan zaman kegemilangan Melaka pada abad ke-15." },
      { term: "Sultan Muzaffar Shah", definition: "Sultan pertama menggunakan gelaran 'Sultan' di Melaka." },
      { term: "Hang Tuah", definition: "Laksamana terkenal yang setia kepada sultan Melaka." },
      { term: "Sistem Pembesar Empat Lipatan", definition: "Hierarki pembesar Melaka: Bendahara, Penghulu Bendahari, Temenggung, Laksamana." },
      { term: "Sistem Serah", definition: "Rakyat menyerahkan hasil pengeluaran kepada pembesar." },
      { term: "Sistem Kerah", definition: "Rakyat dikerah memberi tenaga tanpa upah kepada pemerintah." },
      { term: "Adat Temenggung", definition: "Adat yang diamalkan di Melaka, bersifat patrilineal." },
      { term: "1511", definition: "Tahun Melaka jatuh ke tangan Portugis pimpinan Alfonso d'Albuquerque." },
      { term: "Islam", definition: "Agama rasmi Melaka yang disebar ke seluruh Alam Melayu." },
      { term: "Sejarah Melayu", definition: "Karya agung yang merakamkan sejarah Kesultanan Melayu Melaka." },
    ],
    mcq: [
      {
        question: "Siapakah pengasas Kesultanan Melayu Melaka?",
        options: ["Sultan Mansur Shah", "Parameswara", "Tun Perak", "Hang Tuah"],
        answer: 1,
      },
      {
        question: "Pembesar yang menjadi ketua angkatan tentera laut Melaka ialah...",
        options: ["Bendahara", "Temenggung", "Laksamana", "Penghulu Bendahari"],
        answer: 2,
      },
      {
        question: "Tahun berapakah Melaka jatuh ke tangan Portugis?",
        options: ["1400", "1456", "1511", "1641"],
        answer: 2,
      },
      {
        question: "Antara berikut, faktor Melaka muncul sebagai pusat perdagangan ialah...",
        options: [
          "Lokasi strategik di Selat Melaka",
          "Bilangan tentera yang ramai",
          "Hasil emas yang banyak",
          "Iklim sejuk",
        ],
        answer: 0,
      },
      {
        question: "Hukum Kanun Melaka berfungsi sebagai...",
        options: [
          "Undang-undang perdagangan luar sahaja",
          "Undang-undang pentadbiran dan jenayah",
          "Undang-undang ketenteraan sahaja",
          "Buku panduan agama",
        ],
        answer: 1,
      },
    
      {
        question: "Mengapakah Parameswara memilih Melaka sebagai lokasi kerajaan baharunya setelah berundur dari Temasik?",
        options: ["Kawasan tersebut mempunyai banyak hasil bumi seperti emas dan perak.", "Melaka mempunyai pelabuhan semula jadi yang dalam dan bekalan air bersih.", "Melaka adalah laluan utama pedagang dari China ke India.", "Penduduk tempatan di Melaka bersetuju untuk menerima Parameswara sebagai raja mereka."],
        answer: 1,
        explanation: "Melaka dipilih kerana lokasinya yang strategik di Selat Melaka, pelabuhan semula jadi yang dalam, dan bekalan air bersih, yang sangat penting untuk perdagangan dan pembangunan kerajaan.",
      },
      {
        question: "Apakah peranan utama Sistem Pembesar Empat Lipatan dalam struktur pemerintahan Kesultanan Melayu Melaka?",
        options: ["Menguruskan hal ehwal kewangan dan perbendaharaan negara sahaja.", "Melaksanakan undang-undang dan memastikan keadilan sosial.", "Membantu sultan dalam pentadbiran dan mengukuhkan kestabilan kerajaan.", "Bertanggungjawab sepenuhnya dalam hal ehwal ketenteraan dan pertahanan."],
        answer: 2,
        explanation: "Pembesar Empat Lipatan (Bendahara, Penghulu Bendahari, Temenggung, Laksamana) adalah tiang seri pemerintahan Melaka yang berperanan penting dalam membantu sultan mentadbir negara.",
      },
      {
        question: "Apakah ciri utama yang menjadikan Melaka sebagai entrepot antarabangsa?",
        options: ["Mempunyai tentera laut yang paling kuat di rantau Asia Tenggara.", "Berjaya menghasilkan pelbagai jenis barangan dagangan sendiri.", "Menjadi tempat pertemuan dan pertukaran barang dagangan dari pelbagai budaya.", "Lokasinya yang terpencil dan selamat daripada serangan luar."],
        answer: 2,
        explanation: "Entrepot bermaksud pelabuhan yang menjadi tempat pertemuan pedagang dari pelbagai negara untuk bertukar barang dagangan. Ini adalah ciri utama kegemilangan ekonomi Melaka.",
      },
      {
        question: "Bagaimanakah pengislaman raja Melaka seperti Megat Iskandar Shah mempengaruhi penyebaran agama Islam di Alam Melayu?",
        options: ["Menyebabkan peperangan agama dengan kerajaan-kerajaan jiran.", "Menggalakkan pedagang Islam datang semula ke Melaka.", "Mempercepatkan penerimaan Islam di kalangan rakyat dan wilayah taklukan.", "Menarik kedatangan ulama dari Timur Tengah untuk menetap di Melaka."],
        answer: 2,
        explanation: "Apabila raja memeluk Islam, ia menjadi contoh kepada rakyat dan wilayah taklukan, secara tidak langsung mempercepatkan proses pengislaman di Alam Melayu.",
      },
      {
        question: "Berikut adalah faktor-faktor kejatuhan Kesultanan Melayu Melaka pada tahun 1511 KECUALI:",
        options: ["Perpecahan dalam kalangan pembesar Melaka.", "Kekuatan ketenteraan Portugis yang unggul.", "Pengkhianatan oleh beberapa pihak dalam istana.", "Kemerosotan aktiviti perdagangan di Melaka."],
        answer: 3,
        explanation: "Kemerosotan aktiviti perdagangan bukanlah faktor utama kejatuhan Melaka. Sebaliknya, kejatuhan lebih disebabkan oleh faktor dalaman seperti perpecahan pembesar dan pengkhianatan, serta serangan kuasa luar seperti Portugis.",
      },
      {
        question: "Sistem perundangan yang menjadi panduan dalam urusan perdagangan dan kelautan di Kesultanan Melayu Melaka dikenali sebagai...",
        options: ["Hukum Kanun Melaka.", "Undang-undang Laut Melaka.", "Adat Perpatih.", "Undang-undang 99 Perak."],
        answer: 1,
        explanation: "Undang-undang Laut Melaka secara khusus mengatur tentang hal-hal kelautan dan perdagangan di pelabuhan Melaka, melengkapi Hukum Kanun Melaka yang lebih umum.",
      },
      {
        question: "Apakah kesan jangka panjang penguasaan Portugis terhadap Melaka pada tahun 1511?",
        options: ["Pengukuhan semula Kesultanan Melayu di Melaka.", "Perkembangan Islam yang lebih pesat di seluruh Alam Melayu.", "Kesan penjajahan Eropah di Alam Melayu bermula.", "Melaka terus menjadi pusat perdagangan utama di rantau ini."],
        answer: 2,
        explanation: "Kejatuhan Melaka ke tangan Portugis menandakan permulaan era penjajahan kuasa Eropah di Alam Melayu yang berlanjutan selama berkurun-kurun.",
      },
      {
        question: "Semasa zaman kegemilangan Kesultanan Melayu Melaka, apakah matawang yang digunakan secara meluas dalam urusan perdagangan?",
        options: ["Dinar Emas.", "Ringgit Perak.", "Mata Wang Timah.", "Keping tembaga."],
        answer: 2,
        explanation: "Mata wang timah diperkenalkan dan digunakan secara meluas dalam urusan perdagangan di Melaka, menunjukkan kemajuan sistem ekonominya.",
      },
      {
        question: "Siapakah tokoh yang mengetuai ekspedisi Portugis menawan Melaka pada tahun 1511?",
        options: ["Ferdinand Magellan.", "Vasco da Gama.", "Christopher Columbus.", "Alfonso de Albuquerque."],
        answer: 3,
        explanation: "Alfonso de Albuquerque adalah pemimpin angkatan laut Portugis yang bertanggungjawab menawan Melaka pada tahun 1511.",
      },
      {
        question: "Bagaimanakah Dasar buka pintu dan layanan adil terhadap pedagang asing menyumbang kepada kemajuan Melaka?",
        options: ["Menggalakkan persaingan sihat antara pedagang tempatan.", "Menarik lebih ramai pedagang dari pelbagai negara untuk berdagang di Melaka.", "Menyebabkan peningkatan cukai kepada pedagang asing.", "Memperkukuh hubungan diplomatik dengan negara-negara Eropah."],
        answer: 1,
        explanation: "Dasar buka pintu dan layanan adil, termasuk cukai yang berpatutan dan kemudahan gudang, menarik ramai pedagang asing, menjadikan Melaka pusat perdagangan yang makmur.",
      },
      {
        question: "Apakah kepentingan utama Selat Melaka kepada Kesultanan Melayu Melaka?",
        options: ["Sumber air tawar yang banyak", "Kawasan penanaman padi yang subur", "Laluan perdagangan antarabangsa", "Sumber hasil laut yang melimpah"],
        answer: 2,
        explanation: "Selat Melaka merupakan laluan perdagangan antarabangsa yang strategik, menjadikan Melaka sebagai pusat perdagangan yang penting.",
      },
      {
        question: "Apakah gelaran bagi putera dari Palembang yang mengasaskan Kesultanan Melayu Melaka?",
        options: ["Sultan Iskandar Shah", "Raja Chulan", "Parameswara", "Raja Kecil Muda"],
        answer: 2,
        explanation: "Parameswara adalah putera dari Palembang yang mengasaskan Kesultanan Melayu Melaka.",
      },
      {
        question: "Apakah peranan Bendahara dalam sistem Pembesar Empat Lipatan Kesultanan Melayu Melaka?",
        options: ["Ketua angkatan laut", "Penasihat sultan dan ketua pentadbir", "Ketua perbendaharaan", "Ketua hal ehwal agama"],
        answer: 1,
        explanation: "Bendahara bertindak sebagai penasihat sultan, ketua pentadbir, dan kadang-kala panglima perang utama.",
      },
      {
        question: "Mengapakah diperkenalkan mata wang timah di Kesultanan Melayu Melaka?",
        options: ["Untuk tujuan pembangunan istana", "Sebagai hadiah kepada pedagang asing", "Memudahkan urusan jual beli dan perdagangan", "Membayar cukai kepada kerajaan luar"],
        answer: 2,
        explanation: "Mata wang timah diperkenalkan untuk memudahkan urusan perdagangan di Melaka yang pesat berkembang.",
      },
      {
        question: "Apakah sumbangan utama pengislaman Raja Melaka, Megat Iskandar Shah, kepada Kesultanan Melayu Melaka?",
        options: ["Meningkatkan hubungan diplomatik dengan China", "Menyebarkan agama Kristian di Alam Melayu", "Mempercepatkan penerimaan dan penyebaran Islam di rantau ini", "Mengukuhkan pengaruh Hindu-Buddha di Melaka"],
        answer: 2,
        explanation: "Pengislaman raja seperti Megat Iskandar Shah memainkan peranan penting dalam penyebaran Islam di Alam Melayu.",
      },
      {
        question: "Apakah peranan utama 'entrepot' dalam konteks ekonomi Kesultanan Melayu Melaka?",
        options: ["Kawasan penanaman rempah ratus", "Pusat pengeluaran senjata", "Tempat pertemuan dan pusat pertukaran barangan dagangan antarabangsa", "Pusat pentadbiran kerajaan"],
        answer: 2,
        explanation: "Entrepot ialah pusat di mana pedagang dari pelbagai negara bertemu untuk menjalankan aktiviti jual beli dan pertukaran barangan.",
      },
      {
        question: "Sistem perundangan manakah yang menjadi panduan dalam hal ehwal maritim dan perdagangan laut di Kesultanan Melayu Melaka?",
        options: ["Hukum Kanun Melaka", "Undang-undang Laut Melaka", "Adat Perpatih", "Undang-undang 99 Perak"],
        answer: 1,
        explanation: "Undang-undang Laut Melaka adalah sistem perundangan yang mengawal selia hal ehwal maritim dan perdagangan di laut.",
      },
      {
        question: "Apakah salah satu faktor dalaman yang menyumbang kepada kejatuhan Kesultanan Melayu Melaka pada tahun 1511?",
        options: ["Serangan daripada Siam", "Kemunculan empayar baharu di Nusantara", "Perpecahan dan perselisihan di kalangan pembesar", "Bencana alam seperti gempa bumi"],
        answer: 2,
        explanation: "Faktor dalaman seperti perpecahan di kalangan pembesar adalah salah satu punca kejatuhan Melaka.",
      },
      {
        question: "Apakah kepentingan 'pelabuhan semula jadi yang dalam' terhadap kemajuan Melaka sebagai pusat perdagangan?",
        options: ["Memudahkan kapal kecil berlabuh", "Memberikan perlindungan daripada serangan musuh", "Membolehkan kapal dagang besar berlabuh dengan selamat dan selesa", "Menjadi tempat rekreasi penduduk tempatan"],
        answer: 2,
        explanation: "Pelabuhan semula jadi yang dalam membolehkan kapal-kapal dagang yang besar berlabuh dengan selamat, menarik lebih ramai pedagang.",
      },
      {
        question: "Siapakah yang bertanggungjawab menjaga keselamatan dan ketenteraman di laut Kesultanan Melayu Melaka?",
        options: ["Syahbandar", "Laksamana", "Penghulu Bendahari", "Temenggung"],
        answer: 1,
        explanation: "Laksamana adalah pembesar yang bertanggungjawab menjaga keselamatan perairan dan ketenteraman di laut.",
      },
      {
        question: "Apakah kepentingan utama bekalan air bersih yang mencukupi bagi pemilihan Melaka sebagai tapak kerajaan oleh Parameswara?",
        options: ["Mengelakkan serangan musuh", "Menjamin kesihatan penduduk dan bekalan kepada kapal dagang", "Membantu aktiviti pertanian berskala besar", "Menarik kedatangan pelancong awal"],
        answer: 1,
        explanation: "Bekalan air bersih adalah antara faktor utama Parameswara memilih Melaka bagi menampung keperluan penduduk dan kapal dagang yang singgah, menyokong aktiviti perdagangan dan kehidupan.",
      },
      {
        question: "Sistem Pembesar Empat Lipatan melambangkan pembahagian tanggungjawab dalam pentadbiran Kesultanan Melayu Melaka. Apakah pembesar yang bertanggungjawab dalam hal ehwal perbendaharaan dan cukai?",
        options: ["Bendahara", "Temenggung", "Laksamana", "Penghulu Bendahari"],
        answer: 3,
        explanation: "Penghulu Bendahari bertanggungjawab dalam menguruskan hal ehwal perbendaharaan, cukai dan segala pendapatan serta perbelanjaan kerajaan Kesultanan Melayu Melaka.",
      },
      {
        question: "Antara berikut, yang manakah BUKAN salah satu faktor yang menyumbang kepada kegemilangan ekonomi Kesultanan Melayu Melaka?",
        options: ["Pengenalan mata wang timah", "Cukai yang tidak stabil dan tinggi", "Penyediaan kemudahan gudang", "Kedudukan strategik di laluan perdagangan"],
        answer: 1,
        explanation: "Kegemilangan ekonomi Melaka disokong oleh cukai yang adil dan stabil, bukannya cukai yang tidak stabil dan tinggi, yang sebenarnya akan menghalau pedagang.",
      },
      {
        question: "Penyebaran Islam di Melaka bermula secara beransur-ansur dan dipercepatkan melalui beberapa cara. Apakah kaedah yang paling berkesan dalam penyebaran Islam ke seluruh Kepulauan Melayu dari Melaka?",
        options: ["Peperangan dan penaklukan oleh Sultan Melaka", "Perkahwinan campur antara pedagang Islam dan penduduk tempatan", "Peranan ulama dan pendakwah dari Melaka", "Penyatuan politik dengan kerajaan Islam lain"],
        answer: 2,
        explanation: "Peranan ulama dan pendakwah dari Melaka amat penting dalam menyebarkan Islam ke seluruh Kepulauan Melayu. Mereka menjadi agen penyebar fahaman Islam kepada masyarakat setempat.",
      },
      {
        question: "Apakah implikasi jangka panjang yang paling ketara terhadap kedudukan Kesultanan Melayu Melaka selepas kejatuhan ke tangan Portugis pada tahun 1511?",
        options: ["Pemusnahan sepenuhnya budaya Melayu", "Perpindahan pusat perdagangan utama ke tempat lain", "Terbinanya semula Kesultanan Melayu yang lebih kuat di Melaka", "Penyebaran agama Kristian secara meluas di seluruh Tanah Melayu"],
        answer: 1,
        explanation: "Selepas kejatuhan Melaka ke tangan Portugis, pusat perdagangan utama berpindah ke pelabuhan lain seperti Johor dan Aceh, menyebabkan kemerosotan Melaka sebagai entiti perdagangan antarabangsa.",
      },
    ],
    matching: {
      instruction: "Padankan pembesar Melaka dengan tugasnya.",
      pairs: [
        { left: "Bendahara", right: "Ketua pentadbiran negara" },
        { left: "Penghulu Bendahari", right: "Mengurus hasil dan perbendaharaan" },
        { left: "Temenggung", right: "Menjaga keamanan dan undang-undang" },
        { left: "Laksamana", right: "Ketua angkatan tentera laut" },
        { left: "Syahbandar", right: "Mengurus pelabuhan dan pedagang asing" },
      ],
    },
    essays: [
      {
        question: "Huraikan faktor-faktor kemunculan Melaka sebagai pusat perdagangan antarabangsa.",
        modelAnswer:
          "Lokasi strategik di Selat Melaka memudahkan kapal singgah. Pelabuhan dalam dan terlindung daripada angin monsun. Pentadbiran cekap dengan Syahbandar mengurus pedagang. Cukai berpatutan dan kemudahan gudang. Mata wang timah diperkenalkan. Hubungan diplomatik dengan China memberi perlindungan.",
      },
      {
        question: "Bincangkan sebab-sebab kejatuhan Melaka pada tahun 1511.",
        modelAnswer:
          "Perpecahan dalam kalangan pembesar melemahkan pentadbiran. Pengkhianatan dalaman membantu Portugis. Kelemahan pertahanan dan senjata yang lapuk berbanding meriam Portugis. Ketibaan kuasa Eropah yang inginkan monopoli rempah. Kepimpinan Sultan Mahmud Shah yang lemah.",
      },
      {
        question: "Huraikan sistem pentadbiran Kesultanan Melayu Melaka.",
        modelAnswer:
          "Melaka mengamalkan sistem pemerintahan beraja dengan Sultan sebagai ketua tertinggi. Sistem Pembesar Empat Lipatan terdiri daripada Bendahara (perdana menteri), Penghulu Bendahari (kewangan), Temenggung (keselamatan dalam negeri) dan Laksamana (ketua tentera laut). Pembesar Lapan Lipatan dan Enam Belas Lipatan menyokong pentadbiran. Syahbandar mengurus pelabuhan dan pedagang asing. Hukum Kanun Melaka dan Undang-undang Laut Melaka menjadi rujukan undang-undang. Sistem ini menjadi model bagi negeri-negeri Melayu kemudiannya.",
      },
      {
        question: "Jelaskan peranan pelabuhan Melaka sebagai entrepot.",
        modelAnswer:
          "Pelabuhan Melaka berfungsi sebagai entrepot — pusat pengumpulan dan pengedaran barangan dari pelbagai negara. Pedagang dari China membawa sutera, tembikar dan teh; dari India membawa kain kapas; dari Arab membawa kuda dan dadah; dari Alam Melayu membawa rempah, emas dan timah. Syahbandar mengurus pedagang mengikut wilayah. Cukai berpatutan, gudang selamat dan undang-undang laut yang adil menarik pedagang. Penggunaan mata wang timah memudahkan urus niaga. Hasilnya, Melaka menjadi pelabuhan tersibuk di dunia abad ke-15.",
      },
      {
        question: "Bincangkan peranan Tun Perak dalam memperkukuh Kesultanan Melayu Melaka.",
        modelAnswer:
          "Tun Perak menjadi Bendahara Melaka selama 42 tahun di bawah empat sultan (1456-1498). Memimpin tentera Melaka mengalahkan serangan Siam 1456 dan 1457. Memperluas wilayah Melaka hingga meliputi Pahang, Kedah, Perak, Kampar, Indragiri dan Riau-Lingga. Memperkukuh sistem pentadbiran dan ketenteraan. Menjalin hubungan diplomatik dengan China, Siam, Majapahit dan negara-negara serantau. Kebijaksanaannya menjadikan Melaka sebagai empayar Melayu terbesar di Alam Melayu. Tun Perak diiktiraf sebagai antara negarawan Melayu terbesar.",
      },
      {
        question: "Huraikan penyebaran Islam di Alam Melayu menerusi Melaka.",
        modelAnswer:
          "Sultan Muzaffar Shah menjadi sultan pertama Melaka memeluk Islam dan menggunakan gelaran 'Sultan'. Melaka menjadi pusat penyebaran Islam ke seluruh Alam Melayu menerusi pedagang dan ulama. Negeri-negeri taklukan Melaka seperti Pahang, Kedah, Perak dan Patani memeluk Islam. Bahasa Melayu menjadi bahasa pengantar Islam dan ditulis dengan tulisan Jawi. Institusi pengajian Islam berkembang dengan ulama dari Pasai dan Arab. Adat istiadat dan undang-undang dipengaruhi syariah. Penyebaran ini menjadikan Islam agama dominan di Nusantara.",
      },
      {
        question: "Jelaskan kepentingan Hukum Kanun Melaka dan Undang-undang Laut Melaka.",
        modelAnswer:
          "Hukum Kanun Melaka mengandungi 44 fasal undang-undang yang mengatur pemerintahan, jenayah, perdagangan dan kekeluargaan. Menggabungkan adat Melayu dengan hukum syarak. Mengatur hubungan antara raja dengan rakyat dan pembesar. Undang-undang Laut Melaka pula mengatur pelayaran, perdagangan dan disiplin di kapal. Mengatur hak nakhoda, kelasi dan pedagang. Menjadi panduan keselamatan di laut. Kedua-dua undang-undang ini menjadi model bagi negeri-negeri Melayu lain seperti Johor, Kedah dan Pahang.",
      },
      {
        question: "Bincangkan hubungan diplomatik Melaka dengan China.",
        modelAnswer:
          "Parameswara melawat China pada 1411 menemui Maharaja Yung Lo dan menerima pengiktirafan rasmi. Melaka menghantar ufti ke China sebagai tanda persahabatan. Laksamana Cheng Ho melawat Melaka beberapa kali (1409, 1413, 1431) membawa hadiah dan pedagang. China memberi perlindungan kepada Melaka daripada ancaman Siam. Sultan Mansur Shah dikatakan berkahwin dengan Puteri Hang Li Po dan dihadiahkan Bukit China. Hubungan ini meningkatkan perdagangan dan pengiktirafan antarabangsa Melaka. Komuniti Cina di Melaka menjadi cikal bakal masyarakat Baba-Nyonya.",
      },
      {
        question: "Huraikan zaman kegemilangan Melaka di bawah Sultan Mansur Shah.",
        modelAnswer:
          "Sultan Mansur Shah memerintah 1456-1477 dengan Tun Perak sebagai Bendahara. Wilayah Melaka berkembang merangkumi seluruh Semenanjung dan pantai timur Sumatera. Pelabuhan Melaka mencapai puncak dengan 84 bahasa dituturkan. Hang Tuah dan empat sahabatnya muncul sebagai pahlawan terkenal. Hubungan diplomatik dengan China, Majapahit dan Siam diperkukuh. Islam tersebar luas dan ulama berkumpul di Melaka. Karya seperti Sejarah Melayu mula dikarang. Zaman ini menjadi kemuncak ketamadunan Melayu pra-penjajahan.",
      },
      {
        question: "Jelaskan struktur masyarakat Kesultanan Melayu Melaka.",
        modelAnswer:
          "Masyarakat Melaka berstruktur hierarki. Lapisan tertinggi: Sultan dan keluarga diraja yang dianggap suci. Lapisan kedua: Pembesar (Bendahara, Temenggung, Laksamana, Penghulu Bendahari) yang membantu pentadbiran. Lapisan ketiga: rakyat biasa termasuk petani, nelayan, peniaga dan pengrajin. Lapisan keempat: hamba — hamba abdi, hamba berhutang dan hamba raja. Pedagang asing seperti Cina, India, Arab dan Parsi membentuk komuniti tersendiri. Sistem Serah dan Kerah mengatur kewajipan rakyat kepada pembesar. Adat Temenggung yang patrilineal diamalkan.",
      },
    ],
  },

  {
    id: "kerajaan-alam-melayu",
    form: 4,
    title: "Kerajaan Alam Melayu",
    tagline: "Kerajaan agraria & maritim sebelum Melaka",
    emoji: "🛶",
    colorVar: "topic-alam",
    intro:
      "Sebelum kemunculan Melaka, Alam Melayu telah didiami oleh kerajaan-kerajaan agraria seperti Angkor dan kerajaan maritim seperti Srivijaya, Funan, Champa, Kedah Tua dan Majapahit.",
    notes: [
      {
        heading: "Kerajaan Agraria",
        body: "Berasaskan pertanian terutamanya padi sawah. Contoh: Angkor (Kemboja) dan Majapahit (pedalaman Jawa). Sistem pengairan canggih, masyarakat menetap, dan struktur sosial berhierarki.",
      },
      {
        heading: "Kerajaan Maritim",
        body: "Berasaskan perdagangan laut dan menguasai laluan perdagangan. Contoh: Funan, Srivijaya, Champa, Kedah Tua. Pelabuhan menjadi pusat ekonomi; kapal layar besar; hubungan dengan China dan India.",
      },
      {
        heading: "Srivijaya",
        body: "Berpusat di Palembang (abad ke-7 hingga 13). Menguasai Selat Melaka dan Sunda. Pusat pengajian Buddha. Kekuatan tentera laut dan diplomasi dengan Dinasti Tang.",
      },
      {
        heading: "Angkor",
        body: "Kerajaan Khmer yang gemilang abad ke-9 hingga 15. Pusat di Angkor (Kemboja). Sistem barai (kolam takungan air) untuk pertanian padi sepanjang tahun. Candi Angkor Wat sebagai mercu tanda.",
      },
      {
        heading: "Pengaruh Hindu-Buddha",
        body: "Tulisan Pallava, konsep dewa-raja, seni bina candi, sastera Ramayana dan Mahabharata mempengaruhi kerajaan Alam Melayu sebelum kedatangan Islam.",
      },
    ],
    timeline: [
      { year: "Abad ke-1", title: "Funan", description: "Kerajaan maritim awal di delta Mekong." },
      { year: "Abad ke-5", title: "Kedah Tua", description: "Pusat perdagangan di Lembah Bujang." },
      { year: "Abad ke-7", title: "Srivijaya", description: "Empayar maritim menguasai Selat Melaka." },
      { year: "Abad ke-9", title: "Angkor", description: "Empayar Khmer mencapai kegemilangan." },
      { year: "Abad ke-13", title: "Majapahit", description: "Empayar Jawa menguasai Nusantara." },
      { year: "1400", title: "Kemunculan Melaka", description: "Era baru kerajaan Melayu Islam." },
    ],
    flashcards: [
      { term: "Agraria", definition: "Kerajaan yang ekonominya berasaskan pertanian." },
      { term: "Maritim", definition: "Kerajaan yang ekonominya berasaskan perdagangan laut." },
      { term: "Srivijaya", definition: "Empayar maritim Buddha berpusat di Palembang." },
      { term: "Angkor", definition: "Empayar Khmer terkenal dengan Angkor Wat dan sistem barai." },
      { term: "Barai", definition: "Kolam takungan air untuk pengairan sawah Angkor." },
      { term: "Funan", definition: "Kerajaan maritim awal di delta Sungai Mekong." },
      { term: "Champa", definition: "Kerajaan maritim di selatan Vietnam." },
      { term: "Kedah Tua", definition: "Kerajaan maritim awal di Lembah Bujang." },
      { term: "Majapahit", definition: "Empayar agraria-maritim di Jawa Timur abad ke-13." },
      { term: "Lembah Bujang", definition: "Tapak arkeologi Kedah Tua dengan candi Hindu-Buddha." },
      { term: "Candi", definition: "Bangunan keagamaan Hindu-Buddha sebagai bukti tamadun awal." },
      { term: "Angkor Wat", definition: "Kompleks candi terbesar di dunia, dibina oleh Suryavarman II." },
      { term: "Suryavarman II", definition: "Raja Khmer yang membina Angkor Wat." },
      { term: "Jayavarman VII", definition: "Raja Khmer yang membina Angkor Thom dan Bayon." },
      { term: "Selat Melaka", definition: "Laluan perdagangan strategik yang dikuasai Srivijaya." },
      { term: "Mandala", definition: "Konsep politik kerajaan Asia Tenggara berasaskan pengaruh raja." },
      { term: "I-Tsing", definition: "Sami Buddha China yang mencatatkan kegemilangan Srivijaya." },
      { term: "Borobudur", definition: "Kuil Buddha terbesar dunia di Jawa, dibina dinasti Sailendra." },
      { term: "Hindu-Buddha", definition: "Pengaruh agama dari India yang membentuk tamadun awal Asia Tenggara." },
      { term: "Sailendra", definition: "Dinasti yang berkuasa di Jawa, membina Borobudur." },
    ],
    mcq: [
      {
        question: "Kerajaan Srivijaya berpusat di...",
        options: ["Palembang", "Angkor", "Champa", "Majapahit"],
        answer: 0,
      },
      {
        question: "Sistem barai digunakan oleh kerajaan...",
        options: ["Srivijaya", "Funan", "Angkor", "Kedah Tua"],
        answer: 2,
      },
      {
        question: "Antara berikut yang manakah kerajaan agraria?",
        options: ["Srivijaya", "Funan", "Angkor", "Kedah Tua"],
        answer: 2,
      },
      {
        question: "Kerajaan Kedah Tua terletak di kawasan...",
        options: ["Lembah Bujang", "Lembah Klang", "Lembah Pahang", "Lembah Mekong"],
        answer: 0,
      },
    
      {
        question: "Mengapakah kerajaan agraria seperti Angkor dan Majapahit mampu menyara penduduk yang ramai?",
        options: ["Menguasai laluan perdagangan antarabangsa", "Mempunyai tentera laut yang perkasa", "Mengamalkan pertanian sara diri secara kecil-kecilan", "Membangunkan sistem pengairan yang canggih untuk pertanian padi"],
        answer: 3,
        explanation: "Kerajaan agraria seperti Angkor terkenal dengan sistem pengairan sawah padi yang canggih membolehkan hasil pertanian berlipat ganda dan menampung populasi yang ramai.",
      },
      {
        question: "Apakah ciri utama yang membezakan kerajaan agraria daripada kerajaan maritim di Alam Melayu?",
        options: ["Lokasi yang berhampiran dengan laut", "Kebergantungan kepada hasil bumi seperti bijih timah", "Fokus ekonomi utama adalah pertanian", "Mengamalkan sistem pemerintahan beraja mutlak"],
        answer: 2,
        explanation: "Kerajaan agraria bergantung kepada pertanian sebagai sumber ekonomi utama, manakala kerajaan maritim bergantung kepada perdagangan laut.",
      },
      {
        question: "Bagaimanakah kedudukan strategik Srivijaya di Selat Melaka dan Sunda menyumbang kepada kemajuannya?",
        options: ["Memudahkan penyebaran agama Hindu-Buddha secara paksa", "Mengukuhkan kuasa tentera darat mereka", "Mengawal laluan perdagangan maritim dan mengutip cukai", "Menarik kedatangan pelabur asing untuk membina kilang"],
        answer: 2,
        explanation: "Srivijaya menguasai Selat Melaka dan Sunda, membolehkannya mengawal lalu lintas perdagangan antarabangsa dan menjana keuntungan melalui cukai.",
      },
      {
        question: "Apakah fungsi utama 'barai' dalam sistem pertanian kerajaan Angkor?",
        options: ["Sebagai benteng pertahanan daripada serangan musuh", "Menyimpan hasil tanaman sebelum dieksport", "Sistem perparitan untuk mengelakkan banjir", "Kolam takungan air yang besar untuk pengairan padi sepanjang tahun"],
        answer: 3,
        explanation: "Barai di Angkor adalah kolam takungan air yang dibina untuk memastikan bekalan air mencukupi bagi pertanian padi sepanjang tahun.",
      },
      {
        question: "Apakah kepentingan candi Angkor Wat kepada kerajaan Angkor?",
        options: ["Sebagai kubu pertahanan utama kerajaan", "Pusat perdagangan dan ekonomi yang sibuk", "Mercu tanda kegemilangan seni bina dan keagamaan kerajaan", "Tempat persemayaman golongan bangsawan dan diraja"],
        answer: 2,
        explanation: "Candi Angkor Wat bukan sahaja menunjukkan kemahiran seni bina yang tinggi tetapi juga melambangkan kekuatan dan kemuliaan kerajaan Angkor serta berfungsi sebagai pusat keagamaan.",
      },
      {
        question: "Mengapakah kerajaan seperti Funan, Srivijaya, dan Champa digolongkan sebagai kerajaan maritim?",
        options: ["Ekonomi mereka berasaskan perlombongan bijih timah", "Memiliki kawasan hutan yang luas untuk pertanian", "Fokus utama kegiatan ekonomi adalah perdagangan laut", "Terletak di kawasan pedalaman yang jauh dari pantai"],
        answer: 2,
        explanation: "Kerajaan maritim adalah kerajaan yang berasaskan aktiviti perdagangan, pelayaran, dan menguasai laluan laut, seperti Funan, Srivijaya, dan Champa.",
      },
      {
        question: "Apakah peranan Dinasti Tang dalam hubungan diplomatik dengan Srivijaya?",
        options: ["Menjadi musuh utama Srivijaya dalam perdagangan", "Memberikan bantuan ketenteraan kepada Srivijaya", "Menjalin hubungan diplomatik yang baik dan mengiktiraf kerajaan Srivijaya", "Mengadakan perjanjian perdagangan yang memihak kepada Dinasti Tang"],
        answer: 2,
        explanation: "Srivijaya menjalinkan hubungan diplomatik yang baik dengan Dinasti Tang, yang menyumbang kepada pengiktirafan dan kemakmurannya.",
      },
      {
        question: "Apakah kesan utama pengaruh Hindu-Buddha terhadap Alam Melayu sebelum kedatangan Islam?",
        options: ["Perubahan sepenuhnya dalam sistem politik dan ekonomi", "Membawa kepada penolakan agama tradisional secara menyeluruh", "Mempengaruhi seni bina candi, tulisan, dan konsep dewa-raja", "Menyebabkan peperangan yang berpanjangan antara kerajaan"],
        answer: 2,
        explanation: "Pengaruh Hindu-Buddha amat ketara dalam seni bina keagamaan (candi), sistem tulisan (Pallava), dan konsep pemerintahan (dewa-raja) di Alam Melayu.",
      },
      {
        question: "Antara berikut, yang manakah merupakan ciri-ciri masyarakat kerajaan agraria?",
        options: ["Sering berpindah-randah mengikut musim penuaian", "Ekonominya banyak bergantung kepada aktiviti memburu dan mengumpul hasil hutan", "Mempunyai struktur masyarakat yang berhierarki dan hidup menetap", "Mahir dalam membina kapal layar besar untuk perdagangan jarak jauh"],
        answer: 2,
        explanation: "Masyarakat agraria cenderung hidup menetap dan mempunyai struktur sosial yang stabil kerana bergantung kepada pertanian dan sistem pengairan yang mantap.",
      },
      {
        question: "Pada abad keberapakah kerajaan Srivijaya mencapai kemuncak kegemilangannya sebagai pusat perdagangan dan pengajian Buddha?",
        options: ["Abad ke-5 hingga ke-8 Masihi", "Abad ke-7 hingga ke-13 Masihi", "Abad ke-10 hingga ke-15 Masihi", "Abad ke-14 hingga ke-18 Masihi"],
        answer: 1,
        explanation: "Srivijaya mencapai kemuncak kegemilangannya dari abad ke-7 hingga ke-13 Masihi, menjadikannya empayar maritim yang berkuasa dan pusat pengajian Buddha yang penting.",
      },
      {
        question: "Apakah ciri utama yang membezakan kerajaan agraria daripada kerajaan maritim di Alam Melayu?",
        options: ["Kerajaan agraria menguasai laluan perdagangan laut manakala kerajaan maritim berasaskan pertanian.", "Kerajaan agraria berasaskan pertanian terutamanya padi sawah manakala kerajaan maritim berasaskan perdagangan laut.", "Kerajaan agraria mempunyai sistem pengairan yang maju manakala kerajaan maritim bergantung kepada hujan.", "Kerajaan agraria sering berpindah randah manakala kerajaan maritim mempunyai penempatan yang tetap."],
        answer: 1,
        explanation: "Kerajaan agraria berasaskan pertanian manakala kerajaan maritim berasaskan perdagangan laut.",
      },
      {
        question: "Apakah kepentingan utama kerajaan Srivijaya dalam konteks Alam Melayu?",
        options: ["Menguasai sebahagian besar kawasan pedalaman Jawa.", "Terkenal dengan pembinaan candi-candi berskala besar.", "Menguasai laluan perdagangan utama seperti Selat Melaka dan Selat Sunda.", "Mempunyai sistem pengairan termaju untuk penanaman padi."],
        answer: 2,
        explanation: "Srivijaya terkenal kerana menguasai laluan perdagangan utama seperti Selat Melaka dan Selat Sunda.",
      },
      {
        question: "Pengaruh Hindu-Buddha di Alam Melayu sebelum kedatangan Islam dapat dilihat melalui:",
        options: ["Penggunaan mata wang dinar dan dirham.", "Pembinaan masjid dan madrasah.", "Seni bina candi, tulisan Pallava dan konsep dewa-raja.", "Perkembangan sistem kesultanan dan kekerabatan."],
        answer: 2,
        explanation: "Seni bina candi, tulisan Pallava, dan konsep dewa-raja adalah antara bukti pengaruh Hindu-Buddha.",
      },
      {
        question: "Mengapakah kerajaan agraria seperti Angkor dan Majapahit digambarkan sebagai mempunyai masyarakat yang menetap?",
        options: ["Mereka terlibat dalam perdagangan laut yang memerlukan perkampungan tetap.", "Sistem pertanian padi sawah memerlukan pengurusan tanah yang berterusan.", "Mereka sering berpindah tempat untuk mencari sumber makanan yang baru.", "Agama yang dianuti melarang mereka untuk berpindah-randah."],
        answer: 1,
        explanation: "Sistem pertanian padi sawah, terutama dengan sistem pengairan yang canggih, memerlukan masyarakat untuk menetap di sesuatu kawasan.",
      },
      {
        question: "Apakah sumbangan utama kerajaan Angkor kepada kemajuan pertanian di Alam Melayu?",
        options: ["Penggunaan kapal layar besar untuk mengangkut hasil pertanian.", "Pembinaan sistem barai atau kolam takungan air yang canggih.", "Pengenalan tanaman padi bukit secara meluas.", "Penciptaan jentera moden untuk membajak tanah."],
        answer: 1,
        explanation: "Kerajaan Angkor terkenal dengan sistem barai (kolam takungan air) yang membolehkan pertanian padi sepanjang tahun.",
      },
      {
        question: "Hubungan diplomatik antara kerajaan Srivijaya dengan Dinasti Tang di China menunjukkan:",
        options: ["Kelemahan ketenteraan Srivijaya dan pergantungan kepada China.", "Kejayaan Srivijaya dalam bidang seni bina dan kesenian.", "Kepentingan Srivijaya sebagai pusat perdagangan dan diplomasi serantau.", "Peranan Srivijaya sebagai pusat pengajian ajaran Islam."],
        answer: 2,
        explanation: "Hubungan diplomatik dengan kuasa besar seperti Dinasti Tang menunjukkan kepentingan Srivijaya dalam bidang perdagangan dan diplomasi.",
      },
      {
        question: "Sebelum kemunculan Melaka, apakah yang menjadi faktor utama kemajuan kerajaan maritim seperti Funan dan Champa?",
        options: ["Penguasaan teknologi pembinaan empangan.", "Kedudukan strategik di laluan perdagangan laut antarabangsa.", "Kekayaan hasil bumi seperti bijih timah dan emas.", "Sistem pemerintahan beraja yang sangat berpusat."],
        answer: 1,
        explanation: "Kedudukan strategik di laluan perdagangan laut antarabangsa adalah faktor utama kemajuan kerajaan maritim.",
      },
      {
        question: "Kerajaan Majapahit, walaupun terletak di pulau Jawa, diklasifikasikan sebagai kerajaan agraria kerana:",
        options: ["Mempunyai armada laut yang kuat.", "Memberi tumpuan kepada pertanian padi di kawasan pedalaman.", "Menguasai Selat Melaka sebagai laluan perdagangan utama.", "Merupakan pusat pengajian agama Buddha yang tersohor."],
        answer: 1,
        explanation: "Majapahit diklasifikasikan sebagai kerajaan agraria kerana tumpuannya kepada pertanian padi di kawasan pedalaman Jawa.",
      },
      {
        question: "Apakah sumbangan sastera Ramayana dan Mahabharata kepada Alam Melayu sebelum kedatangan Islam?",
        options: ["Menjadi panduan dalam sistem perundangan Islam.", "Mempengaruhi adat istiadat perkahwinan Melayu.", "Menjadi sumber inspirasi dalam seni persembahan dan sastera tempatan.", "Menggalakkan pengenalan tulisan Jawi."],
        answer: 2,
        explanation: "Sastera Ramayana dan Mahabharata telah banyak mempengaruhi seni persembahan dan sastera di Alam Melayu.",
      },
      {
        question: "Antara berikut, yang manakah menggambarkan ciri-ciri masyarakat kerajaan agraria?",
        options: ["Mobiliti tinggi kerana sering berdagang di laut.", "Masyarakat menetap dan terlibat dalam pengurusan tanah secara intensif.", "Bergantung sepenuhnya kepada hasil hutan dan perburuan.", "Sistem sosial yang mendatar tanpa hierarki yang jelas."],
        answer: 1,
        explanation: "Masyarakat kerajaan agraria menetap dan terlibat dalam pengurusan tanah, terutama untuk pertanian padi.",
      },
      {
        question: "Apakah yang membezakan kerajaan agraria seperti Angkor dengan kerajaan maritim seperti Srivijaya dari sudut kegiatan ekonomi utama?",
        options: ["Angkor berasaskan diplomasi luar, Srivijaya berasaskan kekuatan tentera laut.", "Angkor berasaskan pertanian, Srivijaya berasaskan perdagangan laut.", "Angkor berasaskan pembinaan candi, Srivijaya berasaskan pengajian agama.", "Angkor berasaskan perlombongan, Srivijaya berasaskan perikanan."],
        answer: 1,
        explanation: "Kerajaan agraria bergantung kepada pertanian, manakala kerajaan maritim bergantung kepada perdagangan laut.",
      },
      {
        question: "Apakah ciri unik yang menunjukkan kemajuan kejuruteraan dan pengurusan air dalam kerajaan Angkor?",
        options: ["Pembinaan kapal layar besar untuk perdagangan jarak jauh.", "Penggunaan teres bukit untuk penanaman padi.", "Pembinaan barai (kolam takungan air) untuk pertanian padi sepanjang tahun.", "Penciptaan sistem pengairan bawah tanah yang kompleks."],
        answer: 2,
        explanation: "Barai adalah sistem kolam takungan air yang canggih digunakan oleh Angkor untuk pertanian.",
      },
      {
        question: "Sebelum kedatangan Islam, apakah konsep penting yang diperkenalkan oleh pengaruh Hindu-Buddha kepada sistem pemerintahan di Alam Melayu?",
        options: ["Konsep khalifah sebagai ketua agama dan negara.", "Konsep dewa-raja sebagai pemerintah berkuasa mutlak.", "Konsep raja berperlembagaan yang memegang kuasa bersama rakyat.", "Konsep demokrasi berparlimen untuk memilih pemimpin."],
        answer: 1,
        explanation: "Konsep dewa-raja adalah salah satu pengaruh utama Hindu-Buddha dalam sistem pemerintahan di Alam Melayu.",
      },
      {
        question: "Pusat pengajian agama Buddha yang terkenal di Srivijaya menunjukkan peranan kerajaan tersebut sebagai:",
        options: ["Pusat ketenteraan yang kuat di Alam Melayu.", "Pusat perdagangan antarabangsa di laluan laut.", "Pusat penyebaran agama dan ilmu pengetahuan.", "Pusat pembuatan barang kemas emas."],
        answer: 2,
        explanation: "Srivijaya bukan sahaja pusat perdagangan tetapi juga pusat pengajian Buddha yang penting.",
      },
      {
        question: "Mengapakah kerajaan agraria seperti Majapahit digambarkan mempunyai masyarakat yang menetap?",
        options: ["Kerana mereka sentiasa berpindah-randah mencari kawasan pertanian baharu.", "Kerana mereka membangunkan penempatan kekal berhampiran kawasan pertanian yang subur.", "Kerana mereka lebih suka tinggal di atas kapal untuk berdagang.", "Kerana mereka hidup secara nomad di hutan-hutan tebal."],
        answer: 1,
        explanation: "Ciri kerajaan agraria ialah masyarakatnya menetap di kawasan pertanian. Majapahit adalah contoh kerajaan agraria.",
      },
      {
        question: "Apakah kemajuan yang dicapai oleh kerajaan maritim seperti Funan dan Champa dalam konteks hubungan luar?",
        options: ["Menguasai laluan darat ke China dan India.", "Membangunkan empayar yang menguasai seluruh Asia Tenggara.", "Membina hubungan perdagangan yang kukuh dengan China dan India.", "Melancarkan serangan ketenteraan terhadap kuasa besar."],
        answer: 2,
        explanation: "Kerajaan maritim seperti Funan dan Champa mengembangkan hubungan perdagangan dengan China dan India.",
      },
    ],
    matching: {
      instruction: "Padankan kerajaan dengan ciri utamanya.",
      pairs: [
        { left: "Srivijaya", right: "Maritim, pusat Buddha di Palembang" },
        { left: "Angkor", right: "Agraria, sistem barai" },
        { left: "Funan", right: "Maritim awal di delta Mekong" },
        { left: "Majapahit", right: "Empayar Hindu di Jawa" },
        { left: "Kedah Tua", right: "Pelabuhan di Lembah Bujang" },
      ],
    },
    essays: [
      {
        question: "Bandingkan kerajaan agraria dengan kerajaan maritim di Alam Melayu.",
        modelAnswer:
          "Kerajaan agraria seperti Angkor bergantung pada pertanian padi dengan sistem pengairan canggih, masyarakat menetap dan struktur sosial berhierarki. Kerajaan maritim seperti Srivijaya bergantung pada perdagangan laut, menguasai selat dan pelabuhan, mempunyai tentera laut yang kuat serta hubungan diplomatik luas.",
      },
      {
        question: "Huraikan ciri-ciri kerajaan Srivijaya sebagai empayar maritim.",
        modelAnswer:
          "Srivijaya berpusat di Palembang, Sumatera dari abad ke-7 hingga ke-13. Menguasai Selat Melaka dan Selat Sunda — laluan perdagangan strategik antara China dan India. Mempunyai tentera laut yang kuat untuk menjamin keselamatan pedagang. Menjadi pusat penyebaran agama Buddha Mahayana — sami I-Tsing dari China belajar di sini. Pelabuhannya seperti entrepot yang mengumpul barang dari China, India dan Alam Melayu. Bahasa Melayu Kuno menjadi lingua franca. Empayar ini melemah selepas serangan Chola dari India 1025.",
      },
      {
        question: "Jelaskan sistem pengairan barai dalam kerajaan Angkor.",
        modelAnswer:
          "Angkor membangunkan sistem pengairan canggih barai — kolam takungan air gergasi (cth: Barai Barat 8km x 2.2km). Air dialirkan ke sawah padi menerusi terusan dan parit. Membolehkan dua atau tiga kali tuaian setahun. Menjamin makanan untuk penduduk besar Angkor (lebih sejuta orang ketika kemuncak). Hasil pertanian berlebihan membiayai pembinaan candi seperti Angkor Wat dan Angkor Thom. Sistem ini menunjukkan kemajuan teknologi dan organisasi sosial Khmer. Kemerosotan sistem barai menjadi salah satu sebab kejatuhan Angkor.",
      },
      {
        question: "Bincangkan pengaruh Hindu-Buddha dalam kerajaan-kerajaan awal Alam Melayu.",
        modelAnswer:
          "Pengaruh Hindu-Buddha dari India menyerap melalui pedagang dan pendeta. Sistem pemerintahan dewa-raja (devaraja) — raja dianggap titisan dewa. Bahasa Sanskrit menjadi bahasa istana dan keagamaan. Tulisan Pallava dan Brahmi mempengaruhi tulisan Melayu kuno. Candi-candi seperti Borobudur, Angkor Wat, Lembah Bujang dan Prambanan dibina. Epik Ramayana dan Mahabharata mempengaruhi kesusasteraan dan wayang kulit. Adat istiadat istana, pakaian dan seni tari mengandungi unsur Hindu-Buddha yang kekal hingga zaman Kesultanan Melayu.",
      },
      {
        question: "Huraikan kepentingan Lembah Bujang sebagai pusat tamadun awal di Tanah Melayu.",
        modelAnswer:
          "Lembah Bujang di Kedah ialah tapak arkeologi terpenting di Asia Tenggara dengan lebih 50 candi (chandi) Hindu-Buddha. Berkembang dari abad ke-4 hingga ke-14 sebagai pelabuhan dan pusat keagamaan. Lokasi strategik di Selat Melaka memudahkan perdagangan dengan India, China dan Arab. Bukti penemuan termasuk arca, manik, pecahan tembikar dan batu bersurat. Candi Bukit Batu Pahat adalah candi terbesar dipulihara. Membuktikan Tanah Melayu mempunyai tamadun maju lama sebelum kedatangan Islam dan Melaka.",
      },
      {
        question: "Jelaskan ciri-ciri kerajaan Funan sebagai kerajaan maritim awal.",
        modelAnswer:
          "Funan berpusat di delta Sungai Mekong, Vietnam Selatan dan Kemboja dari abad ke-1 hingga ke-6. Pelabuhan Oc-Eo menjadi pusat perdagangan antara Rom, India dan China. Bukti arkeologi menunjukkan duit syiling Rom, manik Mediterranean dan barang China di Oc-Eo. Mempunyai sistem pengairan dan terusan canggih. Menerima pengaruh Hindu menerusi pedagang India. Menggunakan bahasa Sanskrit dalam tulisan rasmi. Funan dikalahkan oleh Chenla pada abad ke-6, yang kemudiannya berkembang menjadi empayar Khmer Angkor.",
      },
      {
        question: "Bincangkan kerajaan Majapahit sebagai empayar agraria-maritim terbesar di Alam Melayu.",
        modelAnswer:
          "Majapahit berpusat di Jawa Timur dari 1293 hingga abad ke-16. Diasaskan Raden Wijaya selepas mengalahkan tentera Mongol. Mencapai kemuncak di bawah Hayam Wuruk (1350-1389) dengan Patih Gajah Mada sebagai perdana menteri. Sumpah Palapa Gajah Mada bersumpah menyatukan Nusantara. Empayar ini meliputi Jawa, Sumatera, Borneo, Semenanjung Tanah Melayu dan kepulauan Maluku. Menggabungkan pertanian padi Jawa dengan perdagangan maritim. Mempunyai tentera dan armada yang kuat. Kitab Negarakertagama merakam kegemilangannya.",
      },
      {
        question: "Huraikan kerajaan Champa di selatan Vietnam.",
        modelAnswer:
          "Champa adalah kerajaan maritim Hindu di tengah dan selatan Vietnam dari abad ke-2 hingga ke-19. Pelabuhan utamanya seperti Indrapura dan Vijaya. Mempunyai hubungan dagang dengan China, India dan Alam Melayu. Penduduk Cham menggunakan bahasa Austronesia, berkait rapat dengan bahasa Melayu. Membina candi-candi indah seperti My Son. Mengalami konflik berpanjangan dengan Vietnam yang akhirnya menakluki Champa pada 1471. Sebahagian rakyat Cham berhijrah ke Kemboja, Tanah Melayu dan Hainan, membawa pengaruh budaya mereka.",
      },
      {
        question: "Jelaskan sebab-sebab kejatuhan kerajaan Srivijaya.",
        modelAnswer:
          "Serangan tentera Chola dari India Selatan pada 1025 melemahkan kuasa ketenteraan Srivijaya. Kemerosotan kuasa pusat dengan banyak negeri vasal menuntut autonomi. Persaingan dari kerajaan baharu seperti Singasari dan Majapahit di Jawa. Penghijrahan jalur perdagangan ke pelabuhan lain di Selat Melaka. Pendangkalan Sungai Musi menyukarkan kapal besar masuk ke Palembang. Kelemahan ekonomi dan ketenteraan akhirnya membolehkan Majapahit menakluki Palembang pada akhir abad ke-13.",
      },
      {
        question: "Bincangkan persamaan dan perbezaan candi Borobudur dengan Angkor Wat.",
        modelAnswer:
          "Persamaan: kedua-duanya merupakan kompleks keagamaan terbesar dunia, dibina abad ke-9 dan ke-12 menggunakan batu, mempunyai relief yang halus dan bermakna kosmologi. Perbezaan: Borobudur (Jawa) dibina dinasti Sailendra sebagai stupa Buddha Mahayana berbentuk mandala, manakala Angkor Wat (Kemboja) dibina Suryavarman II sebagai kuil Hindu yang dipersembahkan kepada Vishnu (kemudian ditukar Buddha). Borobudur tidak mempunyai bilik dalaman, manakala Angkor Wat mempunyai galeri panjang. Kedua-duanya kini Tapak Warisan Dunia UNESCO.",
      },
    ],
  },

  {
    id: "asean",
    form: 5,
    title: "ASEAN",
    tagline: "Persatuan Negara-Negara Asia Tenggara",
    emoji: "🌏",
    colorVar: "topic-asean",
    intro:
      "ASEAN ditubuhkan pada 8 Ogos 1967 di Bangkok melalui Deklarasi Bangkok. Lima negara pengasas: Malaysia, Indonesia, Filipina, Singapura dan Thailand.",
    notes: [
      {
        heading: "Penubuhan",
        body: "Ditubuhkan melalui Deklarasi Bangkok 1967 oleh lima Menteri Luar: Tun Abdul Razak (Malaysia), Adam Malik (Indonesia), Narciso Ramos (Filipina), S. Rajaratnam (Singapura) dan Thanat Khoman (Thailand).",
      },
      {
        heading: "Matlamat",
        body: "Mempercepat pertumbuhan ekonomi, kemajuan sosial dan pembangunan budaya; menggalakkan keamanan dan kestabilan rantau; bekerjasama dalam pertanian, industri, perdagangan dan pendidikan.",
      },
      {
        heading: "Keanggotaan",
        body: "Brunei (1984), Vietnam (1995), Laos & Myanmar (1997), Kemboja (1999) menjadikan keanggotaan 10 negara. Timor Leste menyertai sebagai pemerhati.",
      },
      {
        heading: "Pencapaian",
        body: "Zon Aman, Bebas dan Berkecuali (ZOPFAN 1971), Perjanjian Persahabatan dan Kerjasama (TAC 1976), Kawasan Bebas Senjata Nuklear (SEANWFZ 1995), AFTA dan Komuniti ASEAN 2015.",
      },
      {
        heading: "Sumbangan Malaysia",
        body: "Pengasas ASEAN. Mencadangkan ZOPFAN. Menjadi tuan rumah pelbagai sidang kemuncak. Aktif menyelesaikan konflik serantau dan menggalakkan integrasi ekonomi.",
      },
    ],
    timeline: [
      { year: "1967", title: "Deklarasi Bangkok", description: "ASEAN ditubuhkan oleh 5 negara pengasas." },
      { year: "1971", title: "ZOPFAN", description: "Pengisytiharan Kuala Lumpur — zon aman, bebas, berkecuali." },
      { year: "1976", title: "TAC Bali", description: "Perjanjian Persahabatan dan Kerjasama." },
      { year: "1984", title: "Brunei sertai", description: "Anggota ke-6 ASEAN." },
      { year: "1992", title: "AFTA", description: "Kawasan Perdagangan Bebas ASEAN diumumkan." },
      { year: "1995", title: "SEANWFZ", description: "Kawasan Bebas Senjata Nuklear Asia Tenggara." },
      { year: "2015", title: "Komuniti ASEAN", description: "Tiga tonggak: politik, ekonomi, sosiobudaya." },
    ],
    flashcards: [
      { term: "ASEAN", definition: "Association of Southeast Asian Nations, ditubuhkan 1967." },
      { term: "Deklarasi Bangkok", definition: "Dokumen penubuhan ASEAN pada 8 Ogos 1967." },
      { term: "ZOPFAN", definition: "Zone of Peace, Freedom and Neutrality — diisytihar di KL 1971." },
      { term: "AFTA", definition: "ASEAN Free Trade Area — kawasan perdagangan bebas." },
      { term: "TAC", definition: "Treaty of Amity and Cooperation 1976 di Bali." },
      { term: "Tun Abdul Razak", definition: "Wakil Malaysia dalam penubuhan ASEAN." },
      { term: "Adam Malik", definition: "Wakil Indonesia dalam penubuhan ASEAN." },
      { term: "S. Rajaratnam", definition: "Wakil Singapura dalam penubuhan ASEAN." },
      { term: "Narciso Ramos", definition: "Wakil Filipina dalam penubuhan ASEAN." },
      { term: "Thanat Khoman", definition: "Wakil Thailand dalam penubuhan ASEAN." },
      { term: "Sekretariat ASEAN", definition: "Ibu pejabat ASEAN terletak di Jakarta, Indonesia." },
      { term: "SEANWFZ", definition: "Southeast Asia Nuclear Weapon-Free Zone — 1995." },
      { term: "Wawasan ASEAN 2020", definition: "Hala tuju ASEAN ke arah komuniti yang aman dan makmur." },
      { term: "AEC", definition: "ASEAN Economic Community — komuniti ekonomi serantau." },
      { term: "ARF", definition: "ASEAN Regional Forum — dialog keselamatan serantau." },
      { term: "SEAMEO", definition: "Pertubuhan kerjasama pendidikan negara ASEAN." },
      { term: "Sukan SEA", definition: "Sukan dwitahunan negara Asia Tenggara sejak 1959." },
      { term: "Brunei", definition: "Negara keenam menyertai ASEAN pada tahun 1984." },
      { term: "Vietnam", definition: "Menyertai ASEAN pada tahun 1995." },
      { term: "Kemboja", definition: "Negara terakhir menyertai ASEAN pada tahun 1999." },
    ],
    mcq: [
      {
        question: "ASEAN ditubuhkan pada tahun...",
        options: ["1957", "1963", "1967", "1971"],
        answer: 2,
      },
      {
        question: "Deklarasi Bangkok ditandatangani di...",
        options: ["Kuala Lumpur", "Jakarta", "Bangkok", "Manila"],
        answer: 2,
      },
      {
        question: "Wakil Malaysia dalam penubuhan ASEAN ialah...",
        options: ["Tunku Abdul Rahman", "Tun Abdul Razak", "Tun Hussein Onn", "Dr Mahathir"],
        answer: 1,
      },
      {
        question: "ZOPFAN diisytiharkan di...",
        options: ["Bangkok 1967", "Kuala Lumpur 1971", "Bali 1976", "Singapura 1992"],
        answer: 1,
      },
      {
        question: "Negara terakhir yang menyertai ASEAN ialah...",
        options: ["Vietnam", "Myanmar", "Laos", "Kemboja"],
        answer: 3,
      },
    
      {
        question: "Apakah matlamat utama penubuhan ASEAN seperti yang disebut dalam Deklarasi Bangkok?",
        options: ["Menubuhkan pakatan ketenteraan serantau untuk menentang ancaman komunis.", "Mempercepat pertumbuhan ekonomi, kemajuan sosial dan pembangunan budaya di rantau Asia Tenggara.", "Mencampuri urusan dalaman negara anggota untuk memastikan kestabilan politik.", "Menjadikan Asia Tenggara sebagai kuasa besar ekonomi tunggal di dunia."],
        answer: 1,
        explanation: "Matlamat utama penubuhan ASEAN adalah untuk mempercepat pertumbuhan ekonomi, kemajuan sosial dan pembangunan budaya di rantau Asia Tenggara, disamping menggalakkan keamanan dan kestabilan rantau.",
      },
      {
        question: "Siapakah Menteri Luar dari Singapura yang terlibat dalam pengasasan ASEAN?",
        options: ["Tun Abdul Razak", "Adam Malik", "S. Rajaratnam", "Thanat Khoman"],
        answer: 2,
        explanation: "S. Rajaratnam adalah Menteri Luar dari Singapura yang terlibat dalam pengasasan ASEAN.",
      },
      {
        question: "Apakah sumbangan utama Malaysia dalam konteks pencapaian ASEAN?",
        options: ["Menjadi negara terakhir yang menyertai ASEAN.", "Mencadangkan penubuhan Kawasan Bebas Senjata Nuklear Asia Tenggara (SEANWFZ).", "Mencetuskan konflik serantau agar ASEAN dapat menanganinya.", "Mencadangkan Zon Aman, Bebas dan Berkecuali (ZOPFAN)."],
        answer: 3,
        explanation: "Malaysia adalah negara yang mencadangkan Zon Aman, Bebas dan Berkecuali (ZOPFAN).",
      },
      {
        question: "Selepas penubuhan ASEAN pada tahun 1967, apakah negara pertama yang menyertai pertubuhan ini?",
        options: ["Vietnam", "Brunei Darussalam", "Timor Leste", "Laos"],
        answer: 1,
        explanation: "Brunei Darussalam adalah negara pertama yang menyertai ASEAN pada tahun 1984 setelah penubuhannya pada 1967.",
      },
      {
        question: "Apakah signifikan utama 'Perjanjian Persahabatan dan Kerjasama' (TAC) yang ditandatangani pada tahun 1976?",
        options: ["Ia membawa kepada penubuhan Komuniti ASEAN.", "Ia adalah perjanjian perdagangan bebas antara negara-negara anggota.", "Ia mempromosikan prinsip-prinsip keamanan, berkecuali, dan penyelesaian konflik secara aman.", "Ia membolehkan negara-negara anggota untuk mempunyai senjata nuklear untuk tujuan pertahanan."],
        answer: 2,
        explanation: "Perjanjian Persahabatan dan Kerjasama (TAC) mempromosikan prinsip-prinsip keamanan, berkecuali, dan penyelesaian konflik secara aman di rantau Asia Tenggara.",
      },
      {
        question: "Negara manakah antara berikut menyertai ASEAN pada tahun 1999?",
        options: ["Myanmar", "Laos", "Kemboja", "Vietnam"],
        answer: 2,
        explanation: "Kemboja menyertai ASEAN pada tahun 1999.",
      },
      {
        question: "Apakah peranan utama ASEAN dalam sektor kerjasama ekonomi?",
        options: ["Mewujudkan satu mata wang tunggal untuk semua negara anggota.", "Menggalakkan pengasingan ekonomi setiap negara anggota.", "Bekerjasama dalam bidang pertanian, industri, dan perdagangan.", "Menubuhkan pakatan ekonomi dengan negara-negara di luar Asia Tenggara."],
        answer: 2,
        explanation: "ASEAN bekerjasama dalam bidang pertanian, industri, dan perdagangan untuk meningkatkan pertumbuhan ekonomi serantau.",
      },
      {
        question: "Apakah inisiatif utama yang dilancarkan pada tahun 2015 yang menandakan tahap integrasi yang lebih dalam di kalangan negara anggota ASEAN?",
        options: ["Zon Aman, Bebas dan Berkecuali (ZOPFAN)", "Kawasan Bebas Senjata Nuklear Asia Tenggara (SEANWFZ)", "Komuniti ASEAN", "ASEAN Free Trade Area (AFTA)"],
        answer: 2,
        explanation: "Komuniti ASEAN dilancarkan pada tahun 2015, menandakan tahap integrasi yang lebih dalam di kalangan negara anggota.",
      },
      {
        question: "Apakah status Timor Leste dalam ASEAN?",
        options: ["Anggota penuh", "Negara pengasas", "Negara pemerhati", "Negara yang sedang dalam proses permohonan"],
        answer: 2,
        explanation: "Timor Leste menyertai ASEAN sebagai pemerhati.",
      },
      {
        question: "Bagaimanakah ASEAN secara umumnya berperanan dalam menjaga keamanan dan kestabilan serantau?",
        options: ["Dengan menaja konflik antara negara-negara anggota.", "Dengan menggalakkan perlumbaan senjata di kalangan negara anggota.", "Dengan menubuhkan pakatan ketenteraan dengan kuasa-kuasa besar.", "Dengan menggalakkan penyelesaian konflik secara aman dan prinsip tiada campur tangan."],
        answer: 3,
        explanation: "ASEAN menggalakkan keamanan dan kestabilan serantau dengan menggalakkan penyelesaian konflik secara aman dan mengamalkan prinsip tiada campur tangan dalam hal ehwal dalaman negara anggota.",
      },
      {
        question: "Apakah tujuan utama penubuhan Komuniti ASEAN pada tahun 2015?",
        options: ["Mengukuhkan kerjasama ketenteraan di rantau Asia Tenggara.", "Meningkatkan integrasi ekonomi, sosial dan budaya dalam kalangan negara anggota.", "Menubuhkan mata wang tunggal untuk semua negara ASEAN.", "Menjadi blok kuasa politik terbesar di dunia."],
        answer: 1,
        explanation: "Komuniti ASEAN 2015 ditubuhkan untuk meningkatkan integrasi dalam pelbagai aspek, termasuk ekonomi, sosial dan budaya.",
      },
      {
        question: "Antara berikut, yang manakah BUKAN matlamat penubuhan ASEAN seperti yang termaktub dalam Deklarasi Bangkok?",
        options: ["Menggalakkan keamanan dan kestabilan rantau.", "Mempercepatkan pertumbuhan ekonomi.", "Membangunkan industri ketenteraan bersama.", "Bekerjasama dalam bidang pendidikan."],
        answer: 2,
        explanation: "Matlamat ASEAN tidak termasuk pembangunan industri ketenteraan bersama. Fokus utamanya adalah keamanan, kestabilan, pertumbuhan ekonomi dan kerjasama dalam pelbagai bidang.",
      },
      {
        question: "Mengapakah ZOPFAN (Zon Aman, Bebas dan Berkecuali) diisytiharkan pada tahun 1971?",
        options: ["Untuk menentang hegemoni kuasa besar komunis di rantau Asia Tenggara.", "Untuk memastikan rantau Asia Tenggara kekal bebas daripada campur tangan kuasa besar.", "Untuk membentuk pakatan ketenteraan menentang ancaman luar.", "Untuk menggalakkan perdagangan bebas di kalangan negara anggota."],
        answer: 1,
        explanation: "ZOPFAN bertujuan untuk memastikan rantau Asia Tenggara bebas daripada campur tangan kuasa besar dan kekal berkecuali.",
      },
      {
        question: "Siapakah Menteri Luar dari Indonesia yang terlibat dalam majlis menandatangani Deklarasi Bangkok?",
        options: ["Thanat Khoman", "Adam Malik", "S. Rajaratnam", "Narciso Ramos"],
        answer: 1,
        explanation: "Adam Malik ialah Menteri Luar Indonesia yang terlibat dalam penubuhan ASEAN.",
      },
      {
        question: "Brunei menyertai ASEAN pada tahun 1984. Apakah keadaan politik yang mendorong kemasukan negaranya pada tahun tersebut?",
        options: ["Kemerdekaan penuh Brunei dari British.", "Krisis ekonomi yang teruk di Brunei.", "Perubahan tampuk pemerintahan di Brunei.", "Perjanjian perdagangan baharu dengan negara ASEAN lain."],
        answer: 0,
        explanation: "Brunei menyertai ASEAN selepas mencapai kemerdekaan penuh dari British.",
      },
      {
        question: "Apakah peranan signifikan 'Kawasan Bebas Senjata Nuklear Asia Tenggara' (SEANWFZ) yang diwujudkan pada tahun 1995?",
        options: ["Menggalakkan pembangunan senjata nuklear untuk tujuan pertahanan serantau.", "Melarang pengeluaran, perolehan atau pemilikan senjata nuklear di rantau Asia Tenggara.", "Membenarkan penggunaan senjata nuklear dalam situasi tertentu.", "Menyediakan tapak ujian senjata nuklear antarabangsa."],
        answer: 1,
        explanation: "SEANWFZ bertujuan untuk melarang pengeluaran, perolehan, atau pemilikan senjata nuklear di Asia Tenggara.",
      },
      {
        question: "Mengapakah Malaysia menjadi negara pengasas dan penyumbang utama kepada ASEAN sejak awal penubuhannya?",
        options: ["Malaysia ingin mendominasi politik di Asia Tenggara.", "Malaysia mempunyai konflik sempadan dengan semua negara jiran.", "Malaysia melihat kerjasama serantau sebagai kunci kestabilan dan kemajuan.", "Malaysia memerlukan bantuan ketenteraan dari negara-negara jiran."],
        answer: 2,
        explanation: "Malaysia melihat kerjasama serantau sebagai kunci kestabilan, kemajuan, dan keamanan di rantau Asia Tenggara.",
      },
      {
        question: "Vietnam menyertai ASEAN pada tahun 1995. Apakah implikasi utama kemasukan Vietnam pada ketika itu?",
        options: ["Peningkatan ketegangan politik di rantau itu.", "Perluasan pengaruh blok komunis di Asia Tenggara.", "Penamatan Perang Dingin dan penyatuan semula rantau.", "Pengukuhan kerjasama ekonomi dengan Amerika Syarikat."],
        answer: 2,
        explanation: "Kemasukan Vietnam menandakan penamatan Perang Dingin dan penyatuan semula rantau Asia Tenggara, termasuk negara-negara dahulunya komunis.",
      },
      {
        question: "Bagaimanakah AFTA (Kawasan Perdagangan Bebas ASEAN) menyumbang kepada pembangunan ekonomi negara anggota?",
        options: ["Meningkatkan halangan perdagangan antara negara anggota.", "Menghapuskan tarif dan halangan bukan tarif untuk menggalakkan perdagangan bebas.", "Mengehadkan pelaburan asing di rantau ini.", "Menggalakkan persaingan yang tidak sihat di kalangan negara anggota."],
        answer: 1,
        explanation: "AFTA bertujuan untuk menghapuskan tarif dan halangan bukan tarif, sekali gus menggalakkan perdagangan bebas di kalangan negara anggota dan merangsang pembangunan ekonomi.",
      },
      {
        question: "Antara berikut, manakah kronologi penyertaan negara berikut ke dalam ASEAN yang betul?",
        options: ["Brunei (1984), Vietnam (1995), Laos & Myanmar (1997), Kemboja (1999)", "Brunei (1984), Laos & Myanmar (1995), Vietnam (1997), Kemboja (1999)", "Vietnam (1984), Brunei (1995), Laos & Myanmar (1997), Kemboja (1999)", "Laos & Myanmar (1984), Brunei (1995), Vietnam (1997), Kemboja (1999)"],
        answer: 0,
        explanation: "Kronologi penyertaan negara-negara ke dalam ASEAN adalah Brunei (1984), Vietnam (1995), Laos & Myanmar (1997), dan Kemboja (1999).",
      },
      {
        question: "Apakah kepentingan utama Deklarasi Bangkok kepada proses penubuhan ASEAN?",
        options: ["Menetapkan sempadan baharu antara negara-negara anggota.", "Merupakan perjanjian damai pasca-perang dunia kedua.", "Menjadi dokumen rasmi yang menggariskan penubuhan dan matlamat ASEAN.", "Mengumumkan pembentukan kesatuan ketenteraan serantau."],
        answer: 2,
        explanation: "Deklarasi Bangkok adalah dokumen penting yang dirundingkan dan ditandatangani oleh lima negara pengasas, secara rasmi menubuhkan ASEAN dan menggariskan tujuan serta prinsip asasnya.",
      },
      {
        question: "Mengapakah negara-negara Asia Tenggara pada tahun 1967 merasa perlu untuk menubuhkan sebuah organisasi serantau seperti ASEAN?",
        options: ["Untuk menyaingi kuasa besar Barat dalam bidang ketenteraan.", "Sebagai tindak balas terhadap ancaman komunisme dan untuk mempercepat pembangunan serantau.", "Kerana tekanan daripada Pertubuhan Bangsa-Bangsa Bersatu untuk berintegrasi.", "Inisiatif untuk membentuk blok ekonomi tunggal seperti Kesatuan Eropah."],
        answer: 1,
        explanation: "Penubuhan ASEAN pada tahun 1967 adalah sebahagian besarnya didorong oleh keinginan untuk mengukuhkan kerjasama serantau dalam menghadapi ancaman komunisme yang semakin meningkat dan untuk mempercepat pertumbuhan ekonomi serta pembangunan sosial di rantau ini.",
      },
      {
        question: "Bagaimanakah penubuhan Kawasan Bebas Senjata Nuklear Asia Tenggara (SEANWFZ) pada tahun 1995 mencerminkan salah satu matlamat penubuhan ASEAN?",
        options: ["Ia adalah inisiatif untuk menggalakkan penjualan senjata nuklear secara terkawal.", "Ia menunjukkan komitmen ASEAN untuk menggalakkan keamanan dan kestabilan rantau.", "Ia bertujuan untuk memulakan program pembangunan senjata nuklear sendiri.", "Ia adalah usaha untuk mengasingkan diri daripada komuniti antarabangsa."],
        answer: 1,
        explanation: "SEANWFZ adalah manifestasi jelas matlamat ASEAN untuk menggalakkan keamanan dan kestabilan rantau dengan memastikan Asia Tenggara bebas daripada ancaman senjata nuklear, selaras dengan prinsip-prinsip Deklarasi Bangkok.",
      },
      {
        question: "Penyertaan negara-negara baharu ke dalam ASEAN selepas lima negara pengasas menunjukkan apa?",
        options: ["Kelemahan struktur organisasi ASEAN pada peringkat awal.", "Keengganan negara serantau untuk bekerjasama.", "Daya tarikan dan relevansi ASEAN sebagai platform kerjasama serantau yang berjaya.", "Keperluan untuk mendapatkan bantuan ekonomi dari negara-negara lebih maju."],
        answer: 2,
        explanation: "Penyertaan Brunei, Vietnam, Laos, Myanmar, dan Kemboja secara berperingkat menunjukkan daya tarikan dan kejayaan ASEAN dalam membina platform kerjasama serantau yang relevan dan bermanfaat bagi negara-negara di Asia Tenggara.",
      },
      {
        question: "Apakah peranan yang dimainkan oleh Tun Abdul Razak dalam konteks penubuhan ASEAN?",
        options: ["Beliau adalah Setiausaha Agung pertama ASEAN.", "Beliau merupakan salah seorang Menteri Luar yang menandatangani Deklarasi Bangkok.", "Beliau adalah arkitek utama Zon Aman, Bebas dan Berkecuali (ZOPFAN).", "Beliau bertanggungjawab dalam menyusun agenda ekonomi pertama ASEAN."],
        answer: 1,
        explanation: "Tun Abdul Razak, sebagai Menteri Luar Malaysia pada masa itu, adalah salah seorang daripada lima Menteri Luar yang menandatangani Deklarasi Bangkok, sekali gus menjadikannya salah seorang bapa pengasas ASEAN.",
      },
    ],
    matching: {
      instruction: "Padankan negara dengan tahun penyertaan ASEAN.",
      pairs: [
        { left: "Malaysia", right: "1967 (Pengasas)" },
        { left: "Brunei", right: "1984" },
        { left: "Vietnam", right: "1995" },
        { left: "Laos & Myanmar", right: "1997" },
        { left: "Kemboja", right: "1999" },
      ],
    },
    essays: [
      {
        question: "Jelaskan matlamat penubuhan ASEAN.",
        modelAnswer:
          "Mempercepat pertumbuhan ekonomi, kemajuan sosial dan pembangunan budaya. Memelihara keamanan dan kestabilan serantau melalui penghormatan kepada keadilan dan undang-undang. Menggalakkan kerjasama aktif dalam bidang ekonomi, sosial, budaya, teknik dan pentadbiran. Menyediakan bantuan latihan dan penyelidikan.",
      },
      {
        question: "Bincangkan sumbangan Malaysia kepada ASEAN.",
        modelAnswer:
          "Malaysia adalah pengasas ASEAN melalui Tun Abdul Razak. Mencadangkan ZOPFAN 1971 untuk menjadikan Asia Tenggara zon aman. Menjadi tuan rumah pelbagai mesyuarat menteri dan sidang kemuncak. Aktif dalam menyelesaikan konflik seperti masalah Kemboja. Menyokong integrasi ekonomi melalui AFTA.",
      },
      {
        question: "Huraikan latar belakang penubuhan ASEAN.",
        modelAnswer:
          "Sebelum ASEAN, terdapat ASA (Association of Southeast Asia) 1961 dan MAPHILINDO 1963 yang gagal kerana konfrontasi. Selepas penyelesaian konfrontasi Indonesia-Malaysia 1966, lima negara — Malaysia, Indonesia, Filipina, Singapura dan Thailand — bertemu di Bangkok pada 8 Ogos 1967. Wakil Tun Razak (Malaysia), Adam Malik (Indonesia), Narciso Ramos (Filipina), S. Rajaratnam (Singapura) dan Thanat Khoman (Thailand) menandatangani Deklarasi Bangkok. ASEAN ditubuhkan untuk mengelak konflik serantau dan memajukan kerjasama ekonomi.",
      },
      {
        question: "Jelaskan struktur organisasi ASEAN.",
        modelAnswer:
          "Sidang Kemuncak ASEAN diadakan setiap tahun sebagai forum tertinggi ketua negara. Mesyuarat Menteri Luar (AMM) merangka dasar serantau. Sekretariat ASEAN di Jakarta diketuai Setiausaha Agung selama 5 tahun. Tiga komuniti utama: Komuniti Politik-Keselamatan (APSC), Komuniti Ekonomi (AEC) dan Komuniti Sosio-Budaya (ASCC). Mesyuarat menteri pelbagai sektor seperti ekonomi, pelancongan dan pendidikan. ARF (ASEAN Regional Forum) sebagai platform dialog keselamatan dengan rakan luar.",
      },
      {
        question: "Bincangkan ZOPFAN dan kepentingannya kepada keamanan serantau.",
        modelAnswer:
          "ZOPFAN (Zone of Peace, Freedom and Neutrality) diisytiharkan di KL pada 1971 atas cadangan Tun Razak. Bertujuan menjadikan Asia Tenggara zon aman bebas daripada campur tangan kuasa besar. Mencerminkan dasar berkecuali baharu Malaysia. Diperkukuh menerusi TAC (Treaty of Amity and Cooperation) 1976 di Bali. SEANWFZ (Treaty on Southeast Asia Nuclear Weapon-Free Zone) 1995 menjadikan rantau ini bebas senjata nuklear. ZOPFAN menjadi tunjang dasar luar Malaysia dalam menyumbang kepada keamanan serantau.",
      },
      {
        question: "Huraikan perkembangan keanggotaan ASEAN dari 5 kepada 10 negara.",
        modelAnswer:
          "ASEAN bermula dengan 5 anggota pengasas 1967. Brunei menyertai sebaik merdeka pada 7 Januari 1984. Vietnam menyertai pada 28 Julai 1995 selepas Perang Dingin berakhir dan reformasi Doi Moi. Laos dan Myanmar menyertai pada 23 Julai 1997. Kemboja menjadi ahli ke-10 pada 30 April 1999 selepas pemulihan politik. Timor Leste sedang dalam proses keanggotaan. Pengembangan ini merealisasikan visi ASEAN mencakupi seluruh Asia Tenggara.",
      },
      {
        question: "Jelaskan AFTA dan AEC sebagai usaha integrasi ekonomi ASEAN.",
        modelAnswer:
          "AFTA (ASEAN Free Trade Area) ditubuhkan 1992 di Singapura untuk mewujudkan kawasan perdagangan bebas. CEPT (Common Effective Preferential Tariff) menurunkan tarif kepada 0-5% antara anggota. AEC (ASEAN Economic Community) dilancarkan 31 Disember 2015 menjadikan ASEAN pasaran tunggal dan asas pengeluaran. Membenarkan aliran bebas barangan, perkhidmatan, pelaburan, modal dan tenaga kerja mahir. RCEP 2020 memperluas perdagangan dengan China, Jepun, Korea, Australia dan New Zealand. Hasilnya, ASEAN menjadi ekonomi ke-5 terbesar dunia.",
      },
      {
        question: "Bincangkan peranan ASEAN dalam menyelesaikan konflik serantau.",
        modelAnswer:
          "ASEAN berperanan sebagai mediator dalam pelbagai konflik. Membantu menyelesaikan konflik Kemboja 1980-an menerusi Cocktail Diplomacy. Bantuan kemanusiaan kepada pelarian Indochina (Vietnam, Laos, Kemboja). Menengahi konflik Mindanao antara Filipina dan MNLF/MILF. Memantau pilihan raya di Timor Leste 1999. Berusaha menyelesaikan isu Rohingya secara konstruktif. Pertikaian Laut China Selatan ditangani menerusi DOC 2002 dan rundingan COC. Pendekatan ASEAN Way menekankan konsensus dan tidak campur tangan.",
      },
      {
        question: "Huraikan cabaran yang dihadapi ASEAN.",
        modelAnswer:
          "Pertikaian Laut China Selatan antara China dengan beberapa anggota ASEAN (Vietnam, Filipina, Malaysia, Brunei) memecahbelahkan organisasi. Krisis Rohingya menjejaskan imej ASEAN dalam isu hak asasi. Krisis politik Myanmar selepas rampasan kuasa 2021. Persaingan AS-China meletakkan ASEAN dalam dilema. Jurang ekonomi besar antara anggota maju (Singapura) dan membangun (Myanmar, Laos). Prinsip tidak campur tangan menyukarkan tindakan tegas. ASEAN perlu pembaharuan agar lebih responsif kepada krisis serantau.",
      },
      {
        question: "Jelaskan kerjasama sosio-budaya dalam ASEAN.",
        modelAnswer:
          "ASCC mempromosi kerjasama dalam pendidikan, kebudayaan, sukan dan belia. SEAMEO menyelaras kerjasama pendidikan menerusi pusat-pusat seperti RECSAM di Pulau Pinang. AUN (ASEAN University Network) menggalakkan pertukaran pelajar dan penyelidikan. Sukan SEA dan ASEAN Para Games diadakan dwitahunan. Festival Filem ASEAN, Pameran Buku dan acara kebudayaan menggalakkan pemahaman. Program belia ASEAN, ASEAN-Japan Exchange dan SSEAYP membentuk pemimpin masa depan. Hari ASEAN 8 Ogos disambut sebagai simbol perpaduan serantau.",
      },
    ],
  },

  {
    id: "oic",
    form: 5,
    title: "OIC (Pertubuhan Kerjasama Islam)",
    tagline: "Suara umat Islam sedunia",
    emoji: "☪️",
    colorVar: "topic-oic",
    intro:
      "OIC ditubuhkan pada 25 September 1969 di Rabat, Maghribi selepas peristiwa pembakaran Masjid Al-Aqsa. Ia adalah pertubuhan antarabangsa kedua terbesar selepas PBB.",
    notes: [
      {
        heading: "Penubuhan",
        body: "Ditubuhkan ekoran pembakaran Masjid Al-Aqsa pada 21 Ogos 1969 oleh seorang pelampau Yahudi. Sidang Kemuncak Pertama di Rabat menghimpunkan 25 negara Islam.",
      },
      {
        heading: "Matlamat",
        body: "Mengukuhkan perpaduan umat Islam; melindungi tempat suci Islam; menyokong perjuangan rakyat Palestin; menggalakkan kerjasama ekonomi, sosial dan budaya antara negara Islam.",
      },
      {
        heading: "Keanggotaan",
        body: "57 negara Islam dari Asia, Afrika, Eropah dan Amerika Selatan. Ibu pejabat di Jeddah, Arab Saudi. Bahasa rasmi: Arab, Inggeris, Perancis.",
      },
      {
        heading: "Pencapaian",
        body: "Penubuhan Bank Pembangunan Islam (IDB 1975), Suruhanjaya Hak Asasi Manusia Islam, sokongan kepada Palestin, mediasi konflik Iran-Iraq, dan program bantuan kemanusiaan.",
      },
      {
        heading: "Sumbangan Malaysia",
        body: "Pengerusi OIC 2003-2008 di bawah Dr Mahathir kemudian Pak Lah. Tuan rumah Sidang Kemuncak ke-10 di Putrajaya 2003. Aktif memperjuangkan isu Palestin dan keadilan untuk umat Islam.",
      },
    ],
    timeline: [
      { year: "1969", title: "Pembakaran Al-Aqsa", description: "Mencetuskan idea penubuhan OIC." },
      { year: "1969", title: "Sidang Rabat", description: "OIC ditubuhkan secara rasmi." },
      { year: "1970", title: "Mesyuarat Menteri Luar", description: "Pertama kali di Jeddah." },
      { year: "1975", title: "Bank Pembangunan Islam", description: "Ditubuhkan untuk membantu negara anggota." },
      { year: "2003", title: "Sidang Kemuncak ke-10", description: "Malaysia menjadi tuan rumah di Putrajaya." },
      { year: "2011", title: "Penjenamaan semula", description: "Dari OIC kepada Organisation of Islamic Cooperation." },
    ],
    flashcards: [
      { term: "OIC", definition: "Organisation of Islamic Cooperation, ditubuhkan 1969." },
      { term: "Al-Aqsa", definition: "Masjid suci di Baitulmuqaddis yang dibakar pada 1969." },
      { term: "IDB", definition: "Islamic Development Bank, ditubuhkan 1975 di Jeddah." },
      { term: "Rabat", definition: "Bandar di Maghribi tempat OIC diasaskan." },
      { term: "Jeddah", definition: "Lokasi ibu pejabat OIC di Arab Saudi." },
      { term: "Setiausaha Agung", definition: "Ketua eksekutif OIC yang menyelaras hal ehwal pertubuhan." },
      { term: "Sidang Kemuncak", definition: "Pertemuan ketua negara anggota OIC, diadakan setiap 3 tahun." },
      { term: "Baitulmuqaddis", definition: "Bandar suci yang menjadi isu utama perjuangan OIC." },
      { term: "Palestin", definition: "Isu utama OIC; menuntut hak rakyat dan pengiktirafan negara." },
      { term: "Tengku Abdul Rahman", definition: "Setiausaha Agung pertama OIC dari Malaysia (1971)." },
      { term: "57 Negara", definition: "Bilangan negara anggota OIC pada hari ini." },
      { term: "ISESCO", definition: "Pertubuhan pendidikan, sains dan kebudayaan Islam OIC." },
      { term: "IINA", definition: "Agensi berita rasmi OIC." },
      { term: "Piagam OIC", definition: "Dokumen asas yang menggariskan matlamat dan prinsip OIC." },
      { term: "Mahathir Mohamad", definition: "Pengerusi OIC ketika Sidang Kemuncak ke-10 di Putrajaya 2003." },
      { term: "Ummah", definition: "Konsep masyarakat Islam sejagat yang diperjuang OIC." },
      { term: "Zionisme", definition: "Gerakan yang ditentang OIC kerana menjajah Palestin." },
      { term: "Putrajaya 2003", definition: "Tuan rumah Sidang Kemuncak OIC ke-10." },
      { term: "Dana Al-Quds", definition: "Tabung OIC untuk membantu rakyat Palestin." },
      { term: "Mekah", definition: "Tempat Sidang Kemuncak Luar Biasa OIC sering diadakan." },
    ],
    mcq: [
      {
        question: "OIC ditubuhkan ekoran peristiwa...",
        options: ["Perang Teluk", "Pembakaran Masjid Al-Aqsa", "Krisis minyak", "Perang Iran-Iraq"],
        answer: 1,
      },
      {
        question: "Ibu pejabat OIC terletak di...",
        options: ["Mekah", "Jeddah", "Riyadh", "Kaherah"],
        answer: 1,
      },
      {
        question: "Bilangan negara anggota OIC ialah...",
        options: ["25", "47", "57", "67"],
        answer: 2,
      },
      {
        question: "Sidang Kemuncak OIC ke-10 diadakan di...",
        options: ["Kuala Lumpur", "Putrajaya", "Mekah", "Istanbul"],
        answer: 1,
      },
    
      {
        question: "Apakah matlamat utama penubuhan OIC yang berkaitan dengan isu tempat suci umat Islam?",
        options: ["Menggalakkan pelaburan asing dalam negara Islam.", "Melindungi dan memelihara kesucian tempat ibadat umat Islam.", "Menyediakan bantuan ketenteraan kepada negara anggota.", "Menggalakkan kegiatan sukan dan kebudayaan dalam kalangan negara Islam."],
        answer: 1,
        explanation: "Salah satu matlamat penting OIC adalah melindungi tempat suci Islam, terutamanya selepas peristiwa pembakaran Masjid Al-Aqsa.",
      },
      {
        question: "Pada tahun berapakah Bank Pembangunan Islam (IDB) ditubuhkan sebagai salah satu inisiatif OIC?",
        options: ["1969", "1972", "1975", "1980"],
        answer: 2,
        explanation: "Bank Pembangunan Islam (IDB) ditubuhkan pada tahun 1975, yang merupakan antara pencapaian penting OIC.",
      },
      {
        question: "Siapakah Perdana Menteri Malaysia yang mempengerusikan OIC dari tahun 2003 hingga 2008?",
        options: ["Tun Abdul Razak Hussein", "Tun Hussein Onn", "Tun Dr. Mahathir Mohamad", "Tun Abdullah Ahmad Badawi"],
        answer: 2,
        explanation: "Malaysia mempengerusikan OIC di bawah kepimpinan Tun Dr. Mahathir Mohamad, dan kemudiannya Tun Abdullah Ahmad Badawi, dalam tempoh 2003-2008.",
      },
      {
        question: "Peristiwa penting apakah yang menjadi pencetus kepada penubuhan Pertubuhan Kerjasama Islam (OIC)?",
        options: ["Perang Arab-Israel 1967", "Pembakaran Masjid Al-Aqsa di Baitulmuqaddis", "Krisis Terusan Suez", "Perjanjian Damai Camp David"],
        answer: 1,
        explanation: "OIC ditubuhkan ekoran peristiwa pembakaran Masjid Al-Aqsa pada 21 Ogos 1969.",
      },
      {
        question: "Selain bahasa Arab dan Inggeris, apakah bahasa rasmi ketiga yang digunakan dalam OIC?",
        options: ["Bahasa Malaysia", "Bahasa Perancis", "Bahasa Sepanyol", "Bahasa Urdu"],
        answer: 1,
        explanation: "Bahasa rasmi OIC adalah Arab, Inggeris, dan Perancis.",
      },
      {
        question: "Negara manakah yang menjadi tuan rumah kepada Sidang Kemuncak OIC pertama pada tahun 1969?",
        options: ["Arab Saudi", "Mesir", "Maghribi", "Pakistan"],
        answer: 2,
        explanation: "Sidang Kemuncak OIC pertama diadakan di Rabat, Maghribi.",
      },
      {
        question: "Apakah nama badan yang ditubuhkan oleh OIC untuk membincangkan isu hak asasi manusia dalam kalangan negara Islam?",
        options: ["Majlis Keselamatan OIC", "Suruhanjaya Ekonomi dan Sosial Islam", "Suruhanjaya Hak Asasi Manusia Islam", "Mahkamah Keadilan Islam Antarabangsa"],
        answer: 2,
        explanation: "Antara pencapaian OIC adalah penubuhan Suruhanjaya Hak Asasi Manusia Islam.",
      },
      {
        question: "Malaysia memainkan peranan aktif dalam OIC, terutamanya dalam memperjuangkan isu ___________ dan keadilan untuk umat Islam.",
        options: ["Pembangunan ekonomi negara-negara kepulauan", "Hak-hak minoriti Buddha di negara Islam", "Perjuangan rakyat Palestin", "Penyelesaian konflik antara kuasa besar dunia"],
        answer: 2,
        explanation: "Malaysia aktif memperjuangkan isu Palestin dan keadilan untuk umat Islam dalam OIC.",
      },
      {
        question: "Pada usia berapakah OIC ketika Malaysia menjadi tuan rumah Sidang Kemuncak ke-10 di Putrajaya pada tahun 2003?",
        options: ["30 tahun", "32 tahun", "34 tahun", "36 tahun"],
        answer: 2,
        explanation: "OIC ditubuhkan pada tahun 1969. Oleh itu, pada tahun 2003, OIC berusia 34 tahun (2003 - 1969 = 34).",
      },
      {
        question: "Apakah persamaan antara Pertubuhan Bangsa-Bangsa Bersatu (PBB) dan OIC dari segi status antarabangsa?",
        options: ["Kedua-duanya mempunyai kuasa veto dalam mesyuaratnya.", "OIC adalah pertubuhan antarabangsa kedua terbesar selepas PBB.", "Kedua-duanya berpusat di New York, Amerika Syarikat.", "Kedua-duanya dianggotai oleh negara-negara dari benua Eropah sahaja."],
        answer: 1,
        explanation: "OIC adalah pertubuhan antarabangsa kedua terbesar selepas PBB, menunjukkan persamaan dari segi saiz dan skop keahlian antarabangsa.",
      },
      {
        question: "Apakah kepentingan utama Sidang Kemuncak OIC yang pertama di Rabat pada tahun 1969?",
        options: ["Mengumumkan penubuhan Bank Pembangunan Islam", "Menghimpunkan 25 negara Islam buat kali pertama selepas insiden pembakaran Masjid Al-Aqsa", "Membincangkan strategi ketenteraan menentang Israel", "Merangka piagam penubuhan Suruhanjaya Hak Asasi Manusia Islam"],
        answer: 1,
        explanation: "Sidang Kemuncak pertama OIC di Rabat adalah penting kerana ia berjaya menghimpunkan 25 negara Islam buat kali pertama sebagai tindak balas kepada pembakaran Masjid Al-Aqsa.",
      },
      {
        question: "Bagaimanakah OIC berperanan dalam konflik Iran-Iraq pada era 1980-an?",
        options: ["Menyediakan bantuan ketenteraan kepada kedua-dua belah pihak", "Menjadi pengantara dalam usaha perdamaian", "Mengutuk tindakan kedua-dua negara secara terbuka", "Menamakan pihak yang bersalah dalam konflik tersebut"],
        answer: 1,
        explanation: "Salah satu pencapaian OIC adalah peranannya sebagai pengantara dalam usaha mediasi konflik Iran-Iraq.",
      },
      {
        question: "Selain mengukuhkan perpaduan umat Islam, apakah matlamat lain OIC yang berkait rapat dengan hubungan antarabangsa?",
        options: ["Menguasai pasaran minyak dunia", "Menyokong perjuangan rakyat Palestin", "Mencampuri urusan dalaman negara anggota", "Menubuhkan pasukan tentera bersama"],
        answer: 1,
        explanation: "Antara matlamat OIC adalah menyokong perjuangan rakyat Palestin, menunjukkan peranannya dalam isu hubungan antarabangsa.",
      },
      {
        question: "Malaysia pernah mempengerusikan OIC di bawah dua Perdana Menteri yang berbeza. Siapakah mereka?",
        options: ["Tun Abdul Razak dan Tun Hussein Onn", "Tun Dr. Mahathir Mohamad dan Tun Abdullah Ahmad Badawi", "Tunku Abdul Rahman Putra Al-Haj dan Tun Dr. Mahathir Mohamad", "Tun Abdullah Ahmad Badawi dan Dato' Sri Najib Razak"],
        answer: 1,
        explanation: "Malaysia mempengerusikan OIC dari 2003-2008, meliputi sebahagian daripada zaman pentadbiran Tun Dr. Mahathir Mohamad dan Tun Abdullah Ahmad Badawi.",
      },
      {
        question: "Mengapakah penubuhan Bank Pembangunan Islam (IDB) pada tahun 1975 penting bagi OIC?",
        options: ["Ia adalah bank pusat untuk semua negara Islam", "Memperkukuh kerjasama ekonomi antara negara-negara anggota", "Membantu melatih tentera bagi negara-negara Islam", "Menyediakan dana untuk parti politik Islam"],
        answer: 1,
        explanation: "Penubuhan IDB pada tahun 1975 adalah pencapaian penting untuk OIC dalam menggalakkan kerjasama ekonomi di kalangan negara anggota.",
      },
      {
        question: "Di antara berikut, manakah negara bukan anggota OIC?",
        options: ["Indonesia", "Turki", "Thailand", "Mesir"],
        answer: 2,
        explanation: "OIC mempunyai 57 negara anggota dari Asia, Afrika, Eropah, dan Amerika Selatan. Thailand bukan salah satu negara anggota.",
      },
      {
        question: "Peranan utama Malaysia dalam OIC boleh digambarkan sebagai...",
        options: ["Penyumbang kewangan terbesar", "Pakar ketenteraan serantau", "Pembela isu Palestin dan keadilan umat Islam", "Penyedia tenaga buruh termurah"],
        answer: 2,
        explanation: "Malaysia aktif memperjuangkan isu Palestin dan keadilan untuk umat Islam di dalam OIC.",
      },
      {
        question: "OIC ditubuhkan sebagai tindak balas kepada...",
        options: ["Krisis ekonomi global", "Ancaman komunisme", "Pembakaran Masjid Al-Aqsa", "Pencerobohan terhadap negara anggota"],
        answer: 2,
        explanation: "Penubuhan OIC dicetuskan oleh peristiwa pembakaran Masjid Al-Aqsa pada 21 Ogos 1969.",
      },
      {
        question: "Apakah salah satu contoh sumbangan kemanusiaan OIC kepada dunia?",
        options: ["Penganjuran festival filem antarabangsa", "Program bantuan kemanusiaan kepada negara-negara yang memerlukan", "Pembinaan pusat membeli-belah mewah", "Pengiriman misi ketenteraan ke seluruh dunia"],
        answer: 1,
        explanation: "OIC juga terlibat dalam program bantuan kemanusiaan sebagai salah satu pencapaiannya.",
      },
      {
        question: "Bagaimanakah OIC berbeza dengan Pertubuhan Bangsa-Bangsa Bersatu (PBB) dari segi fokus keahliannya?",
        options: ["OIC lebih memfokuskan kepada negara-negara maju, manakala PBB kepada negara membangun.", "OIC khusus untuk negara-negara Islam, manakala PBB bersifat global tanpa mengira agama.", "OIC hanya melibatkan negara-negara di Asia, manakala PBB melibatkan seluruh benua.", "OIC mensyaratkan sistem pemerintahan beraja, manakala PBB menerima semua jenis sistem."],
        answer: 1,
        explanation: "OIC dibentuk khusus untuk mengembeling kekuatan dunia Islam, manakala PBB adalah organisasi global yang merangkumi semua negara tanpa mengira latar belakang agama.",
      },
      {
        question: "Apakah salah satu matlamat penubuhan OIC yang berkaitan dengan sokongan kepada sebuah negara yang menjadi konflik berpanjangan?",
        options: ["Mengukuhkan kerjasama ketenteraan antara negara Islam bagi menentang pencerobohan luar.", "Menyokong perjuangan rakyat Palestin untuk mendapatkan hak dan negara mereka.", "Menubuhkan pakatan ekonomi yang dominan untuk bersaing dengan kuasa barat.", "Meneutralkan semua konflik sempadan antara negara-negara anggota OIC."],
        answer: 1,
        explanation: "Salah satu matlamat jelas OIC sejak penubuhannya adalah untuk menyokong perjuangan rakyat Palestin.",
      },
      {
        question: "Selain menggalakkan kerjasama ekonomi dan sosial, apakah aspek lain yang turut diutamakan oleh OIC dalam hubungan antara negara Islam?",
        options: ["Kerjasama ketenteraan dan pertahanan serantau.", "Perkongsian teknologi angkasa lepas dan penyelidikan saintifik.", "Kerjasama budaya dan seni untuk memperkaya warisan Islam.", "Pembentukan mata wang tunggal untuk semua negara anggota."],
        answer: 2,
        explanation: "OIC menggalakkan kerjasama dalam pelbagai bidang termasuk ekonomi, sosial dan budaya.",
      },
      {
        question: "Malaysia menunjukkan komitmen aktif dalam OIC melalui beberapa peranan penting. Antaranya adalah menjadi tuan rumah Sidang Kemuncak OIC. Di manakah Sidang Kemuncak ke-10 yang dihoskan oleh Malaysia itu diadakan?",
        options: ["Kuala Lumpur", "Kota Kinabalu", "Putrajaya", "Pulau Pinang"],
        answer: 2,
        explanation: "Malaysia menjadi tuan rumah Sidang Kemuncak OIC ke-10 di Putrajaya pada tahun 2003.",
      },
      {
        question: "Pertubuhan Kerjasama Islam (OIC) ditubuhkan di Rabat, Maghribi. Apakah tarikh rasmi penubuhan pertubuhan penting ini?",
        options: ["21 Ogos 1969", "25 September 1969", "10 Januari 1970", "1 Mei 1975"],
        answer: 1,
        explanation: "OIC ditubuhkan secara rasmi pada 25 September 1969.",
      },
      {
        question: "Sebagai pertubuhan antarabangsa kedua terbesar di dunia selepas PBB, OIC mempunyai keanggotaan yang luas. Berapakah jumlah negara Islam yang menjadi anggota OIC?",
        options: ["45 negara", "50 negara", "57 negara", "60 negara"],
        answer: 2,
        explanation: "OIC mempunyai 57 negara anggota dari pelbagai benua.",
      },
      {
        question: "OIC telah mencapai beberapa kejayaan penting, antaranya adalah sumbangan dalam mediasi konflik antarabangsa. Konflik besar apakah yang pernah dimediasi oleh OIC?",
        options: ["Perang Vietnam", "Perang Dingin", "Konflik Iran-Iraq", "Krisiskewangan Asia 1997"],
        answer: 2,
        explanation: "OIC pernah memainkan peranan dalam mediasi konflik Iran-Iraq.",
      },
    ],
    matching: {
      instruction: "Padankan istilah OIC dengan maksudnya.",
      pairs: [
        { left: "Rabat", right: "Tempat penubuhan OIC" },
        { left: "Jeddah", right: "Ibu pejabat OIC" },
        { left: "IDB", right: "Bank Pembangunan Islam" },
        { left: "Al-Aqsa", right: "Masjid yang dibakar 1969" },
        { left: "Putrajaya", right: "Tuan rumah Sidang ke-10" },
      ],
    },
    essays: [
      {
        question: "Huraikan sumbangan OIC kepada umat Islam sedunia.",
        modelAnswer:
          "OIC mengukuhkan perpaduan umat melalui sidang kemuncak. Menubuhkan Bank Pembangunan Islam untuk membiayai projek di negara anggota. Menyokong kuat perjuangan Palestin di pentas antarabangsa. Memberi bantuan kemanusiaan kepada negara Islam yang dilanda bencana. Menjadi platform mediasi konflik antara negara Islam.",
      },
      {
        question: "Jelaskan latar belakang penubuhan OIC.",
        modelAnswer:
          "Pada 21 Ogos 1969, Masjid Al-Aqsa di Baitulmuqaddis dibakar oleh seorang pelampau Australia. Peristiwa ini mencetuskan kemarahan umat Islam sedunia. Raja Faisal dari Arab Saudi dan Raja Hassan II dari Maghribi mencadangkan pertemuan ketua negara Islam. Pada 22-25 September 1969 di Rabat, Maghribi, 25 negara Islam berkumpul dan menubuhkan OIC (asalnya Organisation of Islamic Conference, kini Organisation of Islamic Cooperation). Tujuannya menyatupadukan ummah dan memperjuangkan isu Islam terutamanya Palestin.",
      },
      {
        question: "Huraikan struktur organisasi OIC.",
        modelAnswer:
          "OIC mempunyai struktur berlapis. Sidang Kemuncak Raja-Raja dan Ketua Kerajaan diadakan setiap 3 tahun sebagai forum tertinggi. Mesyuarat Menteri Luar diadakan setiap tahun untuk hal dasar. Setiausaha Agung dilantik untuk tempoh 5 tahun mengetuai Sekretariat Tetap di Jeddah. ICFM (Mesyuarat Menteri Luar) merangka dasar dan keputusan. Mahkamah Keadilan Islam Antarabangsa, IDB, ISESCO, IINA dan ICCI adalah agensi khusus. Tunku Abdul Rahman menjadi Setiausaha Agung pertama 1971-1973.",
      },
      {
        question: "Bincangkan matlamat penubuhan OIC.",
        modelAnswer:
          "Mengukuhkan perpaduan dan kerjasama antara negara Islam dalam bidang ekonomi, sosial, budaya dan saintifik. Menyatupadukan usaha untuk melindungi tempat-tempat suci Islam terutama Baitulmuqaddis. Menyokong perjuangan rakyat Palestin untuk pemulihan hak. Menggalakkan pengukuhan ekonomi negara Islam menerusi IDB. Membantu negara Islam yang ditindas seperti di Bosnia, Kashmir dan Rohingya. Menjadi platform dialog antara umat Islam dengan dunia luar. Menggalakkan pendidikan Islam menerusi ISESCO.",
      },
      {
        question: "Jelaskan peranan Bank Pembangunan Islam (IDB) dalam OIC.",
        modelAnswer:
          "IDB ditubuhkan 1975 di Jeddah dengan modal awal $750 juta. Memberi pembiayaan kepada projek pembangunan negara anggota berdasarkan prinsip syariah. Membiayai infrastruktur — jalan raya, pelabuhan, hospital dan sekolah. Menyediakan biasiswa pelajar Muslim termasuk dari negara minoriti. Membantu pembangunan masyarakat Muslim di negara bukan Islam. Menggalakkan perdagangan antara negara Islam menerusi ITFC. Membantu negara Islam dalam krisis ekonomi dan bencana. Malaysia adalah penerima dan penyumbang aktif IDB.",
      },
      {
        question: "Huraikan sumbangan Malaysia kepada OIC.",
        modelAnswer:
          "Tunku Abdul Rahman menjadi Setiausaha Agung pertama OIC 1971-1973. Malaysia menjadi tuan rumah Sidang Kemuncak OIC ke-10 di Putrajaya 2003 dengan Mahathir sebagai pengerusi. Aktif memperjuangkan isu Palestin, Bosnia, Rohingya dan Kashmir. Menyumbang kepada Tabung Al-Quds. Menjadi hab kewangan Islam global menerusi INCEIF, IFSB dan ISRA di Kuala Lumpur. Memperjuangkan dialog peradaban menentang Islamofobia. Menyumbang pegawai dan kepakaran kepada agensi-agensi OIC.",
      },
      {
        question: "Bincangkan peranan OIC dalam memperjuangkan isu Palestin.",
        modelAnswer:
          "OIC ditubuhkan kerana isu Al-Aqsa, jadi Palestin adalah agenda utama. Mengiktiraf PLO sebagai wakil sah rakyat Palestin sejak 1969. Menubuhkan Tabung Al-Quds dan Yayasan Al-Quds untuk membantu rakyat Palestin. Mengeluarkan resolusi mengutuk pencerobohan Israel. Menyokong tuntutan negara Palestin merdeka di forum PBB. Menggesa boikot terhadap Israel dan syarikat yang menyokong penjajahan. Sidang Kemuncak Luar Biasa OIC sering diadakan di Mekah untuk membincangkan isu Palestin.",
      },
      {
        question: "Jelaskan peranan ISESCO dalam pendidikan dan kebudayaan Islam.",
        modelAnswer:
          "ISESCO (Islamic Educational, Scientific and Cultural Organization) ditubuhkan 1982 di Rabat. Memajukan pendidikan, sains dan kebudayaan dalam dunia Islam. Menggalakkan pertukaran pelajar dan pensyarah antara negara Islam. Membantu pembinaan sekolah dan universiti di negara Islam membangun. Memelihara warisan kebudayaan Islam. Menggalakkan pengajaran bahasa Arab dan al-Quran. Bekerjasama dengan UNESCO dalam projek pendidikan global. Menyelaras kalendar dan acara kebudayaan Islam sedunia.",
      },
      {
        question: "Huraikan kepentingan Sidang Kemuncak OIC ke-10 di Putrajaya 2003.",
        modelAnswer:
          "Sidang Putrajaya 2003 dihadiri 57 negara anggota dengan Mahathir sebagai pengerusi. Ucapan Mahathir mengkritik keganasan Israel dan dasar Barat selepas 9/11. Mempelopori konsep Islam Hadhari dan dialog peradaban. Menggesa pembaharuan OIC agar lebih dinamik dan relevan. Mengeluarkan Deklarasi Putrajaya menggariskan hala tuju umat Islam — pembangunan ekonomi, pendidikan dan teknologi. Menubuhkan Akademi Sains Islam Antarabangsa. Memperkukuh kerjasama antara negara Islam.",
      },
      {
        question: "Bincangkan cabaran yang dihadapi OIC pada hari ini.",
        modelAnswer:
          "Perpecahan ideologi dan politik antara negara anggota (cth: Saudi vs Iran, Qatar vs Saudi 2017-2021) menyukarkan konsensus. Konflik antara negara Islam seperti perang Iran-Iraq, krisis Syria dan Yaman melemahkan ummah. Isu hak asasi dan pemerintahan demokratik berbeza-beza antara anggota. Kelemahan ekonomi banyak negara anggota. Kebergantungan kepada Barat dalam ketenteraan dan teknologi. Islamofobia di Barat. OIC perlu pembaharuan struktur dan tindakan lebih tegas terhadap isu Palestin, Rohingya dan Uighur.",
      },
    ],
  },

  {
    id: "nam",
    form: 5,
    title: "NAM (Pergerakan Negara-Negara Berkecuali)",
    tagline: "Suara negara membangun di pentas dunia",
    emoji: "🕊️",
    colorVar: "topic-nam",
    intro:
      "NAM (Non-Aligned Movement) ditubuhkan pada 1961 di Belgrade, Yugoslavia. Ia adalah pertubuhan negara yang tidak berpihak kepada blok Barat (NATO) atau blok Timur (Pakatan Warsaw) semasa Perang Dingin.",
    notes: [
      {
        heading: "Latar Belakang",
        body: "Selepas Perang Dunia Kedua, dunia berpecah kepada dua blok: Barat (Amerika Syarikat) dan Timur (Soviet Union). Negara membangun mahu kekal berkecuali untuk fokus kepada pembangunan.",
      },
      {
        heading: "Pengasas",
        body: "Lima pemimpin utama: Josip Broz Tito (Yugoslavia), Jawaharlal Nehru (India), Gamal Abdul Nasser (Mesir), Sukarno (Indonesia) dan Kwame Nkrumah (Ghana). Akar idea dari Sidang Bandung 1955.",
      },
      {
        heading: "Prinsip",
        body: "Tidak berpihak kepada mana-mana blok kuasa besar. Menentang kolonialisme dan imperialisme. Menggalakkan keamanan sejagat. Menyokong perjuangan kemerdekaan negara terjajah. Kerjasama Selatan-Selatan.",
      },
      {
        heading: "Pencapaian",
        body: "Menentang perkauman (apartheid) di Afrika Selatan. Menyokong kemerdekaan Namibia, Zimbabwe, Palestin. Mendesak perlucutan senjata nuklear. Menjadi suara negara membangun dalam PBB.",
      },
      {
        heading: "Sumbangan Malaysia",
        body: "Tuan rumah Sidang Kemuncak NAM ke-13 di Kuala Lumpur 2003. Pengerusi NAM 2003-2006. Aktif dalam isu Palestin, perlucutan senjata nuklear dan reformasi PBB.",
      },
    ],
    timeline: [
      { year: "1955", title: "Sidang Bandung", description: "29 negara Asia-Afrika berhimpun; benih NAM." },
      { year: "1961", title: "Sidang Belgrade", description: "NAM ditubuhkan secara rasmi." },
      { year: "1970-an", title: "Era Kerjasama Selatan", description: "NAM perjuangkan Tatanan Ekonomi Baru." },
      { year: "1992", title: "Sidang Jakarta", description: "Selepas Perang Dingin tamat." },
      { year: "2003", title: "Sidang KL ke-13", description: "Malaysia jadi tuan rumah dan pengerusi." },
    ],
    flashcards: [
      { term: "NAM", definition: "Non-Aligned Movement — Pergerakan Negara Berkecuali." },
      { term: "Belgrade", definition: "Tempat penubuhan NAM pada 1961." },
      { term: "Sidang Bandung", definition: "Sidang Asia-Afrika 1955 yang menjadi asas NAM." },
      { term: "Tito", definition: "Pemimpin Yugoslavia, salah seorang pengasas NAM." },
      { term: "Apartheid", definition: "Dasar perkauman di Afrika Selatan yang ditentang NAM." },
      { term: "Nehru", definition: "Perdana Menteri India, pengasas NAM." },
      { term: "Sukarno", definition: "Presiden Indonesia, pengasas NAM dan tuan rumah Sidang Bandung." },
      { term: "Nasser", definition: "Presiden Mesir, pengasas NAM." },
      { term: "Nkrumah", definition: "Pemimpin Ghana, pengasas NAM." },
      { term: "Perang Dingin", definition: "Persaingan ideologi AS-Soviet 1947-1991 yang melatari penubuhan NAM." },
      { term: "NATO", definition: "Blok Barat pimpinan AS yang ditolak NAM." },
      { term: "Pakatan Warsaw", definition: "Blok Timur pimpinan Soviet Union yang ditolak NAM." },
      { term: "Berkecuali", definition: "Prinsip tidak memihak mana-mana blok kuasa besar." },
      { term: "Dasasila Bandung", definition: "10 prinsip Sidang Bandung 1955 — asas perjuangan NAM." },
      { term: "Sidang Kemuncak NAM", definition: "Pertemuan ketua negara NAM diadakan setiap 3 tahun." },
      { term: "KL 2003", definition: "Tuan rumah Sidang Kemuncak NAM ke-13 di Kuala Lumpur." },
      { term: "Mahathir Mohamad", definition: "Pengerusi NAM 2003-2006 ketika Sidang KL." },
      { term: "Selatan-Selatan", definition: "Kerjasama negara membangun yang dipromosi NAM." },
      { term: "Dekolonisasi", definition: "Proses pembebasan negara dari penjajahan; matlamat awal NAM." },
      { term: "120 Negara", definition: "Bilangan anggota NAM pada hari ini." },
    ],
    mcq: [
      {
        question: "NAM ditubuhkan pada tahun...",
        options: ["1955", "1961", "1967", "1971"],
        answer: 1,
      },
      {
        question: "Sidang Bandung 1955 diadakan di negara...",
        options: ["India", "Mesir", "Indonesia", "Yugoslavia"],
        answer: 2,
      },
      {
        question: "Antara berikut, BUKAN pengasas NAM ialah...",
        options: ["Tito", "Nehru", "Sukarno", "Tunku Abdul Rahman"],
        answer: 3,
      },
      {
        question: "Sidang NAM ke-13 diadakan di...",
        options: ["Putrajaya", "Kuala Lumpur", "Jakarta", "Belgrade"],
        answer: 1,
      },
    
      {
        question: "Apakah tujuan utama penubuhan Pergerakan Negara-Negara Berkecuali (NAM) pada awal penubuhannya?",
        options: ["Mengukuhkan pakatan ketenteraan dengan negara kuasa besar", "Mengekalkan neutraliti dan tidak berpihak kepada blok Barat atau Timur", "Memperluaskan pengaruh ideologi komunisme di negara membangun", "Menyertai perlumbaan senjata nuklear untuk keselamatan serantau"],
        answer: 1,
        explanation: "NAM ditubuhkan dengan tujuan utama untuk negara-negara membangun kekal neutral dan tidak terheret dalam konflik Perang Dingin antara blok Barat dan Timur.",
      },
      {
        question: "Di manakah lokasi persidangan yang dianggap sebagai akar umbi kepada penubuhan NAM?",
        options: ["New York, Amerika Syarikat", "Belgrade, Yugoslavia", "Bandung, Indonesia", "Kuala Lumpur, Malaysia"],
        answer: 2,
        explanation: "Akar umbi idea penubuhan NAM berasal dari Sidang Bandung pada tahun 1955.",
      },
      {
        question: "Siapakah antara berikut BUKAN merupakan pengasas utama Pergerakan Negara-Negara Berkecuali (NAM)?",
        options: ["Jawaharlal Nehru", "Fidel Castro", "Gamal Abdul Nasser", "Sukarno"],
        answer: 1,
        explanation: "Fidel Castro bukan merupakan salah seorang daripada lima pengasas utama NAM. Pengasas utama ialah Josip Broz Tito, Jawaharlal Nehru, Gamal Abdul Nasser, Sukarno dan Kwame Nkrumah.",
      },
      {
        question: "Apakah salah satu prinsip utama perjuangan NAM yang berkaitan dengan isu penjajahan?",
        options: ["Menggalakkan penguasaan ekonomi oleh negara penjajah", "Menyokong dasar kolonialisme untuk kestabilan politik", "Menentang kolonialisme dan imperialisme", "Mewujudkan pakatan ketenteraan dengan kuasa penjajah"],
        answer: 2,
        explanation: "NAM secara konsisten menentang kolonialisme dan imperialisme serta menyokong perjuangan kemerdekaan negara-negara terjajah.",
      },
      {
        question: "Malaysia telah diberi penghormatan menjadi pengerusi Pergerakan Negara-Negara Berkecuali (NAM) pada tahun berapa?",
        options: ["1998", "2003", "2007", "2010"],
        answer: 1,
        explanation: "Malaysia menjadi pengerusi NAM dari tahun 2003 hingga 2006, berikutan penganjuran Sidang Kemuncak NAM ke-13 di Kuala Lumpur.",
      },
      {
        question: "Antara berikut, yang manakah merupakan salah satu pencapaian NAM dalam menyokong keadilan global?",
        options: ["Menyokong dasar pengasingan kaum (apartheid) di Afrika Selatan", "Mendesak perluasan senjata nuklear oleh negara-negara ahli", "Menyokong perjuangan kemerdekaan Palestin", "Meningkatkan kehadiran tentera kuasa besar di negara membangun"],
        answer: 2,
        explanation: "NAM telah lama menyokong perjuangan kemerdekaan Palestin dan menentang kekejaman Zionis.",
      },
      {
        question: "Bagaimanakah NAM memainkan peranan dalam Pertubuhan Bangsa-Bangsa Bersatu (PBB)?",
        options: ["Bertindak sebagai kuasa veto di Majlis Keselamatan PBB", "Menjadi suara negara membangun dalam isu-isu global", "Mencabar kewibawaan PBB dalam menjaga keamanan dunia", "Menolak sebarang resolusi yang dicadangkan oleh kuasa besar"],
        answer: 1,
        explanation: "NAM menjadi suara kolektif bagi negara-negara membangun dalam PBB, menyuarakan kepentingan dan pandangan mereka mengenai isu-isu global.",
      },
      {
        question: "Apakah situasi geopolitik global yang mendorong penubuhan NAM?",
        options: ["Berakhirnya Perang Dunia Kedua", "Perang Dingin antara Blok Barat dan Blok Timur", "Krisis ekonomi global pada tahun 1929", "Perang Teluk Pertama"],
        answer: 1,
        explanation: "NAM ditubuhkan sebagai tindak balas kepada polarisasi dunia semasa Perang Dingin, di mana negara-negara membangun ingin mengelak daripada terheret ke dalam konflik antara blok Barat dan Timur.",
      },
      {
        question: "Apakah konsep 'Kerjasama Selatan-Selatan' yang ditekankan oleh NAM?",
        options: ["Kerjasama antara negara-negara membangun dengan negara-negara maju", "Kerjasama ekonomi, sosial dan budaya antara negara-negara membangun", "Kerjasama ketenteraan antara negara-negara di Hemisfera Selatan", "Kerjasama antara negara-negara bekas jajahan dengan negara penjajah"],
        answer: 1,
        explanation: "Kerjasama Selatan-Selatan merujuk kepada kerjasama antara negara-negara membangun dalam pelbagai bidang termasuk ekonomi, sosial dan budaya untuk faedah bersama.",
      },
      {
        question: "Apakah kesan utama penglibatan Malaysia dalam NAM terhadap dasar luar negara tersebut?",
        options: ["Malaysia lebih cenderung untuk bersekutu dengan satu blok kuasa besar", "Malaysia mengabaikan isu-isu global dan memberi tumpuan kepada hal ehwal domestik", "Dasar luar Malaysia menjadi lebih aktif dan berani dalam isu-isu antarabangsa", "Malaysia menarik diri daripada hubungan diplomatik dengan negara-negara maju"],
        answer: 2,
        explanation: "Penglibatan Malaysia dalam NAM, terutamanya semasa menjadi pengerusi, telah menjadikan dasar luar negara tersebut lebih aktif dan berpengaruh dalam menyuarakan isu-isu global seperti Palestin dan perlucutan senjata nuklear.",
      },
      {
        question: "Mengapakah negara-negara membangun memilih untuk tidak memihak kepada blok Barat atau blok Timur selepas Perang Dunia Kedua?",
        options: ["Kerana mereka ingin menyertai blok ketiga yang ditubuhkan oleh China.", "Kerana mereka mahu menumpukan perhatian kepada pembangunan negara dan mengelak campur tangan kuasa besar.", "Kerana mereka tidak mempunyai kekuatan ketenteraan yang mencukupi untuk memilih mana-mana blok.", "Kerana mereka secara ideologi menyokong kedua-dua blok secara serentak."],
        answer: 1,
        explanation: "Selepas Perang Dunia Kedua, negara-negara membangun memilih untuk berkecuali agar dapat memberi fokus kepada pembangunan negara tanpa terikat dengan konflik atau agenda kuasa besar.",
      },
      {
        question: "Siapakah pemimpin dari Mesir yang menjadi salah seorang pengasas utama Pergerakan Negara-negara Berkecuali (NAM)?",
        options: ["Hosni Mubarak", "Anwar Sadat", "Gamal Abdul Nasser", "Muammar Gaddafi"],
        answer: 2,
        explanation: "Gamal Abdul Nasser merupakan salah seorang daripada lima pemimpin pengasas utama NAM.",
      },
      {
        question: "Apakah prinsip NAM yang secara langsung berkaitan dengan perjuangan menentang penjajahan dan penindasan?",
        options: ["Menggalakkan perdagangan bebas global.", "Menyokong perjuangan kemerdekaan negara terjajah dan menentang kolonialisme.", "Mengekalkan status quo hubungan antarabangsa.", "Membentuk pakatan ketenteraan serantau."],
        answer: 1,
        explanation: "Salah satu prinsip utama NAM adalah menentang kolonialisme dan imperialisme, serta menyokong perjuangan kemerdekaan negara terjajah.",
      },
      {
        question: "Apakah sumbangan utama Malaysia dalam NAM yang menggambarkan komitmen negara terhadap isu-isu global?",
        options: ["Menjadi pengeluar minyak utama kepada negara anggota NAM.", "Menyediakan bantuan ketenteraan kepada negara anggota yang bergolak.", "Menganjurkan Sidang Kemuncak NAM ke-13 dan mempengerusikan NAM dari 2003-2006.", "Membina ibu pejabat baharu untuk sekretariat NAM."],
        answer: 2,
        explanation: "Malaysia telah memainkan peranan penting dalam NAM dengan menjadi tuan rumah Sidang Kemuncak NAM ke-13 dan memegang jawatan pengerusi NAM dari tahun 2003 hingga 2006.",
      },
      {
        question: "Antara berikut, yang manakah merupakan salah satu pencapaian NAM dalam isu kemanusiaan dan keadilan sosial?",
        options: ["Menubuhkan pasukan pengaman global sendiri.", "Menyokong pembangunan projek teknologi nuklear negara anggota.", "Menentang dasar apartheid di Afrika Selatan.", "Menggalakkan monopoli pasaran komoditi tertentu."],
        answer: 2,
        explanation: "NAM telah aktif menentang dasar perkauman (apartheid) di Afrika Selatan, menunjukkan komitmennya terhadap keadilan sosial.",
      },
      {
        question: "Kenyataan manakah yang paling tepat menerangkan tentang 'Kerjasama Selatan-Selatan' seperti yang disokong oleh NAM?",
        options: ["Kerjasama ekonomi dan politik antara negara-negara Eropah Selatan.", "Kerjasama antara negara-negara membangun di hemisfera Selatan Bumi.", "Kerjasama ketenteraan antara negara-negara di benua Asia Tenggara.", "Kerjasama budaya antara negara-negara di Afrika Utara."],
        answer: 1,
        explanation: "Kerjasama Selatan-Selatan dalam konteks NAM merujuk kepada kerjasama ekonomi, teknikal, dan budaya antara negara-negara membangun, selalunya terletak di 'Selatan' dalam konteks geopolitik.",
      },
      {
        question: "Apakah peranan NAM dalam Pertubuhan Bangsa-Bangsa Bersatu (PBB)?",
        options: ["Bertindak sebagai sayap ketenteraan PBB.", "Menjadi suara negara membangun untuk memperjuangkan kepentingan mereka.", "Memboikot semua resolusi PBB yang tidak selari dengan pendiriannya.", "Menyediakan dana kewangan utama kepada PBB."],
        answer: 1,
        explanation: "NAM berperanan sebagai suara kolektif negara-negara membangun di PBB, memperjuangkan isu-isu yang penting bagi mereka.",
      },
      {
        question: "Mengapakah Perang Dingin menjadi pemangkin kepada penubuhan NAM?",
        options: ["Kerana NAM diasaskan untuk menyertai sebelah pihak dalam Perang Dingin.", "Kerana ia mewujudkan perpecahan blok kuasa yang memaksa negara lain memilih untuk tidak berpihak.", "Kerana NAM adalah usaha untuk memulakan Perang Dingin baharu.", "Kerana ia menyediakan platform untuk negara-negara yang ingin menyerah diri dalam Perang Dingin."],
        answer: 1,
        explanation: "Perang Dingin, dengan perpecahan dunia kepada dua blok kuasa, mendorong banyak negara untuk memilih berkecuali agar tidak terperangkap dalam konflik ideologi dan ketenteraan tersebut.",
      },
      {
        question: "Selain menentang apartheid, apakah isu penting lain yang berjaya disokong oleh NAM berkaitan hak menentukan nasib sendiri?",
        options: ["Menggalakkan pencerobohan militari ke negara jiran.", "Menyokong kemerdekaan Namibia, Zimbabwe dan Palestin.", "Menggalakkan perlumbaan senjata di kalangan negara anggota.", "Mencampuri urusan dalaman negara anggota lain."],
        answer: 1,
        explanation: "NAM secara konsisten menyokong perjuangan kemerdekaan dan hak menentukan nasib sendiri bagi negara-negara seperti Namibia, Zimbabwe, dan Palestin.",
      },
      {
        question: "Pilih pernyataan yang paling tepat mengenai sumbangan Josip Broz Tito dalam penubuhan NAM.",
        options: ["Beliau adalah pemimpin dari India yang mencetuskan idea NAM.", "Beliau merupakan pemimpin dari Yugoslavia dan salah seorang pengasas utama NAM.", "Beliau bertanggungjawab menulis perlembagaan awal NAM seorang diri.", "Beliau menganjurkan Sidang Bandung pada tahun 1955."],
        answer: 1,
        explanation: "Josip Broz Tito dari Yugoslavia adalah salah seorang daripada lima pemimpin pengasas utama Pergerakan Negara-negara Berkecuali.",
      },
      {
        question: "Pendirian berkecuali yang menjadi asas penubuhan NAM selaras dengan dasar negara-negara anggota untuk memberi tumpuan kepada...",
        options: ["Pembangunan ekonomi dan sosial", "Perlumbaan senjata nuklear", "Perluasan wilayah jajahan", "Pembentukan blok ketenteraan baharu"],
        answer: 0,
        explanation: "Negara-negara membangun yang enggan berpihak kepada mana-mana blok kuasa besar semasa Perang Dingin memilih untuk memberi fokus kepada pembangunan domestik mereka, iaitu ekonomi dan sosial.",
      },
      {
        question: "Apakah matlamat tersirat di sebalik kerjasama 'Selatan-Selatan' yang menjadi salah satu prinsip NAM?",
        options: ["Meningkatkan perdagangan senjata", "Mengeruhkan hubungan dengan negara maju", "Meningkatkan daya tawar dan kemajuan kolektif negara membangun", "Memperkukuhkan dominasi kuasa Barat"],
        answer: 2,
        explanation: "Kerjasama Selatan-Selatan bertujuan untuk meningkatkan daya tawar, kemajuan kolektif, dan saling membantu antara negara-negara membangun, tanpa bergantung kepada blok kuasa besar.",
      },
      {
        question: "Antara berikut, gabungan pemimpin yang manakah menunjukkan individu penting dalam penubuhan NAM dan latar belakang negara mereka?",
        options: ["Joseph Stalin (Soviet Union), Winston Churchill (Great Britain), Franklin D. Roosevelt (Amerika Syarikat)", "Mao Zedong (China), Kim Il Sung (Korea Utara), Ho Chi Minh (Vietnam)", "Josip Broz Tito (Yugoslavia), Jawaharlal Nehru (India), Gamal Abdul Nasser (Mesir)", "Nelson Mandela (Afrika Selatan), Mahatma Gandhi (India), Martin Luther King Jr. (Amerika Syarikat)"],
        answer: 2,
        explanation: "Josip Broz Tito dari Yugoslavia, Jawaharlal Nehru dari India, dan Gamal Abdul Nasser dari Mesir adalah antara lima pengasas utama NAM.",
      },
      {
        question: "Bagaimanakah NAM secara langsung menyumbang kepada isu perkauman di Afrika Selatan pada suatu ketika dahulu?",
        options: ["Menyokong dasar apartheid secara terang-terangan", "Memulakan perang saudara di Afrika Selatan", "Menentang perkauman (apartheid) melalui tekanan diplomatik dan resolusi PBB", "Mengekalkan pendirian berkecuali sepenuhnya tanpa campur tangan"],
        answer: 2,
        explanation: "NAM memainkan peranan penting dalam menentang dasar perkauman (apartheid) di Afrika Selatan melalui pelbagai usaha diplomatik dan tekanan antarabangsa.",
      },
      {
        question: "Apakah implikasi penglibatan aktif Malaysia sebagai pengerusi NAM dari tahun 2003-2006 terhadap dasar luar negara?",
        options: ["Malaysia menghentikan hubungan diplomatik dengan semua negara Barat", "Malaysia memperkukuhkan kedudukannya sebagai pemain penting di arena antarabangsa", "Malaysia menarik diri daripada Pertubuhan Bangsa-Bangsa Bersatu", "Malaysia hanya fokus kepada isu-isu serantau Asia Tenggara"],
        answer: 1,
        explanation: "Penglibatan aktif Malaysia sebagai pengerusi NAM menunjukkan komitmen negara terhadap isu-isu global dan memperkukuhkan kedudukannya di mata dunia sebagai negara yang berani bersuara dan memimpin.",
      },
      {
        question: "Perang Dingin, yang menjadi konteks kepada penubuhan NAM, dicirikan oleh...",
        options: ["Konflik bersenjata secara besar-besaran antara kuasa besar", "Perlumbaan angkasa lepas dan perlumbaan senjata nuklear antara blok", "Penjajahan wilayah baharu oleh kuasa-kuasa besar Asia", "Perpecahan dunia kepada blok ekonomi tertutup"],
        answer: 1,
        explanation: "Perang Dingin adalah tempoh permusuhan ideologi dan geopolitik antara Blok Barat dan Blok Timur, yang dicirikan oleh perlumbaan angkasa lepas, perlumbaan senjata nuklear, dan perang proksi, bukannya konflik bersenjata secara langsung antara kuasa besar.",
      },
    ],
    matching: {
      instruction: "Padankan pengasas NAM dengan negaranya.",
      pairs: [
        { left: "Tito", right: "Yugoslavia" },
        { left: "Nehru", right: "India" },
        { left: "Nasser", right: "Mesir" },
        { left: "Sukarno", right: "Indonesia" },
        { left: "Nkrumah", right: "Ghana" },
      ],
    },
    essays: [
      {
        question: "Jelaskan prinsip-prinsip NAM.",
        modelAnswer:
          "Tidak menyertai mana-mana pakatan ketenteraan kuasa besar. Menentang kolonialisme, neokolonialisme dan imperialisme. Menggalakkan keamanan dan keselamatan dunia. Menyokong perjuangan kemerdekaan negara terjajah. Kerjasama Selatan-Selatan untuk pembangunan ekonomi.",
      },
      {
        question: "Huraikan latar belakang penubuhan NAM.",
        modelAnswer:
          "Selepas Perang Dunia II, dunia berpecah kepada dua blok — Barat (NATO) pimpinan AS dan Timur (Pakatan Warsaw) pimpinan Soviet Union. Negara baru merdeka di Asia dan Afrika tidak mahu terjebak dalam Perang Dingin. Sidang Bandung 1955 dianjurkan Sukarno mengumpul 29 negara Asia-Afrika menghasilkan Dasasila Bandung. Idea ini dimatangkan oleh Tito (Yugoslavia), Nehru (India), Nasser (Mesir), Sukarno (Indonesia) dan Nkrumah (Ghana). NAM ditubuhkan rasmi di Belgrade pada 1961 dengan 25 negara pengasas.",
      },
      {
        question: "Jelaskan Dasasila Bandung sebagai asas perjuangan NAM.",
        modelAnswer:
          "Dasasila Bandung 1955 menggariskan 10 prinsip: menghormati hak asasi manusia dan Piagam PBB; menghormati kedaulatan dan integriti wilayah semua negara; mengiktiraf kesamarataan kaum dan negara; tidak campur tangan dalam hal ehwal dalam negara lain; menghormati hak setiap negara mempertahankan diri; tidak menggunakan pakatan ketenteraan untuk kepentingan kuasa besar; tidak melakukan pencerobohan; menyelesaikan pertikaian secara damai; menggalakkan kerjasama antarabangsa; menghormati keadilan dan kewajipan antarabangsa.",
      },
      {
        question: "Bincangkan sumbangan NAM kepada negara membangun.",
        modelAnswer:
          "NAM menjadi platform suara kolektif negara membangun di pentas dunia. Memperjuangkan dekolonisasi negara di Afrika dan Asia. Menyokong perjuangan Palestin dan Sahara Barat. Menentang apartheid Afrika Selatan dengan sekatan ekonomi. Menggalakkan kerjasama Selatan-Selatan dalam ekonomi, sains dan teknologi. Mempromosi Tatanan Ekonomi Antarabangsa Baru (NIEO) yang lebih adil. Menjadi suara penolakan terhadap dominasi kuasa besar dalam isu global.",
      },
      {
        question: "Huraikan peranan Malaysia dalam NAM.",
        modelAnswer:
          "Malaysia menyertai NAM pada 1970 di bawah Tun Razak setelah memperkenalkan dasar berkecuali. Aktif dalam semua sidang kemuncak NAM. Menjadi tuan rumah Sidang Kemuncak NAM ke-13 di Kuala Lumpur 2003 dengan Mahathir sebagai pengerusi 2003-2006. Menyokong perjuangan Palestin, Bosnia dan negara Afrika. Mempelopori reformasi NAM agar lebih relevan selepas Perang Dingin. Memperjuangkan kerjasama Selatan-Selatan menerusi G15 dan inisiatif lain.",
      },
      {
        question: "Jelaskan kepentingan Sidang Kemuncak NAM ke-13 di Kuala Lumpur 2003.",
        modelAnswer:
          "Sidang KL 2003 dihadiri lebih 50 ketua negara dan kerajaan dari 116 negara anggota. Mahathir mengkritik dasar luar AS terutamanya pencerobohan Iraq. Menggesa pembaharuan PBB termasuk struktur Majlis Keselamatan. Mempromosikan dialog peradaban dan menentang Islamofobia selepas peristiwa 9/11. Mengeluarkan Deklarasi Kuala Lumpur yang menggariskan hala tuju NAM dalam menangani globalisasi, keganasan dan pembangunan mampan. Mengukuhkan kerjasama Selatan-Selatan.",
      },
      {
        question: "Bincangkan cabaran NAM selepas berakhirnya Perang Dingin.",
        modelAnswer:
          "Pengakhiran Perang Dingin 1991 mempersoalkan kerelevanan NAM kerana asalnya menentang dua blok kuasa. Globalisasi dan dominasi AS sebagai kuasa tunggal mengubah landskap politik dunia. Beberapa anggota NAM mempunyai kepentingan berbeza menyukarkan konsensus. Kemunculan G20, BRICS dan Shanghai Cooperation Organisation menyaingi peranan NAM. Walau bagaimanapun, NAM terus relevan dalam isu kemiskinan, perubahan iklim, pengganasan dan ketidaksamaan ekonomi global.",
      },
      {
        question: "Huraikan sumbangan NAM dalam memperjuangkan isu Palestin.",
        modelAnswer:
          "NAM secara konsisten menyokong perjuangan rakyat Palestin sejak penubuhan. Mengiktiraf PLO sebagai wakil sah rakyat Palestin pada Sidang Algiers 1973. Menggesa Israel berundur dari wilayah yang dirampas dalam Perang 1967. Menyokong pengiktirafan negara Palestin merdeka dengan ibu negeri Baitulmuqaddis. Mengeluarkan resolusi mengutuk pencerobohan Israel di Gaza dan Tebing Barat. Menyokong rakyat Palestin di forum PBB dan ICJ.",
      },
      {
        question: "Jelaskan kerjasama Selatan-Selatan yang dipromosi NAM.",
        modelAnswer:
          "Kerjasama Selatan-Selatan ialah kerjasama antara negara membangun di selatan dunia tanpa pergantungan kepada negara maju. NAM mempromosi pertukaran teknologi, kepakaran dan modal antara negara membangun. Forum G15 ditubuhkan 1989 atas cadangan Mahathir bagi 17 negara membangun. MTCP (Malaysian Technical Cooperation Programme) sejak 1980 melatih ribuan pegawai dari negara membangun. Bank Selatan dan dana kerjasama membantu projek pembangunan tanpa syarat ketat IMF.",
      },
      {
        question: "Bincangkan kepimpinan tokoh-tokoh pengasas NAM.",
        modelAnswer:
          "Tito (Yugoslavia) menjadi tuan rumah sidang pertama dan mempromosi konsep berkecuali. Nehru (India) memperkenalkan Panchsheel — lima prinsip kewujudan damai. Nasser (Mesir) mewakili dunia Arab dan menasionalisasi Terusan Suez 1956. Sukarno (Indonesia) menganjurkan Sidang Bandung dan menggerakkan Asia-Afrika. Nkrumah (Ghana) memperjuangkan Pan-Afrikanisme dan dekolonisasi. Lima tokoh ini meletakkan asas ideologi NAM yang menolak hegemoni kuasa besar dan memperjuangkan keadilan dunia.",
      },
    ],
  },

  {
    id: "komanwel",
    form: 5,
    title: "KOMANWEL",
    tagline: "Pertubuhan bekas tanah jajahan British",
    emoji: "🤝",
    colorVar: "topic-komanwel",
    intro:
      "Komanwel adalah pertubuhan sukarela yang menghimpunkan negara-negara bekas jajahan Empayar British. Ditubuhkan secara rasmi melalui Pengisytiharan London 1949.",
    notes: [
      {
        heading: "Penubuhan",
        body: "Berasal daripada Empayar British. Pengisytiharan London 1949 mengubahnya kepada Komanwel moden — persatuan negara berdaulat yang sama taraf, dengan Raja British sebagai ketua simbolik.",
      },
      {
        heading: "Matlamat",
        body: "Mempromosikan demokrasi, hak asasi, kebebasan, kemajuan ekonomi dan keamanan dunia. Memberi bantuan teknikal dan pendidikan kepada negara anggota.",
      },
      {
        heading: "Keanggotaan",
        body: "56 negara anggota dengan jumlah penduduk lebih 2.5 bilion. Malaysia menyertai pada 1957 selepas merdeka. Termasuk negara di Asia, Afrika, Pasifik, Caribbean dan Eropah.",
      },
      {
        heading: "Pencapaian",
        body: "Sukan Komanwel setiap 4 tahun. Rancangan Colombo untuk pembangunan ekonomi dan teknikal. Biasiswa Komanwel untuk pendidikan. Penentangan terhadap apartheid di Afrika Selatan.",
      },
      {
        heading: "Sumbangan Malaysia",
        body: "Tuan rumah Sukan Komanwel 1998 di Kuala Lumpur. Tuan rumah CHOGM (Sidang Kemuncak Ketua-Ketua Kerajaan Komanwel) 1989. Manfaat Rancangan Colombo dan biasiswa Komanwel.",
      },
    ],
    timeline: [
      { year: "1931", title: "Statut Westminster", description: "Asas autonomi negara dominion British." },
      { year: "1949", title: "Pengisytiharan London", description: "Komanwel moden ditubuhkan." },
      { year: "1950", title: "Rancangan Colombo", description: "Bantuan pembangunan untuk Asia & Pasifik." },
      { year: "1957", title: "Malaysia sertai", description: "Selepas mencapai kemerdekaan." },
      { year: "1989", title: "CHOGM Kuala Lumpur", description: "Malaysia jadi tuan rumah." },
      { year: "1998", title: "Sukan Komanwel KL", description: "Sukan Komanwel pertama di Asia." },
    ],
    flashcards: [
      { term: "Komanwel", definition: "Persatuan sukarela negara bekas jajahan British." },
      { term: "CHOGM", definition: "Commonwealth Heads of Government Meeting." },
      { term: "Rancangan Colombo", definition: "Program bantuan ekonomi & teknikal Komanwel 1950." },
      { term: "Pengisytiharan London", definition: "Dokumen 1949 yang melahirkan Komanwel moden." },
      { term: "Statut Westminster", definition: "Akta 1931 yang memberi autonomi kepada negara dominion British." },
      { term: "Marlborough House", definition: "Ibu pejabat Sekretariat Komanwel di London." },
      { term: "Setiausaha Agung", definition: "Ketua eksekutif Sekretariat Komanwel." },
      { term: "Ratu Elizabeth II", definition: "Ketua Komanwel sehingga 2022." },
      { term: "Raja Charles III", definition: "Ketua Komanwel sejak 2022." },
      { term: "Sukan Komanwel", definition: "Sukan dwitahunan negara Komanwel sejak 1930." },
      { term: "KL 1998", definition: "Malaysia menjadi tuan rumah Sukan Komanwel ke-16." },
      { term: "Apartheid", definition: "Dasar perkauman Afrika Selatan ditentang Komanwel." },
      { term: "Deklarasi Singapura", definition: "Prinsip Komanwel 1971 — keadilan, demokrasi, hak asasi." },
      { term: "Deklarasi Harare", definition: "Prinsip Komanwel 1991 — pembaharuan dan demokrasi." },
      { term: "Deklarasi Langkawi", definition: "Pendirian Komanwel terhadap alam sekitar (1989)." },
      { term: "CFTC", definition: "Commonwealth Fund for Technical Cooperation." },
      { term: "Anwar Ibrahim", definition: "Pengerusi CHOGM Malaysia 1989." },
      { term: "Tunku Abdul Rahman", definition: "Membawa Tanah Melayu menyertai Komanwel pada 1957." },
      { term: "56 Negara", definition: "Bilangan negara anggota Komanwel hari ini." },
      { term: "Bahasa Inggeris", definition: "Bahasa rasmi yang digunakan dalam pertemuan Komanwel." },
    ],
    mcq: [
      {
        question: "Komanwel moden ditubuhkan melalui...",
        options: ["Statut Westminster", "Pengisytiharan London 1949", "Perjanjian Bangkok", "Deklarasi Singapura"],
        answer: 1,
      },
      {
        question: "Malaysia menjadi tuan rumah Sukan Komanwel pada tahun...",
        options: ["1989", "1992", "1998", "2003"],
        answer: 2,
      },
      {
        question: "Rancangan Colombo bertujuan untuk...",
        options: [
          "Pembangunan ekonomi & teknikal Asia",
          "Sukan dan kebudayaan",
          "Pertahanan ketenteraan",
          "Penyebaran agama",
        ],
        answer: 0,
      },
    
      {
        question: "Apakah matlamat utama penubuhan Komanwel seperti yang termaktub?",
        options: ["Mengembalikan kegemilangan Empayar British", "Mempromosikan demokrasi, hak asasi, kebebasan, kemajuan ekonomi dan keamanan dunia", "Menubuhkan pakatan ketenteraan yang kuat", "Mengukuhkan pengaruh Komanis di Asia"],
        answer: 1,
        explanation: "Matlamat utama Komanwel adalah untuk mempromosikan nilai-nilai bersama seperti demokrasi, hak asasi manusia, dan kemajuan ekonomi serta keamanan dunia, seperti yang dinyatakan dalam konteks.",
      },
      {
        question: "Sebelum penubuhan Komanwel moden, apakah bentuk entiti yang menjadi asal usulnya?",
        options: ["Liga Bangsa-Bangsa", "Persatuan Negara-negara Asia", "Empayar British", "Blok Timur"],
        answer: 2,
        explanation: "Komanwel berasal daripada Empayar British sebelum diubah menjadi Komanwel moden pada tahun 1949.",
      },
      {
        question: "Bilakah Malaysia menyertai Komanwel?",
        options: ["1949", "1957", "1963", "1970"],
        answer: 1,
        explanation: "Malaysia menyertai Komanwel pada tahun 1957 selepas mencapai kemerdekaan.",
      },
      {
        question: "Siapakah yang dianggap sebagai ketua simbolik Komanwel?",
        options: ["Perdana Menteri Britain", "Setiausaha Agung Komanwel", "Raja British", "Presiden Amerika Syarikat"],
        answer: 2,
        explanation: "Raja British berperanan sebagai ketua simbolik Komanwel, menandakan warisan sejarahnya.",
      },
      {
        question: "Apakah nama acara sukan yang dianjurkan oleh Komanwel setiap empat tahun?",
        options: ["Olimpik Komanwel", "Sukan Empayar", "Sukan Komanwel", "Kejohanan Komanwel"],
        answer: 2,
        explanation: "Sukan Komanwel adalah acara sukan yang diadakan setiap empat tahun, melibatkan negara-negara anggota Komanwel.",
      },
      {
        question: "Apakah peranan Rancangan Colombo dalam Komanwel?",
        options: ["Menyediakan bantuan ketenteraan kepada negara anggota", "Meningkatkan kerjasama budaya dan kesenian", "Memfokuskan kepada pembangunan ekonomi dan teknikal", "Mengatur pertemuan pemimpin-pemimpin dunia"],
        answer: 2,
        explanation: "Rancangan Colombo adalah salah satu pencapaian Komanwel yang memberi tumpuan kepada pembangunan ekonomi dan teknikal negara-negara anggota.",
      },
      {
        question: "Malaysia pernah menjadi tuan rumah Sidang Kemuncak Ketua-Ketua Kerajaan Komanwel (CHOGM). Pada tahun bilakah acara ini berlangsung di Malaysia?",
        options: ["1989", "1998", "2002", "2010"],
        answer: 0,
        explanation: "Malaysia menjadi tuan rumah CHOGM pada tahun 1989.",
      },
      {
        question: "Apakah isu penting yang Komanwel bangkitkan dalam usaha menentang dasar diskriminasi kaum di salah satu negara anggotanya?",
        options: ["Apartheid di Afrika Selatan", "Konflik Bosnia", "Perang Dingin", "Revolusi Industri"],
        answer: 0,
        explanation: "Komanwel memainkan peranan penting dalam menentang dasar apartheid di Afrika Selatan.",
      },
      {
        question: "Apakah yang dimaksudkan dengan Pengisytiharan London 1949 dalam konteks Komanwel?",
        options: ["Perjanjian pertahanan bersama antara negara anggota", "Dokumen rasmi yang mengubah Empayar British kepada Komanwel moden", "Perisytiharan kemerdekaan bagi semua negara Komanwel", "Pelan pembangunan ekonomi jangka panjang"],
        answer: 1,
        explanation: "Pengisytiharan London 1949 adalah titik tolak penting yang secara rasmi menubuhkan Komanwel moden daripada Empayar British.",
      },
      {
        question: "Selain Sukan Komanwel, apakah bentuk bantuan pendidikan yang disediakan oleh Komanwel kepada negara anggotanya?",
        options: ["Pertukaran pelajar antarabangsa", "Biasiswa Komanwel", "Pusat latihan vokasional", "Dana penyelidikan sains"],
        answer: 1,
        explanation: "Biasiswa Komanwel adalah salah satu inisiatif pendidikan yang disediakan untuk negara-negara anggota.",
      },
      {
        question: "Apakah ciri utama Komanwel moden yang membezakannya daripada Empayar British?",
        options: ["Ia adalah persatuan negara berdaulat yang sama taraf.", "Ia diketuai oleh Perdana Menteri Britain secara mutlak.", "Ia hanya terbuka kepada negara-negara di benua Eropah.", "Ia mewajibkan semua negara anggota menggunakan mata wang British."],
        answer: 0,
        explanation: "Komanwel moden menekankan kesaksamaan taraf negara anggota, berbeza dengan struktur hierarki Empayar British.",
      },
      {
        question: "Selain pembangunan ekonomi dan teknikal, apakah satu lagi bidang penting yang ditekankan oleh Rancangan Colombo?",
        options: ["Pembangunan ketenteraan dan pertahanan negara anggota.", "Penyediaan bantuan kemanusiaan semasa bencana alam.", "Peningkatan bidang pendidikan melalui pertukaran pelajar.", "Penubuhan pakatan perdagangan bebas di seluruh dunia."],
        answer: 2,
        explanation: "Rancangan Colombo bukan sahaja tertumpu kepada pembangunan ekonomi dan teknikal, tetapi juga pendidikan, contohnya melalui biasiswa.",
      },
      {
        question: "Berapakah anggaran jumlah penduduk keseluruhan negara-negara anggota Komanwel?",
        options: ["Kurang daripada 500 juta orang.", "Antara 500 juta hingga 1 bilion orang.", "Lebih daripada 2.5 bilion orang.", "Sekitar 1.5 bilion orang."],
        answer: 2,
        explanation: "Negara-negara anggota Komanwel mempunyai jumlah penduduk lebih 2.5 bilion orang.",
      },
      {
        question: "Salah satu matlamat Komanwel adalah untuk mempromosikan demokrasi. Apakah sumbangan Komanwel yang konsisten dengan matlamat ini?",
        options: ["Mengekalkan sistem monarki di semua negara anggota.", "Menyediakan bantuan ketenteraan kepada negara anggota yang bergolak.", "Menyokong hak asasi manusia dan kebebasan asas.", "Mencampuri urusan dalaman negara anggota lain."],
        answer: 2,
        explanation: "Mempromosikan demokrasi seiring dengan sokongan terhadap hak asasi manusia dan kebebasan.",
      },
      {
        question: "Mengapakah Komanwel menentang dasar apartheid di Afrika Selatan?",
        options: ["Kerana ia bertentangan dengan prinsip pembangunan ekonomi yang adil.", "Kerana ia menyebabkan ketidakstabilan politik di rantau Afrika.", "Kerana ia melanggar prinsip hak asasi manusia dan ekuiti kaum.", "Kerana ia menghalang pelaksanaan Sukan Komanwel di Afrika Selatan."],
        answer: 2,
        explanation: "Komanwel berpegang teguh kepada prinsip hak asasi manusia dan menentang diskriminasi kaum seperti apartheid.",
      },
      {
        question: "Apakah jenis soalan yang kerap diajukan oleh Komanwel kepada negara anggota mereka bagi mengetahui kesediaan mereka untuk menjadi tuan rumah acara besar seperti CHOGM?",
        options: ["Soalan mengenai kekuatan ketenteraan negara.", "Soalan mengenai lokasi geografi strategik negara.", "Soalan mengenai kestabilan politik dan ekonomi negara.", "Soalan mengenai penguasaan sukan tertentu oleh negara tersebut."],
        answer: 2,
        explanation: "Kestabilan politik dan ekonomi adalah penting bagi kelancaran penganjuran acara besar seperti CHOGM.",
      },
      {
        question: "Selain di Asia, di benua manakah negara-negara anggota Komanwel turut berada?",
        options: ["Amerika Selatan dan Antartika.", "Afrika, Pasifik, Caribbean, dan Eropah.", "Asia Tenggara dan Amerika Utara sahaja.", "Timur Tengah dan Artik."],
        answer: 1,
        explanation: "Keanggotaan Komanwel meliputi negara-negara di Asia, Afrika, Pasifik, Caribbean dan Eropah.",
      },
      {
        question: "Bagaimanakah Rancangan Colombo memberi manfaat kepada negara-negara anggota Komanwel?",
        options: ["Dengan menyediakan pinjaman ketenteraan untuk meningkatkan pertahanan.", "Dengan menawarkan bantuan kewangan untuk membeli tanah baharu.", "Dengan memberikan sokongan dalam pembangunan ekonomi dan teknikal.", "Dengan menaja program pelancongan ke negara-negara Komanwel."],
        answer: 2,
        explanation: "Rancangan Colombo bertujuan untuk memberikan bantuan dalam pembangunan ekonomi dan teknikal.",
      },
      {
        question: "Apakah peranan utama Ketua Komanwel, walaupun bersifat simbolik?",
        options: ["Menentukan dasar luar semua negara anggota.", "Bertindak sebagai ketua negara bagi semua anggota Komanwel.", "Menjadi lambang perpaduan dan kesinambungan dalam pertubuhan.", "Memimpin pasukan tentera Komanwel dalam operasi keamanan."],
        answer: 2,
        explanation: "Raja British berperanan sebagai ketua simbolik, yang melambangkan perpaduan dan kesinambungan.",
      },
      {
        question: "Apakah impak positif jangka panjang daripada penganjuran Sukan Komanwel oleh negara anggota?",
        options: ["Peningkatan perbelanjaan ketenteraan negara tuan rumah.", "Peningkatan hutang negara akibat kos penganjuran yang tinggi.", "Pembangunan infrastruktur dan peningkatan imej negara di mata dunia.", "Penurunan minat terhadap sukan di kalangan penduduk tempatan."],
        answer: 2,
        explanation: "Penganjuran acara besar seperti Sukan Komanwel sering membawa kepada pembangunan infrastruktur dan peningkatan imej negara.",
      },
      {
        question: "Di antara berikut, yang manakah BUKAN matlamat penubuhan Komanwel?",
        options: ["Mempromosikan demokrasi", "Mengembangkan pengaruh kolonial British", "Meningkatkan kemajuan ekonomi negara anggota", "Menjamin keamanan dunia"],
        answer: 1,
        explanation: "Matlamat Komanwel adalah untuk mempromosikan demokrasi, hak asasi, kebebasan, kemajuan ekonomi dan keamanan dunia. Ia bukan untuk mengembangkan pengaruh kolonial British.",
      },
      {
        question: "Apakah ciri utama Komanwel moden yang ditubuhkan pada tahun 1949?",
        options: ["Ia adalah gabungan negara jajahan British yang setia kepada Empayar", "Ia adalah kesatuan ekonomi yang dianggotai oleh negara-negara Eropah", "Ia adalah persatuan negara berdaulat yang sama taraf", "Ia adalah pakatan ketenteraan yang diketuai oleh Raja British"],
        answer: 2,
        explanation: "Pengisytiharan London 1949 mengubah Komanwel kepada persatuan negara berdaulat yang sama taraf, dengan Raja British sebagai ketua simbolik.",
      },
      {
        question: "Apakah sumbangan utama Malaysia kepada Komanwel selain menjadi tuan rumah Sukan Komanwel 1998?",
        options: ["Menyediakan bantuan ketenteraan kepada negara anggota yang bergolak", "Menganjurkan Sidang Kemuncak Ketua-Ketua Kerajaan Komanwel (CHOGM) pada 1989", "Menjadi pengasas utama Rancangan Colombo", "Menjadi negara pertama di Asia yang menyertai Komanwel"],
        answer: 1,
        explanation: "Malaysia pernah menjadi tuan rumah CHOGM pada tahun 1989 dan juga Sukan Komanwel 1998.",
      },
      {
        question: "Bagaimanakah Komanwel memainkan peranan dalam menentang dasar apartheid?",
        options: ["Melalui penghantaran tentera ke Afrika Selatan", "Dengan mengenakan sekatan ekonomi terhadap Afrika Selatan", "Dengan menawarkan bantuan kewangan kepada kerajaan apartheid", "Melalui penubuhan kerajaan sementara di Afrika Selatan"],
        answer: 1,
        explanation: "Komanwel secara aktif menentang dasar apartheid di Afrika Selatan melalui pelbagai tekanan termasuk sekatan ekonomi, yang akhirnya berjaya menghapuskan dasar tersebut.",
      },
      {
        question: "Apakah jenis bantuan yang disediakan oleh Komanwel melalui Biasiswa Komanwel?",
        options: ["Bantuan perumahan", "Bantuan kewangan untuk pertanian", "Bantuan pendidikan tinggi", "Bantuan kesihatan awam"],
        answer: 2,
        explanation: "Biasiswa Komanwel adalah salah satu inisiatif Komanwel untuk menyediakan bantuan dalam bidang pendidikan, khususnya pendidikan tinggi.",
      },
      {
        question: "Sejauhmanakah sifat keahlian negara-negara dalam Komanwel?",
        options: ["Diwajibkan menjadi ahli setelah mencapai kemerdekaan dari British", "Keanggotaan berdasarkan kuasa ekonomi dan ketenteraan", "Pertubuhan sukarela yang menghimpunkan negara-negara bekas jajahan Empayar British", "Terhad kepada negara-negara yang masih diperintah oleh Ratu England"],
        answer: 2,
        explanation: "Komanwel adalah pertubuhan sukarela yang menghimpunkan negara-negara bekas jajahan Empayar British. Keanggotaan adalah atas dasar sukarela dan kesamarataan.",
      },
      {
        question: "Apakah yang dimaksudkan dengan 'Raja British sebagai ketua simbolik' Komanwel?",
        options: ["Raja British mempunyai kuasa veto dalam keputusan Komanwel", "Raja British bertanggungjawab mentadbir semua negara anggota", "Raja British adalah lambang perpaduan tetapi tiada kuasa politik", "Raja British adalah ketua angkatan bersenjata Komanwel"],
        answer: 2,
        explanation: "Sebagai ketua simbolik, Raja British melambangkan perpaduan dan kesinambungan Komanwel, namun tiada kuasa politik atau pentadbiran ke atas negara-negara anggota yang berdaulat.",
      },
    ],
    matching: {
      instruction: "Padankan acara Komanwel dengan tahun.",
      pairs: [
        { left: "Pengisytiharan London", right: "1949" },
        { left: "Rancangan Colombo", right: "1950" },
        { left: "Malaysia sertai Komanwel", right: "1957" },
        { left: "CHOGM Kuala Lumpur", right: "1989" },
        { left: "Sukan Komanwel KL", right: "1998" },
      ],
    },
    essays: [
      {
        question: "Bincangkan faedah keanggotaan Malaysia dalam Komanwel.",
        modelAnswer:
          "Mendapat biasiswa Komanwel untuk pelajar Malaysia. Manfaat Rancangan Colombo dalam latihan teknikal. Pasaran perdagangan dan pelaburan dengan negara Komanwel. Pengiktirafan antarabangsa selepas merdeka. Pengalaman menjadi tuan rumah CHOGM 1989 dan Sukan Komanwel 1998.",
      },
      {
        question: "Jelaskan latar belakang penubuhan Komanwel.",
        modelAnswer:
          "Komanwel berasal daripada Empayar British yang merangkumi tanah jajahan di seluruh dunia. Statut Westminster 1931 memberi autonomi kepada negara dominion seperti Kanada, Australia dan New Zealand. Selepas Perang Dunia II, banyak tanah jajahan British mencapai kemerdekaan. Pengisytiharan London 1949 menubuhkan Komanwel moden — persatuan sukarela negara berdaulat dengan Raja British sebagai ketua simbolik. India menjadi republik pertama yang kekal dalam Komanwel.",
      },
      {
        question: "Huraikan struktur organisasi Komanwel.",
        modelAnswer:
          "Komanwel diketuai oleh Raja Komanwel (kini Raja Charles III) sebagai ketua simbolik. CHOGM (Commonwealth Heads of Government Meeting) diadakan setiap dua tahun untuk membincangkan isu sejagat. Sekretariat Komanwel di Marlborough House, London diketuai Setiausaha Agung. Mesyuarat menteri kewangan, pendidikan dan kesihatan diadakan secara berkala. Yayasan Komanwel menggalakkan kerjasama NGO. Sukan Komanwel diadakan setiap empat tahun.",
      },
      {
        question: "Bincangkan prinsip-prinsip Komanwel menurut Deklarasi Singapura 1971.",
        modelAnswer:
          "Deklarasi Singapura 1971 menggariskan prinsip Komanwel: menghormati keamanan dunia dan menyokong PBB; menentang segala bentuk diskriminasi kaum, terutamanya apartheid; menggalakkan demokrasi, hak asasi dan pemerintahan berperlembagaan; menentang segala bentuk penjajahan dan ketidaksamaan; menggalakkan pembangunan ekonomi negara membangun; kerjasama menentang penyalahgunaan dadah dan penyakit. Prinsip ini diperkukuh menerusi Deklarasi Harare 1991.",
      },
      {
        question: "Jelaskan sumbangan Rancangan Colombo kepada Malaysia.",
        modelAnswer:
          "Rancangan Colombo 1950 ialah program kerjasama ekonomi dan teknikal Komanwel untuk membangunkan Asia. Malaysia menyertai pada 1951. Manfaat termasuk biasiswa pelajar Malaysia ke Britain, Australia, Kanada dan New Zealand. Bantuan teknikal dalam pertanian, kesihatan dan pendidikan. Pakar dari negara maju dihantar ke Malaysia. Peralatan dan kemudahan untuk universiti dan hospital. Latihan pegawai kerajaan. Banyak pemimpin Malaysia awal seperti Tun Razak terlatih menerusi program ini.",
      },
      {
        question: "Huraikan peranan Malaysia dalam menentang apartheid Afrika Selatan.",
        modelAnswer:
          "Malaysia konsisten menentang apartheid sejak merdeka. Dalam Komanwel, Malaysia menyokong sekatan ekonomi dan sukan terhadap Afrika Selatan. Tun Razak dan Tun Mahathir berulang kali mengkritik dasar perkauman ini di CHOGM. Malaysia tidak menjalin hubungan diplomatik atau perdagangan dengan rejim apartheid. Selepas Mandela dibebaskan 1990 dan apartheid dimansuhkan 1994, Malaysia segera menjalin hubungan diplomatik dengan Afrika Selatan dan Mandela melawat Malaysia 1997.",
      },
      {
        question: "Bincangkan kepentingan Sukan Komanwel kepada Malaysia.",
        modelAnswer:
          "Malaysia menjadi tuan rumah Sukan Komanwel ke-16 di KL pada 1998 — sukan terbesar pernah dianjurkan ketika itu dengan 70 negara. Stadium Bukit Jalil dan Kompleks Sukan Negara dibina sebagai persiapan. Memberi peluang atlet Malaysia bersaing di peringkat antarabangsa. Mempromosi pelancongan dan ekonomi. Mengangkat imej Malaysia sebagai negara mampu menganjurkan sukan besar. Atlet seperti Nicol David (skuasy) dan pasukan badminton mengharumkan nama negara dalam Sukan Komanwel.",
      },
      {
        question: "Jelaskan peranan CFTC dalam Komanwel.",
        modelAnswer:
          "CFTC (Commonwealth Fund for Technical Cooperation) ditubuhkan 1971 untuk membantu negara membangun anggota Komanwel. Membiayai pakar dan perunding dari negara Komanwel ke negara membangun. Memberi biasiswa dan latihan kepakaran. Membantu projek pembangunan dalam pendidikan, kesihatan, pertanian dan pentadbiran awam. Malaysia menerima manfaat awal dan kini menjadi penyumbang. Program kerjasama Selatan-Selatan menerusi CFTC mengukuhkan persaudaraan negara membangun.",
      },
      {
        question: "Huraikan kepimpinan Malaysia dalam CHOGM 1989 dan Deklarasi Langkawi.",
        modelAnswer:
          "Malaysia menjadi tuan rumah CHOGM ke-11 di Kuala Lumpur dan Langkawi pada 1989 dengan Tun Mahathir sebagai pengerusi. Hasil utama ialah Deklarasi Langkawi yang menggariskan komitmen Komanwel terhadap alam sekitar — menentang pencemaran, penebangan hutan tidak terkawal dan kesan pemanasan global. Deklarasi ini menjadi rujukan awal untuk Sidang Kemuncak Bumi Rio 1992. Malaysia juga menggesa pembaharuan Komanwel agar lebih relevan dengan negara membangun.",
      },
      {
        question: "Bincangkan cabaran Komanwel pada abad ke-21.",
        modelAnswer:
          "Komanwel menghadapi cabaran kerelevanan apabila banyak negara menganggotai pertubuhan lain seperti EU dan ASEAN. Brexit menjejaskan Britain sebagai tunjang Komanwel. Beberapa negara seperti Zimbabwe pernah keluar atas isu hak asasi. Kuasa ekonomi Komanwel mengecil berbanding G20. Cabaran iklim, pandemik dan keganasan menuntut respons baharu. Walau bagaimanapun, Komanwel terus relevan menerusi nilai bersama, kerjasama pendidikan dan platform diplomatik untuk negara membangun.",
      },
    ],
  },

  {
    id: "pbb",
    form: 5,
    title: "PBB (Pertubuhan Bangsa-Bangsa Bersatu)",
    tagline: "Forum tertinggi keamanan dunia",
    emoji: "🌐",
    colorVar: "topic-pbb",
    intro:
      "PBB ditubuhkan pada 24 Oktober 1945 selepas Perang Dunia Kedua melalui Piagam San Francisco. Tujuannya mengelakkan peperangan dunia dan memelihara keamanan sejagat.",
    notes: [
      {
        heading: "Penubuhan",
        body: "Selepas Perang Dunia II, 50 negara berhimpun di San Francisco menandatangani Piagam PBB. Menggantikan Liga Bangsa yang gagal mencegah Perang Dunia II. Ibu pejabat di New York.",
      },
      {
        heading: "Matlamat",
        body: "Memelihara keamanan dan keselamatan dunia. Menggalakkan hubungan persahabatan antara negara. Bekerjasama menyelesaikan masalah ekonomi, sosial, budaya dan kemanusiaan. Memajukan hak asasi manusia.",
      },
      {
        heading: "Struktur Utama",
        body: "Perhimpunan Agung, Majlis Keselamatan (5 ahli tetap dengan kuasa veto: AS, UK, Perancis, Rusia, China), Sekretariat, Majlis Ekonomi & Sosial, Mahkamah Keadilan Antarabangsa, Majlis Amanah.",
      },
      {
        heading: "Agensi Khas",
        body: "WHO (kesihatan), UNESCO (pendidikan & kebudayaan), UNICEF (kanak-kanak), UNHCR (pelarian), FAO (makanan), ILO (buruh), IMF dan Bank Dunia.",
      },
      {
        heading: "Sumbangan Malaysia",
        body: "Menyertai PBB pada 17 September 1957. Menjadi ahli tidak tetap Majlis Keselamatan beberapa kali. Menyumbang pasukan pengaman ke Congo, Bosnia, Lubnan, Timor Leste. Pengerusi Perhimpunan Agung 1996 (Tan Sri Razali Ismail).",
      },
    ],
    timeline: [
      { year: "1945", title: "Piagam San Francisco", description: "PBB ditubuhkan oleh 50 negara." },
      { year: "1948", title: "Deklarasi Hak Asasi", description: "Universal Declaration of Human Rights." },
      { year: "1957", title: "Malaysia sertai", description: "Pada 17 September 1957." },
      { year: "1960", title: "Misi Congo", description: "Malaysia hantar pasukan pengaman pertama." },
      { year: "1996", title: "Razali Ismail", description: "Pengerusi Perhimpunan Agung PBB." },
    ],
    flashcards: [
      { term: "PBB", definition: "Pertubuhan Bangsa-Bangsa Bersatu, ditubuhkan 1945." },
      { term: "Veto", definition: "Kuasa membatalkan keputusan oleh 5 ahli tetap Majlis Keselamatan." },
      { term: "WHO", definition: "World Health Organization — agensi kesihatan PBB." },
      { term: "UNESCO", definition: "Agensi pendidikan, sains dan kebudayaan PBB." },
      { term: "Razali Ismail", definition: "Rakyat Malaysia, Pengerusi Perhimpunan Agung PBB 1996." },
      { term: "Piagam PBB", definition: "Dokumen 1945 ditandatangani di San Francisco." },
      { term: "Perhimpunan Agung", definition: "Forum semua negara anggota PBB; setiap negara satu undi." },
      { term: "Majlis Keselamatan", definition: "Badan PBB yang bertanggungjawab terhadap keamanan dunia." },
      { term: "Sekretariat PBB", definition: "Pentadbiran PBB diketuai Setiausaha Agung." },
      { term: "ICJ", definition: "International Court of Justice di The Hague." },
      { term: "ECOSOC", definition: "Majlis Ekonomi dan Sosial PBB." },
      { term: "5 Ahli Tetap", definition: "AS, Britain, Perancis, Rusia, China — pemegang kuasa veto." },
      { term: "UNICEF", definition: "Tabung Kanak-kanak PBB." },
      { term: "UNHCR", definition: "Pesuruhjaya Tinggi PBB untuk Pelarian." },
      { term: "FAO", definition: "Pertubuhan Makanan dan Pertanian PBB." },
      { term: "ILO", definition: "Pertubuhan Buruh Antarabangsa." },
      { term: "IMF", definition: "Tabung Kewangan Antarabangsa." },
      { term: "Liga Bangsa", definition: "Pendahulu PBB yang gagal mengelak Perang Dunia II." },
      { term: "San Francisco", definition: "Tempat Piagam PBB ditandatangani 1945." },
      { term: "New York", definition: "Lokasi ibu pejabat PBB." },
    ],
    mcq: [
      {
        question: "PBB ditubuhkan pada tahun...",
        options: ["1919", "1939", "1945", "1949"],
        answer: 2,
      },
      {
        question: "Ibu pejabat PBB terletak di...",
        options: ["Geneva", "New York", "Brussels", "Vienna"],
        answer: 1,
      },
      {
        question: "Bilangan ahli tetap Majlis Keselamatan PBB ialah...",
        options: ["3", "5", "7", "10"],
        answer: 1,
      },
      {
        question: "Agensi PBB yang menguruskan kesihatan dunia ialah...",
        options: ["UNESCO", "UNICEF", "WHO", "FAO"],
        answer: 2,
      },
      {
        question: "Malaysia menyertai PBB pada tahun...",
        options: ["1945", "1957", "1963", "1967"],
        answer: 1,
      },
    
      {
        question: "Apakah tujuan utama penubuhan Pertubuhan Bangsa-Bangsa Bersatu (PBB) selepas Perang Dunia Kedua?",
        options: ["Untuk membahagikan semula wilayah jajahan.", "Untuk melancarkan perang balas terhadap kuasa Paksi.", "Untuk mengelakkan peperangan dunia dan memelihara keamanan sejagat.", "Untuk mewujudkan blok kuasa baharu di dunia."],
        answer: 2,
        explanation: "Tujuan utama PBB ditubuhkan adalah untuk mengelakkan berulangnya peperangan dunia dan memastikan keamanan antarabangsa terpelihara, setelah kegagalan Liga Bangsa.",
      },
      {
        question: "Dokumen manakah yang menjadi asas kepada penubuhan PBB?",
        options: ["Deklarasi Geneva", "Piagam San Francisco", "Perjanjian Versailles", "Konvensyen Hague"],
        answer: 1,
        explanation: "PBB ditubuhkan melalui Piagam San Francisco yang ditandatangani oleh 50 negara di San Francisco.",
      },
      {
        question: "Mengapakah PBB dikatakan menggantikan Liga Bangsa?",
        options: ["Liga Bangsa terlalu berkuasa.", "Liga Bangsa gagal menghalang Perang Dunia Kedua.", "Liga Bangsa hanya melibatkan negara-negara Eropah.", "PBB mempunyai nama yang lebih moden."],
        answer: 1,
        explanation: "Liga Bangsa ditubuhkan selepas Perang Dunia Pertama tetapi gagal mencegah Perang Dunia Kedua, menyebabkan keperluan untuk PBB.",
      },
      {
        question: "Antara berikut, yang manakah BUKAN matlamat utama PBB?",
        options: ["Memelihara keamanan dan keselamatan dunia.", "Menggalakkan hubungan persahabatan antara negara.", "Mengekalkan dominasi kuasa besar dunia.", "Bekerjasama menyelesaikan masalah ekonomi, sosial, budaya dan kemanusiaan."],
        answer: 2,
        explanation: "Matlamat PBB adalah untuk kerjasama antarabangsa dan memajukan hak asasi manusia, bukan untuk mengekalkan dominasi satu-satu kuasa.",
      },
      {
        question: "Apakah peranan utama Majlis Keselamatan PBB?",
        options: ["Menguruskan hal ehwal kewangan PBB.", "Membuat undang-undang antarabangsa.", "Bertanggungjawab untuk memelihara keamanan dan keselamatan antarabangsa.", "Mengendalikan kes-kes jenayah perang."],
        answer: 2,
        explanation: "Majlis Keselamatan adalah struktur utama PBB yang diberi tanggungjawab utama untuk memelihara keamanan dan keselamatan antarabangsa.",
      },
      {
        question: "Kuasa 'veto' yang dimiliki oleh ahli tetap Majlis Keselamatan PBB bermaksud?",
        options: ["Hak untuk meluluskan sebarang resolusi.", "Hak untuk membatalkan sebarang resolusi yang tidak dipersetujui.", "Hak untuk mengundi dua kali dalam setiap usul.", "Hak untuk menjadi pengerusi tetap Majlis Keselamatan."],
        answer: 1,
        explanation: "Kuasa veto membolehkan mana-mana satu ahli tetap (AS, UK, Perancis, Rusia, China) untuk menolak sebarang draf resolusi Majlis Keselamatan.",
      },
      {
        question: "Pertubuhan mana antara berikut yang bertanggungjawab dalam bidang pendidikan, saintifik dan kebudayaan di bawah PBB?",
        options: ["WHO", "UNICEF", "UNESCO", "FAO"],
        answer: 2,
        explanation: "UNESCO (Pertubuhan Pendidikan, Saintifik dan Kebudayaan Pertubuhan Bangsa-Bangsa Bersatu) mengendalikan hal berkaitan pendidikan, sains dan budaya.",
      },
      {
        question: "Apakah sumbangan utama Malaysia dalam misi pengaman PBB?",
        options: ["Menyediakan dana kewangan terbesar.", "Menjadi tuan rumah utama pasukan pengaman.", "Menghantar pasukan tentera dan polis ke zon konflik.", "Menggubal undang-undang antarabangsa untuk misi pengaman."],
        answer: 2,
        explanation: "Malaysia telah menyumbang pasukan pengaman ke beberapa zon konflik seperti Congo, Bosnia, Lubnan, dan Timor Leste.",
      },
      {
        question: "Tokoh Malaysia manakah yang pernah memegang jawatan Pengerusi Perhimpunan Agung PBB pada tahun 1996?",
        options: ["Tun Dr. Mahathir Mohamad.", "Tan Sri Razali Ismail.", "Tun Abdullah Ahmad Badawi.", "Dato' Sri Najib Razak."],
        answer: 1,
        explanation: "Tan Sri Razali Ismail merupakan diplomat Malaysia yang pernah menjadi Pengerusi Perhimpunan Agung PBB pada tahun 1996.",
      },
      {
        question: "Apakah peranan Majlis Ekonomi dan Sosial PBB?",
        options: ["Mengendalikan kes-kes jenayah antarabangsa.", "Menyelia agensi-agensi khas PBB yang berkaitan dengan ekonomi dan sosial.", "Membuat keputusan mengenai penggunaan kuasa tentera.", "Menguruskan pentadbiran harian ibu pejabat PBB."],
        answer: 1,
        explanation: "Majlis Ekonomi dan Sosial menyelaras kerja-kerja 14 agensi khas PBB, sepuluh suruhanjaya fungsian, dan lima suruhanjaya serantau, yang memfokuskan kepada bidang ekonomi, sosial dan alam sekitar.",
      },
      {
        question: "Apakah peristiwa dunia yang mendorong penubuhan PBB?",
        options: ["Perang Dingin", "Perang Dunia Pertama", "Perang Korea", "Perang Dunia Kedua"],
        answer: 3,
        explanation: "PBB ditubuhkan selepas Perang Dunia Kedua untuk mengelakkan peperangan berskala besar berulang.",
      },
      {
        question: "Sebelum PBB ditubuhkan, pertubuhan antarabangsa manakah yang wujud tetapi gagal mencegah Perang Dunia Kedua?",
        options: ["Komanwel", "Liga Bangsa", "Blok Timur", "Pakatan Warsaw"],
        answer: 1,
        explanation: "Liga Bangsa merupakan pertubuhan antarabangsa terdahulu yang gagal mencapai matlamatnya untuk mencegah peperangan global.",
      },
      {
        question: "Salah satu matlamat PBB adalah untuk menggalakkan hubungan persahabatan antara negara. Bagaimanakah PBB berusaha mencapai matlamat ini?",
        options: ["Melalui sekatan ekonomi terhadap negara yang bermusuhan", "Dengan menggalakkan pertukaran budaya dan diplomatik", "Melalui campur tangan ketenteraan di negara konflik", "Dengan menyokong satu pihak dalam konflik antarabangsa"],
        answer: 1,
        explanation: "Menggalakkan hubungan persahabatan antara negara melibatkan kerjasama dan persefahaman melalui saluran diplomatik dan budaya.",
      },
      {
        question: "Apakah kepentingan Piagam San Francisco dalam sejarah penubuhan PBB?",
        options: ["Ia adalah dokumen yang membubarkan Liga Bangsa", "Ia merupakan perjanjian damai selepas Perang Dunia Kedua", "Ia adalah asas perundangan dan prinsip PBB", "Ia adalah deklarasi kemerdekaan bagi beberapa negara anggota"],
        answer: 2,
        explanation: "Piagam San Francisco adalah dokumen penubuhan PBB yang menggariskan prinsip dan struktur organisasi.",
      },
      {
        question: "Apakah peranan utama agensi UNHCR dalam PBB?",
        options: ["Menyediakan bantuan makanan kepada negara miskin", "Melindungi hak dan kebajikan pelarian", "Mengawal selia pasaran kewangan global", "Mengatasi isu buruh dan pekerjaan antarabangsa"],
        answer: 1,
        explanation: "UNHCR (Pejabat Pesuruhjaya Tinggi PBB untuk Pelarian) bertanggungjawab menjaga kebajikan dan hak asasi pelarian di seluruh dunia.",
      },
      {
        question: "Antara berikut, yang manakah merupakan salah satu negara ahli tetap Majlis Keselamatan PBB yang memiliki kuasa veto?",
        options: ["Jepun", "Jerman", "China", "India"],
        answer: 2,
        explanation: "China adalah salah satu daripada lima ahli tetap Majlis Keselamatan PBB selain AS, UK, Perancis, dan Rusia.",
      },
      {
        question: "Sumbangan Malaysia kepada PBB tidak hanya terhad kepada misi pengaman. Apakah peranan lain yang pernah dimainkan oleh Malaysia di pentas PBB?",
        options: ["Menjadi tuan rumah tetap ibu pejabat PBB", "Menjadi penggubal Piagam PBB yang asal", "Menjadi ahli tidak tetap Majlis Keselamatan beberapa kali", "Memimpin pasukan ketenteraan PBB secara konsisten"],
        answer: 2,
        explanation: "Malaysia telah beberapa kali dilantik sebagai ahli tidak tetap Majlis Keselamatan PBB, menunjukkan penglibatan aktif dalam isu keselamatan global.",
      },
      {
        question: "Bagaimanakah PBB menggalakkan kerjasama dalam menyelesaikan masalah ekonomi dan sosial global?",
        options: ["Melalui Majlis Amanah", "Melalui Mahkamah Keadilan Antarabangsa", "Melalui Majlis Ekonomi & Sosial", "Melalui Perhimpunan Agung"],
        answer: 2,
        explanation: "Majlis Ekonomi & Sosial PBB (ECOSOC) adalah badan utama untuk koordinasi, semakan dasar, dialog dan rekomendasi mengenai isu-isu ekonomi, sosial dan alam sekitar.",
      },
      {
        question: "Apakah impak jangka panjang penubuhan PBB terhadap hubungan antarabangsa?",
        options: ["Mewujudkan satu kerajaan dunia yang berpusat", "Mencegah semua konflik bersenjata sepenuhnya", "Menyediakan platform untuk diplomasi dan penyelesaian konflik secara aman", "Menyebabkan perpecahan blok kuasa antarabangsa yang lebih ketara"],
        answer: 2,
        explanation: "PBB menyediakan platform global yang penting untuk diplomasi, perundingan, dan penyelesaian konflik secara damai, biarpun tidak dapat menghapuskan semua konflik.",
      },
      {
        question: "Apakah agensi khas PBB yang bertanggungjawab dalam memastikan hak asasi kanak-kanak di seluruh dunia?",
        options: ["FAO", "ILO", "UNICEF", "WHO"],
        answer: 2,
        explanation: "UNICEF (Tabung Kanak-Kanak Pertubuhan Bangsa-Bangsa Bersatu) adalah agensi PBB yang didedikasikan untuk melindungi hak dan kebajikan kanak-kanak.",
      },
      {
        question: "Mengapakah PBB ditubuhkan sebagai pengganti Liga Bangsa?",
        options: ["Liga Bangsa terlalu fokus kepada pembangunan ekonomi.", "Liga Bangsa gagal mencegah tercetusnya Perang Dunia Kedua.", "Liga Bangsa mempunyai terlalu ramai ahli yang tidak aktif.", "Liga Bangsa hanya memberi tumpuan kepada isu-isu di Eropah."],
        answer: 1,
        explanation: "Liga Bangsa gagal dalam misinya untuk mencegah perang dunia, justeru PBB dibentuk dengan matlamat yang lebih kukuh untuk memelihara keamanan sejagat.",
      },
      {
        question: "Apakah ciri unik yang dimiliki oleh lima ahli tetap Majlis Keselamatan PBB?",
        options: ["Kemampuan untuk menganjurkan sidang kemuncak tahunan.", "Kuasa untuk memveto sebarang resolusi Majlis.", "Tugas utama untuk membiayai operasi PBB.", "Hak untuk melantik Ketua Setiausaha PBB."],
        answer: 1,
        explanation: "Lima ahli tetap, iaitu Amerika Syarikat, United Kingdom, Perancis, Rusia, dan China, mempunyai kuasa veto yang membolehkan mereka menolak sebarang draf resolusi, memastikan keputusan yang seimbang.",
      },
      {
        question: "Apakah peranan utama agensi khas UNESCO di bawah PBB?",
        options: ["Memberikan bantuan perubatan kecemasan kepada negara terlibat konflik.", "Menggalakkan kerjasama antarabangsa dalam pendidikan, sains, dan kebudayaan.", "Menguruskan hal ehwal pelarian di seluruh dunia.", "Menyediakan pinjaman kewangan kepada negara-negara membangun."],
        answer: 1,
        explanation: "UNESCO (United Nations Educational, Scientific and Cultural Organization) bertujuan untuk memajukan keamanan dan kesejahteraan melalui kerjasama antarabangsa dalam bidang pendidikan, sains, dan kebudayaan.",
      },
      {
        question: "Bagaimanakah Malaysia menunjukkan komitmennya terhadap PBB dalam isu keamanan global?",
        options: ["Mengadakan sidang kemuncak ekonomi di ibu pejabat PBB.", "Memboikot mesyuarat Majlis Keselamatan PBB.", "Menyumbang pasukan pengaman ke zon konflik di bawah bendera PBB.", "Menawarkan pendidikan percuma kepada warganegara PBB."],
        answer: 2,
        explanation: "Malaysia telah menyumbang pasukan pengaman ke beberapa negara seperti Congo, Bosnia, Lubnan, dan Timor Leste, menunjukkan komitmennya terhadap usaha PBB dalam menjaga keamanan global.",
      },
      {
        question: "Pilih pernyataan yang paling tepat mengenai matlamat penubuhan PBB.",
        options: ["Mewujudkan dominasi kuasa besar dalam politik dunia.", "Memelihara keamanan dan keselamatan dunia serta menggalakkan kerjasama antarabangsa.", "Mengawal selia pasaran kewangan global dan menstabilkan ekonomi serantau.", "Menyediakan platform untuk penyelesaian konflik unilateral tanpa campur tangan luar."],
        answer: 1,
        explanation: "Matlamat utama PBB adalah untuk memelihara keamanan dan keselamatan dunia, mengembangkan hubungan persahabatan antara bangsa, dan mencapai kerjasama antarabangsa dalam menyelesaikan masalah-masalah antarabangsa.",
      },
    ],
    matching: {
      instruction: "Padankan agensi khas PBB dengan bidangnya.",
      pairs: [
        { left: "WHO", right: "Kesihatan" },
        { left: "UNESCO", right: "Pendidikan & Kebudayaan" },
        { left: "UNICEF", right: "Kanak-kanak" },
        { left: "FAO", right: "Makanan & Pertanian" },
        { left: "UNHCR", right: "Pelarian" },
      ],
    },
    essays: [
      {
        question: "Huraikan peranan PBB dalam memelihara keamanan dunia.",
        modelAnswer:
          "PBB menghantar pasukan pengaman ke kawasan konflik. Mengadakan rundingan damai antara negara bertelagah. Menjatuhkan sekatan ekonomi terhadap negara yang menceroboh. Mengeluarkan resolusi melalui Majlis Keselamatan. Menggalakkan dialog melalui Perhimpunan Agung.",
      },
      {
        question: "Bincangkan sumbangan Malaysia kepada PBB.",
        modelAnswer:
          "Menghantar pasukan pengaman ke Congo (1960), Bosnia, Lubnan dan Timor Leste. Menjadi ahli tidak tetap Majlis Keselamatan beberapa penggal. Tan Sri Razali Ismail menjadi Pengerusi Perhimpunan Agung 1996. Aktif memperjuangkan isu Palestin dan negara membangun.",
      },
      {
        question: "Jelaskan struktur organisasi PBB.",
        modelAnswer:
          "PBB mempunyai enam organ utama. Perhimpunan Agung — forum semua negara anggota dengan kuasa satu undi setiap negara. Majlis Keselamatan — 15 ahli (5 tetap dengan veto: AS, Britain, Perancis, Rusia, China; 10 tidak tetap). Sekretariat diketuai Setiausaha Agung. ICJ di The Hague mengadili pertikaian antara negara. ECOSOC menyelaras hal ekonomi dan sosial. Majlis Amanah (kini tidak aktif). Selain itu, PBB mempunyai agensi khusus seperti WHO, UNESCO, UNICEF, FAO dan ILO.",
      },
      {
        question: "Huraikan latar belakang penubuhan PBB.",
        modelAnswer:
          "PBB ditubuhkan selepas Perang Dunia Kedua pada 24 Oktober 1945 melalui Piagam San Francisco. Liga Bangsa yang ditubuhkan 1920 gagal mengelak Perang Dunia II kerana kelemahan kuasa kuat kuasa dan ketiadaan AS. Persidangan Dumbarton Oaks 1944 dan Yalta 1945 merangka asas PBB. Wakil 50 negara berkumpul di San Francisco April-Jun 1945. Tujuannya mengelak peperangan dunia, memelihara keamanan, menggalakkan hak asasi dan kerjasama antarabangsa.",
      },
      {
        question: "Bincangkan kelemahan dan cabaran yang dihadapi PBB.",
        modelAnswer:
          "Kuasa veto 5 ahli tetap sering menghalang resolusi penting (cth: konflik Syria, Palestin). PBB tidak mempunyai tentera sendiri, bergantung kepada negara anggota. Bajet terhad dan beberapa negara lewat membayar yuran. Tidak boleh memaksa negara berkuasa besar mematuhi resolusi. Birokrasi yang besar memperlahankan tindakan. Pemilihan Setiausaha Agung dipengaruhi politik kuasa besar. Cabaran baharu seperti perubahan iklim, pandemik dan keganasan siber menuntut pembaharuan struktur PBB.",
      },
      {
        question: "Jelaskan peranan agensi khusus PBB dalam pembangunan global.",
        modelAnswer:
          "WHO mengawal selia kesihatan global, kempen vaksinasi dan menangani pandemik (COVID-19). UNESCO memelihara warisan dunia, mempromosi pendidikan dan kebudayaan. UNICEF melindungi hak kanak-kanak. FAO memerangi kebuluran. ILO mengawal selia hak buruh. WFP menyediakan bantuan makanan. UNDP membiayai program pembangunan. UNHCR melindungi pelarian. Bank Dunia dan IMF membiayai pembangunan dan membantu krisis kewangan negara.",
      },
      {
        question: "Huraikan operasi pengaman PBB di kawasan konflik.",
        modelAnswer:
          "Operasi pengaman PBB melibatkan tentera berjacket biru (Blue Helmets) dari pelbagai negara anggota. Bermula 1948 di Timur Tengah, kini PBB mengendalikan misi di Afrika, Timur Tengah, Asia dan Eropah. Mandat termasuk memantau gencatan senjata, melucuti senjata, melindungi orang awam dan membantu pilihan raya. Malaysia menyumbang lebih 25,000 anggota ke Congo, Bosnia, Kemboja, Lubnan, Timor Leste dan Sahara Barat. Operasi ini memerlukan kebenaran Majlis Keselamatan.",
      },
      {
        question: "Bincangkan peranan PBB dalam isu hak asasi manusia.",
        modelAnswer:
          "PBB meluluskan Deklarasi Hak Asasi Manusia Sejagat 1948. Menubuhkan Majlis Hak Asasi Manusia di Geneva. Pesuruhjaya Tinggi Hak Asasi memantau pelanggaran di seluruh dunia. ICC (Mahkamah Jenayah Antarabangsa) mengadili jenayah perang dan jenayah terhadap kemanusiaan. PBB mengeluarkan resolusi terhadap apartheid Afrika Selatan, genosid Rwanda dan Bosnia. Konvensyen menentang penyeksaan, perhambaan dan diskriminasi terhadap wanita digubal di bawah PBB.",
      },
      {
        question: "Jelaskan peranan PBB dalam menangani isu alam sekitar global.",
        modelAnswer:
          "PBB menganjurkan Sidang Kemuncak Bumi Stockholm 1972, Rio 1992 dan Johannesburg 2002. UNFCCC merangka Protokol Kyoto 1997 dan Perjanjian Paris 2015 untuk mengurangkan gas rumah hijau. UNEP menyelaras program alam sekitar global. Matlamat Pembangunan Mampan (SDGs) 2015 menggariskan 17 sasaran termasuk tindakan iklim. IPCC mengeluarkan laporan saintifik tentang pemanasan global. PBB juga menganjurkan COP setiap tahun bagi rundingan iklim.",
      },
      {
        question: "Huraikan kepentingan PBB kepada Malaysia sebagai negara membangun.",
        modelAnswer:
          "Keanggotaan PBB sejak 1957 memberi pengiktirafan antarabangsa kepada Malaysia. Memberi platform menyuarakan isu Palestin, Bosnia dan negara membangun. Manfaat bantuan teknikal UNDP, latihan UNESCO dan kesihatan WHO. Anggota tidak tetap Majlis Keselamatan beberapa kali (1965, 1989-90, 1999-2000, 2015-16). Tan Sri Razali menjadi Pengerusi Perhimpunan Agung 1996. Pengiktirafan tapak Warisan Dunia UNESCO seperti Melaka, George Town, Kinabalu dan Lembah Lenggong meningkatkan pelancongan.",
      },
    ],
  },

  {
    id: "membina-kemakmuran-negara",
    form: 5,
    title: "Membina Kemakmuran Negara (DEB & DPN)",
    tagline: "Bab 8 — Dasar Ekonomi Baru & Dasar Pembangunan Negara",
    emoji: "🌾",
    colorVar: "topic-deb",
    intro:
      "Selepas peristiwa 13 Mei 1969, kerajaan menggubal Dasar Ekonomi Baru (DEB 1971-1990) dan diikuti Dasar Pembangunan Negara (DPN 1991-2000) bagi mengurangkan jurang sosioekonomi antara kaum dan wilayah serta membina kemakmuran negara.",
    notes: [
      {
        heading: "Latar Belakang DEB",
        body: "Selepas rusuhan kaum 13 Mei 1969, kerajaan mendapati puncanya ialah ketidakseimbangan ekonomi antara kaum, taraf hidup tidak seimbang dan isu perpaduan. MAGERAN (Majlis Gerakan Negara) ditubuhkan, Rukun Negara digubal, dan MAPEN (Majlis Perundingan Negara) merangka DEB.",
      },
      {
        heading: "4 Bentuk Jurang Sosioekonomi",
        body: "Akronim BUMI-PANTAI-DESA-NEGERI: (1) antara Bumiputera dengan bukan Bumiputera, (2) antara pantai barat dan pantai timur, (3) antara penduduk desa dan bandar, (4) antara negeri.",
      },
      {
        heading: "Strategi Serampang Dua Mata",
        body: "DEB menggunakan dua strategi serentak: (1) Membasmi kemiskinan tanpa mengira kaum, dan (2) Menyusun semula masyarakat supaya pengenalan kaum mengikut fungsi ekonomi dihapuskan.",
      },
      {
        heading: "Langkah Membasmi Kemiskinan (DEB)",
        body: "Meningkatkan taraf hidup luar bandar (koperasi, benih, baja, kredit) dan bandar (rumah murah, kemudahan asas); Rancangan Buku Hijau; agensi LKIM, LPN, LPP, RISDA; pembukaan tanah FELDA (10 ekar tanah, kelapa sawit/getah); pembangunan wilayah (UDA — Bandar Tun Razak, Bandar Tun Hussein Onn); pemilikan modal saham (PNB, ASN/ASB); IKS (Ramly, Best Farm); pendidikan tenaga mahir (UTM, UiTM, kolej vokasional).",
      },
      {
        heading: "Objektif & Strategi DPN (1991-2000)",
        body: "Tiga objektif: mewujudkan masyarakat bersatu padu, mengekalkan pembangunan ekonomi berterusan, mencapai taraf negara maju. Strategi ekonomi: penglibatan pihak swasta, sains & teknologi, saham Bumiputera. Strategi sosial: insentif pendidikan tanpa mengira kaum, masyarakat perdagangan/perindustrian Bumiputera (MPPB), masyarakat berdisiplin & progresif. Tumpu juga kepada kemudahan asas dan alam sekitar.",
      },
      {
        heading: "Pelaksanaan DPN",
        body: "Empat tonggak: (1) pembasmian kemiskinan tegar, (2) penyusunan semula masyarakat, (3) penyusunan semula modal saham, (4) pembangunan wilayah. Program seperti GIATMARA dan kursus kemahiran melahirkan tenaga kerja berpendapatan tinggi.",
      },
    ],
    timeline: [
      { year: "13 Mei 1969", title: "Rusuhan Kaum", description: "Mencetuskan keperluan dasar ekonomi baru." },
      { year: "1970", title: "MAGERAN & Rukun Negara", description: "Majlis Gerakan Negara dan Rukun Negara diisytiharkan." },
      { year: "1971", title: "DEB Dilancarkan", description: "Rangka Rancangan Jangka Panjang Pertama (RRJP1)." },
      { year: "1971-1975", title: "RM Kedua", description: "Pelan lima tahun pertama di bawah DEB." },
      { year: "1981", title: "PNB & ASN", description: "Permodalan Nasional Berhad menubuhkan ASN/ASB." },
      { year: "1990", title: "DEB Tamat", description: "Berakhirnya 20 tahun pelaksanaan DEB." },
      { year: "1991", title: "DPN Dilancarkan", description: "Rangka Rancangan Jangka Panjang Kedua (RRJP2)." },
      { year: "2000", title: "DPN Tamat", description: "Diganti Dasar Wawasan Negara." },
    ],
    flashcards: [
      { term: "DEB", definition: "Dasar Ekonomi Baru 1971-1990; serampang dua mata." },
      { term: "DPN", definition: "Dasar Pembangunan Negara 1991-2000; menggantikan DEB." },
      { term: "MAGERAN", definition: "Majlis Gerakan Negara — pentadbir selepas 13 Mei 1969." },
      { term: "MAPEN", definition: "Majlis Perundingan Negara yang merangka DEB." },
      { term: "Serampang Dua Mata", definition: "Membasmi kemiskinan + menyusun semula masyarakat." },
      { term: "FELDA", definition: "Lembaga Kemajuan Tanah Persekutuan; 10 ekar untuk peneroka." },
      { term: "RISDA", definition: "Pihak Berkuasa Kemajuan Pekebun Kecil Perusahaan Getah." },
      { term: "LPN", definition: "Lembaga Padi Negara — menstabilkan harga padi (BERNAS)." },
      { term: "LKIM", definition: "Lembaga Kemajuan Ikan Malaysia — bantu nelayan." },
      { term: "PNB / ASN / ASB", definition: "Permodalan Nasional Berhad; skim saham Bumiputera." },
      { term: "Buku Hijau", definition: "Rancangan kebun makanan; ditukar nama Bumi Hijau." },
      { term: "MPPB", definition: "Masyarakat Perdagangan & Perindustrian Bumiputera (DPN)." },
      { term: "13 Mei 1969", definition: "Peristiwa rusuhan kaum yang membawa kepada DEB." },
      { term: "Tun Razak", definition: "Bapa Pembangunan; melancarkan DEB pada 1971." },
      { term: "Rukun Negara", definition: "Ideologi negara diperkenalkan pada 31 Ogos 1970." },
      { term: "Wawasan 2020", definition: "Hasrat Malaysia menjadi negara maju menjelang 2020." },
      { term: "PERNAS", definition: "Perbadanan Nasional — penyertaan Bumiputera dalam ekonomi." },
      { term: "MARA", definition: "Majlis Amanah Rakyat — bantuan pendidikan & perniagaan Bumiputera." },
      { term: "UDA", definition: "Pihak Berkuasa Pembangunan Bandar." },
      { term: "Sektor Moden", definition: "Sektor industri & perkhidmatan disusun semula DEB." },
    ],
    mcq: [
      {
        question: "DEB dilaksanakan ekoran peristiwa...",
        options: ["Darurat 1948", "13 Mei 1969", "Konfrontasi 1963", "Krisis 1985"],
        answer: 1,
      },
      {
        question: "Strategi serampang dua mata DEB ialah...",
        options: [
          "Pertanian dan perindustrian",
          "Membasmi kemiskinan dan menyusun semula masyarakat",
          "Pendidikan dan kesihatan",
          "Eksport dan import",
        ],
        answer: 1,
      },
      {
        question: "Agensi yang menstabilkan harga padi/beras ialah...",
        options: ["LKIM", "LPN", "RISDA", "LPP"],
        answer: 1,
      },
      {
        question: "Setiap peneroka FELDA diberikan tanah seluas...",
        options: ["5 ekar", "8 ekar", "10 ekar", "15 ekar"],
        answer: 2,
      },
      {
        question: "Jangka masa pelaksanaan DPN ialah...",
        options: ["1971-1990", "1981-1990", "1991-2000", "1996-2005"],
        answer: 2,
      },
      {
        question: "Antara berikut, BUKAN objektif DPN ialah...",
        options: [
          "Mewujudkan masyarakat bersatu padu",
          "Mengekalkan pembangunan ekonomi berterusan",
          "Mencapai taraf negara maju",
          "Menubuhkan ASEAN",
        ],
        answer: 3,
      },
    
      {
        question: "Apakah badan yang bertanggungjawab merangka Dasar Ekonomi Baru (DEB) selepas peristiwa 13 Mei 1969?",
        options: ["Majlis Gerakan Negara (MAGERAN)", "Majlis Perundingan Negara (MAPEN)", "Jawatankuasa Perancang Ekonomi Negara (JPEK)", "Perbadanan Nasional Berhad (PNB)"],
        answer: 1,
        explanation: "Majlis Perundingan Negara (MAPEN) telah ditubuhkan dan bertanggungjawab merangka Dasar Ekonomi Baru (DEB).",
      },
      {
        question: "Salah satu bentuk jurang sosioekonomi yang ingin dirapatkan melalui DEB ialah perbezaan antara...",
        options: ["golongan kaya dengan golongan miskin", "penduduk bandar dengan penduduk luar negara", "pantai barat dengan pantai timur", "pembesar negeri dengan rakyat biasa"],
        answer: 2,
        explanation: "Antara jurang sosioekonomi yang dikenal pasti dalam DEB adalah perbezaan pembangunan dan taraf hidup antara pantai barat dan pantai timur Semenanjung Malaysia.",
      },
      {
        question: "Apakah salah satu kaedah yang digunakan untuk membasmi kemiskinan di kawasan luar bandar di bawah DEB?",
        options: ["Menggalakkan penduduk luar bandar berpindah ke bandar", "Menyediakan kemudahan perumahan mewah", "Meningkatkan pengeluaran hasil pertanian melalui pembekalan benih dan baja", "Memperkenalkan cukai yang lebih tinggi kepada petani"],
        answer: 2,
        explanation: "Di bawah DEB, antara langkah membasmi kemiskinan di luar bandar termasuklah meningkatkan taraf hidup mereka melalui pembekalan benih, baja, dan kemudahan kredit untuk pertanian.",
      },
      {
        question: "Agensi pembangunan yang berperanan dalam memajukan kawasan bandar dan perumahan di bawah DEB ialah...",
        options: ["Lembaga Pemasaran Pertanian Persekutuan (FAMA)", "Lembaga Kemajuan Ikan Malaysia (LKIM)", "Perbadanan Pembangunan Bandar (UDA)", "Lembaga Penyatuan dan Pemulihan Tanah Persekutuan (FELCRA)"],
        answer: 2,
        explanation: "Perbadanan Pembangunan Bandar (UDA) ditubuhkan untuk melaksanakan pembangunan bandar dan perumahan, seperti Bandar Tun Razak dan Bandar Tun Hussein Onn, sebagai sebahagian daripada strategi DEB.",
      },
      {
        question: "Apakah tujuan penubuhan Permodalan Nasional Berhad (PNB) dan Amanah Saham Nasional (ASN/ASB) di bawah DEB?",
        options: ["Untuk menggalakkan penduduk menabung bagi persaraan", "Untuk meningkatkan pemilikan modal saham Bumiputera", "Untuk menyediakan pinjaman perniagaan kepada usahawan kecil", "Untuk mengawal harga pasaran saham di Malaysia"],
        answer: 1,
        explanation: "PNB dan skim ASN/ASB diperkenalkan untuk meningkatkan pemilikan modal saham dalam kalangan Bumiputera, selaras dengan objektif penyusunan semula masyarakat DEB.",
      },
      {
        question: "Dasar Pembangunan Negara (DPN) yang menggantikan DEB telah dilaksanakan pada tempoh...",
        options: ["1971-1990", "1980-2000", "1991-2000", "2001-2010"],
        answer: 2,
        explanation: "Dasar Pembangunan Negara (DPN) dilaksanakan dari tahun 1991 hingga 2000, menggantikan Dasar Ekonomi Baru (DEB).",
      },
      {
        question: "Salah satu objektif utama Dasar Pembangunan Negara (DPN) adalah untuk...",
        options: ["menggalakkan migrasi luar bandar ke bandar", "mengehadkan penglibatan sektor swasta dalam pembangunan ekonomi", "mewujudkan masyarakat yang bersatu padu", "menumpukan pembangunan hanya kepada negeri-negeri tertentu"],
        answer: 2,
        explanation: "Salah satu objektif DPN ialah mewujudkan masyarakat yang bersatu padu, seiring dengan usaha mengekalkan pembangunan ekonomi berterusan dan mencapai taraf negara maju.",
      },
      {
        question: "Dalam pelaksanaan DPN, apakah pendekatan yang digunakan untuk merangsang pembangunan ekonomi?",
        options: ["Mengurangkan peranan sektor swasta", "Menumpukan kepada pertanian tradisional", "Menggalakkan penggunaan sains dan teknologi", "Mementingkan sumber asli berbanding industri"],
        answer: 2,
        explanation: "DPN menekankan penglibatan pihak swasta yang lebih besar serta penggunaan sains dan teknologi sebagai strategi untuk merangsang pembangunan ekonomi negara.",
      },
      {
        question: "Program kemahiran seperti GIATMARA di bawah DPN bertujuan untuk...",
        options: ["menyediakan peluang pekerjaan di luar negara", "mengatasi masalah buta huruf di kalangan dewasa", "melahirkan tenaga kerja berkemahiran tinggi dan berpendapatan tinggi", "mempromosikan budaya dan warisan tempatan"],
        answer: 2,
        explanation: "Program seperti GIATMARA dan kursus kemahiran lain di bawah DPN bertujuan untuk melahirkan tenaga kerja yang berkemahiran dan berpendapatan tinggi, selaras dengan objektif DPN.",
      },
      {
        question: "Apakah perbezaan utama strategi penyusunan semula masyarakat antara DEB dan DPN?",
        options: ["DEB menumpukan kepada Bumiputera manakala DPN mengabaikan Bumiputera", "DEB bertujuan menghapus pengenalan kaum mengikut fungsi ekonomi, DPN lebih fokus kepada pembentukan Masyarakat Perdagangan dan Perindustrian Bumiputera (MPPB)", "DEB hanya fokus kepada sektor pertanian, DPN kepada sektor perindustrian", "DEB menggalakkan pendidikan, DPN mengutamakan kesihatan"],
        answer: 1,
        explanation: "Strategi penyusunan semula masyarakat di bawah DEB bertujuan menghapuskan pengenalan kaum mengikut fungsi ekonomi. Manakala DPN pula lebih fokus kepada pembentukan Masyarakat Perdagangan dan Perindustrian Bumiputera (MPPB) serta pembangunan masyarakat yang berdisiplin dan progresif.",
      },
      {
        question: "Apakah badan yang bertanggungjawab dalam aspek keselamatan dan ketenteraman awam dan telah ditubuhkan selepas peristiwa 13 Mei 1969?",
        options: ["Majlis Perundingan Negara (MAPEN)", "Majlis Gerakan Negara (MAGERAN)", "Permodalan Nasional Berhad (PNB)", "Lembaga Pemasaran Pertanian Persekutuan (FAMA)"],
        answer: 1,
        explanation: "MAGERAN (Majlis Gerakan Negara) ditubuhkan selepas peristiwa 13 Mei 1969 dan bertanggungjawab dalam aspek keselamatan dan ketenteraman awam.",
      },
      {
        question: "Rukun Negara telah digubal selepas peristiwa 13 Mei 1969. Apakah tujuan asas Rukun Negara ini?",
        options: ["Sebagai panduan ekonomi negara", "Untuk mengeratkan perpaduan kaum", "Menggalakkan pelaburan asing", "Meningkatkan taraf hidup penduduk bandar"],
        answer: 1,
        explanation: "Rukun Negara digubal untuk mengeratkan perpaduan kaum di Malaysia.",
      },
      {
        question: "Dasar Ekonomi Baru (DEB) telah digubal dengan dua strategi utama yang dikenali sebagai 'serampang dua mata'. Salah satunya adalah membubarkan pengenalan kaum mengikut fungsi ekonomi. Apakah strategi yang satu lagi?",
        options: ["Meningkatkan taraf hidup penduduk bandar secara eksklusif", "Membasmi kemiskinan tanpa mengira kaum", "Menggalakkan penghijrahan penduduk ke bandar", "Mewujudkan masyarakat perdagangan Bumiputera sahaja"],
        answer: 1,
        explanation: "Dua strategi serampang dua mata DEB ialah membasmi kemiskinan tanpa mengira kaum dan menyusun semula masyarakat supaya pengenalan kaum mengikut fungsi ekonomi dihapuskan.",
      },
      {
        question: "Apakah bentuk jurang sosioekonomi yang digambarkan oleh akronim 'BUMI-PANTAI-DESA-NEGERI' dalam konteks masalah sosioekonomi di Malaysia sebelum DEB?",
        options: ["Perbezaan jantina, umur, pendidikan, dan agama", "Perbezaan geografi, etnik, dan pendapatan", "Perbezaan budaya, bahasa, sosial, dan politik", "Perbezaan pekerjaan, kemahiran, teknologi, dan infrastruktur"],
        answer: 1,
        explanation: "Akronim BUMI-PANTAI-DESA-NEGERI merujuk kepada jurang antara Bumiputera dan bukan Bumiputera, pantai barat dan pantai timur, desa dan bandar, serta antara negeri.",
      },
      {
        question: "Apakah tujuan Rancangan Buku Hijau yang dilaksanakan di bawah Dasar Ekonomi Baru (DEB)?",
        options: ["Membangunkan sektor perindustrian berat", "Meningkatkan pengeluaran makanan negara", "Menggalakkan pelaburan asing", "Menyediakan kemudahan perumahan mewah"],
        answer: 1,
        explanation: "Rancangan Buku Hijau bertujuan meningkatkan pengeluaran makanan negara, termasuk pertanian dan ternakan.",
      },
      {
        question: "Apakah salah satu contoh sumbangan pembangunan wilayah di bawah DEB dan siapakah agensi yang terlibat?",
        options: ["Pembangunan industri kecil dan sederhana (IKS) oleh MARA", "Pembukaan tanah baharu oleh Lembaga Penyatuan dan Pemulihan Tanah Persekutuan (RISDA)", "Pembinaan Bandar Tun Razak dan Bandar Tun Hussein Onn oleh Perbadanan Pembangunan Bandar (UDA)", "Peningkatan hasil pertanian oleh Lembaga Kemajuan Ikan Malaysia (LKIM)"],
        answer: 2,
        explanation: "Perbadanan Pembangunan Bandar (UDA) bertanggungjawab dalam pembangunan bandar termasuk pembinaan Bandar Tun Razak dan Bandar Tun Hussein Onn.",
      },
      {
        question: "Dasar Pembangunan Negara (DPN) yang menggantikan DEB mempunyai beberapa objektif. Apakah salah satu objektif utama DPN yang membezakannya dengan DEB?",
        options: ["Menyusun semula masyarakat tanpa mengira kaum", "Membasmi kemiskinan tegar secara total", "Mencapai taraf negara maju dengan pembangunan ekonomi berterusan", "Menggalakkan penglibatan kerajaan sepenuhnya dalam ekonomi"],
        answer: 2,
        explanation: "Salah satu objektif utama DPN adalah untuk mencapai taraf negara maju dengan pembangunan ekonomi yang berterusan, berbanding DEB yang lebih fokus kepada pembasmian kemiskinan dan penyusunan semula masyarakat.",
      },
      {
        question: "Apakah peranan utama pihak swasta dalam strategi ekonomi yang digariskan di bawah Dasar Pembangunan Negara (DPN)?",
        options: ["Mengawal selia keseluruhan ekonomi negara", "Meningkatkan penglibatan dalam sektor perindustrian dan perkhidmatan", "Memastikan semua pekerja adalah Bumiputera", "Menyediakan perumahan kos rendah secara eksklusif"],
        answer: 1,
        explanation: "Strategi ekonomi DPN menekankan penglibatan pihak swasta secara aktif untuk merangsang pembangunan ekonomi negara.",
      },
      {
        question: "Dalam konteks Dasar Pembangunan Negara (DPN), apakah istilah 'Masyarakat Perdagangan dan Perindustrian Bumiputera (MPPB)' merujuk?",
        options: ["Forum perbincangan antara pemimpin masyarakat", "Usaha untuk melahirkan usahawan Bumiputera yang berdaya saing", "Program pertukaran budaya antara kaum", "Agensi kerajaan yang mengawal harga barang"],
        answer: 1,
        explanation: "Masyarakat Perdagangan dan Perindustrian Bumiputera (MPPB) adalah usaha DPN untuk melahirkan usahawan Bumiputera yang berdaya saing dalam sektor perdagangan dan perindustrian.",
      },
      {
        question: "Program seperti GIATMARA, yang diperkenalkan di bawah Dasar Pembangunan Negara (DPN), mempunyai tujuan utama untuk:",
        options: ["Menyediakan pinjaman kewangan kepada golongan miskin", "Melatih tenaga kerja mahir berpendapatan tinggi", "Menganjurkan aktiviti sukan dan rekreasi", "Membina infrastruktur awam di kawasan luar bandar"],
        answer: 1,
        explanation: "GIATMARA adalah salah satu program di bawah DPN yang bertujuan melahirkan tenaga kerja mahir berpendapatan tinggi melalui kursus kemahiran.",
      },
      {
        question: "Apakah matlamat utama penubuhan Majlis Perundingan Negara (MAPEN) selepas peristiwa 13 Mei 1969?",
        options: ["Menguatkuasakan undang-undang darurat.", "Merangka Dasar Ekonomi Baru (DEB).", "Menubuhkan unit keselamatan negara.", "Melaksanakan pilihan raya umum."],
        answer: 1,
        explanation: "MAPEN (Majlis Perundingan Negara) telah ditubuhkan dengan matlamat utama untuk merangka Dasar Ekonomi Baru (DEB) bagi menangani isu ketidakseimbangan ekonomi antara kaum.",
      },
      {
        question: "Tokoh ulama dan ahli ekonomi yang terlibat dalam penggubalan strategi DEB berkaitan dengan pemilikan modal Bumiputera ialah...",
        options: ["Tun Abdul Razak Hussein", "Raja Tun Mohar Raja Badiozaman", "Tun Ismail Mohamed Ali", "Tun Mahathir Mohamad"],
        answer: 2,
        explanation: "Tun Ismail Mohamed Ali, Gabenor Bank Negara yang pertama, terlibat dalam penggubalan strategi DEB khususnya berkaitan pemilikan modal Bumiputera melalui penubuhan Permodalan Nasional Berhad (PNB).",
      },
      {
        question: "Apakah ciri unik Dasar Pembangunan Negara (DPN) berbanding Dasar Ekonomi Baru (DEB) dalam konteks pembangunan sosial?",
        options: ["Fokus semata-mata kepada masyarakat Bumiputera.", "Penekanan kepada insentif pendidikan tanpa mengira kaum.", "Penglibatan pihak swasta dalam sektor perumahan kos rendah.", "Pembukaan tanah rancangan secara besar-besaran."],
        answer: 1,
        explanation: "DPN memberikan penekanan lebih kepada insentif pendidikan tanpa mengira kaum, berbanding DEB yang lebih memfokuskan kepada Bumiputera dalam konteks pemilikan ekuiti.",
      },
      {
        question: "Mengapakah program GIATMARA menjadi penting dalam pelaksanaan Dasar Pembangunan Negara (DPN)?",
        options: ["Untuk meningkatkan pengeluaran hasil pertanian negara.", "Untuk melatih tenaga kerja berpendapatan tinggi melalui kursus kemahiran.", "Untuk membasmi kemiskinan tegar di kawasan luar bandar.", "Untuk memperluaskan pembangunan wilayah baharu."],
        answer: 1,
        explanation: "Dalam pelaksanaan DPN, program seperti GIATMARA dan kursus kemahiran lain diperkenalkan untuk melahirkan tenaga kerja berpendapatan tinggi bagi memacu ekonomi negara ke arah taraf perindustrian.",
      },
    ],
    matching: {
      instruction: "Padankan agensi/program dengan peranannya.",
      pairs: [
        { left: "LKIM", right: "Memodenkan industri perikanan / nelayan" },
        { left: "LPN", right: "Menstabilkan harga padi & beras" },
        { left: "RISDA", right: "Penyelidikan & tanam semula getah" },
        { left: "FELDA", right: "Pembukaan tanah baru kelapa sawit/getah" },
        { left: "PNB / ASN", right: "Saham amanah Bumiputera" },
        { left: "Buku Hijau", right: "Tanaman makanan jangka pendek" },
      ],
    },
    essays: [
      {
        question: "Jelaskan strategi serampang dua mata DEB dan langkah pelaksanaannya.",
        modelAnswer:
          "Strategi pertama: membasmi kemiskinan tanpa mengira kaum melalui peningkatan taraf hidup luar bandar (koperasi, baja, kredit) dan bandar (rumah murah, kemudahan asas), Rancangan Buku Hijau, penubuhan agensi (LKIM, LPN, LPP, RISDA), FELDA, pembangunan wilayah (UDA), pemilikan modal saham (PNB/ASN), IKS dan pendidikan kemahiran. Strategi kedua: menyusun semula masyarakat supaya pengenalan kaum mengikut fungsi ekonomi dihapuskan, melahirkan masyarakat perdagangan dan perindustrian Bumiputera, dan meningkatkan ekuiti Bumiputera dalam ekonomi negara.",
      },
      {
        question: "Bincangkan objektif Dasar Pembangunan Negara (DPN).",
        modelAnswer:
          "DPN bertujuan mewujudkan masyarakat bersatu padu, mengekalkan pembangunan ekonomi yang berterusan, dan membolehkan Malaysia mencapai taraf negara maju menjelang Wawasan 2020. Strategi ekonomi menekankan penglibatan pihak swasta, penggunaan sains dan teknologi serta peningkatan saham Bumiputera. Strategi sosial pula memberi insentif pendidikan tanpa mengira kaum, melahirkan MPPB serta membentuk masyarakat berdisiplin dan progresif tanpa mengabaikan alam sekitar.",
      },
      {
        question: "Huraikan peranan FELDA dalam membasmi kemiskinan luar bandar.",
        modelAnswer:
          "FELDA (Lembaga Kemajuan Tanah Persekutuan) ditubuhkan 1956 dan diperluas semasa DEB. Membuka tanah baharu untuk peneroka miskin dengan memberi 10 ekar tanah getah/sawit, rumah dan kemudahan asas. Menyediakan input pertanian, latihan dan pemasaran. Membentuk perkampungan dengan sekolah, klinik dan masjid. Hasilnya, ribuan keluarga miskin meningkat taraf hidup, menjadi pemilik tanah dan terlibat dalam ekonomi moden menerusi syarikat FELDA Global Ventures.",
      },
      {
        question: "Bincangkan latar belakang dan sebab penggubalan DEB.",
        modelAnswer:
          "Selepas peristiwa 13 Mei 1969, MAGERAN ditubuhkan dan MAPEN merangka strategi pembangunan baharu. Jurang ekonomi antara kaum sangat ketara — Bumiputera hanya memiliki 2.4% ekuiti syarikat berbanding bukan Bumiputera 34.3% dan asing 63.3%. Kemiskinan luar bandar mencecah 49%. Pengenalan kaum mengikut fungsi ekonomi menjadi punca ketegangan. DEB digubal 1971 untuk membasmi kemiskinan tanpa mengira kaum dan menyusun semula masyarakat dalam tempoh 20 tahun.",
      },
      {
        question: "Jelaskan pencapaian DEB selepas 20 tahun pelaksanaan.",
        modelAnswer:
          "Kadar kemiskinan menurun daripada 49% (1970) kepada 17% (1990). Ekuiti Bumiputera meningkat daripada 2.4% kepada 19.3%. Bilangan profesional Bumiputera meningkat dengan ketara dalam bidang perubatan, kejuruteraan dan undang-undang. MPPB mula muncul menerusi PNB, ASN, ASB dan agensi seperti MARA. Pendidikan tinggi diperluaskan dengan UKM, USM dan UTM. Walaupun sasaran 30% ekuiti tidak tercapai, jurang ekonomi antara kaum mengecil dan kelas menengah Bumiputera terbentuk.",
      },
      {
        question: "Huraikan strategi DPN yang membezakannya daripada DEB.",
        modelAnswer:
          "DPN (1991-2000) menggantikan DEB dengan menumpukan pembangunan seimbang. Tidak lagi menetapkan sasaran ekuiti 30% Bumiputera tetapi memberi tempoh fleksibel. Lebih menekankan pembangunan modal insan, sains dan teknologi. Memberi peranan lebih besar kepada sektor swasta. Menumpukan kepada MPPB yang berdaya saing dan berdikari. Strategi sosial menekankan kualiti hidup, alam sekitar dan nilai murni. Matlamat akhir menjayakan Wawasan 2020 menjadi negara maju.",
      },
      {
        question: "Bincangkan peranan PNB dan ASN dalam meningkatkan ekuiti Bumiputera.",
        modelAnswer:
          "PNB (Permodalan Nasional Berhad) ditubuhkan 1978 untuk memegang saham bagi pihak Bumiputera. Skim ASN (Amanah Saham Nasional) 1981 dan ASB (Amanah Saham Bumiputera) 1990 membolehkan Bumiputera melabur dengan modal kecil dan dividen menarik. PNB memiliki saham dalam syarikat besar seperti Sime Darby, Maybank dan MISC. Hasilnya, jutaan Bumiputera menjadi pelabur dan ekuiti Bumiputera meningkat secara berkelompok tanpa bergantung kepada individu sahaja.",
      },
      {
        question: "Jelaskan sumbangan agensi pembangunan luar bandar dalam DEB.",
        modelAnswer:
          "RISDA membantu pekebun kecil getah dengan tanam semula dan input pertanian. LPN (kini BERNAS) menstabilkan harga padi dan menjamin pendapatan petani. LKIM membantu nelayan dengan bot, peralatan dan pemasaran. LPP menggalakkan koperasi pertanian. KEDA, KESEDAR dan KETENGAH membangunkan wilayah luar bandar di Kedah, Kelantan dan Terengganu. Bersama FELDA, agensi-agensi ini menurunkan kadar kemiskinan luar bandar dengan ketara.",
      },
      {
        question: "Huraikan kepentingan Wawasan 2020 sebagai matlamat pembangunan negara.",
        modelAnswer:
          "Wawasan 2020 dilancarkan Tun Mahathir 1991 menyasarkan Malaysia menjadi negara maju menjelang 2020. Sembilan cabaran utama termasuk membentuk bangsa Malaysia bersatu, masyarakat berakhlak dan beretika, masyarakat demokratik matang, masyarakat penyayang, masyarakat saintifik dan progresif, masyarakat berdaya saing, masyarakat sepenuhnya moral dan beretika, masyarakat liberal dan toleran, serta masyarakat makmur. Wawasan ini menjadi panduan penggubalan DPN, RMK dan Koridor Pembangunan.",
      },
      {
        question: "Bincangkan cabaran pelaksanaan DEB dan DPN.",
        modelAnswer:
          "Sasaran 30% ekuiti Bumiputera DEB tidak tercapai sepenuhnya pada 1990. Wujud kebergantungan kepada subsidi dan kuota yang kadangkala mengurangkan daya saing. Sektor swasta Bumiputera kurang mantap berbanding bukan Bumiputera. Krisis ekonomi 1985 dan 1997-98 mengganggu pelaksanaan. Persepsi diskriminasi oleh kaum lain menimbulkan ketegangan. Penyalahgunaan oleh sebilangan kecil mengaburkan matlamat asal. Walau bagaimanapun, kestabilan sosioekonomi negara terpelihara.",
      },
    ],
  },

  {
    id: "dasar-luar-malaysia",
    form: 5,
    title: "Dasar Luar Malaysia",
    tagline: "Bab 9 — Hubungan luar, PBB & Komanwel",
    emoji: "🌐",
    colorVar: "topic-dasarluar",
    intro:
      "Dasar luar Malaysia digubal bagi mempertahankan kedaulatan, melindungi kepentingan nasional dan memupuk hubungan baik dengan negara luar. Ia berubah mengikut zaman pemerintahan dan persekitaran antarabangsa.",
    notes: [
      {
        heading: "Kronologi Hubungan Luar",
        body: "(1) Sebelum Melaka — kerajaan Pan-pan, Langkasuka, Chih-tu menghantar utusan ke China. (2) Kesultanan Melayu Melaka — hubungan diplomatik (China, Ryukyu, Siam) & perdagangan (Gujerat, Mesir, Parsi). (3) Zaman British — hal ehwal luar dikawal Pejabat Tanah Jajahan London. (4) Selepas merdeka — Malaysia gubal dasar luar sendiri.",
      },
      {
        heading: "Era Tunku & Tun Razak",
        body: "Tunku Abdul Rahman (1957-1970): dasar luar pro-Barat dan anti-komunis. Tun Abdul Razak (1970-1976): dasar luar berkecuali, tidak memihak, menjalin hubungan dengan semua negara termasuk negara komunis (China, 1974).",
      },
      {
        heading: "Faktor Penggubalan Dasar Luar",
        body: "Empat faktor utama: (1) Ikatan sejarah dengan negara serantau dan ikatan keagamaan dengan negara Islam. (2) Keperluan nasional — kedaulatan, kebajikan rakyat, dasar bebas berkecuali. (3) Kepimpinan — kebijaksanaan setiap PM. (4) Persekitaran luar — perubahan politik antarabangsa seperti Perang Dingin (1947-1991).",
      },
      {
        heading: "Wisma Putra",
        body: "1956: Kementerian Hal Ehwal Luar ditubuhkan. 1996: dinamakan Kementerian Luar Negeri. 2001: berpindah ke Wisma Putra, Putrajaya. Berperanan menggubal dasar luar dan menjaga kepentingan nasional di pentas antarabangsa.",
      },
      {
        heading: "Malaysia dalam PBB",
        body: "Malaysia menyertai PBB pada 17 September 1957. Pendirian: 'hidup bersama secara aman'. Mendukung Piagam PBB, tidak campur tangan urusan negara lain, terlibat dalam agensi PBB (UNESCO menerima George Town & Lembah Lenggong sebagai Warisan Dunia, Taman Kinabalu sebagai Tapak Warisan Semula Jadi). Anggota tidak tetap Majlis Keselamatan: 1965, 1989-1990, 1999-2000, 2015-2016.",
      },
      {
        heading: "Misi Pengaman & Tokoh PBB",
        body: "Pasukan pengaman Malaysia dihantar ke Congo, Namibia, Bosnia & Herzegovina, Kemboja, Timor Leste, Ethiopia, Lubnan. Tokoh: Tan Sri Razali Ismail (Pengerusi Perhimpunan Agung 1996, Wakil Khas ke Myanmar), Datuk Maimunah Mohd Sharif (UN-Habitat), Tan Sri Jemilah Mahmood (WHO), Dr Jomo Kwame Sundaram, Tan Sri Aboo Samah Aboo Bakar.",
      },
      {
        heading: "Malaysia dalam Komanwel",
        body: "Malaysia memperoleh kerjasama ekonomi, pembangunan sosial dan terlibat dalam pengurusan isu antarabangsa. Sumbangan: Rancangan Colombo (sertai 1951 — bantuan pertanian, pendidikan), kerjasama pertahanan, kerjasama ekonomi (perdagangan & pelaburan), penentangan dasar apartheid Afrika Selatan, tuan rumah CHOGM 1989.",
      },
    ],
    timeline: [
      { year: "1957", title: "Sertai PBB & Komanwel", description: "Malaysia menyertai PBB pada 17 September." },
      { year: "1956", title: "Kementerian Hal Ehwal Luar", description: "Persediaan menubuhkan kementerian luar." },
      { year: "1960", title: "Misi Pengaman Congo", description: "Penghantaran pasukan pengaman pertama." },
      { year: "1974", title: "Hubungan dengan China", description: "Tun Razak lawati China — dasar berkecuali." },
      { year: "1989", title: "CHOGM Kuala Lumpur", description: "Malaysia jadi tuan rumah Sidang Komanwel." },
      { year: "1996", title: "Razali Ismail", description: "Pengerusi Perhimpunan Agung PBB." },
      { year: "2001", title: "Wisma Putra Putrajaya", description: "Operasi rasmi di Presint 2." },
      { year: "2015-2016", title: "Majlis Keselamatan", description: "Malaysia anggota tidak tetap penggal keempat." },
    ],
    flashcards: [
      { term: "Wisma Putra", definition: "Ibu pejabat Kementerian Luar Negeri di Putrajaya." },
      { term: "Pro-Barat", definition: "Dasar luar era Tunku — anti-komunis, dekat dengan Barat." },
      { term: "Berkecuali", definition: "Dasar luar era Tun Razak — tidak memihak mana-mana blok." },
      { term: "Perang Dingin", definition: "1947-1991, persaingan ideologi AS vs Soviet Union." },
      { term: "Rancangan Colombo", definition: "Bantuan pembangunan Komanwel; Malaysia sertai 1951." },
      { term: "Razali Ismail", definition: "Pengerusi Perhimpunan Agung PBB 1996; Wakil Khas Myanmar." },
      { term: "Maimunah Mohd Sharif", definition: "Pengarah Eksekutif UN-Habitat." },
      { term: "Tunku Abdul Rahman", definition: "PM pertama; pengasas dasar luar pro-Barat." },
      { term: "Tun Razak", definition: "PM kedua; pengasas dasar luar berkecuali." },
      { term: "Hussein Onn", definition: "PM ketiga; meneruskan dasar berkecuali dan kerjasama serantau." },
      { term: "Mahathir Mohamad", definition: "PM keempat; dasar Pandang ke Timur dan diplomasi Selatan-Selatan." },
      { term: "Pandang ke Timur", definition: "Dasar 1982 mencontohi etika kerja Jepun & Korea Selatan." },
      { term: "Najib Razak", definition: "PM keenam; mempelopori Gerakan Bersederhana Global." },
      { term: "GMM", definition: "Global Movement of Moderates — gerakan kesederhanaan." },
      { term: "ASEAN", definition: "Tunjang utama dasar luar Malaysia di rantau Asia Tenggara." },
      { term: "OIC", definition: "Pertubuhan Kerjasama Islam — saluran dasar luar Malaysia." },
      { term: "NAM", definition: "Asas dasar luar berkecuali Malaysia." },
      { term: "Komanwel", definition: "Saluran dasar luar dengan negara bekas British." },
      { term: "Diplomasi Ekonomi", definition: "Pendekatan menjalin hubungan luar melalui perdagangan." },
      { term: "Hubungan China-Malaysia", definition: "Dimulakan Tun Razak pada 1974." },
    ],
    mcq: [
      {
        question: "Dasar luar Malaysia era Tunku Abdul Rahman berbentuk...",
        options: ["Berkecuali", "Pro-Barat & anti-komunis", "Pro-komunis", "Pro-Soviet"],
        answer: 1,
      },
      {
        question: "Empat faktor penggubalan dasar luar termasuk semua KECUALI...",
        options: ["Ikatan sejarah", "Keperluan nasional", "Saiz tentera", "Kepimpinan"],
        answer: 2,
      },
      {
        question: "Malaysia menyertai PBB pada...",
        options: ["31 Ogos 1957", "16 September 1963", "17 September 1957", "8 Ogos 1967"],
        answer: 2,
      },
      {
        question: "Tokoh Malaysia yang menjadi Pengerusi Perhimpunan Agung PBB 1996 ialah...",
        options: ["Tan Sri Jemilah", "Tan Sri Razali Ismail", "Datuk Maimunah", "Dr Jomo"],
        answer: 1,
      },
      {
        question: "Malaysia menyertai Rancangan Colombo pada tahun...",
        options: ["1949", "1951", "1957", "1963"],
        answer: 1,
      },
      {
        question: "CHOGM 1989 diadakan di...",
        options: ["London", "Singapura", "Kuala Lumpur", "Putrajaya"],
        answer: 2,
      },
      {
        question: "Perang Dingin berlangsung pada tempoh...",
        options: ["1939-1945", "1947-1991", "1950-1953", "1960-1975"],
        answer: 1,
      },
    
      {
        question: "Sebelum kemunculan Kesultanan Melayu Melaka, kerajaan awal yang menjalin hubungan luar dengan menghantar utusan ke China ialah...",
        options: ["Kerajaan Champa", "Kerajaan Funan", "Kerajaan Srivijaya", "Kerajaan Pan-pan"],
        answer: 3,
        explanation: "Teks menyatakan 'Sebelum Melaka — kerajaan Pan-pan, Langkasuka, Chih-tu menghantar utusan ke China'.",
      },
      {
        question: "Pada era pemerintahan British, hal ehwal luar negeri Tanah Melayu dikawal sepenuhnya oleh...",
        options: ["Wisma Putra", "Pejabat Tanah Jajahan London", "Kementerian Luar Negeri", "Resident General British"],
        answer: 1,
        explanation: "Teks menyatakan 'Zaman British — hal ehwal luar dikawal Pejabat Tanah Jajahan London'.",
      },
      {
        question: "Perubahan signifikan dalam dasar luar Malaysia yang menjalin hubungan dengan negara komunis seperti China pada tahun 1974 berlaku di bawah kepimpinan...",
        options: ["Tun Dr. Mahathir Mohamad", "Tun Abdullah Ahmad Badawi", "Tun Abdul Razak Hussein", "Tunku Abdul Rahman Putra Al-Haj"],
        answer: 2,
        explanation: "Teks menyatakan 'Tun Abdul Razak (1970-1976): dasar luar berkecuali, tidak memihak, menjalin hubungan dengan semua negara termasuk negara komunis (China, 1974)'.",
      },
      {
        question: "Antara faktor utama yang mempengaruhi penggubalan dasar luar Malaysia ialah ikatan sejarah dengan negara serantau dan ikatan keagamaan dengan negara Islam. Ini termasuk dalam kategori...",
        options: ["Keperluan nasional", "Kepimpinan", "Persekitaran luar", "Dasar berteraskan sejarah dan agama"],
        answer: 3,
        explanation: "Ikatan sejarah dengan negara serantau dan ikatan keagamaan dengan negara Islam adalah salah satu faktor utama yang digariskan.",
      },
      {
        question: "Kementerian Hal Ehwal Luar ditubuhkan pada tahun 1956. Kementerian ini dinamakan semula sebagai Kementerian Luar Negeri pada tahun...",
        options: ["1970", "1989", "1996", "2001"],
        answer: 2,
        explanation: "Teks menyatakan '1956: Kementerian Hal Ehwal Luar ditubuhkan. 1996: dinamakan Kementerian Luar Negeri'.",
      },
      {
        question: "Malaysia mengamalkan pendirian 'hidup bersama secara aman' dalam Pertubuhan Bangsa-Bangsa Bersatu (PBB). Ini mencerminkan prinsip...",
        options: ["Campur tangan dalam hal ehwal negara lain", "Penjajahan semula", "Tidak campur tangan urusan negara lain", "Konfrontasi diplomatik"],
        answer: 2,
        explanation: "Teks menyatakan 'Pendirian: 'hidup bersama secara aman'. Mendukung Piagam PBB, tidak campur tangan urusan negara lain'.",
      },
      {
        question: "Antara berikut, yang manakah bukan merupakan tapak warisan yang diiktiraf oleh UNESCO di bawah Agensi PBB, hasil penyertaan Malaysia dalam PBB?",
        options: ["George Town", "Lembah Bujang", "Lembah Lenggong", "Taman Kinabalu"],
        answer: 1,
        explanation: "Teks menyebut 'UNESCO menerima George Town & Lembah Lenggong sebagai Warisan Dunia, Taman Kinabalu sebagai Tapak Warisan Semula Jadi'. Lembah Bujang tidak disebut.",
      },
      {
        question: "Dalam konteks Malaysia di PBB, Tan Sri Jemilah Mahmood diberi pengiktirafan di peringkat antarabangsa melalui sumbangannya dalam...",
        options: ["UN-Habitat", "WHO", "Pengerusi Perhimpunan Agung PBB", "Wakil Khas PBB ke Myanmar"],
        answer: 1,
        explanation: "Teks menyebut 'Tokoh: ... Tan Sri Jemilah Mahmood (WHO)'.",
      },
      {
        question: "Sumbangan Malaysia kepada Komanwel termasuk penentangan terhadap dasar apartheid di...",
        options: ["Palestin", "Afrika Selatan", "Ireland Utara", "Syria"],
        answer: 1,
        explanation: "Teks menyatakan 'Sumbangan: ... penentangan dasar apartheid Afrika Selatan'.",
      },
      {
        question: "Negara Ryukyu menjalinkan hubungan diplomatik dengan Kesultanan Melayu Melaka pada era kemuncaknya, menunjukkan Melaka merupakan pusat...",
        options: ["Penyebaran agama", "Pemerintahan mutlak", "Perdagangan antarabangsa", "Pembangunan infrastruktur"],
        answer: 2,
        explanation: "Teks menyatakan 'Kesultanan Melayu Melaka — hubungan diplomatik (China, Ryukyu, Siam) & perdagangan (Gujerat, Mesir, Parsi)', menunjukkan Melaka sebagai pusat perdagangan antarabangsa di mana hubungan diplomatik erat dengan negara-negara lain.",
      },
      {
        question: "Apakah tujuan utama penggubalan Dasar Luar Malaysia?",
        options: ["Mengukuhkan pengaruh ekonomi serantau.", "Mempertahankan kedaulatan negara dan melindungi kepentingan nasional.", "Menyebarkan ideologi politik ke negara jiran.", "Mengekalkan kestabilan politik dalaman sahaja."],
        answer: 1,
        explanation: "Tujuan utama penggubalan Dasar Luar Malaysia adalah untuk mempertahankan kedaulatan, melindungi kepentingan nasional, dan memupuk hubungan baik dengan negara luar.",
      },
      {
        question: "Sebelum kemunculan Kesultanan Melayu Melaka, kerajaan awal yang menjalin hubungan luar dengan menghantar utusan ke China ialah...",
        options: ["Srivijaya", "Gangga Negara", "Pan-pan", "Kedah Tua"],
        answer: 2,
        explanation: "Sebelum Melaka, kerajaan Pan-pan, Langkasuka, dan Chih-tu telah menghantar utusan ke China.",
      },
      {
        question: "Hubungan diplomatik dan perdagangan Kesultanan Melayu Melaka dengan negara luar termasuk semua yang berikut KECUALI...",
        options: ["China", "Jepun", "Gujerat", "Mesir"],
        answer: 1,
        explanation: "Kesultanan Melayu Melaka menjalin hubungan diplomatik dengan China, Ryukyu, Siam dan perdagangan dengan Gujerat, Mesir, Parsi. Tidak disebut Jepun.",
      },
      {
        question: "Apakah perubahan signifikan dalam dasar luar Malaysia yang berlaku di bawah kepimpinan Tun Abdul Razak pada tahun 1970-an?",
        options: ["Mengukuhkan dasar pro-Barat dan anti-komunis.", "Mengamalkan dasar berkecuali dan menjalin hubungan dengan negara komunis.", "Menarik diri daripada Pertubuhan Bangsa-Bangsa Bersatu.", "Menumpukan sepenuhnya kepada pembangunan ekonomi dalaman."],
        answer: 1,
        explanation: "Tun Abdul Razak (1970-1976) mengamalkan dasar luar berkecuali, tidak memihak, dan menjalin hubungan dengan semua negara termasuk negara komunis (China, 1974).",
      },
      {
        question: "Faktor 'Persekitaran luar' dalam penggubalan dasar luar Malaysia merujuk kepada...",
        options: ["Ikatan sejarah dan keagamaan.", "Keperluan untuk mempertahankan kedaulatan negara.", "Perubahan politik antarabangsa seperti Perang Dingin.", "Kebijaksanaan pemimpin negara."],
        answer: 2,
        explanation: "Persekitaran luar merujuk kepada perubahan politik antarabangsa seperti Perang Dingin (1947-1991).",
      },
      {
        question: "Kementerian Hal Ehwal Luar yang ditubuhkan pada tahun 1956 kemudiannya dinamakan semula sebagai Kementerian Luar Negeri pada tahun berapakah?",
        options: ["1986", "1996", "2001", "2006"],
        answer: 1,
        explanation: "Pada tahun 1996, Kementerian Hal Ehwal Luar dinamakan sebagai Kementerian Luar Negeri.",
      },
      {
        question: "Pada tahun berapakah Malaysia menyertai Pertubuhan Bangsa-Bangsa Bersatu (PBB)?",
        options: ["1957", "1963", "1965", "1970"],
        answer: 0,
        explanation: "Malaysia menyertai PBB pada 17 September 1957.",
      },
      {
        question: "UNESCO mengiktiraf George Town dan Lembah Lenggong sebagai Warisan Dunia, dan Taman Kinabalu sebagai Tapak Warisan Semula Jadi. Pengiktirafan ini adalah hasil penglibatan Malaysia dalam agensi PBB yang bernaung di bawah...",
        options: ["World Health Organization (WHO)", "United Nations Children's Fund (UNICEF)", "United Nations Educational, Scientific and Cultural Organization (UNESCO)", "International Monetary Fund (IMF)"],
        answer: 2,
        explanation: "UNESCO (United Nations Educational, Scientific and Cultural Organization) bertanggungjawab dalam bidang pendidikan, sains, dan kebudayaan, termasuk pengiktirafan tapak warisan.",
      },
      {
        question: "Antara negara berikut, yang manakah telah menerima pasukan pengaman dari Malaysia di bawah misi Pertubuhan Bangsa-Bangsa Bersatu?",
        options: ["Jepun", "Korea Utara", "Congo", "Argentina"],
        answer: 2,
        explanation: "Pasukan pengaman Malaysia dihantar ke Congo, Namibia, Bosnia & Herzegovina, Kemboja, Timor Leste, Ethiopia, Lubnan.",
      },
      {
        question: "Apakah sumbangan utama Malaysia dalam Komanwel yang berkaitan dengan penentangan dasar apartheid?",
        options: ["Menyediakan bantuan ketenteraan kepada negara yang menentang apartheid.", "Menganjurkan persidangan antarabangsa untuk menyokong apartheid.", "Menentang dasar apartheid Afrika Selatan dan menyumbang kepada usahanya untuk dihapuskan.", "Mengadakan hubungan diplomatik dengan rejim apartheid."],
        answer: 2,
        explanation: "Sumbangan Malaysia dalam Komanwel termasuk penentangan dasar apartheid Afrika Selatan.",
      },
      {
        question: "Apakah peranan utama Wisma Putra dalam konteks dasar luar Malaysia?",
        options: ["Menyediakan latihan ketenteraan untuk pasukan pengaman.", "Bertanggungjawab dalam penggubalan dasar luar dan menjaga kepentingan nasional di pentas antarabangsa.", "Menguruskan hal ehwal imigresen dan pelancongan.", "Menyelaraskan hubungan ekonomi dengan negara serantau melalui perdagangan."],
        answer: 1,
        explanation: "Wisma Putra (Kementerian Luar Negeri) berperanan menggubal dasar luar dan menjaga kepentingan nasional di pentas antarabangsa, seperti yang dinyatakan dalam konteks.",
      },
      {
        question: "Bagaimanakah hubungan luar Kesultanan Melayu Melaka berbeza dengan kerajaan awal seperti Pan-pan, Langkasuka, dan Chih-tu?",
        options: ["Kerajaan awal lebih tertumpu kepada perdagangan, manakala Melaka hanya menjalin hubungan diplomatik.", "Melaka menjalin hubungan diplomatik dan perdagangan yang luas, manakala kerajaan awal lebih kepada menghantar utusan ke China.", "Kedua-dua Melaka dan kerajaan awal hanya berinteraksi dengan negara-negara di Asia Tenggara.", "Hubungan luar Melaka dikawal oleh kuasa asing, berbeza dengan kerajaan awal yang bebas."],
        answer: 1,
        explanation: "Kesultanan Melayu Melaka mempunyai hubungan diplomatik (China, Ryukyu, Siam) dan perdagangan (Gujerat, Mesir, Parsi), manakala kerajaan awal seperti Pan-pan, Langkasuka, Chih-tu lebih cenderung menghantar utusan ke China.",
      },
      {
        question: "Apakah persamaan utama antara Rancangan Colombo dan penentangan dasar apartheid Afrika Selatan dalam konteks sumbangan Malaysia kepada Komanwel?",
        options: ["Kedua-duanya adalah inisiatif ketenteraan bersama untuk menjaga keamanan serantau.", "Kedua-duanya menunjukkan komitmen Malaysia dalam kerjasama ekonomi dan perdagangan.", "Kedua-duanya melibatkan kerjasama dalam bidang pertanian dan pendidikan.", "Kedua-duanya mencerminkan penglibatan Malaysia dalam isu pembangunan sosial dan kemanusiaan."],
        answer: 3,
        explanation: "Rancangan Colombo melibatkan bantuan pertanian dan pendidikan, manakala penentangan dasar apartheid adalah isu kemanusiaan dan sosial. Kedua-duanya mencerminkan penglibatan Malaysia dalam isu pembangunan sosial dan kemanusiaan melalui Komanwel.",
      },
    ],
    matching: {
      instruction: "Padankan tokoh Malaysia dengan peranannya di PBB.",
      pairs: [
        { left: "Tan Sri Razali Ismail", right: "Pengerusi Perhimpunan Agung PBB 1996" },
        { left: "Datuk Maimunah Mohd Sharif", right: "Pengarah Eksekutif UN-Habitat" },
        { left: "Tan Sri Jemilah Mahmood", right: "Pegawai kanan WHO" },
        { left: "Dr Jomo Kwame Sundaram", right: "Penolong Setiausaha Agung Hal Ehwal Ekonomi" },
        { left: "Tan Sri Aboo Samah", right: "Komander Pasukan Pengaman Bosnia" },
      ],
    },
    essays: [
      {
        question: "Huraikan empat faktor penggubalan dasar luar Malaysia.",
        modelAnswer:
          "Pertama, ikatan sejarah dan budaya dengan negara serantau (Indonesia, Singapura, Brunei) serta ikatan keagamaan dengan negara Islam (Arab Saudi, Mesir). Kedua, keperluan nasional — keutamaan kepada kedaulatan negara, kebajikan rakyat, dan dasar bebas berkecuali yang menguntungkan. Ketiga, kepimpinan — kebijaksanaan PM seperti perubahan 1990-an ke arah negara membangun di Afrika dan Pasifik Selatan. Keempat, persekitaran luar — perubahan politik antarabangsa seperti era Perang Dingin yang menukar dasar pro-Barat kepada berkecuali.",
      },
      {
        question: "Jelaskan sumbangan Malaysia dalam PBB.",
        modelAnswer:
          "Malaysia mendukung Piagam PBB dan prinsip tidak campur tangan. Aktif sebagai anggota tidak tetap Majlis Keselamatan (1965, 1989-90, 1999-2000, 2015-16). Menghantar pasukan pengaman ke Congo, Bosnia, Lubnan, Kemboja dan Timor Leste. Menyumbang tokoh terkemuka seperti Tan Sri Razali Ismail (Pengerusi Perhimpunan Agung 1996), Datuk Maimunah (UN-Habitat) dan Tan Sri Jemilah (WHO). Membenarkan rakyat berkhidmat dalam agensi PBB seperti UNESCO yang mengiktiraf George Town, Lembah Lenggong dan Taman Kinabalu sebagai Warisan Dunia.",
      },
      {
        question: "Bincangkan peranan Wisma Putra dalam pelaksanaan dasar luar Malaysia.",
        modelAnswer:
          "Wisma Putra ialah Kementerian Luar Negeri yang berperanan menyelaras dan melaksanakan dasar luar Malaysia. Ia menguruskan kedutaan dan pesuruhjayaan tinggi Malaysia di seluruh dunia. Bertindak sebagai jurucakap rasmi negara dalam isu antarabangsa. Menjalin hubungan diplomatik baru dan memelihara hubungan sedia ada. Menyediakan khidmat konsular kepada rakyat Malaysia di luar negara. Menjadi penghubung dengan pertubuhan antarabangsa seperti PBB, ASEAN, OIC dan Komanwel.",
      },
      {
        question: "Huraikan ciri-ciri dasar luar Malaysia era Tunku Abdul Rahman.",
        modelAnswer:
          "Era Tunku (1957-1970) berdasarkan dasar pro-Barat dan anti-komunis kerana ancaman Parti Komunis Malaya dan konfrontasi Indonesia. Malaysia menyertai Komanwel, SEATO secara tidak rasmi dan menerima bantuan ketenteraan British (AMDA). Menjalin hubungan rapat dengan AS, Britain, Australia dan New Zealand. Tidak mengiktiraf negara komunis seperti China dan Korea Utara. Menyertai PBB pada 1957 dan menjadi pengasas ASEAN 1967. Dasar ini menjamin keselamatan negara baru merdeka.",
      },
      {
        question: "Jelaskan perubahan dasar luar Malaysia era Tun Razak.",
        modelAnswer:
          "Tun Razak (1970-1976) memperkenalkan dasar berkecuali — tidak memihak mana-mana blok kuasa besar. Mencadangkan ZOPFAN 1971 supaya Asia Tenggara bebas campur tangan kuasa luar. Mengiktiraf Republik Rakyat China pada 1974, menjadi negara ASEAN pertama berbuat demikian. Menyertai NAM secara aktif dan memperkukuh ASEAN. Menjalin hubungan dengan negara komunis lain seperti Vietnam Utara dan Korea Utara. Perubahan ini mencerminkan realiti baru selepas penarikan British dari Asia.",
      },
      {
        question: "Bincangkan dasar luar Malaysia era Tun Mahathir Mohamad.",
        modelAnswer:
          "Mahathir (1981-2003, 2018-2020) memperkenalkan Dasar Pandang ke Timur 1982 mencontohi Jepun dan Korea Selatan. Mengukuhkan kerjasama Selatan-Selatan dan kritikal terhadap Barat. Mempelopori Forum G15 dan Sidang OIC ke-10 di Putrajaya 2003. Menentang IMF semasa krisis 1997-98 dengan kawalan modal. Aktif dalam isu Bosnia, Palestin dan Apartheid. Menjadi suara negara membangun di pentas dunia. Mempopularkan konsep Asian values dalam diplomasi.",
      },
      {
        question: "Huraikan kepentingan Dasar Pandang ke Timur kepada Malaysia.",
        modelAnswer:
          "Dasar 1982 ini bertujuan mencontohi etika kerja, disiplin dan pengurusan Jepun serta Korea Selatan. Pelajar Malaysia dihantar ke Jepun untuk pengajian teknikal dan kejuruteraan. Pegawai kerajaan dihantar untuk latihan pengurusan. Syarikat Jepun digalak melabur di Malaysia (Proton bekerjasama dengan Mitsubishi). Konsep In-House Training, QCC dan kaizen diperkenalkan. Hasilnya, modal insan Malaysia meningkat dan industri pembuatan berkembang pesat dalam dekad 1980-90an.",
      },
      {
        question: "Jelaskan sumbangan Malaysia dalam Pertubuhan Persidangan Islam (OIC).",
        modelAnswer:
          "Tunku Abdul Rahman menjadi Setiausaha Agung pertama OIC pada 1971. Malaysia menjadi tuan rumah Sidang Kemuncak ke-10 di Putrajaya 2003. Mahathir mempelopori penubuhan IINA dan ISESCO. Aktif dalam isu Palestin, Bosnia dan Rohingya. Menyumbang kepada Tabung Al-Quds. Menjadi hab kewangan Islam global menerusi INCEIF dan IFSB. Mempelopori dialog peradaban antara Islam dan Barat menerusi Gerakan Bersederhana Global.",
      },
      {
        question: "Bincangkan kepentingan keanggotaan Malaysia dalam ASEAN kepada pembangunan negara.",
        modelAnswer:
          "Keanggotaan ASEAN menjamin keamanan serantau yang membolehkan Malaysia menumpukan pembangunan ekonomi. AFTA membuka pasaran serantau seluas lebih 600 juta penduduk. Pelaburan langsung asing meningkat dengan kestabilan rantau. Kerjasama dalam pendidikan menerusi SEAMEO dan AUN memperkukuh modal insan. Sukan SEA menggalakkan diplomasi sukan. Kerjasama anti-jenayah rentas sempadan melalui ASEANAPOL melindungi keselamatan rakyat. Pengaruh Malaysia di pentas dunia juga meningkat menerusi suara kolektif ASEAN.",
      },
      {
        question: "Huraikan peranan Malaysia dalam Komanwel.",
        modelAnswer:
          "Malaysia menyertai Komanwel sebaik merdeka pada 1957. Manfaat Rancangan Colombo dalam latihan teknikal dan biasiswa. Menjadi tuan rumah CHOGM 1989 yang menghasilkan Deklarasi Langkawi tentang alam sekitar. Tuan rumah Sukan Komanwel ke-16 di KL 1998 — sukan terbesar pernah dianjurkan negara membangun ketika itu. Aktif menentang apartheid Afrika Selatan dengan menyertai sekatan Komanwel. Menyumbang kepada Commonwealth Fund for Technical Cooperation (CFTC).",
      },
    ],
  },

  {
    id: "kecemerlangan-malaysia",
    form: 5,
    title: "Kecemerlangan Malaysia di Persada Dunia",
    tagline: "Bab 10 — Isu global, ekonomi antarabangsa & kelestarian",
    emoji: "🌏",
    colorVar: "topic-persada",
    intro:
      "Malaysia disegani di pentas dunia menerusi pelibatan dalam isu global kontemporari, hubungan ekonomi antarabangsa, isu kemanusiaan & keamanan, serta usaha mengekalkan kelestarian global.",
    notes: [
      {
        heading: "Isu Global Kontemporari",
        body: "Malaysia menangani lima isu utama: (1) penyalahgunaan dadah — perang terhadap dadah, kerjasama dengan IDEC dan INTERPOL; (2) pertindihan sempadan — Pulau Batu Putih, Sipadan & Ligitan, Spratly; (3) kempen anti-minyak sawit; (4) pemerdagangan orang; (5) penyakit berjangkit seperti HIV/AIDS.",
      },
      {
        heading: "Pertikaian Sempadan",
        body: "Pulau Batu Puteh (Pedra Branca) — 2008 ICJ memutuskan milik Singapura, Batuan Tengah milik Malaysia. Pulau Sipadan & Ligitan — 2002 ICJ memutuskan milik Malaysia (vs Indonesia). Kepulauan Spratly — masih belum selesai, melibatkan China, Vietnam, Brunei, Filipina; tuntutan Malaysia 1979 (Akta Zon Ekonomi Eksklusif 1984).",
      },
      {
        heading: "Hubungan Ekonomi Antarabangsa",
        body: "(1) Meluaskan pasaran ekonomi melalui AFTA. (2) Mengurangkan dominasi negara maju. (3) Kerjasama pembangunan segi tiga: IMT-GT (Indonesia-Malaysia-Thailand), SIJORI-GT (Singapura-Johor-Riau), BIMP-EAGA (Brunei-Indonesia-Malaysia-Filipina). (4) Menangani kemelesetan ekonomi (krisis 1997 — kawalan modal, tambat ringgit). (5) Mengantarabangsakan sistem kewangan Islam melalui INCEIF.",
      },
      {
        heading: "Isu Kemanusiaan: Palestin & Syria",
        body: "Isu Palestin: NGO MAPIM (Majlis Perundingan Pertubuhan Islam Malaysia), CGM (Cinta Gaza Malaysia), Yayasan Restu, kapal Mavi Marmara — rakyat Malaysia ditawan dan dipenjara. Isu Syria: MyCare (Humanitarian Care Malaysia), CSM (Cinta Syria Malaysia — Sekolah KITA), GPM (Global Peace Mission Malaysia).",
      },
      {
        heading: "Bantuan Bencana",
        body: "Tsunami Aceh & Sri Lanka (2004): MERCY Malaysia, ABIM, Yayasan Restu menyediakan bantuan perubatan, pakaian dan kewangan. MERCY juga aktif di Kashmir, Pakistan dan Lubnan.",
      },
      {
        heading: "Kelestarian Global",
        body: "Malaysia: (1) mengisytiharkan Deklarasi Langkawi 1989 mengenai alam sekitar di CHOGM; (2) menyertai Sidang Kemuncak Bumi (Rio 1992, Kyoto Protocol); (3) menentang fenomena rumah hijau dan pencemaran; (4) mengiktiraf Antartika sebagai warisan sejagat melalui Yayasan Penyelidikan Antartika Sultan Mizan dan saintis seperti Dr Azizan Abu Samah.",
      },
    ],
    timeline: [
      { year: "1979", title: "Tuntutan Spratly", description: "Malaysia mendaftar tuntutan ke atas sebahagian Spratly." },
      { year: "1984", title: "Akta Zon Ekonomi Eksklusif", description: "Memasukkan Pulau Layang-Layang dll." },
      { year: "1988", title: "Mahathir Antidadah", description: "Ketua Jawatankuasa Antidadah Antarabangsa." },
      { year: "1989", title: "Deklarasi Langkawi", description: "CHOGM KL — pendirian alam sekitar." },
      { year: "1997", title: "Krisis Kewangan Asia", description: "Malaysia tambat ringgit & kawal modal." },
      { year: "2002", title: "Sipadan & Ligitan", description: "ICJ memutuskan milik Malaysia." },
      { year: "2004", title: "Tsunami Aceh", description: "MERCY Malaysia & NGO bantu mangsa." },
      { year: "2008", title: "Batu Puteh", description: "ICJ — Pedra Branca milik Singapura." },
      { year: "2010", title: "Mavi Marmara", description: "Sukarelawan Malaysia ditawan ke Gaza." },
    ],
    flashcards: [
      { term: "ICJ", definition: "Mahkamah Keadilan Antarabangsa di The Hague." },
      { term: "AFTA", definition: "ASEAN Free Trade Area — kawasan perdagangan bebas." },
      { term: "IMT-GT", definition: "Indonesia-Malaysia-Thailand Growth Triangle." },
      { term: "BIMP-EAGA", definition: "Brunei-Indonesia-Malaysia-Philippines East ASEAN Growth Area." },
      { term: "INCEIF", definition: "Pusat pendidikan kewangan Islam antarabangsa." },
      { term: "MERCY Malaysia", definition: "Malaysian Medical Relief Society — bantuan bencana." },
      { term: "MAPIM", definition: "Majlis Perundingan Pertubuhan Islam Malaysia." },
      { term: "MyCare", definition: "Humanitarian Care Malaysia — bantu pelarian Syria." },
      { term: "Deklarasi Langkawi", definition: "Pendirian Komanwel terhadap alam sekitar (1989)." },
      { term: "Mavi Marmara", definition: "Kapal misi kemanusiaan ke Gaza diserang Israel 2010." },
      { term: "IDEC", definition: "International Drug Enforcement Conference (1983)." },
      { term: "Spratly", definition: "Kepulauan di Laut China Selatan — pertikaian wilayah." },
      { term: "Pulau Layang-Layang", definition: "Pulau di Spratly yang dipertahankan Malaysia." },
      { term: "ICJ Pulau Batu Puteh", definition: "Kes 2008 — Singapura menang ke atas Malaysia." },
      { term: "ICJ Pulau Sipadan-Ligitan", definition: "Kes 2002 — Malaysia menang ke atas Indonesia." },
      { term: "Pasukan Pengaman PBB", definition: "Anggota ATM dihantar ke Bosnia, Lubnan, Timor Leste." },
      { term: "Bosnia", definition: "Misi pengaman MALBATT pada 1990-an." },
      { term: "Timor Leste", definition: "Tempat misi pengaman PBB Malaysia 1999." },
      { term: "Reka Bentuk Putrajaya", definition: "Pusat pentadbiran moden Malaysia, dibuka 1999." },
      { term: "Lubnan", definition: "Tempat misi pengaman MALCON Malaysia di bawah UNIFIL." },
    ],
    mcq: [
      {
        question: "Pulau Sipadan dan Ligitan diputuskan milik Malaysia pada tahun...",
        options: ["1998", "2002", "2008", "2010"],
        answer: 1,
      },
      {
        question: "Pulau Batu Puteh (Pedra Branca) diputuskan milik...",
        options: ["Malaysia", "Singapura", "Indonesia", "Thailand"],
        answer: 1,
      },
      {
        question: "Kerjasama segi tiga IMT-GT melibatkan...",
        options: [
          "Indonesia, Malaysia, Thailand",
          "Indonesia, Myanmar, Thailand",
          "India, Malaysia, Thailand",
          "Indonesia, Malaysia, Timor",
        ],
        answer: 0,
      },
      {
        question: "Deklarasi Langkawi 1989 berkaitan dengan...",
        options: ["Perdagangan", "Alam sekitar", "Pertahanan", "Pendidikan"],
        answer: 1,
      },
      {
        question: "Pusat pendidikan kewangan Islam antarabangsa di Malaysia ialah...",
        options: ["INCEIF", "INTAN", "ISTAC", "IIUM"],
        answer: 0,
      },
      {
        question: "NGO yang menubuhkan 'Sekolah KITA' untuk pelarian Syria ialah...",
        options: ["MyCare", "CSM (Cinta Syria Malaysia)", "GPM", "MAPIM"],
        answer: 1,
      },
      {
        question: "Tun Dr Mahathir terpilih sebagai Ketua Jawatankuasa Antidadah Antarabangsa pada tahun...",
        options: ["1981", "1985", "1988", "1991"],
        answer: 2,
      },
    
      {
        question: "Apakah tujuan utama Malaysia menyertai Kawasan Perdagangan Bebas ASEAN (AFTA)?",
        options: ["Mengukuhkan dominasi ekonomi negara maju.", "Meluaskan pasaran produk tempatan.", "Meningkatkan import barangan dari negara ASEAN.", "Mengurangkan persaingan dalam industri tempatan."],
        answer: 1,
        explanation: "AFTA bertujuan untuk meluaskan pasaran ekonomi negara-negara anggota ASEAN, termasuk Malaysia, bagi menggalakkan perdagangan serantau.",
      },
      {
        question: "Apakah tindakan yang diambil oleh Malaysia bagi menangani kemelesetan ekonomi pada tahun 1997?",
        options: ["Meningkatkan kadar faedah bank.", "Menambah aliran keluar modal asing.", "Melaksanakan kawalan modal dan menambat ringgit.", "Mengurangkan pelaburan dalam sektor industri."],
        answer: 2,
        explanation: "Ketika krisis ekonomi 1997, Malaysia melaksanakan kawalan modal dan menambat kadar pertukaran ringgit untuk menstabilkan ekonomi negara.",
      },
      {
        question: "Pusat antarabangsa yang bertanggungjawab untuk mengantarabangsakan sistem kewangan Islam melalui penyelidikan dan pendidikan di Malaysia ialah...",
        options: ["Majlis Perundingan Pertubuhan Islam Malaysia (MAPIM).", "Humanitarian Care Malaysia (MyCare).", "International Centre for Education in Islamic Finance (INCEIF).", "Global Peace Mission (GPM)."],
        answer: 2,
        explanation: "INCEIF (International Centre for Education in Islamic Finance) adalah institusi yang didirikan di Malaysia untuk mempromosikan dan mengembangkan sistem kewangan Islam di peringkat antarabangsa.",
      },
      {
        question: "Pengisytiharan Deklarasi Langkawi oleh Malaysia pada tahun 1989 di CHOGM menunjukkan komitmen Malaysia terhadap isu...",
        options: ["Hak asasi manusia.", "Perubahan iklim global.", "Pengurangan kemiskinan.", "Pencegahan keganasan."],
        answer: 1,
        explanation: "Deklarasi Langkawi 1989 adalah mengenai alam sekitar, yang menunjukkan komitmen Malaysia terhadap kelestarian global dan isu perubahan iklim.",
      },
      {
        question: "Apakah peranan utama yang dimainkan oleh MERCY Malaysia dalam isu kemanusiaan dan bencana alam?",
        options: ["Menguruskan perdagangan antarabangsa.", "Menyediakan bantuan perubatan dan kemanusiaan.", "Menyelidik sejarah peperangan dunia.", "Membangunkan infrastruktur negara-negara maju."],
        answer: 1,
        explanation: "MERCY Malaysia adalah sebuah NGO yang giat dalam menyediakan bantuan perubatan, pakaian, kewangan dan kemanusiaan di kawasan bencana dan konflik.",
      },
      {
        question: "Apakah status Kepulauan Spratly dari segi tuntutan wilayah?",
        options: ["Telah diputuskan milik Malaysia oleh ICJ.", "Masih belum selesai dan melibatkan beberapa negara.", "Telah diiktiraf sebagai wilayah China secara mutlak.", "Telah diserahkan kepada Vietnam secara aman."],
        answer: 1,
        explanation: "Kepulauan Spratly masih menjadi isu pertikaian wilayah yang belum selesai dan melibatkan beberapa negara seperti China, Vietnam, Brunei, Filipina, dan tuntutan oleh Malaysia.",
      },
      {
        question: "Antara berikut, yang manakah merupakan contoh kerjasama pembangunan segi tiga yang disertai oleh Malaysia?",
        options: ["NAFTA.", "EU.", "BIMP-EAGA.", "APEC."],
        answer: 2,
        explanation: "BIMP-EAGA (Brunei-Indonesia-Malaysia-Filipina East ASEAN Growth Area) adalah contoh kerjasama pembangunan segi tiga yang disertai oleh Malaysia.",
      },
      {
        question: "Apakah peranan Dr. Azizan Abu Samah dalam konteks sumbangan Malaysia terhadap kelestarian global?",
        options: ["Penggubal dasar ekonomi negara.", "Pakar dalam bidang penyelidikan Antartika.", "Duta besar Malaysia ke Pertubuhan Bangsa-Bangsa Bersatu.", "Ketua delegasi Malaysia dalam rundingan perdagangan."],
        answer: 1,
        explanation: "Dr. Azizan Abu Samah adalah seorang saintis Malaysia yang terlibat dalam penyelidikan Antartika, menyumbang kepada pengiktirafan Antartika sebagai warisan sejagat.",
      },
      {
        question: "Pertubuhan bukan kerajaan (NGO) di Malaysia yang aktif dalam menyalurkan bantuan kemanusiaan kepada pelarian Syria dan menubuhkan 'Sekolah KITA' ialah...",
        options: ["Cinta Gaza Malaysia (CGM).", "Cinta Syria Malaysia (CSM).", "Yayasan Restu.", "Majlis Perundingan Pertubuhan Islam Malaysia (MAPIM)."],
        answer: 1,
        explanation: "Cinta Syria Malaysia (CSM) merupakan NGO yang aktif dalam isu kemanusiaan di Syria, termasuk menubuhkan 'Sekolah KITA' untuk pelarian.",
      },
      {
        question: "Apakah pertubuhan antarabangsa yang bekerjasama dengan Malaysia dalam memerangi penyalahgunaan dadah?",
        options: ["World Health Organization (WHO).", "International Criminal Police Organization (INTERPOL).", "United Nations Educational, Scientific and Cultural Organization (UNESCO).", "World Trade Organization (WTO)."],
        answer: 1,
        explanation: "Malaysia bekerjasama dengan INTERPOL (dan IDEC) dalam memerangi penyalahgunaan dadah sebagai salah satu isu global kontemporari.",
      },
      {
        question: "Apakah tujuan utama penubuhan Institut Kewangan Islam Antarabangsa (INCEIF) di Malaysia?",
        options: ["Mengawal selia pasaran saham Islam", "Menyediakan pendidikan dan penyelidikan dalam bidang kewangan Islam", "Menggalakkan pelaburan asing dalam sektor kewangan", "Menjadi bank pusat bagi negara-negara Islam"],
        answer: 1,
        explanation: "INCEIF ditubuhkan untuk mengantarabangsakan sistem kewangan Islam melalui aktiviti pendidikan dan penyelidikan.",
      },
      {
        question: "Mengapakah Malaysia menentang kempen anti-minyak sawit yang giat dijalankan oleh negara-negara Barat?",
        options: ["Untuk meningkatkan harga minyak sawit global", "Minyak sawit merupakan sumber pendapatan utama negara", "Kerana ianya adalah produk minyak masak yang terbaik di dunia", "Sebagai tindak balas terhadap sekatan perdagangan"],
        answer: 1,
        explanation: "Kempen anti-minyak sawit memberi kesan negatif kepada industri sawit Malaysia yang merupakan antara penyumbang utama ekonomi negara.",
      },
      {
        question: "Apakah peranan utama Majlis Perundingan Pertubuhan Islam Malaysia (MAPIM) dalam isu Palestin?",
        options: ["Menyediakan bantuan ketenteraan kepada Palestin", "Menganjurkan persidangan antarabangsa bagi isu Palestin", "Menyalurkan bantuan kemanusiaan dan sokongan moral", "Mewakili suara Palestin di Pertubuhan Bangsa-Bangsa Bersatu"],
        answer: 2,
        explanation: "MAPIM merupakan salah satu NGO Malaysia yang aktif menyalurkan bantuan kemanusiaan dan sokongan kepada rakyat Palestin.",
      },
      {
        question: "Apakah yang dimaksudkan dengan konsep 'warisan sejagat' yang merujuk kepada Antartika?",
        options: ["Antartika adalah milik semua negara di dunia", "Sumber semula jadi di Antartika boleh dieksploitasi oleh sesiapa sahaja", "Antartika perlu dilindungi dan dipelihara untuk generasi akan datang", "Hanya negara-negara tertentu sahaja yang berhak menuntut Antartika"],
        answer: 2,
        explanation: "Konsep warisan sejagat untuk Antartika menekankan kepentingan pemuliharaan dan perlindungan Antartika sebagai haba sains dan persekitaran yang penting untuk kesejahteraan global.",
      },
      {
        question: "Apakah kesan kawalan modal dan penambatan ringgit yang dilaksanakan Malaysia semasa Krisis Kewangan Asia 1997?",
        options: ["Menyebabkan kejatuhan nilai ringgit yang lebih teruk", "Memperkukuhkan mata wang ringgit dan menstabilkan ekonomi negara", "Meningkatkan inflasi secara mendadak", "Menyekat kemasukan pelaburan asing"],
        answer: 1,
        explanation: "Tindakan ini membantu Malaysia mengelak daripada kejatuhan ekonomi yang lebih teruk dan membolehkan negara pulih dengan lebih cepat daripada krisis.",
      },
      {
        question: "Apakah isu pertindihan sempadan yang masih belum menemui penyelesaian muktamad dan melibatkan beberapa negara termasuk Malaysia?",
        options: ["Pulau Batu Puteh", "Pulau Sipadan dan Ligitan", "Kepulauan Spratly", "Batuan Tengah"],
        answer: 2,
        explanation: "Kepulauan Spratly adalah kawasan yang masih menjadi pertikaian wilayah antara beberapa negara, termasuk Malaysia.",
      },
      {
        question: "Sultan Mizan Zainal Abidin telah menubuhkan Yayasan Penyelidikan Antartika Sultan Mizan. Apakah kepentingan inisiatif ini kepada Malaysia?",
        options: ["Untuk menuntut wilayah Antartika", "Menggalakkan penyelidikan sains mengenai isu perubahan iklim dan kelestarian global", "Meningkatkan industri pelancongan di Antartika", "Sebagai pusat latihan ketenteraan di kawasan kutub"],
        answer: 1,
        explanation: "Yayasan ini bertujuan untuk menggalakkan penyelidikan saintifik mengenai Antartika dan peranannya dalam isu perubahan iklim global.",
      },
      {
        question: "Apakah contoh kerjasama pembangunan segi tiga yang bertujuan mengukuhkan kerjasama ekonomi antara negara-negara di rantau Asia Tenggara?",
        options: ["ASEAN Free Trade Area (AFTA)", "Pertubuhan Komanwel (Commonwealth)", "Brunei-Indonesia-Malaysia-Filipina East ASEAN Growth Area (BIMP-EAGA)", "Pertubuhan Bangsa-Bangsa Bersatu (PBB)"],
        answer: 2,
        explanation: "BIMP-EAGA adalah salah satu daripada beberapa inisiatif kerjasama pembangunan segi tiga yang disertai Malaysia untuk meningkatkan pembangunan ekonomi serantau.",
      },
      {
        question: "Bagaimanakah Malaysia menunjukkan komitmennya dalam menangani isu pencemaran dan fenomena rumah hijau?",
        options: ["Menambah bilangan kilang perindustrian", "Mengurangkan penggunaan bahan api fosil secara drastik", "Penyertaan dalam Sidang Kemuncak Bumi dan Protokol Kyoto", "Melarang semua aktiviti pembangunan di negara ini"],
        answer: 2,
        explanation: "Penyertaan Malaysia dalam Sidang Kemuncak Bumi dan Protokol Kyoto menunjukkan komitmennya terhadap usaha-usaha global dalam menangani isu pencemaran dan perubahan iklim.",
      },
      {
        question: "Apakah peranan utama GPM (Global Peace Mission Malaysia) dalam isu Syria?",
        options: ["Menyediakan bantuan ketenteraan", "Memberi pendidikan kepada pelarian Syria", "Menyampaikan bantuan kemanusiaan dan sokongan kepada rakyat Syria", "Menjadi perantara dalam konflik Syria"],
        answer: 2,
        explanation: "GPM adalah salah satu NGO Malaysia yang giat menyalurkan bantuan kemanusiaan dan sokongan kepada rakyat Syria yang terjejas akibat konflik.",
      },
      {
        question: "Apakah tujuan Malaysia menubuhkan Institut Kewangan Islam Antarabangsa (INCEIF)?",
        options: ["Mengawal selia pasaran saham Malaysia", "Mengantarabangsakan sistem kewangan Islam", "Memberi pinjaman jangka panjang kepada negara membangun", "Menyediakan kursus perbankan konvensional"],
        answer: 1,
        explanation: "Malaysia mengantarabangsakan sistem kewangan Islam melalui penubuhan Institut Kewangan Islam Antarabangsa (INCEIF).",
      },
      {
        question: "Siapakah saintis Malaysia yang terlibat dalam usaha mengiktiraf Antartika sebagai warisan sejagat?",
        options: ["Dr. Zulkifli Ahmad", "Dr. Siti Hasmah Mohamad Ali", "Dr. Azizan Abu Samah", "Dr. Sheikh Muszaphar Shukor"],
        answer: 2,
        explanation: "Dr. Azizan Abu Samah adalah saintis Malaysia yang menyumbang kepada usaha mengiktiraf Antartika sebagai warisan sejagat.",
      },
      {
        question: "Apakah singkatan bagi kerjasama pembangunan segi tiga yang melibatkan Brunei, Indonesia, Malaysia, dan Filipina?",
        options: ["IMT-GT", "SIJORI-GT", "BIMP-EAGA", "AFTA"],
        answer: 2,
        explanation: "BIMP-EAGA adalah kerjasama pembangunan segi tiga yang melibatkan Brunei, Indonesia, Malaysia, dan Filipina.",
      },
    ],
    matching: {
      instruction: "Padankan isu/program dengan butirannya.",
      pairs: [
        { left: "Pulau Sipadan & Ligitan", right: "Milik Malaysia (ICJ 2002)" },
        { left: "Pulau Batu Puteh", right: "Milik Singapura (ICJ 2008)" },
        { left: "MERCY Malaysia", right: "Bantuan perubatan tsunami Aceh" },
        { left: "INCEIF", right: "Pendidikan kewangan Islam antarabangsa" },
        { left: "Deklarasi Langkawi", right: "Pendirian alam sekitar CHOGM 1989" },
        { left: "BIMP-EAGA", right: "Brunei-Indonesia-Malaysia-Filipina" },
      ],
    },
    essays: [
      {
        question: "Huraikan peranan Malaysia dalam menangani isu global kontemporari.",
        modelAnswer:
          "Malaysia mengisytihar perang terhadap dadah dengan hukuman berat, bekerjasama dengan IDEC dan INTERPOL serta lantang dalam forum PBB (Tun Mahathir Ketua Jawatankuasa Antidadah 1988). Dalam isu sempadan, Malaysia menggunakan saluran ICJ untuk menyelesaikan tuntutan Sipadan-Ligitan (2002) dan Batu Puteh (2008). Malaysia juga menentang kempen anti-minyak sawit Eropah, menggubal undang-undang anti-pemerdagangan orang serta meningkatkan langkah pencegahan HIV/AIDS melalui Kementerian Kesihatan.",
      },
      {
        question: "Bincangkan sumbangan rakyat Malaysia dalam isu kemanusiaan dan keamanan.",
        modelAnswer:
          "Rakyat Malaysia aktif menerusi NGO seperti MAPIM, CGM, MyCare, CSM, GPM dan Yayasan Restu untuk membantu rakyat Palestin dan Syria. MERCY Malaysia memberi bantuan perubatan ketika tsunami Aceh, gempa Kashmir dan konflik Lubnan. Sukarelawan Malaysia menyertai misi kapal Mavi Marmara ke Gaza walaupun menghadapi risiko ditawan. Sikap kesukarelawan yang tinggi ini menaikkan nama Malaysia sebagai negara yang prihatin dan bertanggungjawab di pentas dunia.",
      },
      {
        question: "Jelaskan usaha Malaysia mengekalkan kelestarian global.",
        modelAnswer:
          "Malaysia mengisytiharkan Deklarasi Langkawi 1989 di CHOGM yang menggariskan komitmen Komanwel terhadap alam sekitar. Menyertai Sidang Kemuncak Bumi Rio 1992 dan Protokol Kyoto bagi mengurangkan gas rumah hijau. Menentang pencemaran dan kenaikan aras laut. Mengiktiraf Antartika sebagai warisan sejagat menerusi Yayasan Penyelidikan Antartika Sultan Mizan dan penyelidik seperti Dr Azizan Abu Samah yang menjalankan kajian sains kutub.",
      },
      {
        question: "Huraikan peranan Malaysia dalam menyelesaikan isu sempadan secara aman.",
        modelAnswer:
          "Malaysia menggunakan saluran diplomatik dan undang-undang antarabangsa untuk menyelesaikan pertikaian sempadan. Kes Pulau Sipadan dan Ligitan dirujuk ke ICJ pada 2002 dan Malaysia memenangi tuntutan terhadap Indonesia. Kes Pulau Batu Puteh pula diputuskan ICJ pada 2008 dengan Singapura mendapat Pulau Batu Puteh manakala Malaysia diberi Middle Rocks. Malaysia juga aktif dalam Deklarasi Tingkah Laku di Laut China Selatan (DOC 2002) bagi mengelak konflik Kepulauan Spratly. Pendekatan ini menunjukkan Malaysia menghormati prinsip undang-undang antarabangsa dan kedaulatan negara jiran.",
      },
      {
        question: "Jelaskan sumbangan Malaysia dalam memperjuangkan isu Palestin di pentas dunia.",
        modelAnswer:
          "Malaysia konsisten menyokong perjuangan rakyat Palestin di forum PBB, OIC dan NAM. Tidak menjalin hubungan diplomatik dengan Israel sebagai bantahan terhadap penjajahan. Memberi biasiswa kepada pelajar Palestin di IPT Malaysia. Mengutus bantuan kemanusiaan melalui MERCY, MyCare dan MAPIM ke Gaza. Sukarelawan Malaysia menyertai misi Mavi Marmara 2010. Tun Mahathir berulang kali mengkritik dasar Israel dan menggesa pengiktirafan negara Palestin merdeka.",
      },
      {
        question: "Bincangkan sumbangan Malaysia kepada keamanan serantau melalui ASEAN.",
        modelAnswer:
          "Malaysia adalah pengasas ASEAN 1967 melalui Tun Razak. Mencadangkan ZOPFAN 1971 supaya Asia Tenggara bebas daripada campur tangan kuasa besar. Menyokong SEANWFZ 1995 menjadikan rantau ini bebas senjata nuklear. Aktif dalam menyelesaikan konflik Kemboja dan isu Rohingya. Menjadi tuan rumah pelbagai sidang kemuncak ASEAN dan ARF. Menyumbang kepada penubuhan AFTA dan AEC bagi integrasi ekonomi serantau.",
      },
      {
        question: "Huraikan peranan NGO Malaysia dalam misi kemanusiaan antarabangsa.",
        modelAnswer:
          "MERCY Malaysia menghantar pasukan perubatan ke kawasan bencana seperti tsunami Aceh 2004, gempa Kashmir 2005, gempa Nepal 2015 dan konflik Syria. MyCare dan MAPIM membantu pelarian Syria, Rohingya dan Palestin. CGM dan GPM menyalurkan bantuan makanan dan keperluan asas. Yayasan Restu membina sekolah dan masjid di luar negara. Sukarelawan ini bukan sahaja membawa bantuan fizikal tetapi juga mengangkat imej Malaysia sebagai negara prihatin di mata dunia.",
      },
      {
        question: "Jelaskan kerjasama ekonomi serantau yang disertai Malaysia.",
        modelAnswer:
          "Malaysia menyertai AFTA bagi mewujudkan kawasan perdagangan bebas ASEAN. IMT-GT (Indonesia-Malaysia-Thailand Growth Triangle) merangkumi pembangunan kawasan utara. BIMP-EAGA pula merangkumi Brunei, Indonesia, Malaysia dan Filipina untuk membangunkan kawasan ASEAN Timur. Malaysia juga aktif dalam APEC, RCEP dan CPTPP. INCEIF di KL menjadi pusat pendidikan kewangan Islam antarabangsa. Kerjasama ini meningkatkan pelaburan, perdagangan dan kemakmuran rantau.",
      },
      {
        question: "Bincangkan cabaran dasar luar Malaysia pada abad ke-21.",
        modelAnswer:
          "Pertikaian Laut China Selatan menuntut Malaysia menyeimbangkan hubungan dengan China dan AS. Krisis pelarian Rohingya menguji komitmen kemanusiaan. Perang dagang dan ketegangan geopolitik mengganggu eksport Malaysia. Kempen anti-minyak sawit di Eropah memerlukan diplomasi ekonomi yang berkesan. Ancaman keganasan trans-nasional menuntut kerjasama keselamatan serantau. Malaysia menggunakan platform ASEAN, OIC dan PBB untuk menangani cabaran ini secara kolektif.",
      },
      {
        question: "Huraikan peranan Malaysia dalam memerangi pengganasan global.",
        modelAnswer:
          "Malaysia menubuhkan SEARCCT (Southeast Asia Regional Centre for Counter-Terrorism) di Kuala Lumpur sebagai pusat latihan dan penyelidikan. Bekerjasama rapat dengan INTERPOL dan ASEANAPOL bagi pertukaran maklumat. Menggubal Akta Pencegahan Keganasan (POTA) 2015 dan Akta SOSMA 2012. Aktif dalam Global Counter-Terrorism Forum. Menyokong pendekatan kesederhanaan menerusi Gerakan Bersederhana Global (GMM) yang dipelopori PM Najib bagi melawan ekstremisme.",
      },
    ],
  },
];

export const getTopic = (id: string) => topics.find((t) => t.id === id);
