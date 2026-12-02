package com.example.login_making_master.controller;
import java.util.List;
import com.example.login_making_master.dto.LoginRequest;
import com.example.login_making_master.dto.PublicUserProfile;
import com.example.login_making_master.dto.RegisterRequest;
import com.example.login_making_master.entity.User;
import com.example.login_making_master.repository.UserRepository;
import com.example.login_making_master.service.JwtService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = { "http://localhost:3000" })
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    // регистрация
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        // проверка занятости email
        if (userRepository.existsByEmail(request.email())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Неверный email или пароль"));
        }
        // рождение нового юзера
        User user = new User();
        user.setEmail(request.email());
        user.setPassword(passwordEncoder.encode(request.password()));// маленький любимый шифровальщик
        user.setFullname(request.fullname());
        user.setDescription(request.description());
        userRepository.save(user);
        return ResponseEntity.ok(Map.of("message", "Пользователь успешно зарегистрирован"));
    }

    @GetMapping("/user/{id}") // затравка на будущее(изменение почты и пароля)
    public ResponseEntity<?> getUserProfile(@PathVariable Long id, java.security.Principal principal) {
        User currentUser = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("Пользователь не найден"));
        if (!currentUser.getId().equals(id)) {
            return ResponseEntity.status(403).body(Map.of("message", "Доступ запрещен."));
        }
        // возврат данных без пароля
        return ResponseEntity.ok(Map.of(
                "id", currentUser.getId(),
                "email", currentUser.getEmail(),
                "fullname", currentUser.getFullname(),
                "description", currentUser.getDescription()));
    }

    @GetMapping("/user/{id}/public")
    public ResponseEntity<?> getUserPublicProfile(@PathVariable Long id) {
        User user = userRepository.findById(id).orElse(null);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(new PublicUserProfile(
                user.getId(),
                user.getFullname(),
                user.getDescription()));
    }

    // Вход
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        User user = userRepository.findByEmail(request.email())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Пользователь с такой почтой не найден"));
        }
        if (!passwordEncoder.matches(request.password(), user.getPassword())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Неверный пароль"));
        }
        // Генерим токен
        String token = jwtService.generateToken(user);
        // ответка фронту
        return ResponseEntity.ok(Map.of(
                "token", token,
                "user", Map.of(
                        "id", user.getId(),
                        "email", user.getEmail(),
                        "fullname", user.getFullname(),
                        "description", user.getDescription())));
    }

    @GetMapping("/users/search")
    public ResponseEntity<?> searchUsers(@RequestParam String query) {
        // Ищем пользователей, чье имя содержит строку (без учета регистра)
        // Метод findAllByFullnameContainingIgnoreCase нужно добавить в UserRepository!
        List<User> users = userRepository.findByFullnameContainingIgnoreCase(query);

        // Возвращаем только публичные данные (без email и пароля)
        List<Map<String, Object>> response = users.stream().map(user -> Map.<String, Object>of(
                "id", user.getId(),
                "fullname", user.getFullname(),
                "description", user.getDescription() != null ? user.getDescription() : "")).toList();

        return ResponseEntity.ok(response);
    }
    @PutMapping("/user/{id}")
    public ResponseEntity<?> updateUserProfile(
        @PathVariable Long id,
        @RequestBody Map<String, String> request,
        java.security.Principal principal) {

    User currentUser = userRepository.findByEmail(principal.getName())
            .orElseThrow(() -> new RuntimeException("Пользователь не найден"));

    // Запрещаем редактировать чужой профиль
    if (!currentUser.getId().equals(id)) {
        return ResponseEntity.status(403).body(Map.of("message", "Доступ запрещен."));
    }

    // Обновляем поля
    currentUser.setFullname(request.get("fullname"));
    currentUser.setDescription(request.get("description"));
    userRepository.save(currentUser);

    return ResponseEntity.ok(Map.of("message", "Профиль обновлен"));
}
}