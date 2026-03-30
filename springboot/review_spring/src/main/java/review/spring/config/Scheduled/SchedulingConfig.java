package review.spring.config.Scheduled;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.concurrent.ThreadPoolTaskScheduler;

@Configuration
@EnableScheduling
public class SchedulingConfig {

    @Bean
    public TaskScheduler taskScheduler() {
        ThreadPoolTaskScheduler scheduler = new ThreadPoolTaskScheduler();

        // 1. กำหนดจำนวน Thread (เผื่อมีหลายงานรันเวลาทับซ้อนกัน)
        scheduler.setPoolSize(5);
        scheduler.setThreadNamePrefix("MyScheduler-");

        // 2. Graceful Shutdown (สำคัญ!)
        // บอกให้รอจนกว่างานจะเสร็จก่อนปิดเครื่อง
        scheduler.setWaitForTasksToCompleteOnShutdown(true);
        // รอนานสูงสุด 30 วินาที ถ้ายังไม่เสร็จค่อยบังคับปิด
        scheduler.setAwaitTerminationSeconds(30);

        // 3. Error Handling
        // กันเหนียวกรณีงาน Scheduled พัง จะได้ไม่กระทบรอบถัดไป
        scheduler.setErrorHandler(throwable -> {
            System.err.println("Scheduled task error: " + throwable.getMessage());
        });

        return scheduler;
    }
}