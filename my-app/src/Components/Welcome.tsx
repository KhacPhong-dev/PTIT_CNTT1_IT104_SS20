import { useEffect } from "react";

function Welcome() {
  useEffect(() => {
    console.log("Component Welcome đã render lần đầu");
  }, []);

  return (
    <div>
      <h1>Xin chào!</h1>
      <p>Đây là component Welcome</p>
    </div>
  );
}

export default Welcome;
