package com.test.restAPI.dto;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.test.restAPI.domain.Product;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record ProductRequest(
        @JsonProperty("product_name") @JsonAlias({
                "p_name", "title" }) @NotBlank String name,
        @NotNull @Min(0) Double price,
        @NotNull @Min(0) Integer stock,
        String imageName,
        Long categoryId) {
    // Method ช่วยแปลง DTO เป็น Domain (ยัด ID เข้าไปตอนแปลง)
    public Product toDomain(Long id) {
        return new Product(
                id, // ถ้าเป็น Create จะส่ง null เข้ามา, ถ้า Update จะส่ง id จาก Path
                this.name,
                this.price,
                this.stock,
                this.imageName,
                this.categoryId);
    }
}