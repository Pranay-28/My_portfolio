import React from 'react';
import resumePdf from '../assets/resume/Resume_Pranay.pdf';

const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center px-4 pt-20 relative overflow-x-hidden border-b-4 border-black">
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
                <div className="h-full w-full" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
            </div>

            <div className="relative z-10 text-center max-w-5xl w-full">
                <div className="inline-block bg-neo-white border-2 border-black px-4 py-1 mb-6 shadow-hard-sm reveal active">
                    <span className="flex items-center gap-2 font-mono font-bold text-sm">
                        <span className="w-2 h-2 bg-neo-green rounded-full animate-pulse"></span>
                        SYSTEM STATUS: ONLINE
                    </span>
                </div>

                <h1 className="text-[12vw] md:text-[10vw] leading-[0.8] font-black uppercase tracking-tighter mb-6 reveal active mix-blend-darken">
                    ML/DATA<br />
                    <span className="text-white text-stroke-black">SCIENTIST</span>
                </h1>

                <p className="font-mono text-lg md:text-2xl max-w-2xl mx-auto mb-10 bg-neo-yellow border-2 border-black p-4 shadow-hard reveal active rotate-1">
                    I build AI and data-driven solutions that turn raw data into smart predictions and real-world impact.
                    <br />
                    <span className="text-sm md:text-lg font-black mt-2 inline-block">Python • Scikit-Learn • SQL • MLops</span>
                </p>

                <div className="flex flex-col md:flex-row justify-center gap-6 reveal active">
                    <a href="#projects" className="bg-neo-black text-white px-8 py-4 font-black text-xl border-2 border-black shadow-hard hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-hover uppercase">
                        VIEW DATABASE
                    </a>
                    <a href={resumePdf} download className="bg-neo-white text-black px-8 py-4 font-black text-xl border-2 border-black shadow-hard hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-hover uppercase">
                        DOWNLOAD CV
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
