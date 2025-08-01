package com.example.hrms.enums;

import org.springframework.security.core.GrantedAuthority;

public enum Role implements GrantedAuthority {
    ADMIN, HR, FINANCE, EMPLOYEE;

    @Override
    public String getAuthority() {
        return name();
    }
}
