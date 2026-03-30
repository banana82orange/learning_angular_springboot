package review.spring.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import review.spring.service.taskService;

@RestController
@RequestMapping("/api/v1/task")
public class taskController {
    @Autowired
    private taskService taskService;

    @PostMapping("/run")
    public String task() {
        taskService.task1().thenAccept(result -> {
            System.out.println(result);
        }).exceptionally(ex -> {
            System.out.println(ex.getMessage());
            return null;
        });
        taskService.task2().thenAccept(result -> {
            System.out.println(result);
        }).exceptionally(ex -> {
            System.out.println(ex.getMessage());
            return null;
        });
        return "task";
    }
}
