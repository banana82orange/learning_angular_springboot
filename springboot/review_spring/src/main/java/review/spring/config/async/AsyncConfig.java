package review.spring.config.async;

import java.util.concurrent.Executor;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;

import review.spring.component.MdcTaskDecorator;

@Configuration
@EnableAsync
public class AsyncConfig {

    @Bean(name = "taskExecutor")
    public Executor taskExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(1); // จำนวน Thread ที่แสตนด์บายรอ
        executor.setMaxPoolSize(2); // จำนวน Thread สูงสุดที่จะขยายไปถึง
        executor.setQueueCapacity(1); // คิวงานที่รอรัน (ถ้าเต็ม Thread ที่เหลือจะถูกปฏิเสธ)
        // 2. Monitoring & Debugging
        executor.setThreadNamePrefix("MyAsync-");

        // 3. MDC Context Propagation (สำคัญมากเพื่อให้ Log เชื่อมกัน)
        executor.setTaskDecorator(new MdcTaskDecorator());

        // 4. Graceful Shutdown
        executor.setWaitForTasksToCompleteOnShutdown(true);
        executor.setAwaitTerminationSeconds(30); // รอให้งานค้างทำเสร็จสูงสุด 30 วิ ก่อนปิดเครื่อง

        executor.initialize();
        return executor;
    }
}