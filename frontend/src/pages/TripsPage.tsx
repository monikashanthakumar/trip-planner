import { useEffect, useState } from "react";
import { getTrips } from "../services/tripService";
import type { Trip } from "../types/trip";

function TripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    getTrips()
      .then((data) => {
        if (isActive) {
          setTrips(data);
        }
      })
      .catch((fetchError: unknown) => {
        if (isActive) {
          setError(
            fetchError instanceof Error
              ? fetchError.message
              : "An unexpected error occurred while loading trips.",
          );
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <div>
      <h1>My Trips</h1>

      {isLoading ? (
        <p>Loading trips...</p>
      ) : error ? (
        <p role="alert">Error loading trips: {error}</p>
      ) : trips.length === 0 ? (
        <p>No trips found.</p>
      ) : (
        trips.map((trip) => (
          <div key={trip.id}>
            <h2>{trip.name}</h2>
            <p>Destination: {trip.destination}</p>
            <p>Start date: {trip.startDate}</p>
            <p>End date: {trip.endDate}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default TripsPage;