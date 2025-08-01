package com.example.hrms.config;

import com.example.hrms.entity.Employee;
import com.example.hrms.service.EmployeeService;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import java.util.List;
import java.util.stream.Collectors;
import com.example.hrms.service.JwtService;
import io.jsonwebtoken.Claims;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationContext;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.context.support.WebApplicationContextUtils;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

	private final JwtService jwtService;

	@Override
	protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
			throws ServletException, IOException {

		final String authHeader = request.getHeader("Authorization");

		if (authHeader == null || !authHeader.startsWith("Bearer ")) {
			filterChain.doFilter(request, response);
			return;
		}

		final String token = authHeader.substring(7);
		Claims claims = jwtService.validateToken(token);

		if (claims == null) {
			filterChain.doFilter(request, response);
			return;
		}

		try {
			Long userId = Long.parseLong(claims.get("sub").toString());

			// 🔥 Get ApplicationContext from the request
			ApplicationContext ctx = WebApplicationContextUtils
					.getRequiredWebApplicationContext(request.getServletContext());

			// 🔥 Manually get EmployeeService from context (avoids direct injection)
			EmployeeService employeeService = ctx.getBean(EmployeeService.class);
			Employee employee = employeeService.getById(userId);

			if (employee == null) {
				filterChain.doFilter(request, response);
				return;
			}

			UsernamePasswordAuthenticationToken authToken =
				    new UsernamePasswordAuthenticationToken(
				        employee,
				        null,
				        List.of(new SimpleGrantedAuthority("ROLE_" + employee.getRole().name()))
				    );


			authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

			SecurityContextHolder.getContext().setAuthentication(authToken);

		} catch (Exception ex) {
			ex.printStackTrace();
		}

		filterChain.doFilter(request, response);
	}
}
