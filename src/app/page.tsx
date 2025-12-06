import Link from 'next/link';
import { GlassCard } from '../components/GlassCard';

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem', animation: 'fadeIn 1s ease-out' }}>
        <h1 className="text-gradient" style={{ fontSize: '4rem', fontWeight: '800', marginBottom: '1rem' }}>FlareHorizon</h1>
        <p style={{ color: 'var(--text-dim)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          The unified protocol for risk, liquidity, yield, and truth.
          Powered by Flare Network.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '2rem',
        width: '100%',
        maxWidth: '1200px'
      }}>

        <AppCard
          title="FlareGuard"
          description="Instant flight insurance. automatic payouts triggered by FTSO data."
          href="/flareguard"
          icon="✈️"
          color="#FF6B6B"
        />

        <AppCard
          title="Omni-Collateral"
          description="Zero-bridge lending. Prove your BTC funds via FDC and borrow USD."
          href="/omni-collateral"
          icon="₿"
          color="#F7931A"
        />

        <AppCard
          title="Auto-Pilot"
          description="AI-driven yield aggregator. Automate claims and compounding."
          href="/autopilot"
          icon="🤖"
          color="#4ECCA3"
        />

        <AppCard
          title="Truth Market"
          description="Cross-chain prediction market verified by Flare Data Connector."
          href="/prediction"
          icon="🔮"
          color="#A64AC9"
        />
      </div>
    </main>
  );
}

interface AppCardProps {
  title: string;
  description: string;
  href: string;
  icon: string;
  color: string;
}

function AppCard({ title, description, href, icon, color }: AppCardProps) {
  return (
    <Link href={href} style={{ textDecoration: 'none' }}>
      <GlassCard
        padding='2rem'
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transition: 'transform 0.2s',
          cursor: 'pointer'
        }}
        className="hover-card"
      >
        <div style={{
          fontSize: '3rem',
          marginBottom: '1rem',
          background: `rgba(255,255,255,0.05)`,
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: color,
          boxShadow: `0 0 20px ${color}20`
        }}>
          {icon}
        </div>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: color }}>{title}</h2>
        <p style={{ color: 'var(--text-dim)', lineHeight: '1.6' }}>{description}</p>
        <div style={{ marginTop: 'auto', paddingTop: '1.5rem', display: 'flex', alignItems: 'center', color: 'white', fontWeight: 'bold' }}>
          Launch App <span style={{ marginLeft: '0.5rem' }}>→</span>
        </div>
      </GlassCard>
    </Link>
  );
}
