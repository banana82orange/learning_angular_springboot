package review.spring.service;

import java.time.LocalDateTime;
import java.util.concurrent.CompletableFuture;

import org.springframework.scheduling.annotation.Async;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
public class taskService {

    @Async("taskExecutor")
    public CompletableFuture<String> task1() {
        try {
            Thread.sleep(1000);
            System.out.println("finish task1");
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
        System.out.println("start task1");
        return CompletableFuture.completedFuture("task1 completed");
    }

    @Async("taskExecutor")
    public CompletableFuture<String> task2() {
        try {
            Thread.sleep(2000);
            System.out.println("finish task2");
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
        System.out.println("start task2");
        return CompletableFuture.completedFuture("task2 completed");
    }

    @Scheduled(fixedRate = 1000)
    public void task() {
        System.out.println("process at time " + LocalDateTime.now() + ": start scheduled task fix rate");
    }

    @Scheduled(cron = "0/2 * * * * *")
    public void task3() {
        System.out.println("process at time " + LocalDateTime.now() + ": start scheduled task cron");
    }
}
