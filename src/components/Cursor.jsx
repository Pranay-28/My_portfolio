import React, { useEffect, useState } from 'react';

const Cursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [hovered, setHovered] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };

        const handleMouseEnter = () => setHovered(true);
        const handleMouseLeave = () => setHovered(false);

        document.addEventListener('mousemove', handleMouseMove);

        const hoverElements = document.querySelectorAll('.cursor-hover, a, button, input, textarea');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', handleMouseEnter);
            el.addEventListener('mouseleave', handleMouseLeave);
        });

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            hoverElements.forEach(el => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
            });
        };
    }, []);

    return (
        <div
            id="cursor"
            className={`fixed z-[9999] pointer-events-none transition-all duration-200 hidden lg:block rounded-full border-black ${hovered
                    ? 'w-[60px] h-[60px] bg-neo-yellow mix-blend-normal border-2 translate-x-[-30px] translate-y-[-30px]'
                    : 'w-6 h-6 bg-white mix-blend-difference border-none translate-x-[-12px] translate-y-[-12px]'
                }`}
            style={{
                left: `${position.x}px`,
                top: `${position.y}px`,
            }}
        />
    );
};

export default Cursor;
