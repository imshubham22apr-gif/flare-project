"use client";
import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger';
    children: ReactNode;
}

export const Button = ({ variant = 'primary', children, style, ...props }: ButtonProps) => {
    const baseStyle = {
        padding: '12px 24px',
        borderRadius: '8px',
        border: 'none',
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        textTransform: 'uppercase' as const,
        letterSpacing: '1px',
        ...style
    };

    const variants = {
        primary: {
            background: 'var(--gradient-main)',
            color: '#0B0C10',
            boxShadow: '0 4px 15px rgba(102, 252, 241, 0.2)'
        },
        secondary: {
            background: 'rgba(255, 255, 255, 0.1)',
            color: 'white',
            border: '1px solid rgba(255, 255, 255, 0.2)'
        },
        danger: {
            background: 'rgba(231, 76, 60, 0.2)',
            color: '#e74c3c',
            border: '1px solid #e74c3c'
        }
    };

    return (
        <button style={{ ...baseStyle, ...variants[variant] }} {...props}>
            {children}
        </button>
    );
};
