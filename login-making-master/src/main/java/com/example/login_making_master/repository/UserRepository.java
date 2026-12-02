package com.example.login_making_master.repository;
import java.util.List;
import com.example.login_making_master.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    //ищет почту, чекает пароль
    Optional<User> findByEmail(String email);
    //проверка занятости почты на бэкэ
    boolean existsByEmail(String email);
    List<User> findByFullnameContainingIgnoreCase(String fullname);
}

