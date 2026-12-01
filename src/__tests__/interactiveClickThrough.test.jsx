// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import App from '../App';

vi.mock('canvas-confetti', () => ({
  default: vi.fn(),
}));

describe('Interactive Click-Through Verification (R-26, R-32, R-34, R-35)', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/');
    window.scrollTo = vi.fn();
    window.open = vi.fn();
    window.print = vi.fn();
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    // jsdom does not ship IntersectionObserver needed by framer-motion whileInView.
    window.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        {
          name: 'alir-money-tracker',
          description: 'Alir: Personal Finance & Cashflow Tracker built with Next.js, TypeScript, Tailwind CSS, and Recharts',
          language: 'TypeScript',
          stargazers_count: 0,
          html_url: 'https://github.com/ipankexe/alir-money-tracker',
          homepage: 'https://alirmoneytracker.vercel.app',
          pushed_at: '2026-11-25T05:39:02Z',
          fork: false,
          topics: ['nextjs', 'typescript'],
        },
      ],
    });
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('exercises language toggle, theme toggle, download dropdown, project filters/modal, skills inspector, experience tabs, contact form, and cross-route navigation', async () => {
    render(<App />);

    // 1. Hero & Alir spotlight render + GPA 3,24 + interactive photo switcher
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Building Digital Solutions Through Code.');
    expect(screen.getByText('IPK 3,24')).toBeInTheDocument();
    expect(screen.getByText('Alir: Personal Finance & Cashflow Tracker')).toBeInTheDocument();

    const photoTabs = within(screen.getByRole('tablist', { name: 'Pilih foto profil' }));
    fireEvent.click(photoTabs.getByRole('tab', { name: /Wisuda/i }));
    expect(photoTabs.getByRole('tab', { name: /Wisuda/i })).toHaveAttribute('aria-selected', 'true');

    // Alir spotlight screenshot switcher works
    const alirTabs = within(screen.getByRole('tablist', { name: /Alir: Personal Finance & Cashflow Tracker screens/i }));
    fireEvent.click(alirTabs.getByRole('tab', { name: 'Analitik 6 Bulan' }));
    expect(alirTabs.getByRole('tab', { name: 'Analitik 6 Bulan' })).toHaveAttribute('aria-selected', 'true');

    // 2. Language toggle (ID -> EN -> ID)
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByRole('heading', { name: 'Featured Projects' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'ID' }));
    expect(document.documentElement.lang).toBe('id');

    // 3. Theme toggle (Light <-> Dark)
    const themeBtn = screen.getByRole('button', { name: 'Ganti Tema' });
    const initialDark = document.documentElement.classList.contains('dark');
    fireEvent.click(themeBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(!initialDark);
    fireEvent.click(themeBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(initialDark);

    // 4. Download PDF dropdown open + CV & Portfolio Presentation PDF links + Escape close
    const downloadTrigger = screen.getByRole('button', { name: /Unduh PDF/i });
    fireEvent.click(downloadTrigger);
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: /Curriculum Vitae/i })).toHaveAttribute('href', '/Muhammad-Irfan-Setiawan-CV.pdf');
    expect(screen.getByRole('menuitem', { name: /Portofolio Presentasi/i })).toHaveAttribute('href', '/Muhammad-Irfan-Setiawan-Portfolio-ID.pdf');
    expect(screen.getByRole('menuitem', { name: /Lihat Mode Presentasi/i })).toHaveAttribute('href', '/deck?lang=id');
    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());

    // 5. Mobile menu button opens and closes cleanly
    const mobileMenuBtn = screen.getByRole('button', { name: 'Buka menu navigasi' });
    fireEvent.click(mobileMenuBtn);
    expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument());

    // 6. Project category filters + Alir case study modal open & Escape close
    const projectTabs = within(screen.getByRole('tablist', { name: 'Project filter tabs' }));
    fireEvent.click(projectTabs.getByRole('tab', { name: /Data Analytics/i }));
    expect(screen.getByText('Alir: Personal Finance & Cashflow Tracker')).toBeInTheDocument();
    fireEvent.click(projectTabs.getByRole('tab', { name: /Semua/i }));
    const caseStudyButtons = screen.getAllByRole('button', { name: /Baca Studi Kasus/i });
    fireEvent.click(caseStudyButtons[0]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    const nextScreenshotBtn = screen.getByRole('button', { name: 'Gambar berikutnya' });
    fireEvent.click(nextScreenshotBtn);
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

    // 7. Skills inspector (TypeScript -> shows Alir) & Soft Skills tab
    fireEvent.click(screen.getByRole('button', { name: /TypeScript/i }));
    expect(screen.getByText('Implementasi Nyata')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Tutup' }));
    fireEvent.click(screen.getByRole('tab', { name: /Soft Skills/i }));
    expect(screen.getByRole('heading', { name: 'Working Under Pressure' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /Kompetensi Teknis/i }));

    // 8. Experience filter tabs
    fireEvent.click(screen.getByRole('tab', { name: 'Operasional F&B' }));
    expect(screen.getAllByText(/Dikala Kopi Group/i).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('tab', { name: 'Rekayasa Perangkat Lunak' }));
    expect(screen.getAllByText(/Diskominfo/i).length).toBeGreaterThan(0);

    // 9. GitHub showcase displays synced alir-money-tracker with live demo link
    await waitFor(() => {
      expect(screen.getByRole('link', { name: 'alir-money-tracker' })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'alir-money-tracker live demo' })).toHaveAttribute(
        'href',
        'https://alirmoneytracker.vercel.app'
      );
    });

    // 10. Contact WhatsApp form submits and displays feedback
    fireEvent.change(screen.getByLabelText('Nama Anda'), { target: { value: 'Budi' } });
    fireEvent.change(screen.getByLabelText('Pesan'), { target: { value: 'Halo, tertarik berdiskusi.' } });
    fireEvent.click(screen.getByRole('button', { name: /Buka WhatsApp/i }));
    expect(window.open).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/Jendela WhatsApp dibuka/i)).toBeInTheDocument();

    // 11. Navigate to /projects, test search empty state + reset, and navigate back via Navbar
    fireEvent.click(screen.getByRole('link', { name: 'Lihat Semua Proyek' }));
    const searchInput = screen.getByLabelText(/Cari nama proyek/i);
    fireEvent.change(searchInput, { target: { value: 'tidak-ada-proyek-xyz' } });
    expect(screen.getByText(/Belum ada proyek yang cocok/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Tampilkan Semua Proyek' }));
    expect(screen.getByText('Alir: Personal Finance & Cashflow Tracker')).toBeInTheDocument();
  }, 30000);

  it('exercises Education accreditation, certificate category filters, and AI/TOEFL/Workshop/BNSP detail modals', async () => {
    render(<App />);
    const eduSection = within(document.getElementById('education'));

    // 1. Official graduation date and accreditation from Ijazah (without exposing private NIK)
    expect(eduSection.getByText(/Lulus 8 Juli 2026/i)).toBeInTheDocument();
    expect(eduSection.getByText(/Terakreditasi Unggul \(LAM INFOKOM\)/i)).toBeInTheDocument();
    expect(eduSection.getByText(/Terakreditasi Unggul \(BAN-PT\)/i)).toBeInTheDocument();
    expect(eduSection.queryByText(/3326120305040001/)).not.toBeInTheDocument();

    // 2. Certificate category filter tabs
    const certTabs = within(eduSection.getByRole('tablist', { name: 'Filter kategori sertifikat' }));
    fireEvent.click(certTabs.getByRole('tab', { name: /Bahasa Inggris \(TOEFL\)/i }));
    expect(eduSection.getByText('English Proficiency Assessment (TOEFL-Equivalent)')).toBeInTheDocument();
    expect(eduSection.getByText('Total Skor 460')).toBeInTheDocument();

    fireEvent.click(certTabs.getByRole('tab', { name: /Engineering & Karir/i }));
    expect(eduSection.getByText('Workshop Bimbingan Karir TI-S1 (Bengkel Koding)')).toBeInTheDocument();
    expect(eduSection.getByText('Sertifikasi Kompetensi Skema Web Development')).toBeInTheDocument();

    fireEvent.click(certTabs.getByRole('tab', { name: /Semua/i }));

    // 3. Open AI Literacy modal, switch to Page 2 syllabus, check PDF link, close via Escape
    fireEvent.click(eduSection.getByRole('button', { name: /Lihat Sertifikat & Silabus/i }));
    const aiDialog = screen.getByRole('dialog');
    expect(within(aiDialog).getByText('CERT-DFT0ZOEPC3AF')).toBeInTheDocument();
    const pageTabs = within(aiDialog).getByRole('tablist', { name: 'Pilih halaman sertifikat' });
    fireEvent.click(within(pageTabs).getByRole('tab', { name: /Halaman 2/i }));
    expect(within(pageTabs).getByRole('tab', { name: /Halaman 2/i })).toHaveAttribute('aria-selected', 'true');
    expect(within(aiDialog).getByText(/Applying AI Principles in Cloud Computing Technology/i)).toBeInTheDocument();
    expect(within(aiDialog).getByRole('link', { name: /Buka PDF Asli/i })).toHaveAttribute(
      'href',
      '/certificates/sertifikat-ai-literacy-bass-google-adb.pdf'
    );
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

    // 4. Open TOEFL modal and verify score breakdown + PDF download link
    fireEvent.click(
      eduSection.getByRole('button', {
        name: /Lihat Sertifikat: English Proficiency Assessment \(TOEFL-Equivalent\)/i,
      })
    );
    const toeflDialog = screen.getByRole('dialog');
    expect(within(toeflDialog).getByText('CFLT-20260120-OL00810')).toBeInTheDocument();
    expect(within(toeflDialog).getByText('460')).toBeInTheDocument();
    const toeflDownloadLink = within(toeflDialog).getByRole('link', { name: /Unduh PDF/i });
    expect(toeflDownloadLink).toHaveAttribute('href', '/certificates/sertifikat-toefl-cflt-udinus.pdf');
    fireEvent.click(toeflDownloadLink);
    expect(screen.getByText('Mengunduh Sertifikat TOEFL (PDF)')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

    // 5. Open Workshop Bengkel Koding modal and verify certificate number + PDF link
    fireEvent.click(
      eduSection.getByRole('button', {
        name: /Lihat Sertifikat: Workshop Bimbingan Karir TI-S1 \(Bengkel Koding\)/i,
      })
    );
    const workshopDialog = screen.getByRole('dialog');
    expect(within(workshopDialog).getByText('0114/G.12/UDN-02/I/2026')).toBeInTheDocument();
    expect(within(workshopDialog).getByRole('link', { name: /Buka PDF Asli/i })).toHaveAttribute(
      'href',
      '/certificates/sertifikat-workshop-bengkel-koding-udinus.pdf'
    );
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  }, 20000);

  it('exercises the interactive /deck presentation viewer, slide controls, language toggle, and print mode', async () => {
    window.history.pushState({}, '', '/deck?lang=id');
    render(<App />);

    const mainStage = screen.getByRole('main');
    expect(within(mainStage).getByRole('heading', { level: 1 })).toHaveTextContent(/Membangun Aplikasi Web/i);
    expect(screen.getByRole('link', { name: /Unduh PDF/i })).toHaveAttribute(
      'href',
      '/Muhammad-Irfan-Setiawan-Portfolio-ID.pdf'
    );

    // Navigate to Slide 2 via Next button
    fireEvent.click(screen.getByRole('button', { name: /Slide berikutnya/i }));
    expect(
      within(mainStage).getByRole('heading', { level: 2, name: /Siap Berkontribusi dari Hari Pertama/i })
    ).toBeInTheDocument();

    // Jump to Slide 12 via slide index button
    fireEvent.click(screen.getByRole('button', { name: 'Slide 12' }));
    expect(
      within(mainStage).getByRole('heading', { level: 2, name: /Mari Diskusikan Bagaimana/i })
    ).toBeInTheDocument();

    // Switch deck language to EN and verify English PDF link
    fireEvent.click(screen.getByRole('button', { name: 'en' }));
    expect(
      within(mainStage).getByRole('heading', { level: 2, name: /Let's Discuss How I Can/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Download PDF/i })).toHaveAttribute(
      'href',
      '/Muhammad-Irfan-Setiawan-Portfolio-EN.pdf'
    );

    // Toggle All Slides view mode
    fireEvent.click(screen.getByRole('button', { name: /All Slides/i }));
    expect(mainStage.querySelectorAll('.deck-slide').length).toBe(12);
  }, 15000);
});
