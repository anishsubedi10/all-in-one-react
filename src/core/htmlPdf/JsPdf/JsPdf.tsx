import { useRef } from 'react';
import jsPDF from 'jspdf';
import { template } from '../utils/template';
// import ReportTemplate from './ReportTemplate';

function JsPdf() {
    const reportTemplateRef = useRef(null);

    const handleGeneratePdf = () => {
        const doc = new jsPDF({
            format: 'a4',
            unit: 'px',
        });

        // Adding the fonts.
        // doc.setFont('Inter-Regular', 'normal');
        const reportTemplateElement = reportTemplateRef.current;
        debugger;

        doc.html(reportTemplateRef.current, {
            async callback(doc) {
                await doc.save('document');
            },
        });
    };

    return (
        <div>
            <button className="button" onClick={handleGeneratePdf}>
                Generate PDF
            </button>
            {/* <div ref={reportTemplateRef}>
        <ReportTemplate />
      </div> */}

            <iframe
                sandbox="sandbox"
                srcDoc={template}
                ref={reportTemplateRef}
            // title={tippaniData.subject}
            // className="card w-100 h-100"
            style={{ width: '100%', height: '500px', border: '1px solid #ccc' }}
            />


        </div>
    );
}

export default JsPdf;