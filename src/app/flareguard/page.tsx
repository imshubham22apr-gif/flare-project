"use client";
import { Navbar } from '@/components/Navbar';
import { GlassCard } from '@/components/GlassCard';
import { Button } from '@/components/Button';
import Link from 'next/link';

export default function FlareGuard() {
    return (
        <div style={{ minHeight: '100vh', padding: '2rem' }}>
            <Navbar
                title="FlareGuard"
                icon="✈️"
                links={[
                    { label: "Dashboard", href: "/flareguard" },
                    { label: "My Policies", href: "/flareguard/claims" }
                ]}
            />

            <main style={{ maxWidth: '800px', margin: '0 auto' }}>
                <GlassCard padding="3rem" className="animate-fade-in">
                    <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Flight Delay Protection</h2>
                    <p style={{ color: 'var(--text-dim)', marginBottom: '3rem' }}>
                        Powered by Flare FTSO & FDC. Get paid automatically if your flight is delayed by more than 45 minutes.
                    </p>

                    <div style={{ display: 'grid', gap: '1.5rem', marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ color: 'var(--secondary)' }}>Flight Number</label>
                            <input
                                type="text"
                                placeholder="e.g. AA105"
                                style={{
                                    background: 'rgba(0,0,0,0.3)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    padding: '1rem',
                                    borderRadius: '8px',
                                    color: 'white',
                                    fontSize: '1.1rem'
                                }}
                            />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ color: 'var(--secondary)' }}>Date</label>
                            <input
                                type="date"
                                style={{
                                    background: 'rgba(0,0,0,0.3)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    padding: '1rem',
                                    borderRadius: '8px',
                                    color: 'white',
                                    fontSize: '1.1rem'
                                }}
                            />
                        </div>
                    </div>

                    <div style={{
                        background: 'rgba(102, 252, 241, 0.1)',
                        border: '1px solid var(--primary)',
                        padding: '1.5rem',
                        borderRadius: '8px',
                        marginBottom: '2rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>Premium</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>50 FLR</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>Potential Payout</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>500 FLR</div>
                        </div>
                    </div>

                    <Button style={{ width: '100%' }}>
                        Purchase Coverage
                    </Button>
                </GlassCard>
            </main>
        </div>
    );
}
