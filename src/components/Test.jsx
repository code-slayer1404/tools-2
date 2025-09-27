import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import "../styles/Test.css";

export default function Test() {
    const { t } = useLanguage();

    const [videoUrl, setVideoUrl] = useState("");
    const [languages, setLanguages] = useState([]);
    const [transcript, setTranscript] = useState("");
    const [translated, setTranslated] = useState("");
    const [loading, setLoading] = useState(false);
    const [customLang, setCustomLang] = useState("");

    // --- API Calls ---
    const fetchLanguages = async () => {
        if (!videoUrl) return;
        setLoading(true);
        try {
            const res = await fetch("http://localhost:5000/api/fetch_languages", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ video_url: videoUrl }),
            });
            const data = await res.json();
            if (data.languages) {
                setLanguages(data.languages);
            } else {
                setLanguages([]);
            }
        } catch (err) {
            console.error("Error fetching languages:", err);
        }
        setLoading(false);
    };

    const fetchTranscript = async (langCode) => {
        if (!videoUrl) return;
        setLoading(true);
        try {
            const res = await fetch("http://localhost:5000/api/fetch_transcript", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    video_url: videoUrl,
                    language_code: langCode,
                }),
            });
            const data = await res.json();
            if (data.transcript) {
                setTranscript(data.transcript);
                setTranslated(""); // reset old translation
            } else {
                setTranscript(t("transcript", "noTranscript"));
            }
        } catch (err) {
            console.error("Error fetching transcript:", err);
        }
        setLoading(false);
    };

    const translateTranscript = async () => {
        if (!transcript || !customLang) return;
        setLoading(true);
        try {
            const res = await fetch("http://localhost:5000/api/translate_transcript", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    transcript,
                    target_language: customLang,
                }),
            });
            const data = await res.json();
            if (data.translated_transcript) {
                setTranslated(data.translated_transcript);
            }
        } catch (err) {
            console.error("Error translating transcript:", err);
        }
        setLoading(false);
    };

    // --- Render ---
    return (
        <div className="container">
            <h1>{t("transcript", "transcript")}</h1>

            {/* Input URL */}
            <div className="card">
                <input
                    type="text"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder={t("transcript", "enterUrl")}
                />
                <button onClick={fetchLanguages} className="btn">
                    {t("transcript", "fetchLanguages")}
                </button>
            </div>

            {/* Available Languages */}
            {languages.length > 0 && (
                <div className="card">
                    <h2>{t("transcript", "availableTranscripts")}</h2>
                    <ul>
                        {languages.map((lang) => (
                            <li key={lang.language_code}>
                                <button
                                    className="btn"
                                    onClick={() => fetchTranscript(lang.language_code)}
                                >
                                    {lang.language} ({lang.language_code})
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Transcript */}
            {loading && <p>{t("transcript", "loading")}</p>}
            {transcript && !loading && (
                <div className="card">
                    <h2>{t("transcript", "transcript")}</h2>
                    <p>{transcript}</p>
                </div>
            )}

            {/* Custom Translation */}
            {transcript && (
                <div className="card">
                    <h2>{t("transcript", "customTranslation")}</h2>
                    <input
                        type="text"
                        value={customLang}
                        onChange={(e) => setCustomLang(e.target.value)}
                        placeholder={t("transcript", "placeholderLangCode")}
                    />
                    <button onClick={translateTranscript} className="btn">
                        {t("transcript", "translate")}
                    </button>
                </div>
            )}

            {/* Translated */}
            {translated && (
                <div className="card">
                    <h2>{t("transcript", "translate")}</h2>
                    <p>{translated}</p>
                </div>
            )}
        </div>
    );
}

