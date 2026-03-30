package com.example.demo.DTO;

public class TaxRequest {
    private double amount;

    public TaxRequest(double amount) {
        this.amount = amount;
    }

    public double getAmount() {
        return amount;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }

}
