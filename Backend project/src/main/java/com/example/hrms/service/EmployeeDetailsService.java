//package com.example.hrms.service;
//
//import com.example.hrms.entity.Employee;
//import com.example.hrms.repository.EmployeeRepository;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.security.core.authority.SimpleGrantedAuthority;
//import org.springframework.security.core.userdetails.*;
//import org.springframework.stereotype.Service;
//
//import java.util.List;
//
//@Service("userDetailsService")  // 🔥 THIS IS CRITICAL
//public class EmployeeDetailsService implements UserDetailsService {
//
////@Service
////public class EmployeeDetailsService implements UserDetailsService {
//
//    @Autowired
//    private EmployeeRepository employeeRepository;
//
//    @Override
//    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
//        Employee emp = employeeRepository.findByEmail(email)
//            .orElseThrow(() -> new UsernameNotFoundException("User not found"));
//        
//        return new org.springframework.security.core.userdetails.User(
//            emp.getEmail(),
//            emp.getPassword(), // ← hashed password from DB
//            List.of(new SimpleGrantedAuthority("ROLE_" + emp.getRole()))
//        );
//    }
//
//}

package com.example.hrms.service;

import com.example.hrms.entity.Employee;
import com.example.hrms.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service("userDetailsService")

//@Service("userDetailsService") // ⚠️ Must match this name
public class EmployeeDetailsService implements UserDetailsService {

	@Autowired
	private EmployeeRepository employeeRepository;

	@Override
	public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
		System.out.println("⏳ Attempting to load user: " + email);

		Employee emp = employeeRepository.findByEmail(email).orElseThrow(() -> {
			System.out.println("❌ User not found: " + email);
			return new UsernameNotFoundException("User not found");
		});

		System.out.println("✅ Found user: " + emp.getEmail());
		System.out.println("🔐 Hashed password: " + emp.getPassword());

		return new org.springframework.security.core.userdetails.User(emp.getEmail(), emp.getPassword(),
				List.of(new SimpleGrantedAuthority("ROLE_" + emp.getRole())));
	}
}
