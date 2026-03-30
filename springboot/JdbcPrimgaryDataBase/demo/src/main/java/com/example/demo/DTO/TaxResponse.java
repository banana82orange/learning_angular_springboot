package com.example.demo.DTO;

public class TaxResponse {
    private double amount;
    private double tax;
    private String message;

    // Constructor, Getter, Setter
    public TaxResponse(double amount, double tax, String message) {
        this.amount = amount;
        this.tax = tax;
        this.message = message;
    }

    public double getAmount() {
        return amount;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }

    public double getTax() {
        return tax;
    }

    public void setTax(double tax) {
        this.tax = tax;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}