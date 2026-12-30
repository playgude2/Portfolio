'use client';

import { useState, useCallback } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { VscChevronLeft, VscChevronRight } from 'react-icons/vsc';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

export default function ResumePDFViewer() {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);

  const onDocumentLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setPageNumber(1);
  }, []);

  return (
    <>
      {numPages > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.82rem' }}>
          <button
            onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
            disabled={pageNumber <= 1}
            style={{
              background: 'var(--article-bg)',
              border: '1px solid var(--explorer-border)',
              borderRadius: '4px',
              padding: '0.25rem 0.5rem',
              cursor: pageNumber <= 1 ? 'not-allowed' : 'pointer',
              color: 'var(--text-color)',
              opacity: pageNumber <= 1 ? 0.4 : 1,
            }}
          >
            <VscChevronLeft size={14} />
          </button>
          <span style={{ opacity: 0.7 }}>Page {pageNumber} / {numPages}</span>
          <button
            onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
            disabled={pageNumber >= numPages}
            style={{
              background: 'var(--article-bg)',
              border: '1px solid var(--explorer-border)',
              borderRadius: '4px',
              padding: '0.25rem 0.5rem',
              cursor: pageNumber >= numPages ? 'not-allowed' : 'pointer',
              color: 'var(--text-color)',
              opacity: pageNumber >= numPages ? 0.4 : 1,
            }}
          >
            <VscChevronRight size={14} />
          </button>
        </div>
      )}

      <div
        style={{
          border: '1px solid var(--explorer-border)',
          borderRadius: '6px',
          overflow: 'auto',
          background: '#525659',
          display: 'flex',
          justifyContent: 'safe center',
          padding: '1.5rem',
          maxHeight: 'calc(100vh - 260px)',
        }}
      >
        <Document
          file="/Pranav_Laygude_Resume.pdf"
          onLoadSuccess={onDocumentLoadSuccess}
          loading={
            <div style={{ color: '#fff', padding: '2rem', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.85rem' }}>
              Loading resume...
            </div>
          }
          error={
            <div style={{ color: '#fff', padding: '2rem', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.85rem' }}>
              Failed to load PDF.{' '}
              <a href="/Pranav_Laygude_Resume.pdf" target="_blank" rel="noopener noreferrer" style={{ color: '#58a6ff' }}>
                Open in new tab
              </a>
            </div>
          }
        >
          <Page
            pageNumber={pageNumber}
            renderTextLayer={true}
            renderAnnotationLayer={true}
          />
        </Document>
      </div>
    </>
  );
}
