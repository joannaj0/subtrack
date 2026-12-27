package com.subtrack.backend.dto;

import com.subtrack.backend.entity.Subscription.BillingCycle;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.time.LocalDate;

public record SubscriptionRequest(
    @NotBlank @Size(max = 120) String name,
    @NotNull @Positive BigDecimal price,
    @NotBlank @Size(min = 3, max = 3) String currency,
    @NotNull BillingCycle billingCycle,
    @NotNull LocalDate nextDueDate,
    boolean active
) {}