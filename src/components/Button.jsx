import React from 'react';

const Button = ({ onClick, children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "px-6 py-3 rounded-lg font-semibold transition-all duration-200 ease-out active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black";

    const variants = {
        primary: "bg-white text-black hover:bg-gray-200 border border-transparent",
        secondary: "bg-transparent text-gray-300 border border-gray-700 hover:border-gray-500 hover:text-white",
        icon: "p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white"
    };

    /* We are using vanilla CSS in index.css for most things, but inline styles or utility classes if we had utility CSS.
       Since I wrote standard CSS variables, I should probably stick to creating a CSS file for components or use inline styles/modules.
       For this project, I'll use inline styles/classes mapping to valid CSS or just write a css file for components.
       Actually, let's use a CSS module approach or just BEM in a separate file? 
       To keep it simple and consistent with "Vanilla CSS" rule, I will use BEM classes and add them to index.css or a new components.css.
       
       Wait, I only have index.css. I will add component styles there? Or create src/components/Button.css?
       Let's create src/components/Button.css.
    */

    return (
        <button
            className={`btn btn--${variant} ${className}`}
            onClick={onClick}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
