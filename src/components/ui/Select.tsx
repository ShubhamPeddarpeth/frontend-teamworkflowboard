export const Select = ({ children, ...props }: any) => (
  <select className="select" {...props}>
    {children}
  </select>
);
