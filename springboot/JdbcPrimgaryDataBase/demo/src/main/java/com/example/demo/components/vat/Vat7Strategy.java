package com.example.demo.components.vat;

import org.springframework.context.annotation.Primary;
import org.springframework.stereotype.Component;

@Component
@Primary
public class Vat7Strategy implements TaxStrategy {

    public double calculate(double amount) {
        return amount * 0.07;
    }
}
