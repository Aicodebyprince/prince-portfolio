"use client";

import React, { useEffect, useRef } from 'react';
import { Button } from '../ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';

const HERO_PROOF = [
    {
        value: '8h → 1h',
        label: 'Workflow reduced',
        detail: 'UNIVIA internal process automated with scripting and macros.',
    },
    {
        value: '13K+',
        label: 'Realtime operations',
        detail: 'Auction platform tested under heavy read/write activity.',
    },
    {
        value: '2+ Wins',
        label: 'Hackathons',
        detail: 'Aura AI Task Manager and practical AI workflow systems.',
    },
];

const MARQUEE_ITEMS = [
    'Backend Systems',
    'Workflow Automation',
    'Practical AI Tools',
    'Operational Dashboards',
    'REST APIs',
    'WebTurnerAI',
];

const HeroSection = ({ onExploreClick }: { onExploreClick: (tab: string) => void }) => {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        // Skip the pointer spotlight for touch devices and reduced motion.
        if (
            window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
            window.matchMedia('(pointer: coarse)').matches
        ) {
            return;
        }
        const el = sectionRef.current;
        if (!el) return;
        let frame = 0;
        const handleMouseMove = (e: MouseEvent) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const rect = el.getBoundingClientRect();
                el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
            });
        };
        el.addEventListener('mousemove', handleMouseMove);
        return () => {
            cancelAnimationFrame(frame);
            el.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <section id="home" ref={sectionRef} className="hero2">
            <div className="hero2-aurora" aria-hidden="true" />
            <div className="hero2-grid" aria-hidden="true" />
            <div className="hero2-spotlight" aria-hidden="true" />
            <div className="hero2-orbit" aria-hidden="true" />

            <div className="hero2-inner">
                <div className="hero2-meta rise" style={{ '--rise-delay': '0ms' } as React.CSSProperties}>
                    <span className="hero2-availability">
                        <span className="status-dot" aria-hidden="true" />
                        Open to backend roles &amp; project collaborations
                    </span>
                    <span className="hero2-meta-right">Software Engineer · Founder @ WebTurnerAI</span>
                </div>

                <div className="hero2-layout">
                    <div className="hero2-copy">
                        <p className="hero2-eyebrow rise" style={{ '--rise-delay': '80ms' } as React.CSSProperties}>
                            <Sparkles className="w-4 h-4" aria-hidden="true" />
                            Backend systems · Automation · Practical AI
                        </p>

                        <h1 className="hero2-name">
                            <span className="hero2-name-solid rise" style={{ '--rise-delay': '160ms' } as React.CSSProperties}>
                                Prince
                            </span>
                            <span className="hero2-name-outline rise" style={{ '--rise-delay': '260ms' } as React.CSSProperties}>
                                Sherathiya
                            </span>
                        </h1>

                        <p className="hero2-role rise" style={{ '--rise-delay': '380ms' } as React.CSSProperties}>
                            Backend systems. <em>Workflow automation.</em> Practical AI tools.
                        </p>

                        {/*
                          Mobile / tablet hero centrepiece (hidden on desktop, where the
                          portrait leads): a glass "systems console" built only from
                          Prince's real proof metrics — no portrait in the first
                          phone viewport, per his direction.
                        */}
                        <div
                            className="hero2-console rise"
                            role="group"
                            style={{ '--rise-delay': '460ms' } as React.CSSProperties}
                            aria-label="Proof of work: workflow reduced from 8 hours to 1 hour, 13K plus realtime operations, 2 plus hackathon wins"
                        >
                            <div className="hero2-console-head" aria-hidden="true">
                                <span className="hero2-console-title">
                                    <span className="status-dot" />
                                    WebTurnerAI · Systems
                                </span>
                                <span className="hero2-console-tag">Proof, not promises</span>
                            </div>
                            <div className="hero2-console-row">
                                <div className="hero2-console-copy">
                                    <span className="hero2-console-label">Workflow automated</span>
                                    <span className="hero2-console-detail">UNIVIA internal process, scripted end to end</span>
                                </div>
                                <strong className="hero2-console-value">8h → 1h</strong>
                                <span className="hero2-console-bar" aria-hidden="true">
                                    <span style={{ '--bar-fill': '87.5%' } as React.CSSProperties} />
                                </span>
                            </div>
                            <div className="hero2-console-row">
                                <div className="hero2-console-copy">
                                    <span className="hero2-console-label">Realtime operations</span>
                                    <span className="hero2-console-detail">Auction platform under heavy read/write load</span>
                                </div>
                                <strong className="hero2-console-value">13K+</strong>
                                <span className="hero2-console-bars" aria-hidden="true">
                                    <i style={{ '--bar-h': '38%' } as React.CSSProperties} />
                                    <i style={{ '--bar-h': '55%' } as React.CSSProperties} />
                                    <i style={{ '--bar-h': '46%' } as React.CSSProperties} />
                                    <i style={{ '--bar-h': '72%' } as React.CSSProperties} />
                                    <i style={{ '--bar-h': '64%' } as React.CSSProperties} />
                                    <i style={{ '--bar-h': '92%' } as React.CSSProperties} />
                                    <i style={{ '--bar-h': '100%' } as React.CSSProperties} />
                                </span>
                            </div>
                            <div className="hero2-console-row">
                                <div className="hero2-console-copy">
                                    <span className="hero2-console-label">Hackathon wins</span>
                                    <span className="hero2-console-detail">Aura AI Task Manager &amp; practical AI workflows</span>
                                </div>
                                <strong className="hero2-console-value">2+</strong>
                                <span className="hero2-console-spark" aria-hidden="true">✦ ✦</span>
                            </div>
                            <p className="hero2-console-foot" aria-hidden="true">
                                Building useful systems, not empty demos.
                            </p>
                        </div>

                        <p className="hero2-lede rise" style={{ '--rise-delay': '460ms' } as React.CSSProperties}>
                            I build tools that cut manual work, improve visibility, and support
                            real operations — from an 8-hour process reduced to 1 hour, to
                            hackathon-winning AI systems people actually use.
                        </p>

                        <div className="hero2-actions rise" style={{ '--rise-delay': '560ms' } as React.CSSProperties}>
                            <Button
                                onClick={() => onExploreClick('projects')}
                                className="btn-primary hero2-cta px-7 py-4 rounded-full font-bold text-sm md:text-base"
                            >
                                View Work
                                <ArrowDown className="w-4 h-4 ml-2" aria-hidden="true" />
                            </Button>
                            <Button
                                asChild
                                className="btn-solve hero2-cta px-7 py-4 rounded-full font-bold text-sm md:text-base"
                            >
                                <Link href="#contact">
                                    Start a Project
                                    <ArrowUpRight className="w-4 h-4 ml-2" aria-hidden="true" />
                                </Link>
                            </Button>
                            <Link href="/resume" className="hero2-resume-link">
                                Live Resume
                                <span aria-hidden="true">↗</span>
                            </Link>
                        </div>

                        <dl className="hero2-proof rise" style={{ '--rise-delay': '680ms' } as React.CSSProperties}>
                            {HERO_PROOF.map((item) => (
                                <div className="hero2-proof-item" key={item.label}>
                                    <dt>
                                        <strong>{item.value}</strong>
                                        <span>{item.label}</span>
                                    </dt>
                                    <dd>{item.detail}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div className="hero2-visual rise" style={{ '--rise-delay': '420ms' } as React.CSSProperties}>
                        <div className="hero2-portrait-frame">
                            <Image
                                src="/images/Prince sherathiya.png"
                                alt="Portrait of Prince Sherathiya, software engineer and founder of WebTurnerAI"
                                width={520}
                                height={650}
                                sizes="(max-width: 900px) 1px, 440px"
                                priority
                                className="hero2-portrait"
                            />
                            <div className="hero2-portrait-shade" aria-hidden="true" />
                            <div className="hero2-portrait-caption">
                                <span>Founder @ WebTurnerAI</span>
                                <strong>Building useful systems, not empty demos.</strong>
                            </div>
                        </div>

                        <div className="hero2-badge" aria-hidden="true">
                            <svg viewBox="0 0 120 120" className="hero2-badge-ring">
                                <defs>
                                    <path id="hero2-circle" d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
                                </defs>
                                <text>
                                    <textPath href="#hero2-circle">
                                        PRINCE SHERATHIYA · WEBTURNERAI · EST. BUILD ·
                                    </textPath>
                                </text>
                            </svg>
                            <span className="hero2-badge-core">PS</span>
                        </div>

                        <div className="hero2-chip hero2-chip-one" aria-hidden="true">
                            <strong>8h → 1h</strong>
                            <span>workflow automated</span>
                        </div>
                        <div className="hero2-chip hero2-chip-two" aria-hidden="true">
                            <strong>13K+</strong>
                            <span>realtime operations</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="hero2-marquee" aria-hidden="true">
                <div className="hero2-marquee-track">
                    {[0, 1].map((copy) => (
                        <span className="hero2-marquee-set" key={copy}>
                            {MARQUEE_ITEMS.map((item) => (
                                <span className="hero2-marquee-item" key={`${copy}-${item}`}>
                                    {item} <i>✦</i>
                                </span>
                            ))}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
