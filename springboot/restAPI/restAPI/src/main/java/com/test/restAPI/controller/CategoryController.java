package com.test.restAPI.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.test.restAPI.domain.Category;
import com.test.restAPI.repository.CategoriesRepository;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    @Autowired
    private CategoriesRepository categoriesRepository;

    @PostMapping
    public void create(@RequestBody Category category) {
        categoriesRepository.create(category);
    }

    @GetMapping
    public List<Category> getAll() {
        return categoriesRepository.findAll();
    }

    @GetMapping("/{id}")
    public Category getById(@PathVariable Long id) {
        return categoriesRepository.findById(id);
    }

}
