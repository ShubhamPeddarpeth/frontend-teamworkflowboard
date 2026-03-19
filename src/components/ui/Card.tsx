export function Card({ children, onClick }: any) {
  return (
    <div className="card" onClick={onClick}>
      {children}
    </div>
  );
}
