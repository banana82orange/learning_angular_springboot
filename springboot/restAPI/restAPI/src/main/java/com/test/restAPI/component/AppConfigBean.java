package com.test.restAPI.component;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

@Component
@Scope("singleton") // (Default) มีตัวเดียวตลอดกาล
public class AppConfigBean {
}
