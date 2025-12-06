"use client";
import Link from 'next/link';

interface NavbarProps {
    title: string;
    icon?: string;
    links?: { label: string; href: string }[];
}

export const Navbar = ({ title, icon, links = [] }: NavbarProps) => {
    return (
        <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '3rem', padding: '1rem 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Link href="/" style={{ color: 'var(--text-dim)', display: 'flex', alignItems: 'center', transition: 'color 0.2s' }} className="hover:text-white">
                    ← Back
                </Link>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{title} {icon}</h1>
            </div>

            <nav style={{ display: 'flex', gap: '2rem' }}>
                {links.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        style={{ color: 'var(--text-dim)', fontWeight: 500 }}
                    >
                        {link.label}
                    </Link>
                ))}
                {/* Connect Wallet stub */}
                <div style={{
                    background: 'rgba(255,255,255,0.1)',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                }}>
                    <div style={{ width: '8px', height: '8px', background: '#2ecc71', borderRadius: '50%' }}></div>
                    0x4...8a1
                </div>
            </nav>
        </header>
    );
};
