import { useInView } from "react-intersection-observer";
import { useCountUp } from "../hooks/useCountUp";

export default function AnimatedCounter({ value, suffix = "" }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  const count = useCountUp(value, 2000, inView);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}
