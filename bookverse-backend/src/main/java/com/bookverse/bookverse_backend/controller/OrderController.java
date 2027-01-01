package com.bookverse.bookverse_backend.controller;

import com.bookverse.bookverse_backend.dto.OrderRequest;
import com.bookverse.bookverse_backend.model.Order;
import com.bookverse.bookverse_backend.service.OrderService;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> placeOrder(
            @RequestBody OrderRequest request) {

        return orderService.placeOrder(request);
    }

    @GetMapping
    public List<Order> getAllOrders() {

        return orderService.getAllOrders();
    }
}