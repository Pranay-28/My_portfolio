import React from 'react';
import Marquee from './Marquee';

const TestimonialCard = ({ id, from, text, colorClass }) => (
    <div className={`flex-shrink-0 w-[450px] bg-neo-black border-4 border-white/10 p-8 shadow-hard hover:border-${colorClass.split('-')[1]}/50 hover:-translate-y-2 transition-all duration-500 relative group/card overflow-hidden text-left whitespace-normal mx-4`}>
        <div className={`absolute top-0 left-0 w-full h-1 ${colorClass}`}></div>
        <div className="absolute -top-4 -right-4 w-12 h-12 bg-white/5 rotate-45"></div>
        <div className="flex justify-between items-start mb-6">
            <div className={`font-mono ${colorClass.replace('bg-', 'text-')} text-xs font-bold tracking-widest uppercase`}>REPORT_{id}.log</div>
            <div className="text-[10px] font-mono text-gray-500">2025.txt</div>
        </div>
        <div className="font-mono text-gray-400 text-[10px] mb-2 uppercase tracking-tight">FROM: {from}</div>
        <p className="font-bold text-xl leading-snug mb-6 text-white/90">{text}</p>
        <div className={`${colorClass.replace('bg-', 'text-')}/60 flex gap-1 text-lg`}>
            <ri-star-fill className="ri-star-fill"></ri-star-fill>
            <i className="ri-star-fill"></i><i className="ri-star-fill"></i><i className="ri-star-fill"></i><i className="ri-star-fill"></i><i className="ri-star-fill"></i>
        </div>
    </div>
);

const Testimonials = () => {
    const testimonials = [
        {
            id: '001',
            from: 'IIT Guwahati',
            text: 'Applications of Artificial Intelligence & Machine Learning',
            colorClass: 'bg-neo-green'
        },
        {
            id: '002',
            from: 'Stanford Online',
            text: 'Supervised Machine Learning',
            colorClass: 'bg-neo-blue'
        },
        {
            id: '003',
            from: 'Stanford Online',
            text: 'Advanced Learning Algorithms',
            colorClass: 'bg-neo-pink'
        },
        {
            id: '004',
            from: 'Stanford Online',
            text: 'Unsupervised Machine Learning',
            colorClass: 'bg-neo-purple'
        }
    ];


    return (
        <section id="reports" className="py-24 bg-neo-black border-t-4 border-black overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center gap-2 mb-16 bg-white/5 border-2 border-white/10 p-4 inline-flex shadow-hard shadow-neo-blue/20">
                    <div className="flex gap-2">
                        <div className="h-3 w-3 bg-red-500 rounded-full border border-black"></div>
                        <div className="h-3 w-3 bg-yellow-500 rounded-full border border-black"></div>
                        <div className="h-3 w-3 bg-green-500 rounded-full border border-black"></div>
                    </div>
                    <h2 className="font-mono text-white text-xl font-bold ml-4 tracking-tighter">Courses_.txt</h2>
                    <div className="ml-8 px-2 bg-neo-blue text-black text-[10px] font-black uppercase">LIVE_FEED</div>
                </div>
            </div>

            <Marquee className="group cursor-hover" reverse={false}>
                <div className="flex py-12">
                    {testimonials.map((t, i) => (
                        <TestimonialCard key={i} {...t} />
                    ))}
                </div>
            </Marquee>
        </section>
    );
};

export default Testimonials;
