package com.test.restAPI.dto;

import com.test.restAPI.domain.Product;
import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record ProductRequest_copy(
        @JsonProperty("product_name") @NotBlank String name,
        @JsonProperty("price") @JsonAlias({
                "p_price", "cost" }) @NotNull @Min(0) Double price,
        @JsonProperty("stock") @JsonAlias({
                "p_stock", "quantity" }) @NotNull @Min(0) Integer stock,
        @JsonProperty("imageName") @JsonAlias({
                "p_image", "image" }) String imageName,
        @JsonProperty("categoryId") @JsonAlias({
                "p_category", "category" }) Long categoryId) {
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