export default function FrontTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        animation: "fadeIn 0.5s ease-in-out",
      }}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      {children}
    </div>
  );
}
