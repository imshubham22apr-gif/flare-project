"use client";
import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { GlassCard } from '@/components/GlassCard';
import { Button } from '@/components/Button';

export default function AutoPilot() {
    const [active, setActive] = useState(false);

    return (
        <div style={{ minHeight: '100vh', padding: '2rem' }}>
            <Navbar title="Yield Auto-Pilot" icon="🤖" links={[{ label: 'Strategies', href: '#' }, { label: 'Portfolio', href: '#' }]} />

            <main style={{ maxWidth: '800px', margin: '0 auto' }}>
                <GlassCard padding="3rem" style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 style={{ color: 'var(--secondary)', marginBottom: '0.5rem' }}>Total Value Managed</h2>
                    <div className="text-gradient" style={{ fontSize: '4rem', fontWeight: '800' }}>$1,240,592</div>
                    <p style={{ color: '#2ecc71', marginTop: '1rem', fontWeight: 'bold' }}>+12.4% APY (Last 30 days)</p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
                        <Button>Deposit Funds</Button>
                        <Button variant="secondary">Check Rewards</Button>
                    </div>
                </GlassCard>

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
                    <StrategyCard
                        name="Spark Stablecoin Save"
                        apy="8.5%"
                        desc="Lends stablecoins on Spark for low-risk yield."
                        active={false}
                        onToggle={() => { }}
                    />
                </div>
            </main>
        </div>
    );
}

function StrategyCard({ name, apy, desc, active, onToggle }: { name: string, apy: string, desc: string, active: boolean, onToggle?: () => void }) {
    return (
        <GlassCard padding="1.5rem" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="hover-card">
            <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{name}</h4>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{desc}</p>
                <span style={{ color: '#4ECCA3', fontWeight: 'bold', fontSize: '1.1rem' }}>{apy} APY</span>
            </div>

            {onToggle ? (
                <Button
                    onClick={onToggle}
                    variant={active ? 'primary' : 'secondary'}
                    style={{ borderRadius: '20px', padding: '8px 24px', fontSize: '0.8rem', background: active ? '#4ECCA3' : '' }}
                >
                    {active ? 'ACTIVE' : 'ENABLE'}
                </Button>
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
        </GlassCard>
    );
}
