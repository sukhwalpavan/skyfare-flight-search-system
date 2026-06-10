package skyfare_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import skyfare_backend.entity.Flight;

import java.time.LocalDate;
import java.util.List;

public interface FlightRepository extends JpaRepository<Flight, Long> {

    List<Flight> findBySourceIgnoreCaseAndDestinationIgnoreCaseAndJourneyDate(
            String source,
            String destination,
            LocalDate journeyDate
    );
}