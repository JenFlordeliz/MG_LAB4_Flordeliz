import EventCard from "./Components/EventCard";
import './App.css'

function App() {
const events = [
  {
  eventName:"Tech Symposium",
  venue:"Legacy Hall",
  date: "February 08, 2026",
  organizer: "IT Department",
  capacity: "55",
  registeredStudents:["Flordeliz jennelyn", "Dela Cruz, Giana", "Sarmiento Xavier",],},

  {eventName:"Leadership Seminar",
  venue:"FGB Hall ",
  date: "February 28, 2026",
  organizer: "IT Department",
  capacity: "60",
  registeredStudents:["Malaa princess", "Vallejo prince", "Crofford Octavia"],},
  {eventName:"Sports Fest",
  venue:"Gymnasium ",
  date: "March 15, 2026",
  organizer: "IT Department",
  capacity: "1000",
  registeredStudents:["Gales Adrian", "Chu Maria", "Santos Flordeliza"],
},
];

return (
  <>
    <h1>University Event Registration Dashboard</h1>

    {events.map((event, index) => (
      <EventCard
        key={index}
        eventName={event.eventName}
        venue={event.venue}
        date={event.date}
        organizer={event.organizer}
        capacity={event.capacity}
        registeredStudents={event.registeredStudents}
      />
    ))}
  </>
);
}

export default App
