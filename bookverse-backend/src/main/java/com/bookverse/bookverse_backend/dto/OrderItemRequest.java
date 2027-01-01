package com.bookverse.bookverse_backend.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class OrderItemRequest {

    @JsonProperty("book_id")
    private Integer bookId;

    private Integer quantity;

    public Integer getBookId() {
        return bookId;
    }

    public void setBookId(Integer bookId) {
        this.bookId = bookId;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }
}