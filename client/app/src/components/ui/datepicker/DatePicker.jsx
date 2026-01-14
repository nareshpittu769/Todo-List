import React, { useState } from "react";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/dark.css";
import './datepicker.css'

const DatePicker = ({ onchange }) => {
  const [date, setDate] = useState(null);
  return (
    <Flatpickr
      value={date}
      options={{
        enableTime: true,
        time_24hr: false,
        altInput: true,
        altFormat: "M d, Y h:i K", // Dec 10, 2025, 6:36 PM
        dateFormat: "d-m-Y h:i K",
        allowInput: true,
      }}
      onChange={(selectedDates) => {
        setDate(selectedDates);
        onchange(selectedDates);
      }}
      type="datetime-local"
      placeholder="Dec 10, 2025, 6:36 PM"
      className="input flatpickr-mobile text-xs text-gray-400 px-1 border border-gray-600 rounded-2xl focus:outline-blue-300 outline-1"
    > 
    </Flatpickr>
  );
};

export default DatePicker;
