package com.example.demo.components.vat;

import org.springframework.stereotype.Component;

@Component
public class Vat10Strategy implements TaxStrategy {

    public double calculate(double amount) {
        return amount * 0.10;
    }
}
