import React from 'react';

const Card = ({ 
  image, 
  title, 
  description, 
  category, 
  date, 
  badge, 
  linkText = "Read More", 
  variant = "blog",
  isWide = false
}) => {
  if (isWide) {
    return (
      <article className="md:col-span-2 bg-surface-container-low rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row items-center group reveal">
        <div className="w-full md:w-1/2 h-full min-h-[300px]">
          <img alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={image}/>
        </div>
        <div className="p-8 md:p-12 w-full md:w-1/2 space-y-4">
          <div className="text-secondary font-bold text-xs uppercase tracking-widest">{category}</div>
          <h3 className="font-headline text-3xl font-extrabold leading-tight group-hover:text-primary transition-colors">{title}</h3>
          <p className="text-on-surface-variant leading-relaxed">{description}</p>
          <button className="mt-4 px-6 py-3 border-2 border-primary text-primary rounded-xl font-bold hover:bg-primary hover:text-on-primary transition-all">{linkText}</button>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col gap-6 group reveal">
      <div className={`overflow-hidden rounded-3xl bg-surface-container ${variant === 'teacher' ? 'aspect-square' : 'aspect-[4/3]'}`}>
        <img 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
          src={image} 
        />
      </div>
      <div className="space-y-3">
        {(category || date) && (
          <div className="flex items-center gap-3 text-primary font-bold text-xs uppercase tracking-widest">
            {category && <span>{category}</span>}
            {category && date && <span className="w-1 h-1 rounded-full bg-outline-variant"></span>}
            {date && <span className="text-on-surface-variant font-medium">{date}</span>}
          </div>
        )}
        {badge && <span className="text-primary font-bold text-xs uppercase block">{badge}</span>}
        <h3 className="font-headline text-2xl font-bold leading-snug group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-on-surface-variant line-clamp-3 leading-relaxed">{description}</p>
        <button className="inline-flex items-center gap-2 text-primary font-bold text-sm pt-2 hover:translate-x-1 transition-transform">
          {linkText} <span className="material-symbols-outlined text-lg">arrow_forward</span>
        </button>
      </div>
    </article>
  );
};

export default Card;