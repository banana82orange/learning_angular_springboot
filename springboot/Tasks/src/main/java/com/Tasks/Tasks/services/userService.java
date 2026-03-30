package com.Tasks.Tasks.services;

import java.time.LocalDateTime;
import java.util.concurrent.CompletableFuture;

import org.springframework.scheduling.annotation.Async;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
public class userService {

    @Async("taskExecutor")
    public CompletableFuture<String> sendWelcomeEmail(String email) {
        System.out.println("user");
        try {
            Thread.sleep(5000);
            System.out.println("Email sent to: " + email + " at " + LocalDateTime.now());
            return CompletableFuture.completedFuture("step 1");
        } catch (InterruptedException e) {
            e.printStackTrace();
            return CompletableFuture.failedFuture(e);
        }
    }

    @Async("taskExecutor")
    public void sendEmail(String status) {
        try {
            Thread.sleep(5000);
            System.out.println("Email sent to: " + status + " at " + LocalDateTime.now());
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
    }

    // @Scheduled(initialDelay = 5000, fixedRate = 10000)
    // @Scheduled(cron = "${app.scheduling.job.cron}")
    @Scheduled(cron = "0 30 14 * * MON-FRI")
    public void cleanPendingUsers() {
        System.out.println("Cleaning up unverified users... " + LocalDateTime.now());
    }
}
