import React, { useState } from 'react';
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

    const handleGenerate = () => {
        setIsAnalyzing(true);

        // Simulate AI "thinking" delay
        setTimeout(() => {
            let targetCategory = category;

            // If user provided text, analyze it
            if (invitation.trim()) {
                const analysis = analyzeInvitation(invitation);
                if (analysis.category) {
                    targetCategory = analysis.category;
                    setCategory(targetCategory); // Update UI to show what we picked
                }
            }

            const newExcuse = generateExcuse(targetCategory, relation);
            setExcuse(newExcuse);
            setCopied(false);
            setIsAnalyzing(false);
        }, 800);
    };

    const handleCopy = () => {
        if (!excuse) return;
        navigator.clipboard.writeText(excuse).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <div className="generator-card animate-fade-in">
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
                {isAnalyzing ? "Analyzing Text..." : "Generate Excuse"}
            </Button>

            {excuse && (
                <div className="result-area animate-fade-in">
                    <p className="excuse-text">"{excuse}"</p>
                    <div className="actions">
                        <span className="copy-feedback">
                            {copied ? "Copied!" : ""}
                        </span>
                        <Button variant="secondary" onClick={handleCopy} style={{ padding: '6px 12px', fontSize: '0.9rem' }}>
                            Copy
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ExcuseGenerator;
