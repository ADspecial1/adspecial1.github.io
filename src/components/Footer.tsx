import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
    const footerRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(textRef.current,
                { opacity: 0, y: 100 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.5,
                    ease: "power4.out",
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: "top 80%",
                    }
                }
            );
        });

        return () => ctx.revert();
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <footer id="contact" ref={footerRef} className="py-24 px-6 md:px-12 lg:px-24 bg-black text-white w-full relative z-30 overflow-hidden rounded-t-[3rem] border-t border-gray-900">
            <div className="flex flex-col items-center justify-center text-center mb-20 md:mb-32">
                <p className="text-gray-400 tracking-widest uppercase text-sm font-semibold mb-6">Have an idea?</p>
                <h2 ref={textRef} className="text-5xl sm:text-7xl md:text-[10rem] font-bold tracking-tighter leading-none interactable hover:text-gray-300 transition-colors cursor-pointer">
                    Let's Talk
                </h2>
                <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=ashwindubey496@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 md:mt-12 text-lg sm:text-2xl md:text-4xl font-serif italic border-b border-[#FF7F3E]/30 pb-2 hover:border-[#FF7F3E] hover:text-[#FF7F3E] transition-colors interactable break-all text-center px-4"
                >
                    ashwindubey496@gmail.com
                </a>
            </div>

            <nav aria-label="Services" className="flex flex-wrap justify-center gap-x-8 gap-y-3 pb-10 max-w-4xl mx-auto">
                <a href="/consultation/" className="text-[#FF7F3E] hover:text-white transition-colors interactable text-sm font-semibold">Free Consultation</a>
                <a href="/react-native-bug-fix/" className="text-gray-400 hover:text-white transition-colors interactable text-sm">App Bug Fixing</a>
                <a href="/react-native-chat-calls-push/" className="text-gray-400 hover:text-white transition-colors interactable text-sm">Chat, Calls & Push</a>
                <a href="/mobile-app-and-website-development/" className="text-gray-400 hover:text-white transition-colors interactable text-sm">Apps & Websites</a>
                <a href="/ai-chatbot-and-backend-development/" className="text-gray-400 hover:text-white transition-colors interactable text-sm">AI & Backends</a>
                <a href="/hire-react-native-developer-mumbai/" className="text-gray-400 hover:text-white transition-colors interactable text-sm">Hire in Mumbai</a>
                <a href="/guides/" className="text-gray-400 hover:text-white transition-colors interactable text-sm">Guides</a>
                <a href="/about/" className="text-gray-400 hover:text-white transition-colors interactable text-sm">About</a>
            </nav>

            <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-800/50">
                <div className="flex gap-8 mb-6 md:mb-0">
                    <a href="https://www.linkedin.com/in/aswani-dubey-7170b7239/" className="text-gray-400 hover:text-white transition-colors interactable text-sm font-semibold uppercase tracking-wider">LinkedIn</a>
                    <a href="https://www.instagram.com/_daswanii_/" className="text-gray-400 hover:text-white transition-colors interactable text-sm font-semibold uppercase tracking-wider">Instagram</a>
                    <a href="https://github.com/ADspecial1" className="text-gray-400 hover:text-white transition-colors interactable text-sm font-semibold uppercase tracking-wider">GitHub</a>
                </div>

                <div className="flex items-center gap-8">
                    <a href="/privacy/" className="text-gray-400 hover:text-white transition-colors interactable text-sm">Privacy</a>
                    <button onClick={() => (window as unknown as { openConsent?: () => void }).openConsent?.()} className="interactable text-gray-400 hover:text-white transition-colors text-sm">Cookie settings</button>
                    <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Aswani. All rights reserved.</p>
                    <button onClick={scrollToTop} className="interactable text-gray-400 hover:text-white transition-colors text-sm font-semibold uppercase tracking-wider hidden md:block">
                        Back to Top ↑
                    </button>
                </div>
            </div>
        </footer>
    );
}
