import { useRef, useState } from "react";

const Contact = () => {
  const [count, setCount] = useState(0);
  console.log(count);

  const handleInc = () => {
    setCount((prev) => prev + 1);
  };
  return (
    <div className="select-none text-center">
      <h1 className=" my-5">{count}</h1>
      <button
        onClick={handleInc}
        className="bg-blue-500 text-white p-2 ml-2 rounded-2xl "
      >
        Counter
      </button>
    </div>
  );
};

export default Contact;
