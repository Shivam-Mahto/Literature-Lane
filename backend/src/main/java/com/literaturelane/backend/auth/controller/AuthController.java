package com.literaturelane.backend.auth.controller;

import com.literaturelane.backend.auth.service.AuthService;
import com.literaturelane.backend.user.dto.LoginRequest;
import com.literaturelane.backend.user.dto.RegisterRequest;
import com.literaturelane.backend.user.dto.UserResponse;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@RequestBody RegisterRequest request) {
        UserResponse user = authService.register(request);
        ResponseCookie cookie = authService.createJwtCookie(user.getEmail());

        return ResponseEntity.status(HttpStatus.CREATED)
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(user);
    }

    @PostMapping("/login")
    public ResponseEntity<UserResponse> login(@RequestBody LoginRequest request) {
        UserResponse user = authService.login(request);
        ResponseCookie cookie = authService.createJwtCookie(user.getEmail());

        return ResponseEntity.status(HttpStatus.OK)
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(user);
    }

    @PostMapping("/logout")
    public ResponseEntity<Map<String, String>> logout() {
        ResponseCookie cookie = authService.clearJwtCookie();

        return ResponseEntity.status(HttpStatus.OK)
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(Map.of("message", "Logged out successfully"));
    }

    @GetMapping("/getCurrentUser")
    public ResponseEntity<UserResponse> getCurrentUser(HttpServletRequest request) {
        UserResponse user = authService.findUserByRequest(request);

        if (user == null) {
            // Guest user
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.status(HttpStatus.OK).body(user);
    }

}
