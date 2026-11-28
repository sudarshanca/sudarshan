"use client";
export default function ThemeToggle(){
 return <button type="button" aria-label="Toggle color theme" title="Toggle color theme" className="dock-link" onClick={()=>{const root=document.documentElement;const dark=root.dataset.theme?root.dataset.theme==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;root.dataset.theme=dark?"light":"dark";}}><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3Z"/></svg></button>;
}