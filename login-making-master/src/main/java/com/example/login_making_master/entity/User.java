package com.example.login_making_master.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import java.util.Collection;
import java.util.Collections;

@Entity
@Table(name = "users", uniqueConstraints = {
        @UniqueConstraint(columnNames = "email")
})
public class User implements UserDetails{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Email пользователя. Используется как логин.
     * Уникальный, не может быть пустым.
     */
    @Column(nullable = false, unique = true, length = 255)
    private String email;

    /**
     * ХЕШ пароля (BCrypt). Никогда не храните пароль в открытом виде!
     */
    @Column(nullable = false, length = 255)
    private String password;

    /**
     * Имя и фамилия пользователя.
     */
    @Column(name = "fullname", length = 255)
    private String fullname;

    /**
     * Описание профиля.
     */
    @Column(length = 100)
    private String description;

    /**
     * Дата регистрации. Заполняется автоматически.
     */
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    /**
     * Дата последнего обновления профиля.
     */
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    //для заполнения даты

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    //что вообще содержит юзер

    public User() {
    }

    public User(String email, String password, String fullname, String description) {
        this.email = email;
        this.password = password;
        this.fullname = fullname;
        this.description = description;
    }

    // смешнве геттеры и сеттеры

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getFullname() {
        return fullname;
    }

    public void setFullname(String fullname) {
        this.fullname = fullname;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
     @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return Collections.emptyList(); // Пока без ролей
    }

    @Override
    public String getUsername() {
        return email; // Логином будет email
    }

    @Override
    public boolean isAccountNonExpired() { return true; }

    @Override
    public boolean isAccountNonLocked() { return true; }

    @Override
    public boolean isCredentialsNonExpired() { return true; }

    @Override
    public boolean isEnabled() { return true; }
}