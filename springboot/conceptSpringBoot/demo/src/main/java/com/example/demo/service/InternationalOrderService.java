package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import com.example.demo.components.payment.PaymentProcessor;

@Service
public class InternationalOrderService {

    @Autowired
    @Qualifier("creditCardProcessor")
    private PaymentProcessor creditCardProcessor;

    private final PaymentProcessor paymentProcessor;

    public InternationalOrderService(
            @Qualifier("paypalProcessor") PaymentProcessor paymentProcessor) {
        this.paymentProcessor = paymentProcessor;

    }

    public void placeOrder(double amount) {
        System.out.println("International Order Service: Placing international order of " + amount);
        paymentProcessor.processPayment(amount);
    }

    public void placeCreditCardOrder(double amount) {
        System.out.println("International Order Service: Placing international order of " + amount);
        creditCardProcessor.processPayment(amount);
    }

}
