export const Modal = ({ children, onClose }: any) => (
  <div className="modal-backdrop">
    <div className="modal">
      <button className="close" onClick={onClose}>
        ✕
      </button>
      {children}
    </div>
  </div>
);
