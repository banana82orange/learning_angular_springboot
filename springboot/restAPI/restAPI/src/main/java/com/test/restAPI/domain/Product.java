package com.test.restAPI.domain;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Product {
    private Long id;
    private String name;
    private Double price;
    private Integer stock;
    private String imageName;
    private Long categoryId;

    public void checkStock() {
        if (this.stock < 0) {
            throw new IllegalArgumentException("Stock cannot be negative");
        }
    }

    public void checkPrice() {
        if (this.price < 0) {
            throw new IllegalArgumentException("Price cannot be negative");
        }
    }

    public boolean setStock(Integer stock) {
        if (stock < 0) {
            return false;
        }
        this.stock = stock;
        return true;
    }
}
