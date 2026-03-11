import StudentList from "./StudentList";
type EventProps = {
  eventName: string;
  venue: string;
  date: string;
  organizer: string;
  capacity: string;
  registeredStudents: string[];
};

const EventCard = ({
  eventName,
  venue,
  date,
  organizer,
  capacity,
  registeredStudents,
}: EventProps) => {
  return (
    <>
      <section>
        <h2>{eventName}</h2>
        <p>Venue: {venue}</p>
        <p>Date: {date}</p>
        <p>Organizer: {organizer}</p>
        <p>
          Slots: {registeredStudents.length}/{capacity}
        </p>

        <StudentList students={registeredStudents} />
        <hr />
      </section>
    </>
  );
};

export default EventCard;