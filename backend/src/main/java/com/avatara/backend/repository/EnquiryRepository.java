package com.avatara.backend.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.avatara.backend.entity.Enquiry;

public interface EnquiryRepository extends JpaRepository<Enquiry, Long> {

}