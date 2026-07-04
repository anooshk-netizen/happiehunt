import { useParams, useSearchParams, Navigate } from "react-router-dom";
import { stops } from "../config/hunt.config";

function StopPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("t");

  const stopIndex = stops.findIndex((candidate) => String(candidate.id) === id);
  const stop = stops[stopIndex];

  // invalid stop number or wrong/missing token
  if (!stop || stop.token !== token) {
    return <Navigate to="/not-found" replace />;
  }

  const isFinalStop = stopIndex === stops.length - 1;

  if (isFinalStop) {
    return <Navigate to="/prize" replace />;
  }

  return (
    <div>
      <h1>
        {stop.emoji} Clue {stop.id} Found!
      </h1>
      <p>{stop.clue}</p>
    </div>
  );
}

export default StopPage;
