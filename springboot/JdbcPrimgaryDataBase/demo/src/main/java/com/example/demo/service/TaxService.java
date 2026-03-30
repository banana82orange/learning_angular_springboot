package com.example.demo.service;

import org.springframework.stereotype.Service;

import com.example.demo.components.vat.TaxStrategy;

import org.springframework.beans.factory.annotation.Autowired;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class TaxService {
    // logger
    private static final Logger logger = LoggerFactory.getLogger(TaxService.class);

    // inject with autowired
    @Autowired
    private TaxStrategy taxStrategy;

    public double calculateTax(double amount) {
        if (amount < 0) {
            logger.error("Invalid amount: {}", amount);
            throw new IllegalArgumentException("Amount must be positive");
        }
        logger.info("Calculating tax for amount: {}", amount);
        double result = this.taxStrategy.calculate(amount);
        logger.info("Tax calculated: {}", result);
        return result;
    }

    // constructor
    private final TaxStrategy taxStrategyConstructor;

    public TaxService(TaxStrategy taxStrategyConstructor) {
        this.taxStrategyConstructor = taxStrategyConstructor;
    }

    public double calculateTaxConstructor(double amount) {
        if (amount < 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }
        logger.info("Calculating tax for amount: {}", amount);
        double result = this.taxStrategyConstructor.calculate(amount);
        logger.info("Tax calculated: {}", result);
        return result;
    }
}
