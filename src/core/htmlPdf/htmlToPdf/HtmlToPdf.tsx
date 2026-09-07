
import React, { useRef, useState } from "react";
import html2pdf from "html2pdf.js";

type PageSize = "A4" | "A5" | "LETTER" | "LEGAL";

interface PdfSettings {
    pageSize: PageSize;
    orientation: "portrait" | "landscape";
    scale: number;

    marginTop: number;
    marginRight: number;
    marginBottom: number;
    marginLeft: number;
}

interface HtmlToPdfProps {
    htmlContent: string;
    fileName?: string;
}

const PAGE_SIZES = {
    A4: "a4",
    A5: "a5",
    LETTER: "letter",
    LEGAL: "legal",
};

const HtmlToPdf: React.FC<HtmlToPdfProps> = ({
    htmlContent,
    fileName = "document.pdf",
}) => {
    const contentRef = useRef<HTMLDivElement>(null);

    const [settings, setSettings] = useState<PdfSettings>({
        pageSize: "A4",
        orientation: "portrait",
        scale: 1,
        marginTop: 10,
        marginRight: 10,
        marginBottom: 10,
        marginLeft: 10,
    });

    const [pdfUrl, setPdfUrl] = useState<string | null>(null);

    const updateSetting = <K extends keyof PdfSettings>(
        key: K,
        value: PdfSettings[K]
    ) => {
        setSettings((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const generatePdf = async () => {
        if (!contentRef.current) return;

        const options = {
            margin: [
                settings.marginTop,
                settings.marginRight,
                settings.marginBottom,
                settings.marginLeft,
            ],

            filename: fileName,

            image: {
                type: "jpeg",
                quality: 1,
            },

            html2canvas: {
                scale: settings.scale,
                useCORS: true,
                logging: false,
            },

            jsPDF: {
                unit: "mm",
                format: PAGE_SIZES[settings.pageSize],
                orientation: settings.orientation,
            },

            pagebreak: {
                mode: ["css", "legacy"],
            },
        };

        const worker = html2pdf()
            .set(options)
            .from(contentRef.current);

        // Generate PDF Blob
        const blob = await worker.outputPdf("blob");

        const url = URL.createObjectURL(blob);

        // Remove previous preview URL
        if (pdfUrl) {
            URL.revokeObjectURL(pdfUrl);
        }

        setPdfUrl(url);
    };

    const downloadPdf = async () => {
        if (!contentRef.current) return;
        debugger;

        const options = {
            margin: [
                settings.marginTop,
                settings.marginRight,
                settings.marginBottom,
                settings.marginLeft,
            ],

            filename: fileName,

            image: {
                type: "jpeg",
                quality: 1,
            },

            html2canvas: {
                scale: settings.scale,
                useCORS: true,
            },

            jsPDF: {
                unit: "mm",
                format: PAGE_SIZES[settings.pageSize],
                orientation: settings.orientation,
            },

            pagebreak: {
                mode: ["css", "legacy"],
            },
        };

        await html2pdf()
            .set(options)
            .from(contentRef.current)
            .save();
    };

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                gap: 20,
            }}
        >
            {/* SETTINGS */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 15,
                    padding: 20,
                    border: "1px solid #ddd",
                    borderRadius: 8,
                }}
            >
                {/* PAGE SIZE */}
                <label>
                    Page Size

                    <select
                        value={settings.pageSize}
                        onChange={(e) =>
                            updateSetting(
                                "pageSize",
                                e.target.value as PageSize
                            )
                        }
                    >
                        <option value="A4">A4</option>
                        <option value="A5">A5</option>
                        <option value="LETTER">Letter</option>
                        <option value="LEGAL">Legal</option>
                    </select>
                </label>

                {/* ORIENTATION */}
                <label>
                    Orientation

                    <select
                        value={settings.orientation}
                        onChange={(e) =>
                            updateSetting(
                                "orientation",
                                e.target.value as
                                    | "portrait"
                                    | "landscape"
                            )
                        }
                    >
                        <option value="portrait">Portrait</option>
                        <option value="landscape">Landscape</option>
                    </select>
                </label>

                {/* SCALE */}
                <label>
                    Scale: {Math.round(settings.scale * 100)}%

                    <input
                        type="range"
                        min="0.5"
                        max="1.5"
                        step="0.05"
                        value={settings.scale}
                        onChange={(e) =>
                            updateSetting(
                                "scale",
                                Number(e.target.value)
                            )
                        }
                    />
                </label>

                {/* MARGIN TOP */}
                <label>
                    Top Margin (mm)

                    <input
                        type="number"
                        min="0"
                        value={settings.marginTop}
                        onChange={(e) =>
                            updateSetting(
                                "marginTop",
                                Number(e.target.value)
                            )
                        }
                    />
                </label>

                {/* MARGIN RIGHT */}
                <label>
                    Right Margin (mm)

                    <input
                        type="number"
                        min="0"
                        value={settings.marginRight}
                        onChange={(e) =>
                            updateSetting(
                                "marginRight",
                                Number(e.target.value)
                            )
                        }
                    />
                </label>

                {/* MARGIN BOTTOM */}
                <label>
                    Bottom Margin (mm)

                    <input
                        type="number"
                        min="0"
                        value={settings.marginBottom}
                        onChange={(e) =>
                            updateSetting(
                                "marginBottom",
                                Number(e.target.value)
                            )
                        }
                    />
                </label>

                {/* MARGIN LEFT */}
                <label>
                    Left Margin (mm)

                    <input
                        type="number"
                        min="0"
                        value={settings.marginLeft}
                        onChange={(e) =>
                            updateSetting(
                                "marginLeft",
                                Number(e.target.value)
                            )
                        }
                    />
                </label>
            </div>

            {/* ACTIONS */}
            <div style={{ display: "flex", gap: 10 }}>
                <button onClick={generatePdf}>
                    Generate Preview
                </button>

                <button onClick={downloadPdf}>
                    Download PDF
                </button>
            </div>

            {/* HTML CONTENT */}
            <div
                ref={contentRef}
                style={{
                    background: "white",
                    padding: 0,
                }}
                dangerouslySetInnerHTML={{
                    __html: htmlContent,
                }}
            />

            {/* PDF PREVIEW */}
            {pdfUrl && (
                <iframe
                    title="PDF Preview"
                    src={pdfUrl}
                    style={{
                        width: "100%",
                        height: "800px",
                        border: "1px solid #ddd",
                    }}
                />
            )}
        </div>
    );
};

export default HtmlToPdf;

