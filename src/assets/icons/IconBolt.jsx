import React from 'react';

const IconBolt = ({ className = "w-6 h-6", ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor" className={className} {...props}>
        <path d="M360-320h116l-40 240 244-400H564l40-240-244 400Z" />
    </svg>
);

export default IconBolt;
