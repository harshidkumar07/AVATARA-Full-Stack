package com.avatara.backend.controller;

import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import com.avatara.backend.entity.Enquiry;
import com.avatara.backend.service.EnquiryService;

@RestController
@RequestMapping("/api/enquiries")
public class EnquiryController {

    private final EnquiryService enquiryService;

    public EnquiryController(EnquiryService enquiryService) {
        this.enquiryService = enquiryService;
    }

    // Create Enquiry
    @PostMapping
    public ResponseEntity<Enquiry> createEnquiry(
            @Valid @RequestBody Enquiry enquiry) {

        Enquiry savedEnquiry = enquiryService.saveEnquiry(enquiry);

        return new ResponseEntity<>(savedEnquiry, HttpStatus.CREATED);
    }

    // Get All Enquiries
    @GetMapping
    public ResponseEntity<List<Enquiry>> getAllEnquiries() {

        List<Enquiry> enquiries = enquiryService.getAllEnquiries();

        return ResponseEntity.ok(enquiries);
    }

    // Get Enquiry By ID
    @GetMapping("/{id}")
    public ResponseEntity<Enquiry> getEnquiryById(@PathVariable Long id) {

        Enquiry enquiry = enquiryService.getEnquiryById(id);

        return ResponseEntity.ok(enquiry);
    }

    // Update Enquiry Status
    @PatchMapping("/{id}/status")
    public ResponseEntity<Enquiry> updateStatus(
            @PathVariable Long id,
            @RequestBody StatusUpdateRequest request) {

            Enquiry updatedEnquiry = enquiryService.updateStatus(
                id, request.status());

            return ResponseEntity.ok(updatedEnquiry);
    }

    // Delete Enquiry
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteEnquiry(
            @PathVariable Long id) {

        enquiryService.deleteEnquiry(id);

        return ResponseEntity.ok(Map.of(
                "message", "Enquiry deleted successfully"));
    }

    public record StatusUpdateRequest(String status) {
    }
}
