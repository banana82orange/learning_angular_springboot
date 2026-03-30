package com.example.demo.components.vat;

import org.springframework.stereotype.Component;

@Component
public class Vat15Strategy implements TaxStrategy {
    public double calculate(double amount) {
        return amount * 0.15;
    }

}
