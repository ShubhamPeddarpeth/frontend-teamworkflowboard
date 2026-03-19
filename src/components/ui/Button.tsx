export const Button = ({ children, ...props }: any) => (
  <button className="btn" {...props}>
    {children}
  </button>
);
