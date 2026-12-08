'use client';
import { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';

// A date picker from an installed package (react-day-picker).
export default function VisitPicker() {
  const [day, setDay] = useState<Date | undefined>();
  return (
    <div>
      <DayPicker mode="single" selected={day} onSelect={setDay} defaultMonth={new Date(2026, 11, 1)} />
      <p>{day ? `Visit on ${day.toDateString()}` : 'Pick a day.'}</p>
    </div>
  );
}
