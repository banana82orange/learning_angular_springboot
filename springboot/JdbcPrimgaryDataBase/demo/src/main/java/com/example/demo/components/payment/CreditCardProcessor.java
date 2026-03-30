package com.example.demo.components.payment;

import org.springframework.context.annotation.Primary;
import org.springframework.stereotype.Component;

@Component("creditCardProcessor")
@Primary
public class CreditCardProcessor implements PaymentProcessor {
    public void processPayment(double amount) {
        System.out.println("Credit Card Processor: Processing credit card payment of " + amount);
    }
}
