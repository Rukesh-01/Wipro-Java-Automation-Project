package com.shoptest;

import java.time.Instant;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@RestController
public class SystemController {
    @GetMapping("/api/system/status")
    public Map<String, String> status() {
        return Map.of(
            "status", "UP",
            "application", "ShopTest Pro backend",
            "javaVersion", System.getProperty("java.version"),
            "timestamp", Instant.now().toString());
    }

    // Lets the React dev server call this backend.
    @Configuration
    static class CorsConfig implements WebMvcConfigurer {
        @Value("${app.cors.origin}")
        private String origin;

        @Override
        public void addCorsMappings(CorsRegistry registry) {
            registry.addMapping("/api/**").allowedOrigins(origin).allowedMethods("GET", "POST");
        }
    }
}
