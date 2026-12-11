package com.avatara.backend.service;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import com.avatara.backend.entity.Enquiry;
import com.avatara.backend.repository.EnquiryRepository;

@Service
public class EnquiryService {

    private final EnquiryRepository enquiryRepository;

    public EnquiryService(EnquiryRepository enquiryRepository) {
        this.enquiryRepository = enquiryRepository;
    }

    public Enquiry saveEnquiry(Enquiry enquiry) {
        enquiry.setId(null);
        enquiry.setStatus("NEW");
        enquiry.setCreatedAt(null);

        return enquiryRepository.save(enquiry);
    }

    public List<Enquiry> getAllEnquiries() {
        return enquiryRepository.findAll();
    }

    public Enquiry getEnquiryById(Long id) {
        return enquiryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Enquiry not found"));
    }

    public Enquiry updateStatus(Long id, String status) {

        if (!List.of("NEW", "CONTACTED", "COMPLETED").contains(status)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid enquiry status");
        }

        Enquiry enquiry = getEnquiryById(id);
        enquiry.setStatus(status);

        return enquiryRepository.save(enquiry);
    }

    public void deleteEnquiry(Long id) {
        Enquiry enquiry = getEnquiryById(id);
        enquiryRepository.delete(enquiry);
    }
}
