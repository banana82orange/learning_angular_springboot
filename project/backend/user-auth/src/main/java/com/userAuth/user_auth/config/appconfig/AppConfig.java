package com.userAuth.user_auth.config.appconfig;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;

@Configuration
@ComponentScan(basePackages = {
        "review.spring.service",
})

public class AppConfig {

}
