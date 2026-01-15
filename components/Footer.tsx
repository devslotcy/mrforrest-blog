/**
 * Site footer
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 mt-auto">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between text-sm text-neutral-500">
          <div className="flex gap-6">
            <span>MH Forrest</span>
            <span>ITZA</span>
            <span className="text-neutral-400">Mr AI</span>
          </div>
          <div>
            {currentYear}
          </div>
        </div>
      </div>
    </footer>
  );
}
