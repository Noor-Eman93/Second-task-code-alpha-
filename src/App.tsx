// src/App.tsx
import { useState, useEffect } from "react";
import { quotes } from "./data/quotes";
import { QuoteBox } from "./components/QuoteBox";
import { Button } from "./components/Button";
import "./App.css";

interface Quote {
  text: string;
  author: string;
}

export default function App() {
  const [quote, setQuote] = useState<Quote>(quotes[0]);
  const [copied, setCopied] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const getRandomQuote = () => {
    setIsAnimating(true);
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const copyToClipboard = () => {
    const text = `"${quote.text}" - ${quote.author}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOnTwitter = () => {
    const text = `"${quote.text}" - ${quote.author}`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const shareOnFacebook = () => {
    const text = `"${quote.text}" - ${quote.author}`;
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        getRandomQuote();
      }
    };
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, []);

  return (
    <div className="quote-container">
      <div className="mesh-gradient-bg"></div>
      
      <QuoteBox
        quoteText={quote.text}
        author={quote.author}
        isAnimating={isAnimating}
      >
        <div className="button-group">
          <Button variant="primary" onClick={getRandomQuote}>
            <span className="icon-sparkle">✨</span> New Quote
          </Button>
          <Button
            variant="secondary"
            activeClass={copied ? "copied" : ""}
            onClick={copyToClipboard}
            title="Copy to clipboard"
          >
            {copied ? (
              <><span className="icon-check">✓</span> Copied!</>
            ) : (
              <><span className="icon-copy">📋</span> Copy</>
            )}
          </Button>
        </div>

        <div className="share-group">
          <a
            href="#"
            className="share-btn twitter"
            onClick={(e) => {
              e.preventDefault();
              shareOnTwitter();
            }}
            title="Share on Twitter"
            aria-label="Share on Twitter"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20">
              <path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a
            href="#"
            className="share-btn facebook"
            onClick={(e) => {
              e.preventDefault();
              shareOnFacebook();
            }}
            title="Share on Facebook"
            aria-label="Share on Facebook"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22">
              <path fill="currentColor" d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
            </svg>
          </a>
        </div>

        <div className="hint">
          <span className="keyboard-key">Space</span> to generate a new quote
        </div>
      </QuoteBox>
    </div>
  );
}
