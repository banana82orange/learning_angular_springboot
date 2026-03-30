package com.RestService.test.controller;

import org.springframework.web.bind.annotation.*;

import com.RestService.test.DTO.Post;
import com.RestService.test.services.PostService;

import java.util.List;

@RestController
@RequestMapping("/api/test")
public class TestController {

    private final PostService postService;

    public TestController(PostService postService) {
        this.postService = postService;
    }

    @GetMapping("/posts")
    public List<Post> testGetAll() {
        return postService.getAllPosts();
    }

    @GetMapping("/posts/{id}")
    public Post testGetById(@PathVariable Long id) {
        return postService.getPostById(id);
    }
}
