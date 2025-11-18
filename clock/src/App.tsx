import { useState } from "react";
import "./App.css";
import type {Clock} from "./types.ts";
import { ClockComponent } from "./components/ClockComponent.tsx";

function App() {
  const [clocks, setClocks] = useState<Clock[]>([
    { id: "kaliningrad", name: "Kaliningrad", timezone: 2 },
  ]);

  const onFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = (formData.get("name") as string).trim();
    const timezone = Number(formData.get("timezone"));
    if (!name || isNaN(timezone)) {
      return;
    }

    const newClock: Clock = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2),
      name,
      timezone,
    };
    setClocks((prev) => [...prev, newClock]);
    event.currentTarget.reset();
  };

  const handleRemoveClock = (id: string) => {
    setClocks((prev) => prev.filter((clock) => clock.id !== id));
  };

  return (
    <div className="app">
      <form
        className="add-form"
        onSubmit={onFormSubmit}
        style={{marginBottom: 24}}
      >
        <input name="name" type="text" placeholder="City name" required />
        <input name="timezone" type="number" placeholder="Hours offset" step="1" required />
        <button type="submit">Add Clock</button>
      </form>

      <div className="clocks">
        {clocks.map((clock) => (
          <ClockComponent
            key={clock.id}
            clock={clock}
            onCloseClick={() => handleRemoveClock(clock.id)}
          />
        ))}
      </div>
    </div>
  )
}

export default App
