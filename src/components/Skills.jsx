import React from 'react';

const SkillNode = ({ type, name, colorClass }) => (
    <div className={`group w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/6 xl:w-[12.5%] h-24 border-r-2 border-b-2 border-white/20 bg-neo-black hover:${colorClass} transition-all duration-0 hover:z-10 relative cursor-hover flex flex-col items-center justify-center p-2`}>
        <div className="text-neo-green group-hover:text-black font-mono text-xs mb-1 opacity-50">&gt;_ {type}</div>
        <div className="text-white group-hover:text-black font-black font-display text-xl uppercase">{name}</div>
    </div>
);

const Skills = () => {
    const skills = [
        { type: 'LANGUAGE', name: 'PYTHON', colorClass: 'bg-neo-blue' },
        { type: 'LANGUAGE', name: 'SQL', colorClass: 'bg-neo-orange' },
        { type: 'LANGUAGE', name: 'R', colorClass: 'bg-neo-purple' },

        { type: 'DATA', name: 'PANDAS', colorClass: 'bg-neo-green' },
        { type: 'DATA', name: 'NUMPY', colorClass: 'bg-neo-yellow' },
        { type: 'DATA', name: 'EXCEL', colorClass: 'bg-neo-pink' },

        { type: 'VISUALIZATION', name: 'POWER BI', colorClass: 'bg-neo-blue' },
        { type: 'VISUALIZATION', name: 'TABLEAU', colorClass: 'bg-neo-orange' },
        { type: 'VISUALIZATION', name: 'MATPLOTLIB', colorClass: 'bg-neo-purple' },
        { type: 'VISUALIZATION', name: 'SEABORN', colorClass: 'bg-neo-green' },

        { type: 'ML', name: 'SCIKIT-LEARN', colorClass: 'bg-neo-yellow' },
        { type: 'ML', name: 'TENSORFLOW', colorClass: 'bg-neo-pink' },
        { type: 'ML', name: 'PYTORCH', colorClass: 'bg-neo-blue' },

        { type: 'BIG DATA', name: 'SPARK', colorClass: 'bg-neo-orange' },
        { type: 'BIG DATA', name: 'HADOOP', colorClass: 'bg-neo-purple' },

        { type: 'DATABASE', name: 'MYSQL', colorClass: 'bg-neo-green' },
        { type: 'DATABASE', name: 'POSTGRESQL', colorClass: 'bg-neo-yellow' },
        { type: 'DATABASE', name: 'MONGODB', colorClass: 'bg-neo-pink' },

        { type: 'CLOUD', name: 'AWS', colorClass: 'bg-neo-blue' },
        { type: 'CLOUD', name: 'GCP', colorClass: 'bg-neo-orange' },

        { type: 'TOOLS', name: 'GIT', colorClass: 'bg-white' },
        { type: 'TOOLS', name: 'GITHUB', colorClass: 'bg-neo-purple' },
        { type: 'TOOLS', name: 'DOCKER', colorClass: 'bg-neo-green' },

        { type: 'DEPLOYMENT', name: 'FASTAPI', colorClass: 'bg-neo-yellow' },
        { type: 'DEPLOYMENT', name: 'FLASK', colorClass: 'bg-neo-pink' },

        { type: 'CORE', name: 'STATISTICS', colorClass: 'bg-neo-orange' },
        { type: 'CORE', name: 'EDA', colorClass: 'bg-neo-blue' },
        { type: 'CORE', name: 'MACHINE LEARNING', colorClass: 'bg-neo-purple' },
    ];


    return (
        <section id="skills" className="py-20 bg-neo-black text-neo-white border-y-4 border-black relative overflow-hidden">
            <div className="absolute inset-0 opacity-20"
                style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
            </div>

            <div className="max-w-[1400px] mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b-4 border-white pb-4">
                    <h2 className="text-5xl md:text-8xl font-black uppercase text-white tracking-tighter pl-4">
                        TECH<span className="text-neo-green">_STACK</span>
                    </h2>
                    <div className="flex items-center gap-2 mb-2 md:mb-4">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        <p className="font-mono text-neo-green text-sm font-bold">/// SYSTEM_OPTIMIZED</p>
                    </div>
                </div>

                <div className="flex flex-wrap justify-center md:justify-start">
                    {skills.map((skill, index) => (
                        <SkillNode key={index} {...skill} />
                    ))}
                </div>

                <div className="border-t-4 border-white mt-8 pt-4 flex justify-between font-mono text-xs text-gray-500">
                    <span>TOTAL_NODES: 16</span>
                    <span>MEMORY_USAGE: 128MB</span>
                </div>
            </div>
        </section>
    );
};

export default Skills;
