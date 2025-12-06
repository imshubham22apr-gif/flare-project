"use client";
import Link from 'next/link';
import { useState } from 'react';

export default function AutoPilot() {
    const [active, setActive] = useState(false);

    return (
        <div style={{ minHeight: '100vh', padding: '2rem' }}>
            <header style={{ display: 'flex', alignItems: 'center', marginBottom: '3rem' }}>
                <Link href="/" style={{ color: 'var(--text-dim)', marginRight: '1rem', display: 'flex', alignItems: 'center' }}>
                    ← Back
                </Link>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Yield Auto-Pilot 🤖</h1>
            </header>

            <main style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 style={{ color: 'var(--secondary)', marginBottom: '0.5rem' }}>Total Value Managed</h2>
                    <div className="text-gradient" style={{ fontSize: '4rem', fontWeight: '800' }}>$1,240,592</div>
                    <p style={{ color: '#2ecc71', marginTop: '1rem' }}>+12.4% this month</p>
                </div>

                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Active Strategies</h3>

                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    <StrategyCard
                        name="FTSO Delegation"
                        apy="18.5%"
                        desc="Automatically delegates to top performing providers."
                        active={true}
                    />
                    <StrategyCard
                        name="Flare Farm LP"
                        apy="24.2%"
                        desc="Auto-compounds FlareFarm rewards every 4 hours."
                        active={active}
                        onToggle={() => setActive(!active)}
                    />
                </div>
            </main>
        </div>
    );
}

function StrategyCard({ name, apy, desc, active, onToggle }: { name: string, apy: string, desc: string, active: boolean, onToggle?: () => void }) {
    return (
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{name}</h4>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{desc}</p>
                <span style={{ color: '#4ECCA3', fontWeight: 'bold' }}>{apy} APY</span>
            </div>

            {onToggle ? (
                <button
                    onClick={onToggle}
                    style={{
                        background: active ? '#4ECCA3' : 'rgba(255,255,255,0.1)',
                        color: active ? '#000' : '#fff',
                        border: 'none',
                        padding: '0.5rem 1.5rem',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        transition: 'all 0.3s'
                    }}
                >
                    {active ? 'ACTIVE' : 'ENABLE'}
                </button>
            ) : (
                <div style={{
                    background: 'rgba(78, 204, 163, 0.2)',
                    color: '#4ECCA3',
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    fontWeight: 'bold',
                    fontSize: '0.8rem'
                }}>
                    LOCKED
                </div>
            )}
        </div>
    );
}
