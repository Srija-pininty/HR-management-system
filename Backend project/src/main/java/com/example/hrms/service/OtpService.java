package com.example.hrms.service;

import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class OtpService {
    private final Map<String, OtpData> otpStorage = new ConcurrentHashMap<>();
    private static final int EXPIRATION_MINUTES = 5;

    public String generateOtp(String identifier) {
        String otp = String.format("%06d", new Random().nextInt(999999));
        otpStorage.put(identifier, new OtpData(otp, LocalDateTime.now().plusMinutes(EXPIRATION_MINUTES)));
        System.out.println("OTP for " + identifier + ": " + otp); // Simulate sending
        return otp;
    }

    public boolean validateOtp(String identifier, String otp) {
        OtpData stored = otpStorage.get(identifier);
        if (stored == null || stored.expiration.isBefore(LocalDateTime.now())) {
            return false;
        }
        return stored.otp.equals(otp);
    }

    // ✅ Add this method
    public void sendOtp(String phone) {
        // Here, you can integrate an actual SMS API. For now, just print.
        generateOtp(phone);
        System.out.println("📲 OTP sent to phone number: " + phone);
    }

    // ✅ Wrapper for validateOtp
    public boolean verifyOtp(String phone, String otp) {
        return validateOtp(phone, otp);
    }

    private static class OtpData {
        String otp;
        LocalDateTime expiration;

        public OtpData(String otp, LocalDateTime expiration) {
            this.otp = otp;
            this.expiration = expiration;
        }
    }
}
