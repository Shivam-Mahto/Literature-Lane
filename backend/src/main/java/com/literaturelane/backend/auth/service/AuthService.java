package com.literaturelane.backend.auth.service;

import com.literaturelane.backend.config.JwtService;
import com.literaturelane.backend.exception.AppException;
import com.literaturelane.backend.user.dto.LoginRequest;
import com.literaturelane.backend.user.dto.RegisterRequest;
import com.literaturelane.backend.user.dto.UserResponse;
import com.literaturelane.backend.user.model.User;
import com.literaturelane.backend.user.repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final JwtService jwtService;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();


    public AuthService(
            UserRepository userRepository,
            JwtService jwtService
    ) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }

    public UserResponse register(RegisterRequest request) {

        if(userRepository.existsByEmail(request.getEmail())) {
            throw new AppException(HttpStatus.BAD_REQUEST, "Email is already registered");
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .build();

        User savedUser = userRepository.save(user);
        return UserResponse.from(savedUser);
    }


    public UserResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new AppException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));

        if(!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new AppException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }

        return UserResponse.from(user);
    }

    public UserResponse findUserByRequest(HttpServletRequest request) {
        String token = jwtService.getJwtFromCookie(request);

        if (token == null || !jwtService.isTokenValid(token)) {
            return null;
        }

        String email = jwtService.extractEmail(token);
        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            return null;
        }

        return UserResponse.from(user);
    }

    public ResponseCookie createJwtCookie(String email) {
        String token = jwtService.generateToken(email);
        return ResponseCookie.from("jwt", token)
                .httpOnly(true)
                .secure(false) // Set to true in production (HTTPS)
                .path("/")
                .maxAge(24 * 60 * 60) // 1 day
                .sameSite("Lax")
                .build();
    }

    public ResponseCookie clearJwtCookie() {
        return ResponseCookie.from("jwt", "")
                .httpOnly(true)
                .secure(false)
                .path("/")
                .maxAge(0)
                .sameSite("Lax")
                .build();
    }
}
