import { useEffect, useRef, useState } from "react";

export default function PriceCell({ value }) {
  const [animation, setAnimation] = useState("");
  const prevValue = useRef(value);

  useEffect(() => {
    if (prevValue.current !== value) {
      if (value > prevValue.current) {
        setAnimation("flicker-green");
      } else if (value < prevValue.current) {
        setAnimation("flicker-red");
      }
      prevValue.current = value;

      const timer = setTimeout(() => setAnimation(""), 1000);
      return () => clearTimeout(timer);
    }
  }, [value]);

  return (
    <span className={`inline-block ${animation}`}>
      {value !== undefined && value !== null ? value : "--"}
    </span>
  );
}