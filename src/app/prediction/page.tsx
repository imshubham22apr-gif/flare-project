"use client";
import { Navbar } from '@/components/Navbar';
import { GlassCard } from '@/components/GlassCard';
import { Button } from '@/components/Button';

export default function PredictionMarket() {
    return (
        <div style={{ minHeight: '100vh', padding: '2rem' }}>
            <Navbar title="Truth Market" icon="🔮" links={[{ label: 'Top Markets', href: '#' }, { label: 'My Positions', href: '#' }]} />

            <main style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
                    <Button>+ Create New Market</Button>
                </div>

                <MarketCard
                    question="Will Bitcoin break $100k before 2026?"
                    volume="$2.4M"
                    yes="65"
                    no="35"
                    color="#A64AC9"
                />

                <MarketCard
                    question="Did the whale with address bc1q... move funds?"
                    volume="$500k"
                    yes="10"
                    no="90"
                    color="#F7931A"
                    verified={true}
                />

                <MarketCard
                    question="Will United Airlines flight UA920 be delayed >30m?"
                    volume="$12k"
                    yes="45"
                    no="55"
                    color="#FF6B6B"
                    verified={true}
                />
            </main>
        </div>
    );
}

function MarketCard({ question, volume, yes, no, color, verified }: { question: string, volume: string, yes: string, no: string, color: string, verified?: boolean }) {
    return (
        <GlassCard padding="2rem" style={{ marginBottom: '1.5rem' }} className="hover-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.3rem' }}>{question}</h3>
                {verified && (
                    <span style={{ fontSize: '0.7rem', background: 'var(--surface)', border: '1px solid var(--text-dim)', color: 'var(--text-dim)', padding: '2px 8px', borderRadius: '4px' }}>FDC Verified</span>
                )}
            </div>

            <div style={{ fontSize: '0.9rem', color: 'var(--text-dim)', marginBottom: '1.5rem' }}>Vol: {volume}</div>

            <div style={{ display: 'flex', height: '40px', borderRadius: '8px', overflow: 'hidden', marginBottom: '1rem' }}>
                <div style={{ width: `${yes}%`, background: '#2ecc71', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'black', fontWeight: 'bold' }}>
                    YES {yes}%
                </div>
                <div style={{ width: `${no}%`, background: '#e74c3c', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                    NO {no}%
                </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <button style={{ flex: 1, padding: '0.8rem', border: '1px solid #2ecc71', color: '#2ecc71', background: 'transparent', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Buy YES</button>
                <button style={{ flex: 1, padding: '0.8rem', border: '1px solid #e74c3c', color: '#e74c3c', background: 'transparent', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Buy NO</button>
            </div>
        </GlassCard>
    );
}
