"use client";
import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { GlassCard } from '@/components/GlassCard';
import { Button } from '@/components/Button';

export default function OmniCollateral() {
    const [borrowAmount, setBorrowAmount] = useState(1000);
    const [showRepay, setShowRepay] = useState(false);

    return (
        <div style={{ minHeight: '100vh', padding: '2rem' }}>
            <Navbar
                title="Omni-Collateral"
                icon="₿"
                links={[
                    { label: "Dashboard", href: "/omni-collateral" },
                    { label: "History", href: "#" }
                ]}
            />

            <main style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1.5fr', gap: '2rem' }}>
                {/* Left: Collateral View */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <GlassCard padding="2rem" className="animate-fade-in">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ color: 'var(--secondary)' }}>Your Bitcoin Wallet</h3>
                            <span style={{ fontSize: '0.8rem', background: '#2ecc71', color: 'black', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold' }}>FDC Verified</span>
                        </div>

                        <div style={{ padding: '2rem', background: '#F7931A', borderRadius: '12px', color: 'black', position: 'relative', overflow: 'hidden', marginTop: '1rem' }}>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>10.00 BTC</div>
                            <div style={{ fontSize: '1rem', opacity: 0.9 }}>$650,000.00 USD</div>
                            <div style={{ position: 'absolute', top: '-10px', right: '-10px', fontSize: '5rem', opacity: 0.2 }}>₿</div>
                        </div>

                        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', marginTop: '1rem' }}>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-dim)', marginBottom: '0.5rem' }}>Address</div>
                            <div style={{ fontFamily: 'monospace', wordBreak: 'break-all', fontSize: '0.8rem' }}>bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh</div>
                        </div>
                    </GlassCard>

                    <GlassCard padding="2rem" className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <h3 style={{ color: 'var(--secondary)', marginBottom: '1rem' }}>Active Loans</h3>
                        <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>$5,000 USDC</div>
                                <div style={{ fontSize: '0.8rem', color: '#e74c3c' }}>Due in 29 days</div>
                            </div>
                            <Button variant="secondary" onClick={() => setShowRepay(!showRepay)} style={{ padding: '8px 16px', fontSize: '0.8rem' }}>
                                {showRepay ? 'Close' : 'Repay'}
                            </Button>
                        </div>

                        {showRepay && (
                            <div style={{ marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                                <p style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>Repaying this loan will release 0.09 BTC collateral back to your wallet.</p>
                                <Button style={{ width: '100%' }}>Confirm Repayment ($5,025)</Button>
                            </div>
                        )}
                    </GlassCard>
                </div>

                {/* Right: Borrow Action */}
                <GlassCard padding="2rem" style={{ height: 'fit-content' }} className="animate-fade-in">
                    <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '2rem' }}>Borrow Cash</h2>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', color: 'var(--secondary)', marginBottom: '1rem' }}>
                            Borrow Amount: <span style={{ color: 'white', fontWeight: 'bold' }}>${borrowAmount.toLocaleString()}</span>
                        </label>
                        <input
                            type="range"
                            min="1000"
                            max="300000"
                            step="1000"
                            value={borrowAmount}
                            onChange={(e) => setBorrowAmount(parseInt(e.target.value))}
                            style={{ width: '100%', accentColor: 'var(--primary)', height: '8px', borderRadius: '4px' }}
                        />
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                            <span style={{ color: 'var(--text-dim)' }}>Collateral Required</span>
                            <span>{(borrowAmount / 30000).toFixed(4)} BTC</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                            <span style={{ color: 'var(--text-dim)' }}>Interest Rate</span>
                            <span style={{ color: '#2ecc71' }}>2.5% APR</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                            <span style={{ color: 'var(--text-dim)' }}>LTV</span>
                            <span style={{ color: borrowAmount > 200000 ? '#e74c3c' : '#66FCF1' }}>{Math.round((borrowAmount / 650000) * 100)}%</span>
                        </div>
                    </div>

                    <Button style={{ width: '100%' }} disabled={borrowAmount > 200000}>
                        {borrowAmount > 200000 ? 'LTV Too High' : 'Initiate Loan'}
                    </Button>
                </GlassCard>
            </main>
        </div>
    );
}
