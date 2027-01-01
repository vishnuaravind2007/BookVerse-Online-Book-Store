package com.bookverse.bookverse_backend.dto;

import java.util.List;
import com.fasterxml.jackson.annotation.JsonProperty;

public class OrderRequest {

    @JsonProperty("customer_name")
    private String customerName;

    private List<OrderItemRequest> items;

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public List<OrderItemRequest> getItems() {
        return items;
    }

    public void setItems(List<OrderItemRequest> items) {
        this.items = items;
    }
}