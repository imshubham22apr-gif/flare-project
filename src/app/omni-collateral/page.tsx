"use client";
import Link from 'next/link';
import { useState } from 'react';

export default function OmniCollateral() {
    const [borrowAmount, setBorrowAmount] = useState(1000);

    return (
        <div style={{ minHeight: '100vh', padding: '2rem' }}>
            <header style={{ display: 'flex', alignItems: 'center', marginBottom: '3rem' }}>
                <Link href="/" style={{ color: 'var(--text-dim)', marginRight: '1rem', display: 'flex', alignItems: 'center' }}>
                    ← Back
                </Link>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Omni-Collateral ₿</h1>
            </header>

            <main style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {/* Left: Collateral View */}
                <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ color: 'var(--secondary)' }}>Your Bitcoin Wallet</h3>
                        <span style={{ fontSize: '0.8rem', background: '#2ecc71', color: 'black', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold' }}>FDC Verified</span>
                    </div>

                    <div style={{ padding: '2rem', background: '#F7931A', borderRadius: '12px', color: 'black', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>10.00 BTC</div>
                        <div style={{ fontSize: '1rem', opacity: 0.9 }}>$650,000.00 USD</div>
                        <div style={{ position: 'absolute', top: '-10px', right: '-10px', fontSize: '5rem', opacity: 0.2 }}>₿</div>
                    </div>

                    <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-dim)', marginBottom: '0.5rem' }}>Address</div>
                        <div style={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh</div>
                    </div>
                </div>

                {/* Right: Borrow Action */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '2rem' }}>Borrow Cash</h2>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', color: 'var(--secondary)', marginBottom: '1rem' }}>
                            Borrow Amount: <span style={{ color: 'white', fontWeight: 'bold' }}>${borrowAmount}</span>
                        </label>
                        <input
                            type="range"
                            min="0"
                            max="300000"
                            step="1000"
                            value={borrowAmount}
                            onChange={(e) => setBorrowAmount(parseInt(e.target.value))}
                            style={{ width: '100%', accentColor: 'var(--primary)', height: '8px', borderRadius: '4px' }}
                        />
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ color: 'var(--text-dim)' }}>Collateral Required</span>
                            <span>{(borrowAmount / 30000).toFixed(4)} BTC</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ color: 'var(--text-dim)' }}>Interest Rate</span>
                            <span style={{ color: '#2ecc71' }}>2.5% APR</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'var(--text-dim)' }}>LTV</span>
                            <span>{Math.round((borrowAmount / 650000) * 100)}%</span>
                        </div>
                    </div>

                    <button className="btn-primary" style={{ width: '100%' }}>
                        Initiate Loan
                    </button>
                </div>
            </main>
        </div>
    );
}
