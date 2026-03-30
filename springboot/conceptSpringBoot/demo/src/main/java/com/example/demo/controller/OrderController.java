package com.example.demo.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.DTO.TaxRequest;
import com.example.demo.DTO.TaxResponse;
import com.example.demo.service.InternationalOrderService;
import com.example.demo.service.TaxService;

@RestController
@RequestMapping("/order")
public class OrderController {

    private final InternationalOrderService internationalOrderService;
    private final TaxService taxService;

    public OrderController(InternationalOrderService internationalOrderService, TaxService taxService) {
        this.internationalOrderService = internationalOrderService;
        this.taxService = taxService;
    }

    @GetMapping("/place")
    public String placeOrder() {
        internationalOrderService.placeOrder(100);
        return "Order placed successfully";
    }

    @PostMapping("/calculate")
    public String calculateOrder(@RequestParam double amount) {
        internationalOrderService.placeCreditCardOrder(amount);
        return "Order placed successfully";
    }

    @GetMapping("/tax")
    public TaxResponse calculateTax(@RequestParam double amount) {
        double result = taxService.calculateTax(amount);
        return new TaxResponse(amount, result, "Tax calculated successfully");
    }

    @PostMapping("/calculate-dto")
    public TaxResponse calculateWithDto(@RequestBody TaxRequest request) {
        double tax = taxService.calculateTax(request.getAmount());
        return new TaxResponse(request.getAmount(), tax, "Success");
    }
}
