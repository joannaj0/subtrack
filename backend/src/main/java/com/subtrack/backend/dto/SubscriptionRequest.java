package com.subtrack.backend.dto;

import com.subtrack.backend.entity.Subscription.BillingCycle;
import com.subtrack.backend.entity.Subscription.SubscriptionCategory;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.time.LocalDate;

public record SubscriptionRequest(
    @NotBlank(message = "Name is required") 
    @Size(max = 120, message = "Name must be at most 120 characters") 
    String name,
    
    @NotNull(message = "Price is required")
    @Positive(message = "Price must be greater than 0")
    BigDecimal price,

    @NotBlank(message = "Currency is required")
    @Pattern(regexp = "USD", message = "Currency must be USD")
    String currency,

    @NotNull(message = "Billing cycle is required") 
    BillingCycle billingCycle,
    
    @NotNull(message = "Category is required")
    SubscriptionCategory category,
    
    @NotNull(message = "Next due date is required")
    LocalDate nextDueDate,
    
    boolean active,

    String dotColor


) {}