package com.RestService.test;

import org.springframework.http.client.ClientHttpRequestInterceptor;
import org.springframework.http.client.ClientHttpResponse;
import org.springframework.http.HttpRequest;
import org.springframework.http.client.ClientHttpRequestExecution;

import lombok.extern.slf4j.Slf4j;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

@Slf4j
public class LoggingInterceptor implements ClientHttpRequestInterceptor {
    @Override
    public ClientHttpResponse intercept(HttpRequest request, byte[] body,
            ClientHttpRequestExecution execution) throws IOException {
        // Log รายละเอียด Request
        log.info("Request: {} {}", request.getMethod(), request.getURI());
        log.info("Request Body: {}", new String(body, StandardCharsets.UTF_8));

        ClientHttpResponse response = execution.execute(request, body);

        // Log รายละเอียด Response (ระวัง: การอ่าน Body ตรงนี้อาจทำให้ Stream
        // ปิดได้ในบางกรณี)
        log.info("Response Status: {}", response.getStatusCode());
        return response;
    }
}