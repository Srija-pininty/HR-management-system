package com.example;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;

@SpringBootApplication
@EnableMethodSecurity // enables @PreAuthorize
public class HumanResourseApplication {
	public static void main(String[] args) {
		SpringApplication.run(HumanResourseApplication.class, args);
	}
}
