package review.spring.config.appconfig;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;

@Configuration
@ComponentScan(basePackages = {
                "review2.spring.service",
})

public class AppConfig {

}
