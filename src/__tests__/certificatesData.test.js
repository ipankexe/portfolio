import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { academicRecord, certificates } from '../data/certificates';

const publicDir = path.resolve(process.cwd(), 'public');

describe('Certificates & Academic Record Data Integrity', () => {
  it('stores official UDINUS graduation and accreditation data without exposing private NIK or NPM', () => {
    const serialized = JSON.stringify(academicRecord);
    expect(academicRecord.graduationDate.id).toBe('Lulus 8 Juli 2026');
    expect(academicRecord.graduationDate.en).toBe('Graduated July 8, 2026');
    expect(serialized).toContain('LAM INFOKOM');
    expect(serialized).toContain('BAN-PT');
    expect(serialized).not.toContain('3326120305040001');
    expect(serialized).not.toContain('A11202214681');
    expect(serialized).not.toContain('061031552012026100422');
  });

  it('includes AI Literacy, TOEFL CFLT, Workshop Bengkel Koding, and BNSP certificates with zero em dashes', () => {
    const ids = certificates.map((c) => c.id);
    expect(ids).toEqual(['ai-literacy', 'toefl-cflt', 'workshop-bengkel-koding', 'bnsp-web-dev']);

    const serialized = JSON.stringify({ academicRecord, certificates });
    expect(serialized).not.toContain('—');
  });

  it('references existing PDF and preview image files in public/certificates/', () => {
    const withPdf = certificates.filter((c) => c.pdfUrl);
    expect(withPdf.length).toBe(3);

    for (const cert of withPdf) {
      const pdfFile = path.join(publicDir, cert.pdfUrl.replace(/^\//, ''));
      expect(fs.existsSync(pdfFile)).toBe(true);

      expect(cert.previews.length).toBeGreaterThan(0);
      for (const preview of cert.previews) {
        const imgFile = path.join(publicDir, preview.src.replace(/^\//, ''));
        expect(fs.existsSync(imgFile)).toBe(true);
        expect(preview.width).toBeGreaterThan(0);
        expect(preview.height).toBeGreaterThan(0);
      }
    }
  });

  it('contains exact AI Literacy 9-unit 16 JP syllabus and exact TOEFL CFLT score breakdown', () => {
    const aiCert = certificates.find((c) => c.id === 'ai-literacy');
    expect(aiCert.certificateNumber).toBe('CERT-DFT0ZOEPC3AF');
    expect(aiCert.competencies).toHaveLength(9);
    expect(aiCert.totalDuration).toBe('16 JP');

    const toeflCert = certificates.find((c) => c.id === 'toefl-cflt');
    expect(toeflCert.certificateNumber).toBe('CFLT-20260120-OL00810');
    expect(toeflCert.scoreBreakdown.map((s) => s.score)).toEqual([48, 47, 43, 460]);

    const workshopCert = certificates.find((c) => c.id === 'workshop-bengkel-koding');
    expect(workshopCert.certificateNumber).toBe('0114/G.12/UDN-02/I/2026');
  });
});
