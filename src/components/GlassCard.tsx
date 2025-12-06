"use client";
import { ReactNode } from 'react';

interface GlassCardProps {
    children: ReactNode;
    padding?: string;
    className?: string;
    style?: React.CSSProperties;
}

export const GlassCard = ({ children, padding = '2rem', className = '', style }: GlassCardProps) => {
    return (
        <div
            className={`glass-panel ${className}`}
            style={{
                padding,
                ...style
            }}
        >
            {children}
        </div>
    );
};
