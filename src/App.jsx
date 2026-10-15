import { useState } from "react";
import HomePage from "./pages/HomePage";
import ShelfPage from "./pages/ShelfPage";

export default function App() {
  const [route, setRoute] = useState("home");
  return (
    <>
      {route === "home" && <HomePage setRoute={setRoute} />}

      {route === "shelf" && <ShelfPage setRoute={setRoute} />}
    </>
  );
}
