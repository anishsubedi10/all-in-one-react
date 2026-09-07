import React, { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";

interface EsewaData {
    eSewa_id: string;
    name: string;
}

const QR_REGION_ID = "qr-reader-region";

type ViewState = "idle" | "scanning" | "scanned";

const QrScan: React.FC = () => {
    const [view, setView] = useState<ViewState>("idle");
    const [formData, setFormData] = useState<EsewaData>({
        eSewa_id: "",
        name: "",
    });
    const [error, setError] = useState<string | null>(null);
    const scannerRef = useRef<Html5Qrcode | null>(null);

    const startScan = async () => {
        setError(null);
        setView("scanning");

        // Html5Qrcode needs the target element to exist in the DOM first,
        // so let React render the "scanning" view before creating the scanner.
        await new Promise((resolve) => setTimeout(resolve, 0));

        const scanner = new Html5Qrcode(QR_REGION_ID);
        scannerRef.current = scanner;

        try {
            await scanner.start(
                { facingMode: "environment" },
                { fps: 10, qrbox: { width: 250, height: 250 } },
                (decodedText) => {
                    handleScanSuccess(decodedText);
                },
                () => {
                    // ignore per-frame scan failures (no QR in view yet)
                }
            );
        } catch (err) {
            setError("Unable to access camera. Please check permissions.");
            setView("idle");
        }
    };

    const stopCamera = async () => {
        if (scannerRef.current) {
            try {
                await scannerRef.current.stop();
                await scannerRef.current.clear();
            } catch {
                // ignore stop errors
            }
            scannerRef.current = null;
        }
    };

    const cancelScan = async () => {
        await stopCamera();
        setView("idle");
    };

    const rescan = () => {
        setFormData({ eSewa_id: "", name: "" });
        startScan();
    };

    const handleScanSuccess = async (decodedText: string) => {
        try {
            const parsed: EsewaData = JSON.parse(decodedText);
            debugger;
            if (parsed.eSewa_id && parsed.name) {
                await stopCamera();
                setFormData(parsed);
                setView("scanned");
            } else {
                setError("QR code does not contain valid Esewa data.");
                await cancelScan();
            }
        } catch {
            setError("Invalid QR code format.");
            await cancelScan();
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Submitted:", formData);
        alert(
            `Submitted:\nAnish Pay ID: ${formData.eSewa_id}\nName: ${formData.name}`
        );
    };

    // Cleanup camera on unmount
    useEffect(() => {
        return () => {
            if (scannerRef.current) {
                scannerRef.current.stop().catch(() => { });
            }
        };
    }, []);

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Anish Pay</h2>

            {error && <p style={styles.error}>{error}</p>}

            {view === "idle" && (
                <button style={styles.button} onClick={startScan}>
                    Scan QR Code
                </button>
            )}

            {view === "scanning" && (
                <div>
                    <div id={QR_REGION_ID} style={styles.qrRegion} />
                    <button style={styles.cancelButton} onClick={cancelScan}>
                        Cancel Scan
                    </button>
                </div>
            )}

            {view === "scanned" && (
                <form onSubmit={handleSubmit} style={styles.form}>
                    <label style={styles.label}>
                        Anish Pay ID
                        <input
                            type="text"
                            name="eSewa_id"
                            value={formData.eSewa_id}
                            onChange={handleChange}
                            style={styles.input}
                        />
                    </label>

                    <label style={styles.label}>
                        Name
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            style={styles.input}
                        />
                    </label>

                    <button type="submit" style={styles.submitButton}>
                        Submit
                    </button>

                    <button
                        type="button"
                        onClick={rescan}
                        style={styles.rescanButton}
                    >
                        Scan Again
                    </button>
                </form>
            )}
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        maxWidth: 400,
        margin: "0 auto",
        padding: 24,
        fontFamily: "sans-serif",
        border: "1px solid #e0e0e0",
        borderRadius: 12,
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    },
    title: {
        textAlign: "center",
        marginBottom: 20,
        color: "#1a1a1a",
    },
    button: {
        width: "100%",
        padding: "10px 16px",
        backgroundColor: "#2563eb",
        color: "#fff",
        border: "none",
        borderRadius: 8,
        cursor: "pointer",
        fontSize: 16,
        marginBottom: 16,
    },
    cancelButton: {
        width: "100%",
        padding: "8px 16px",
        backgroundColor: "#ef4444",
        color: "#fff",
        border: "none",
        borderRadius: 8,
        cursor: "pointer",
        marginTop: 8,
    },
    qrRegion: {
        width: "100%",
    },
    error: {
        color: "#dc2626",
        textAlign: "center",
        marginBottom: 12,
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: 14,
        marginTop: 12,
    },
    label: {
        display: "flex",
        flexDirection: "column",
        fontSize: 14,
        color: "#333",
        gap: 6,
    },
    input: {
        padding: "8px 10px",
        borderRadius: 6,
        border: "1px solid #ccc",
        fontSize: 14,
    },
    submitButton: {
        padding: "10px 16px",
        backgroundColor: "#16a34a",
        color: "#fff",
        border: "none",
        borderRadius: 8,
        cursor: "pointer",
        fontSize: 16,
        marginTop: 8,
    },
    rescanButton: {
        padding: "10px 16px",
        backgroundColor: "transparent",
        color: "#2563eb",
        border: "1px solid #2563eb",
        borderRadius: 8,
        cursor: "pointer",
        fontSize: 14,
    },
};

export default QrScan;