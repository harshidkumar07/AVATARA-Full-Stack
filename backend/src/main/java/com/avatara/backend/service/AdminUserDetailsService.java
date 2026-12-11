package com.avatara.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AdminUserDetailsService implements UserDetailsService {

    private final String adminUsername;
    private final String encodedAdminPassword;

    public AdminUserDetailsService(
            @Value("${ADMIN_USERNAME}") String adminUsername,
            @Value("${ADMIN_PASSWORD}") String adminPassword,
            PasswordEncoder passwordEncoder) {

        if (adminUsername == null || adminUsername.isBlank()
                || adminPassword == null || adminPassword.isBlank()) {
            throw new IllegalStateException(
                    "Admin credentials must not be empty."
            );
        }

        this.adminUsername = adminUsername;
        this.encodedAdminPassword =
                passwordEncoder.encode(adminPassword);
    }

    @Override
    public UserDetails loadUserByUsername(String username)
            throws UsernameNotFoundException {

        if (!adminUsername.equals(username)) {
            throw new UsernameNotFoundException(
                    "Admin account not found"
            );
        }

        return User.builder()
                .username(adminUsername)
                .password(encodedAdminPassword)
                .roles("ADMIN")
                .build();
    }
}
