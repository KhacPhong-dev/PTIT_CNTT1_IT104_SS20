import { useState } from "react";

export default function InputCheck() {
  const [value, setValue] = useState("");

  return (
    <div className="p-4">
      <input
        type="text"
        placeholder="Nhập chuỗi..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="border p-2 rounded"
      />
      {value.length > 5 && (
        <p className="text-red-500 mt-2">Chuỗi nhập vào dài hơn 5 ký tự!</p>
      )}
    </div>
  );
}
