import React from 'react';

const ExperienceItem = ({ title, date, company, items, colorClass }) => (
    <div className="reveal active relative pl-8 md:pl-16">
        <div className={`absolute -left-[14px] top-2 w-6 h-6 ${colorClass} border-4 border-black`}></div>
        <div className="bg-white border-4 border-black p-6 shadow-hard hover:shadow-hard-xl transition-all">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b-2 border-dashed border-gray-300 pb-4 mb-4">
                <h3 className="text-3xl font-black uppercase">{title}</h3>
                <span className="font-mono font-bold bg-neo-black text-white px-2 py-1">{date}</span>
            </div>
            <p className={`font-mono text-xl mb-2 ${colorClass.replace('bg-', 'text-')} font-bold`}>@ {company}</p>
            <ul className="list-disc list-inside font-mono text-gray-700 space-y-1">
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    </div>
);

const Experience = () => {
    const experiences = [
        {
            title: 'Analyst',
            date: 'Jun 2024 - Apr 2025',
            company: 'Lipy.ai',
            colorClass: 'bg-neo-yellow',
            items: [
                'Created SQL + Power BI dashboards to track KPIs and reduced reporting time by 60%',
                'Conducted A/B testing and applied statistical methods (t-tests, chi-square) to evaluate campaign effectiveness',
                'Delivered insights that influenced product feature prioritization and marketing decisions',
                'Collaborated with engineers, designers, and founders for data-driven experimentation'
            ]
        },
        {
            title: "Organizer",
            date: "2022",
            company: "Techniche’22, IIT Guwahati",
            colorClass: "bg-neo-green",
            items: [
                "Organized and managed event operations for Techniche’22 at IIT Guwahati",
                "Coordinated with teams to ensure smooth execution and successful event delivery"
            ]
        },
        {
            title: "Organizer",
            date: "2021",
            company: "Alcheringa’21, IIT Guwahati",
            colorClass: "bg-neo-blue",
            items: [
                "Worked as an organizer for Alcheringa’21 cultural festival at IIT Guwahati",
                "Managed coordination tasks and contributed to event planning and execution"
            ]
        }
    ];

    return (
        <section id="experience" className="py-24 px-4 max-w-7xl mx-auto">
            <h2 className="text-5xl md:text-8xl font-black uppercase mb-12 tracking-tighter text-center">
                Experience<span className="text-neo-red"></span>
            </h2>

            <div className="relative border-l-4 border-black ml-4 md:ml-10 space-y-12">
                {experiences.map((exp, index) => (
                    <ExperienceItem key={index} {...exp} />
                ))}
            </div>
        </section>
    );
};

export default Experience;
