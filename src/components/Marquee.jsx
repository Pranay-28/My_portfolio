import React from 'react';
import { cn } from '../lib/utils';

const Marquee = ({ children, className, reverse = false }) => {
    return (
        <div className={cn("marquee-container", className)}>
            <div className={cn("marquee-content", reverse && "marquee-content-reverse")}>
                {children}&nbsp;{children}&nbsp;{children}&nbsp;{children}
            </div>
        </div>
    );
};

export default Marquee;
