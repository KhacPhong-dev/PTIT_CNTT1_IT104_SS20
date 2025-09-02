import { useState, useRef, useEffect } from "react";

function Modal() {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus(); 
    }
  }, [isOpen]);

  return (
    <div>
      <button onClick={() => setIsOpen(true)}>Mở Modal</button>

      {isOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <div style={{ background: "white", padding: "20px", borderRadius: "8px" }}>
            <h2>Nhập dữ liệu</h2>
            <input ref={inputRef} type="text" placeholder="Gõ gì đó..." />
            <br />
            <button onClick={() => setIsOpen(false)}>Đóng</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Modal;
