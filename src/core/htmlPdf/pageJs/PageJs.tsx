import { useRef, useState } from 'react';
import { Previewer } from 'pagedjs';
import { template } from '../utils/template';

export function PagedHtmlToPdf() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [margin, setMargin] = useState({ top: 10, right: 10, bottom: 15, left: 10 });
  const [zoom, setZoom] = useState(1);

  const renderPreview = async () => {
    if (!containerRef.current) return;
    containerRef.current.innerHTML = ''; // clear previous render

    const dynamicCss = `
      @page {
        size: A4;
        margin: ${margin.top}mm ${margin.right}mm ${margin.bottom}mm ${margin.left}mm;
      }
    `;
    const blob = new Blob([dynamicCss], { type: 'text/css' });
    const cssUrl = URL.createObjectURL(blob);

    const previewer = new Previewer();
    await previewer.preview(template, [cssUrl] );

    containerRef.current.style.transform = `scale(${zoom})`;
    containerRef.current.style.transformOrigin = 'top center';

    URL.revokeObjectURL(cssUrl);
  };

  const handlePrint = () => window.print();
 
  return (
    <>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
        <label>
          Zoom (preview only):
          <input
            type="range" min={0.5} max={1.5} step={0.05}
            value={zoom}
            onChange={(e) => setZoom(parseFloat(e.target.value))}
          />
        </label>

        {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
          <label key={side}>
            {side} margin (mm):
            <input
              type="number" min={0} max={50}
              value={margin[side]}
              onChange={(e) =>
                setMargin((m) => ({ ...m, [side]: Number(e.target.value) }))
              }
            />
          </label>
        ))}

        <button onClick={renderPreview}>Apply</button>
      </div>

      {/* <div ref={containerRef} id="paged-preview" /> */}
      <iframe
        sandbox="sandbox"
        srcDoc={template}
        ref={containerRef}
        // title={tippaniData.subject}
        // className="card w-100 h-100"
      />
      <button onClick={handlePrint}>Print / Save as PDF</button>
    </>
  );
}