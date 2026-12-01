"use client";

import { useTheme } from "./theme";

// Runs in Expo Snack: in the browser, or on a phone through Expo Go.
const SNACK_CODE = `import { useState } from "react";
import { ScrollView, Text } from "react-native";
import DynamicDatepicker, { DatepickerInput } from "react-dynamic-datepicker";

const today = new Date().toISOString().slice(0, 10);
const events = [
  { id: 1, title: "Team standup", date: today, startTime: "09:00", endTime: "09:15" },
  { id: 2, title: "Design review", date: today, startTime: "14:00", endTime: "15:00", color: "#db2777" },
];

export default function App() {
  const [date, setDate] = useState(null);
  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingTop: 48, gap: 16 }}>
      <DynamicDatepicker data={events} defaultView="month" />
      <DatepickerInput value={date} onChange={setDate} placeholder="Pick a date" />
      <Text>Picked: {date ? date.toDateString() : "none"}</Text>
    </ScrollView>
  );
}
`;

const snackUrl = (base: string, theme: string) =>
  `${base}?${new URLSearchParams({
    name: "react-dynamic-datepicker demo",
    dependencies: "react-dynamic-datepicker@^0.6.0",
    platform: "web",
    preview: "true",
    theme,
    code: SNACK_CODE,
  })}`;

const USAGE = `npm install react-dynamic-datepicker

// Same import on web and React Native. Metro picks the native build.
import DynamicDatepicker, { DatepickerInput } from "react-dynamic-datepicker";

<DynamicDatepicker data={events} defaultView="month" colorScheme="auto" />
<DatepickerInput value={date} onChange={setDate} />`;

export default function NativeDemo() {
  const { theme } = useTheme();
  return (
    <section className="demo native-demo" id="react-native">
      <h2>React Native</h2>
      <p>
        The same package works in React Native and Expo, with the same props. Views, events, themes, dark mode
        and the date input (as a bottom sheet) are all supported. Try it below, or open it on your phone with
        Expo Go.
      </p>
      <iframe
        className="snack"
        title="React Native demo in Expo Snack"
        src={snackUrl("https://snack.expo.dev/embedded", theme)}
        loading="lazy"
      />
      <p className="out">
        <a href={snackUrl("https://snack.expo.dev/", theme)} target="_blank" rel="noreferrer">
          Open in Expo Snack
        </a>{" "}
        to edit the code or scan the QR code with Expo Go.
      </p>
      <details>
        <summary>Code</summary>
        <pre>{USAGE}</pre>
      </details>
    </section>
  );
}
