// city locations
export const cityLocations: Record<
  string,
  { latitude: number; longitude: number }
> = {
  tanta: { latitude: 30.7865, longitude: 31.0004 },
  "mahalet-rouh": { latitude: 30.95, longitude: 31.05 },
  qotour: { latitude: 30.97, longitude: 31.16 },
  cairo: { latitude: 30.0444, longitude: 31.2357 },
};

// <option value="tanta">Tanta</option>
//      <option value="mahalet-rouh">Mahallet Rouh</option>
//      <option value="qotour">Qotour</option>
//      <option value="cairo">Cairo</option>
// cities
export const cities = [
  { value: "tanta", label: "tanta" },
  { value: "mahalet-rouh", label: "mahalet-rouh" },
  { value: "qotour", label: "qotour" },
  { value: "cairo", label: "cairo" },
];
