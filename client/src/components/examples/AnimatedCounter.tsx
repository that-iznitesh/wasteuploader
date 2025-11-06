import AnimatedCounter from "../AnimatedCounter";

export default function AnimatedCounterExample() {
  return (
    <div className="p-8 text-center">
      <div className="text-4xl font-bold">
        <AnimatedCounter value={2580} suffix=" Credits" />
      </div>
    </div>
  );
}
