"use client";
import { Navbar } from '@/components/Navbar';
import { GlassCard } from '@/components/GlassCard';
import { Button } from '@/components/Button';

export default function Claims() {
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

            <main style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>My Policies</h2>

                <div style={{ display: 'grid', gap: '1rem' }}>
                    <PolicyRow
                        flight="UA 920"
                        date="2025-12-10"
                        status="Active"
                        amount="500 FLR"
                    />
                    <PolicyRow
                        flight="BA 11"
                        date="2025-11-20"
                        status="Paid Out"
                        amount="500 FLR"
                        payout={true}
                    />
                    <PolicyRow
                        flight="AF 332"
                        date="2025-10-15"
                        status="Expired"
                        amount="500 FLR"
                    />
                </div>
            </main>
        </div>
    );
}

function PolicyRow({ flight, date, status, amount, payout }: any) {
    const getStatusColor = (s: string) => {
        if (s === 'Active') return '#66FCF1';
        if (s === 'Paid Out') return '#2ecc71';
        return 'var(--text-dim)';
    };

    return (
        <GlassCard padding="1.5rem" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <div style={{ width: '50px', height: '50px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    ✈️
                </div>
                <div>
                    <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{flight}</div>
                    <div style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>{date}</div>
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ color: 'var(--text-dim)', fontSize: '0.8rem' }}>Coverage</div>
                    <div style={{ fontWeight: 'bold' }}>{amount}</div>
                </div>

                <div style={{ width: '100px', textAlign: 'center', color: getStatusColor(status), border: `1px solid ${getStatusColor(status)}`, padding: '4px 8px', borderRadius: '4px' }}>
                    {status}
                </div>

                {payout ? (
                    <Button variant="secondary" style={{ color: '#2ecc71', borderColor: '#2ecc71' }}>
                        CLAIMED
                    </Button>
                ) : (
                    <Button variant="secondary" disabled style={{ opacity: 0.5, cursor: 'not-allowed' }}>
                        Claim
                    </Button>
                )}
            </div>
        </GlassCard>
    );
}
