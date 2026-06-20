import React from "react";

interface QuoteBoxProps {
  quoteText: string;
  author: string;
  isAnimating: boolean;
  children: React.ReactNode;
}

export const QuoteBox: React.FC<QuoteBoxProps> = ({
  quoteText,
  author,
  isAnimating,
  children
}) => {
  return (
    <div className="quote-background">
      <div className="glass-panel quote-box">
        <div className={`quote-content ${isAnimating ? "fade-out" : "fade-in"}`}>
          <span className="quote-mark">“</span>
          <h1>{quoteText}</h1>
          <p className="author">— {author}</p>
        </div>
        
        {children}
        
      </div>
    </div>
  );
};
