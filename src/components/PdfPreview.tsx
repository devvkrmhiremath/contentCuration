import React, { useRef, useState } from 'react';
import { TrainingItem } from '../types';
import { generatePdfFromDom, generatePreviewHtml } from '../services/pdfService';

interface PdfPreviewProps {
  items: TrainingItem[];
  onClose: () => void;
}

export const PdfPreview: React.FC<PdfPreviewProps> = ({ items, onClose }) => {
  const documentRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleDownload = async () => {
    if (!documentRef.current) return;
    setIsExporting(true);
    try {
      await generatePdfFromDom(documentRef.current);
    } finally {
      setIsExporting(false);
    }
  };

  const previewHtml = generatePreviewHtml(items);

  return (
    <div className="pdf-preview-overlay">
      <div className="pdf-preview-header">
        <h2>📄 PDF Preview — {items.length} Training(s)</h2>
        <div className="pdf-preview-actions">
          <button className="btn-secondary" onClick={onClose} id="back-to-chat-button" disabled={isExporting}>
            ← Back to Chat
          </button>
          <button className="btn-primary" onClick={handleDownload} id="download-pdf-button" disabled={isExporting}>
            {isExporting ? 'Generating...' : '⬇ Generate & Download PDF'}
          </button>
        </div>
      </div>
      <div className="pdf-preview-body">
        <div 
          className={`pdf-preview-document ${isExporting ? 'exporting' : ''}`}
          ref={documentRef}
        >
          <div dangerouslySetInnerHTML={{ __html: previewHtml }} />
        </div>
      </div>
    </div>
  );
};
