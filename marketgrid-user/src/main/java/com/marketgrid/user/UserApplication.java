package com.marketgrid.user;

import com.marketgrid.user.entity.User;
import com.marketgrid.user.repository.UserRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
@EnableDiscoveryClient
public class UserApplication {

    public static void main(String[] args) {
        SpringApplication.run(UserApplication.class, args);
    }

    @Bean
    CommandLineRunner createDefaultAdmin(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            String adminEmail = "raj@gmail.com";

            if (!userRepository.existsByEmail(adminEmail)) {

                User admin = new User();

                admin.setName("MarketGrid Admin");
                admin.setEmail(adminEmail);
                admin.setPassword(passwordEncoder.encode("password"));
                admin.setRole("ADMIN");

                userRepository.save(admin);

                System.out.println("======================================");
                System.out.println(" DEFAULT ADMIN CREATED");
                System.out.println(" Email    : raj@gmail.com");
                System.out.println(" Password : password");
                System.out.println(" Role     : ADMIN");
                System.out.println("======================================");

            } else {

                System.out.println("======================================");
                System.out.println(" DEFAULT ADMIN ALREADY EXISTS");
                System.out.println("======================================");
            }
        };
    }
}
