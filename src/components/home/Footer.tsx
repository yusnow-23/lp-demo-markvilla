export default function Footer() {
  return (
    <footer className="bg-charcoal text-white py-12 md:py-16">
      <div className="container mx-auto px-6 flex flex-col items-center gap-8">
        <h2 className="text-2xl font-bold tracking-widest">MARK VILLA</h2>
        <div className="flex gap-8 text-xs tracking-widest text-white/60">
          <a href="#" className="hover:text-white transition-colors">
            Instagram
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Line
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Contact
          </a>
        </div>
        <p className="text-[10px] text-white/40 tracking-wider">
          &copy; {new Date().getFullYear()} MARK VILLA SUWAKO. All Rights
          Reserved.
        </p>
      </div>
    </footer>
  );
}
