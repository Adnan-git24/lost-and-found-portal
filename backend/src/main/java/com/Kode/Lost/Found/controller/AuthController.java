package com.Kode.Lost.Found.controller;

import com.Kode.Lost.Found.dto.LoginRequest;
import com.Kode.Lost.Found.dto.RegisterRequest;
import com.Kode.Lost.Found.model.User;
import com.Kode.Lost.Found.service.UserService;
import com.Kode.Lost.Found.util.ApiResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    // Copy of the user without the password, safe to send to the browser
    private User withoutPassword(User source) {
        User safe = new User();
        safe.setId(source.getId());
        safe.setName(source.getName());
        safe.setEmail(source.getEmail());
        safe.setRole(source.getRole());
        return safe;
    }

    // REGISTER
    @PostMapping("/register")
    public ApiResponse<User> register(@RequestBody RegisterRequest request) {

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());

        return new ApiResponse<>(
                true,
                "User registered successfully",
                withoutPassword(userService.register(user))
        );
    }

    // LOGIN
    @PostMapping("/login")
    public ApiResponse<User> login(@RequestBody LoginRequest request) {

        User user = userService.login(
                request.getEmail(),
                request.getPassword()
        );

        return new ApiResponse<>(
                true,
                "Login successful",
                withoutPassword(user)
        );
    }
}
