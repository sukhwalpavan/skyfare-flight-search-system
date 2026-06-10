package skyfare_backend.service;

import skyfare_backend.entity.Flight;
import skyfare_backend.repository.FlightRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class FlightService {

    private final FlightRepository flightRepository;

    public FlightService(FlightRepository flightRepository) {
        this.flightRepository = flightRepository;
    }

    public Flight addFlight(Flight flight) {
        return flightRepository.save(flight);
    }

    public List<Flight> getAllFlights() {
        return flightRepository.findAll();
    }

    public Flight getFlightById(Long id) {
        return flightRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Flight not found with id: " + id));
    }

    public List<Flight> searchFlights(String source, String destination, LocalDate journeyDate) {
        return flightRepository.findBySourceIgnoreCaseAndDestinationIgnoreCaseAndJourneyDate(
                source,
                destination,
                journeyDate
        );
    }
}