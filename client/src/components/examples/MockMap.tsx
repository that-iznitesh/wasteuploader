import MockMap from "../MockMap";

const samplePins = [
  { id: "1", lat: 34.05, lng: -118.24, type: "Plastic Bottles", status: "Pending" },
  { id: "2", lat: 34.06, lng: -118.25, type: "Fishing Nets", status: "Collected" },
  { id: "3", lat: 34.04, lng: -118.23, type: "Glass", status: "Pending" },
];

export default function MockMapExample() {
  return (
    <div className="p-4 max-w-4xl mx-auto">
      <MockMap pins={samplePins} height="500px" />
    </div>
  );
}
