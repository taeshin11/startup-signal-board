interface Props {
  type: "native" | "display" | "social";
  className?: string;
}

export default function AdPlaceholder({ type, className = "" }: Props) {
  if (type === "native") {
    return (
      <div
        id="adsterra-native-banner"
        className={`w-full my-6 min-h-[90px] rounded-lg flex items-center justify-center text-gray-400 text-xs ${className}`}
        style={{ background: "#f5f0ff", border: "1px dashed #d8b4fe" }}
      >
        {/* Adsterra Native Banner */}
        <span className="text-purple-300">Advertisement</span>
      </div>
    );
  }
  if (type === "display") {
    return (
      <div
        id="adsterra-display-banner"
        className={`w-[300px] h-[250px] rounded-lg flex items-center justify-center text-gray-400 text-xs mx-auto my-4 ${className}`}
        style={{ background: "#f5f0ff", border: "1px dashed #d8b4fe" }}
      >
        {/* Adsterra 300x250 */}
        <span className="text-purple-300">Advertisement</span>
      </div>
    );
  }
  // social bar
  return (
    <div
      id="adsterra-social-bar"
      className={`fixed bottom-0 left-0 right-0 z-40 h-12 flex items-center justify-center text-xs ${className}`}
      style={{ background: "#1a0030", borderTop: "1px solid #4c1d95" }}
    >
      {/* Adsterra Social Bar */}
      <span className="text-purple-400">Advertisement · StartupSignalBoard</span>
    </div>
  );
}
