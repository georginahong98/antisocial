import React, { useState, useEffect } from 'react';
import Button from './Button';
import { generateExcuse, CATEGORIES, RELATIONS } from '../data/excuses';
import { analyzeInvitation } from '../utils/analyzer';
import './components.css';

const ExcuseGenerator = () => {
    const [invitation, setInvitation] = useState('');
    const [category, setCategory] = useState(CATEGORIES[0].id);
    const [relation, setRelation] = useState(RELATIONS[0].id);
    const [excuse, setExcuse] = useState('');
    const [copied, setCopied] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const [isAiGenerated, setIsAiGenerated] = useState(false);

    // History State
    const [showHistory, setShowHistory] = useState(false);
    const [history, setHistory] = useState([]);

    // Load history from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem('excuse_history');
        if (saved) {
            setHistory(JSON.parse(saved));
        }
    }, []);

    const saveToHistory = (newExcuse, promptText) => {
        const newItem = {
            id: Date.now(),
            date: new Date().toLocaleDateString(),
            excuse: newExcuse,
            prompt: promptText
        };
        const updated = [newItem, ...history];
        setHistory(updated);
        localStorage.setItem('excuse_history', JSON.stringify(updated));
    };

    const handleGenerate = async () => {
        setIsAnalyzing(true);
        setExcuse('');

        // 1. Analyze Invitation (Local Mock)
        let targetCategory = category;
        if (invitation.trim()) {
            const analysis = analyzeInvitation(invitation);
            if (analysis.category) {
                targetCategory = analysis.category;
                setCategory(targetCategory);
            }
        }

        // 2. Generate Excuse (Gemini AI or Local Fallback)
        const promptLabel = invitation.trim() || `Generated for ${relation} (${targetCategory})`;

        try {
            // Find labels for prompt context
            const catLabel = CATEGORIES.find(c => c.id === targetCategory)?.label || targetCategory;
            const relLabel = RELATIONS.find(r => r.id === relation)?.label || relation;

            // Call Gemini
            const aiResponse = await generateAIExcuse(invitation, relLabel, catLabel);

            if (aiResponse) {
                setExcuse(aiResponse);
                setIsAiGenerated(true);
                saveToHistory(aiResponse, promptLabel);
            } else {
                // Fallback to local
                console.log("Using local fallback");
                const localExcuse = generateExcuse(targetCategory, relation);
                setExcuse(localExcuse);
                setIsAiGenerated(false);
                saveToHistory(localExcuse, promptLabel);
            }
        } catch (err) {
            console.error("Generation failed", err);
            const localExcuse = generateExcuse(targetCategory, relation);
            setExcuse(localExcuse);
            setIsAiGenerated(false);
            saveToHistory(localExcuse, promptLabel);
        }

        setCopied(false);
        setIsAnalyzing(false);
    };

    const handleCopy = (text) => {
        if (!text) return;
        navigator.clipboard.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <div className="generator-card animate-fade-in">
            <div className="history-btn-wrapper">
                <Button variant="icon" onClick={() => setShowHistory(true)} title="View History">
                    🕒
                </Button>
            </div>

            <div className="form-group pb-4">
                <label className="label">Paste their text 💬</label>
                <textarea
                    className="text-area-input"
                    placeholder="e.g. 'Hey! Wanna grab drinks tonight?'"
                    value={invitation}
                    onChange={(e) => setInvitation(e.target.value)}
                    rows={3}
                />
            </div>

            <div className="form-row">
                <div className="form-group half-width">
                    <label className="label">Who asked?</label>
                    <select
                        className="select-input"
                        value={relation}
                        onChange={(e) => setRelation(e.target.value)}
                    >
                        {RELATIONS.map(r => (
                            <option key={r.id} value={r.id}>{r.label}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group half-width">
                    <label className="label">Category</label>
                    <select
                        className="select-input"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        {CATEGORIES.map(c => (
                            <option key={c.id} value={c.id}>{c.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            <Button
                onClick={handleGenerate}
                style={{ width: '100%' }}
                disabled={isAnalyzing}
            >
                {isAnalyzing ? "Asking AI..." : "Generate Excuse"}
            </Button>

            {excuse && (
                <div className="result-area animate-fade-in">
                    {isAiGenerated && <span className="ai-badge">✨ Gemini AI</span>}
                    <p className="excuse-text">"{excuse}"</p>
                    <div className="actions">
                        <span className="copy-feedback">
                            {copied ? "Copied!" : ""}
                        </span>
                        <Button variant="secondary" onClick={() => handleCopy(excuse)} style={{ padding: '6px 12px', fontSize: '0.9rem' }}>
                            Copy
                        </Button>
                    </div>
                </div>
            )}

            {/* History Overlay */}
            {showHistory && (
                <div className="history-overlay">
                    <div className="history-header">
                        <h3 className="history-title">History 📜</h3>
                        <Button variant="icon" onClick={() => setShowHistory(false)}>✕</Button>
                    </div>

                    <div className="history-list">
                        {history.length === 0 ? (
                            <div className="empty-history">No excuses yet! Start generating.</div>
                        ) : (
                            history.map(item => (
                                <div key={item.id} className="history-item" onClick={() => handleCopy(item.excuse)}>
                                    <span className="history-prompt">{item.prompt}</span>
                                    <div className="history-excuse">"{item.excuse}"</div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ExcuseGenerator;
