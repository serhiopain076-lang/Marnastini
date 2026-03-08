export const Footer = () => {
  return (
    <footer className="mt-24 border-t border-sand/70 bg-mist">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-2xl tracking-[0.2em]">MARNASTINI</p>
          <p className="mt-2 text-sm text-ink/70">
            Premium womenswear curated with a minimalist luxury perspective.
          </p>
        </div>
        <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
          {new Date().getFullYear()} Marnastini. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
