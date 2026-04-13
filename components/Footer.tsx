export default function Footer() {
  return (
    <footer
      style={{ background: "#ede8f5", borderTop: "1px solid #ddd6fe" }}
      className="mt-auto"
    >
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold" style={{ color: "#1a0030" }}>
              📊 StartupSignalBoard
            </p>
            <p className="text-xs mt-1" style={{ color: "#6b21a8" }}>
              Free startup funding data and signals dashboard.
            </p>
          </div>
          <div className="text-center">
            <div className="text-xs font-mono" style={{ color: "#7e22ce" }}>
              <span>Visitors today: 1,247</span>
              <span className="mx-2">·</span>
              <span>Total: 89,412</span>
            </div>
          </div>
          <div className="flex gap-4 text-xs" style={{ color: "#7e22ce" }}>
            <span>Data sourced from public reports</span>
          </div>
        </div>
        <div className="mt-6 pt-4 border-t border-purple-200 text-center text-xs" style={{ color: "#9ca3af" }}>
          © {new Date().getFullYear()} StartupSignalBoard. All data from public sources.
        </div>
      </div>
    </footer>
  );
}
