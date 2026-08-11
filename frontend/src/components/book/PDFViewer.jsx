import React, { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";
import { FiChevronLeft, FiChevronRight, FiZoomIn, FiZoomOut } from "react-icons/fi";
import bookApi from "../../api/bookApi";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

const PDFViewer = ({ fileUrl, bookId }) => {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.1);
  const [error, setError] = useState(false);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  useEffect(() => {
    // Track reading progress silently as user flips pages
    if (bookId && numPages) {
      const progress = Math.round((pageNumber / numPages) * 100);
      bookApi.trackReading(bookId, progress).catch(() => {});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageNumber, numPages]);

  if (error) {
    return (
      <div className="glass-card p-10 text-center">
        <p className="text-vault-muted">Unable to load PDF preview. You can still download the book.</p>
      </div>
    );
  }

  return (
    <div className="glass-card p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-vault-border">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
            disabled={pageNumber <= 1}
            className="p-2 rounded-lg bg-vault-surface border border-vault-border text-vault-muted hover:text-white disabled:opacity-30 transition-all"
          >
            <FiChevronLeft size={16} />
          </button>
          <span className="text-sm text-vault-text font-mono px-2">
            Page {pageNumber} {numPages ? `/ ${numPages}` : ""}
          </span>
          <button
            onClick={() => setPageNumber((p) => Math.min(numPages || p, p + 1))}
            disabled={numPages && pageNumber >= numPages}
            className="p-2 rounded-lg bg-vault-surface border border-vault-border text-vault-muted hover:text-white disabled:opacity-30 transition-all"
          >
            <FiChevronRight size={16} />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setScale((s) => Math.max(0.6, s - 0.15))}
            className="p-2 rounded-lg bg-vault-surface border border-vault-border text-vault-muted hover:text-white transition-all"
          >
            <FiZoomOut size={16} />
          </button>
          <span className="text-xs text-vault-muted font-mono w-12 text-center">{Math.round(scale * 100)}%</span>
          <button
            onClick={() => setScale((s) => Math.min(2, s + 0.15))}
            className="p-2 rounded-lg bg-vault-surface border border-vault-border text-vault-muted hover:text-white transition-all"
          >
            <FiZoomIn size={16} />
          </button>
        </div>
      </div>

      <div className="flex justify-center overflow-auto max-h-[70vh] bg-vault-bg rounded-xl p-4">
        <Document
          file={fileUrl}
          onLoadSuccess={onDocumentLoadSuccess}
          onLoadError={() => setError(true)}
          loading={<p className="text-vault-muted text-sm py-10">Loading PDF...</p>}
        >
          <Page pageNumber={pageNumber} scale={scale} renderAnnotationLayer={false} />
        </Document>
      </div>
    </div>
  );
};

export default PDFViewer;
