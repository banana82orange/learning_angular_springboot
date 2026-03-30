package com.test.restAPI.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.test.restAPI.domain.Product;
import com.test.restAPI.repository.InventoryLogRepository;
import com.test.restAPI.repository.ProductRepository;

@Service
public class ProductService {
    @Autowired
    private ProductRepository productRepository;
    @Autowired
    private InventoryLogRepository inventoryLogRepository;

    public void create(Product product) {
        productRepository.create(product);
    }

    @Transactional
    public void updateStock(Long id, int amount) {
        Product product = productRepository.findById(id);
        if (product == null) {
            throw new RuntimeException("Product not found");
        }
        boolean isOutofStock = product.setStock(product.getStock() + amount);
        if (!isOutofStock) {
            throw new RuntimeException("Update failed");
        }
        productRepository.updateStock(id, amount);
        String type = (amount >= 0) ? "IN" : "OUT";
        inventoryLogRepository.saveLog(id, type, amount, "Update by ProductService");
    }

    public List<Product> findAll() {
        return productRepository.findAll();
    }

    public Product findById(Long id) {
        return productRepository.findById(id);
    }

    public void update(Product product) {
        productRepository.update(product);
    }

    public void delete(Long id) {
        productRepository.delete(id);
    }
}
