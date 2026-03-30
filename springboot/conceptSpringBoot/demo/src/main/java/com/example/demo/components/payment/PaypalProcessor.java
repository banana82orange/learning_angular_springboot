package com.example.demo.components.payment;

import org.springframework.stereotype.Component;

@Component("paypalProcessor")
public class PaypalProcessor implements PaymentProcessor {
    public void processPayment(double amount) {
        System.out.println("Paypal Processor: Processing paypal payment of " + amount);
    }
}
