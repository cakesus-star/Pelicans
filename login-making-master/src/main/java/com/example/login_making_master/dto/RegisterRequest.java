package com.example.login_making_master.dto;

public record RegisterRequest(
        String email,
        String password,
        String fullname,
        String description
) {
}