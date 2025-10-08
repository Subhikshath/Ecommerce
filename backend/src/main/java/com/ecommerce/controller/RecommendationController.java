package com.ecommerce.controller;

import com.ecommerce.payload.ProductDto;
import com.ecommerce.service.RecommendationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
public class RecommendationController {

    @Autowired
    private RecommendationService recommendationService;

    @GetMapping("/personalized")
    public ResponseEntity<List<ProductDto>> getPersonalizedRecommendations(
            @RequestParam(defaultValue = "6") int limit) {
        return ResponseEntity.ok(recommendationService.getPersonalizedRecommendations(limit));
    }

    @GetMapping("/similar/{productId}")
    public ResponseEntity<List<ProductDto>> getSimilarProducts(
            @PathVariable String productId,
            @RequestParam(defaultValue = "4") int limit) {
        return ResponseEntity.ok(recommendationService.getSimilarProducts(productId, limit));
    }

    @GetMapping("/trending")
    public ResponseEntity<List<ProductDto>> getTrendingProducts(
            @RequestParam(defaultValue = "8") int limit) {
        return ResponseEntity.ok(recommendationService.getTrendingProducts(limit));
    }
}