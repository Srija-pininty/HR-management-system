package com.example.hrms.util;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;

@Component
public class JwtUtil {

	private final Key key;

	public JwtUtil(@Value("${jwt.secret}") String secret) {
		// Ensure minimum 64-character secret for HS512
		if (secret.length() < 64) {
			throw new IllegalArgumentException("Secret key must be at least 64 characters for HS512");
		}
		this.key = Keys.hmacShaKeyFor(secret.getBytes());
	}

	public String extractUsername(String token) {
		return extractAllClaims(token).getSubject();
	}

	public Long extractUserId(String token) {
		try {
			Claims claims = extractAllClaims(token);
			return Long.parseLong(claims.getSubject()); // "sub" field = user ID
		} catch (Exception e) {
			System.out.println("❌ Failed to extract user ID: " + e.getMessage());
			return null;
		}
	}

	private Claims extractAllClaims(String token) {
		return Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token).getBody();
	}

	public boolean isTokenValid(String token) {
		try {
			extractAllClaims(token);
			return true;
		} catch (Exception e) {
			return false;
		}
	}
}
