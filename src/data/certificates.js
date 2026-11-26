export const academicRecord = {
  institution: {
    id: 'Universitas Dian Nuswantoro (UDINUS)',
    en: 'Dian Nuswantoro University (UDINUS)',
  },
  faculty: {
    id: 'Fakultas Ilmu Komputer',
    en: 'Faculty of Computer Science',
  },
  program: {
    id: 'Sarjana (S1) Teknik Informatika',
    en: 'Bachelor (S1) of Informatics Engineering',
  },
  degree: {
    id: 'Sarjana Komputer (S.Kom.)',
    en: 'Sarjana Komputer (S.Kom. / B.S. Computer Science)',
  },
  location: {
    id: 'Semarang, Jawa Tengah',
    en: 'Semarang, Indonesia',
  },
  graduationDate: {
    id: 'Lulus 8 Juli 2026',
    en: 'Graduated July 8, 2026',
  },
  gpa: {
    id: '3,24 / 4,00',
    en: '3.24 / 4.00',
  },
  accreditations: [
    {
      id: 'lam-infokom',
      label: {
        id: 'Akreditasi Prodi',
        en: 'Program Accreditation',
      },
      value: {
        id: 'Terakreditasi Unggul (LAM INFOKOM)',
        en: 'Excellent Accreditation (LAM INFOKOM)',
      },
      decree: 'SK No. 095/SK/LAM-INFOKOM/Ak/S/VIII/2025',
    },
    {
      id: 'ban-pt',
      label: {
        id: 'Akreditasi Universitas',
        en: 'University Accreditation',
      },
      value: {
        id: 'Terakreditasi Unggul (BAN-PT)',
        en: 'Excellent Accreditation (BAN-PT)',
      },
      decree: 'SK No. 107/SK/BAN-PT/AK-ISK/PT/III/2022',
    },
    {
      id: 'blockchain',
      label: {
        id: 'Keabsahan Ijazah',
        en: 'Diploma Verification',
      },
      value: {
        id: 'Terverifikasi Blockchain UDINUS',
        en: 'UDINUS Blockchain Verified',
      },
      decree: {
        id: 'SK Rektor No. 3763/KEP/UDN-01/VIII/2026',
        en: 'Rector Decree No. 3763/KEP/UDN-01/VIII/2026',
      },
    },
  ],
};

export const certificates = [
  {
    id: 'ai-literacy',
    category: 'ai',
    featured: true,
    accent: 'blue',
    certificateNumber: 'CERT-DFT0ZOEPC3AF',
    shortLabel: {
      id: 'Sertifikat AI',
      en: 'AI Certificate',
    },
    title: {
      id: 'AI Literacy for Everyone: Understand, Apply, Create',
      en: 'AI Literacy for Everyone: Understand, Apply, Create',
    },
    issuer: {
      id: 'BASS Training Center & Consultant (AI Opportunity Fund: Asia Pacific)',
      en: 'BASS Training Center & Consultant (AI Opportunity Fund: Asia Pacific)',
    },
    supporters: {
      id: 'Program AI Opportunity Fund: Asia Pacific bersama AVPN, didukung Google.org dan Asian Development Bank (ADB), bekerja sama dengan UDINUS & GEMAWIRA.',
      en: 'Part of the AI Opportunity Fund: Asia Pacific in collaboration with AVPN, supported by Google.org and the Asian Development Bank (ADB), partnered with UDINUS & GEMAWIRA.',
    },
    date: {
      id: '6 November 2025',
      en: 'November 6, 2025',
    },
    highlightMetric: {
      id: '16 JP • 9 Unit Kompetensi',
      en: '16 Hours • 9 Competencies',
    },
    summary: {
      id: 'Pelatihan literasi kecerdasan buatan yang diselenggarakan BASS Training Center & Consultant (LPK berizin resmi) dalam inisiatif AI Opportunity Fund: Asia Pacific bersama AVPN, didukung Google.org dan Asian Development Bank (ADB) serta bekerja sama dengan UDINUS.',
      en: 'Artificial intelligence literacy course conducted by BASS Training Center & Consultant under the AI Opportunity Fund: Asia Pacific with AVPN, supported by Google.org and the Asian Development Bank (ADB) in collaboration with UDINUS.',
    },
    explanation: {
      id: 'Program berdurasi 16 jam pelajaran (JP) ini membahas 9 kompetensi inti kecerdasan buatan terapan: dasar AI, peningkatan produktivitas kerja menggunakan perangkat lunak berbasis AI, teknik Prompt Engineering, pengenalan Generative AI dan Large Language Models (LLM), prinsip penggunaan AI secara bertanggung jawab (Responsible AI), hingga penerapan prinsip AI pada teknologi Cloud Computing.',
      en: 'This 16-hour curriculum spans 9 practical AI competency units: AI fundamentals, software productivity workflows, Prompt Engineering, Generative AI and Large Language Models (LLM), Responsible AI governance, and applying AI principles within Cloud Computing environments.',
    },
    signatory: 'Eva Rosmalia (Executive Director, BASS Training Center & Consultant)',
    pdfUrl: '/certificates/sertifikat-ai-literacy-bass-google-adb.pdf',
    pdfFileName: 'Muhammad-Irfan-Setiawan-AI-Literacy-Certificate.pdf',
    previews: [
      {
        src: '/certificates/preview-ai-literacy-p1.jpg',
        width: 1400,
        height: 990,
        label: {
          id: 'Halaman 1: Sertifikat',
          en: 'Page 1: Certificate',
        },
        alt: {
          id: 'Sertifikat AI Literacy for Everyone milik Muhammad Irfan Setiawan dari BASS, Google.org, ADB, dan UDINUS',
          en: 'AI Literacy for Everyone certificate awarded to Muhammad Irfan Setiawan by BASS, Google.org, ADB, and UDINUS',
        },
      },
      {
        src: '/certificates/preview-ai-literacy-p2.jpg',
        width: 1400,
        height: 990,
        label: {
          id: 'Halaman 2: 9 Unit Kompetensi (16 JP)',
          en: 'Page 2: 9 Competencies (16 Hours)',
        },
        alt: {
          id: 'Lampiran daftar 9 unit kompetensi dan durasi total 16 JP pada sertifikat AI Literacy',
          en: 'Syllabus appendix listing 9 competency units totaling 16 hours on the AI Literacy certificate',
        },
      },
    ],
    competencies: [
      { no: 1, title: 'Introduction to Artificial Intelligence (AI)', duration: '1 JP' },
      { no: 2, title: 'Enhancing Productivity with AI-Based Software', duration: '1 JP' },
      { no: 3, title: 'Understanding the Art of Prompt Engineering', duration: '2 JP' },
      { no: 4, title: 'Responsible Use of Artificial Intelligence', duration: '2 JP' },
      { no: 5, title: 'Staying One Step Ahead in AI Development', duration: '2 JP' },
      { no: 6, title: 'Introduction to Generative AI', duration: '2 JP' },
      { no: 7, title: 'Introduction to Large Language Models (LLM)', duration: '2 JP' },
      { no: 8, title: 'Fundamentals of Responsible AI', duration: '2 JP' },
      { no: 9, title: 'Applying AI Principles in Cloud Computing Technology', duration: '2 JP' },
    ],
    totalDuration: '16 JP',
    topics: ['Prompt Engineering', 'Generative AI', 'LLM', 'Responsible AI', 'Cloud AI'],
  },
  {
    id: 'toefl-cflt',
    category: 'language',
    featured: false,
    accent: 'emerald',
    certificateNumber: 'CFLT-20260120-OL00810',
    shortLabel: {
      id: 'Sertifikat TOEFL',
      en: 'TOEFL Certificate',
    },
    title: {
      id: 'English Proficiency Assessment (TOEFL-Equivalent)',
      en: 'English Proficiency Assessment (TOEFL-Equivalent)',
    },
    issuer: {
      id: 'Center for Foreign Language Training (CFLT), Fakultas Ilmu Budaya UDINUS',
      en: 'Center for Foreign Language Training (CFLT), Faculty of Humanities, UDINUS',
    },
    date: {
      id: '10 Januari 2026',
      en: 'January 10, 2026',
    },
    validUntil: {
      id: 'Berlaku hingga 10 Januari 2028',
      en: 'Valid through January 10, 2028',
    },
    highlightMetric: {
      id: 'Total Skor 460',
      en: 'Total Score 460',
    },
    summary: {
      id: 'Sertifikat pengujian kecakapan bahasa Inggris setara TOEFL institusional yang diterbitkan oleh Center for Foreign Language Training (CFLT) Fakultas Ilmu Budaya Universitas Dian Nuswantoro.',
      en: 'Institutional TOEFL-equivalent English proficiency assessment issued by the Center for Foreign Language Training (CFLT), Faculty of Humanities at Dian Nuswantoro University.',
    },
    explanation: {
      id: 'Menilai kemampuan bahasa Inggris akademik dan teknis pada tiga bagian terukur: Listening Comprehension (skor 48), Structure & Written Expression (skor 47), serta Reading Comprehension (skor 43) dengan skor skala total 460. Mendukung pembacaan dokumentasi teknis, penulisan spesifikasi, dan komunikasi kerja berbasis bahasa Inggris.',
      en: 'Evaluates academic and technical English across three scaled sections: Listening Comprehension (48), Structure & Written Expression (47), and Reading Comprehension (43), reaching a total scaled score of 460. Supports reading technical documentation, writing specifications, and English engineering communication.',
    },
    signatory: 'Agnes Erliva, S.S., M.Pd (Coordinator, CFLT UDINUS)',
    pdfUrl: '/certificates/sertifikat-toefl-cflt-udinus.pdf',
    pdfFileName: 'Muhammad-Irfan-Setiawan-TOEFL-CFLT-UDINUS.pdf',
    previews: [
      {
        src: '/certificates/preview-toefl-cflt-udinus.jpg',
        width: 1400,
        height: 1082,
        label: {
          id: 'Sertifikat Skor TOEFL',
          en: 'TOEFL Score Certificate',
        },
        alt: {
          id: 'Sertifikat English Proficiency Assessment CFLT UDINUS milik Muhammad Irfan Setiawan dengan skor total 460',
          en: 'CFLT UDINUS English Proficiency Assessment certificate for Muhammad Irfan Setiawan with a total score of 460',
        },
      },
    ],
    scoreBreakdown: [
      {
        label: 'Listening Comprehension',
        score: 48,
      },
      {
        label: 'Structure & Written Expression',
        score: 47,
      },
      {
        label: 'Reading Comprehension',
        score: 43,
      },
      {
        label: 'Total Score',
        score: 460,
        isTotal: true,
      },
    ],
    topics: ['Listening: 48', 'Structure: 47', 'Reading: 43', 'Valid 2026-2028'],
  },
  {
    id: 'workshop-bengkel-koding',
    category: 'engineering',
    featured: false,
    accent: 'amber',
    certificateNumber: '0114/G.12/UDN-02/I/2026',
    shortLabel: {
      id: 'Workshop Bengkel Koding',
      en: 'Bengkel Koding Workshop',
    },
    title: {
      id: 'Workshop Bimbingan Karir TI-S1 (Bengkel Koding)',
      en: 'Informatics Career Guidance Workshop (Bengkel Koding)',
    },
    issuer: {
      id: 'Fakultas Ilmu Komputer, Universitas Dian Nuswantoro (UDINUS) & Bengkel Koding',
      en: 'Faculty of Computer Science, Dian Nuswantoro University (UDINUS) & Bengkel Koding',
    },
    date: {
      id: '20 Desember 2025 - 26 Januari 2026',
      en: 'December 20, 2025 - January 26, 2026',
    },
    highlightMetric: {
      id: 'Bengkel Koding • FIK UDINUS',
      en: 'Bengkel Koding • FIK UDINUS',
    },
    summary: {
      id: 'Workshop intensif Bimbingan Karir Teknik Informatika S1 yang diselenggarakan Fakultas Ilmu Komputer UDINUS bersama Bengkel Koding selama periode Desember 2025 hingga Januari 2026.',
      en: 'Informatics Engineering (S1) Career Guidance Workshop hosted by the Faculty of Computer Science at UDINUS together with Bengkel Koding from December 2025 to January 2026.',
    },
    explanation: {
      id: 'Disahkan oleh Ketua Program Studi Teknik Informatika S1 (Dr. Edy Mulyanto, S.Si, M.Kom), program bimbingan karir Bengkel Koding ini membekali mahasiswa tingkat akhir dengan standar praktik pengembangan perangkat lunak siap industri, penyusunan portofolio teknis, serta persiapan menghadapi proses rekrutmen rekayasa perangkat lunak.',
      en: 'Endorsed by the Head of the Informatics Engineering Study Program (Dr. Edy Mulyanto, S.Si, M.Kom), this Bengkel Koding career workshop equips graduating computer science students with industry software engineering practices, technical portfolio preparation, and engineering recruitment readiness.',
    },
    signatory: 'Dr. Edy Mulyanto, S.Si, M.Kom (Kaprodi Teknik Informatika - S1 UDINUS)',
    pdfUrl: '/certificates/sertifikat-workshop-bengkel-koding-udinus.pdf',
    pdfFileName: 'Muhammad-Irfan-Setiawan-Workshop-Bengkel-Koding-UDINUS.pdf',
    previews: [
      {
        src: '/certificates/preview-workshop-bengkel-koding.jpg',
        width: 1400,
        height: 990,
        label: {
          id: 'Sertifikat Workshop',
          en: 'Workshop Certificate',
        },
        alt: {
          id: 'Sertifikat Workshop Bimbingan Karir TI-S1 Bengkel Koding FIK UDINUS milik Muhammad Irfan S.',
          en: 'Bengkel Koding FIK UDINUS Career Guidance Workshop certificate awarded to Muhammad Irfan S.',
        },
      },
    ],
    highlights: {
      id: [
        'Diselenggarakan selama 5 minggu (20 Desember 2025 - 26 Januari 2026) oleh FIK UDINUS dan Bengkel Koding.',
        'Pembekalan standar praktik pengembangan aplikasi, struktur portofolio, dan kesiapan karier lulusan TI-S1.',
        'Sertifikat resmi bernomor 0114/G.12/UDN-02/I/2026 dan disahkan oleh Kaprodi Teknik Informatika S1.',
      ],
      en: [
        'Conducted over 5 weeks (December 20, 2025 - January 26, 2026) by FIK UDINUS and Bengkel Koding.',
        'Focused on practical application engineering standards, technical portfolio structure, and career readiness.',
        'Official certificate numbered 0114/G.12/UDN-02/I/2026, signed by the Head of Informatics Engineering (S1).',
      ],
    },
    topics: ['Bimbingan Karir TI-S1', 'Bengkel Koding', 'Software Engineering', 'Career Readiness'],
  },
  {
    id: 'bnsp-web-dev',
    category: 'engineering',
    featured: false,
    accent: 'blue',
    certificateNumber: null,
    shortLabel: {
      id: 'Sertifikasi BNSP',
      en: 'BNSP Certification',
    },
    title: {
      id: 'Sertifikasi Kompetensi Skema Web Development',
      en: 'Web Development Competency Scheme Certification',
    },
    issuer: {
      id: 'Badan Nasional Sertifikasi Profesi (BNSP)',
      en: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    },
    date: {
      id: '2026',
      en: '2026',
    },
    highlightMetric: {
      id: 'Terverifikasi BNSP • SKKNI',
      en: 'Verified by BNSP • SKKNI',
    },
    summary: {
      id: 'Pengujian kompetensi nasional berbasis standar SKKNI mencakup perancangan arsitektur web, penulisan kode terstruktur, dan implementasi aplikasi.',
      en: 'National occupational competency assessment (SKKNI) covering web architecture, structured coding practices, and application delivery.',
    },
    explanation: {
      id: 'Sertifikasi profesi nasional di bawah Badan Nasional Sertifikasi Profesi (BNSP) pada skema Web Development. Menguji penerapan standar kerja pengembangan aplikasi web secara menyeluruh mulai dari struktur kode, integrasi basis data, pengujian fungsional, hingga dokumentasi aplikasi.',
      en: 'National occupational certification under the Indonesian Professional Certification Authority (BNSP) for the Web Development scheme. Assesses end-to-end web application delivery including structured code, database integration, functional testing, and documentation.',
    },
    signatory: null,
    pdfUrl: null,
    pdfFileName: null,
    previews: [],
    highlights: {
      id: [
        'Berbasis Standar Kompetensi Kerja Nasional Indonesia (SKKNI) bidang Web Development.',
        'Mencakup perancangan antarmuka, logika backend, pengelolaan basis data, dan pengujian terstruktur.',
        'Salinan resmi sertifikasi BNSP tersedia untuk ditunjukkan saat proses rekrutmen.',
      ],
      en: [
        'Assessed against the Indonesian National Work Competency Standards (SKKNI) for Web Development.',
        'Covers interface engineering, backend logic, relational database handling, and structured testing.',
        'Official BNSP credential copy is available on request during recruitment.',
      ],
    },
    topics: ['SKKNI', 'Web Development', 'Structured Code', 'BNSP 2026'],
  },
];
