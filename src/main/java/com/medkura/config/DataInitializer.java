package com.medkura.config;

import com.medkura.entity.User;
import com.medkura.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.findByEmail("user@medkura.com").isEmpty()) {
            userRepository.save(User.builder()
                    .email("user@medkura.com")
                    .password(passwordEncoder.encode("password123"))
                    .build());
        }
    }
}
