package com.bookverse.bookverse_backend.service;

import com.bookverse.bookverse_backend.model.Book;
import com.bookverse.bookverse_backend.model.Order;
import com.bookverse.bookverse_backend.model.OrderItem;
import com.bookverse.bookverse_backend.repository.BookRepository;
import com.bookverse.bookverse_backend.repository.OrderRepository;
import com.bookverse.bookverse_backend.repository.OrderItemRepository;
import com.bookverse.bookverse_backend.dto.OrderRequest;
import com.bookverse.bookverse_backend.dto.OrderItemRequest;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.ArrayList;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final BookRepository bookRepository;

    public OrderService(
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            BookRepository bookRepository) {

        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.bookRepository = bookRepository;
    }

    @Transactional
    public Map<String, Object> placeOrder(OrderRequest request) {

        if (request.getCustomerName() == null ||
                request.getCustomerName().isBlank() ||
                request.getCustomerName().trim().length() > 100) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Enter a valid customer name");
        }

        if (request.getItems() == null ||
                request.getItems().isEmpty()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Cart is empty");
        }

        BigDecimal total = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>();

        for (OrderItemRequest item : request.getItems()) {

            if (item == null || item.getBookId() == null ||
                    item.getQuantity() == null ||
                    item.getQuantity() <= 0) {

                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Invalid book or quantity");
            }

            Book book = bookRepository.findById(item.getBookId())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Book not found"));

            BigDecimal itemTotal = book.getPrice()
                    .multiply(BigDecimal.valueOf(item.getQuantity()));

            total = total.add(itemTotal);

            OrderItem orderItem = new OrderItem();

            orderItem.setBookId(book.getId());
            orderItem.setQuantity(item.getQuantity());
            orderItem.setPrice(book.getPrice());

            orderItems.add(orderItem);
        }

        Order order = new Order();

        order.setCustomerName(request.getCustomerName().trim());
        order.setTotal(total);
        order.setOrderDate(LocalDateTime.now());

        Order savedOrder = orderRepository.save(order);

        for (OrderItem item : orderItems) {
            item.setOrderId(savedOrder.getId());
            orderItemRepository.save(item);
        }

        return Map.of(
                "message", "Order placed successfully",
                "order_id", savedOrder.getId(),
                "total", total
        );
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
}