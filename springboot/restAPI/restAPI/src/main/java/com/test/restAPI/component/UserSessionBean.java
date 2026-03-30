package com.test.restAPI.component;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.SessionScope;

import lombok.Data;

@Component
@SessionScope
@Data
public class UserSessionBean {
    private String currentUserName;

}