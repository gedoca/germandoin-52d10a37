import { Link } from "react-router-dom";
import { MapPin, Clock, ArrowRight } from "lucide-react";
import { upcomingEvents, type AgendaEvent } from "@/data/agenda";

const btnClass =
  "inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground font-body text-sm font-medium rounded-sm hover:bg-primary/90 transition-colors shrink-0";

const EventButton = ({ event }: { event: AgendaEvent }) =>
  event.external ? (
    <a href={event.link} target="_blank" rel="noopener noreferrer" className={btnClass}>
      Más información <ArrowRight className="w-4 h-4" />
    </a>
  ) : (
    <Link to={event.link} className={btnClass}>
      Más información <ArrowRight className="w-4 h-4" />
    </Link>
  );

const UpcomingEventsList = () => (
  <div className="space-y-4 text-left">
    {upcomingEvents.map((event) => (
      <div
        key={`${event.slug}-${event.date}`}
        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 border rounded-sm bg-background transition-colors hover:border-accent/40 ${
          event.highlighted ? "border-accent/60" : "border-border"
        }`}
      >
        <div className="flex items-start gap-4">
          <event.icon className="w-6 h-6 text-accent mt-1 shrink-0" strokeWidth={1.5} />
          <div>
            <span className="font-body text-xs tracking-widest uppercase text-accent font-medium">
              {event.type} · {event.date}
            </span>
            <h3 className="font-display text-xl text-foreground mt-1">{event.name}</h3>
            <div className="flex flex-wrap items-center gap-4 mt-1 font-body text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-accent" /> {event.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-accent" /> {event.dateDetail}
              </span>
            </div>
          </div>
        </div>
        <EventButton event={event} />
      </div>
    ))}
  </div>
);

export default UpcomingEventsList;
