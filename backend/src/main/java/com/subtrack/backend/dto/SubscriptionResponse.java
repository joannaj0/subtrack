package com.subtrack.backend.dto;

import com.subtrack.backend.entity.Subscription.BillingCycle;
import java.math.BigDecimal;
import java.time.LocalDate;

public record SubscriptionResponse(
    Long id,
    String name,
    BigDecimal price,
    String currency,
    BillingCycle billingCycle,
    LocalDate nextDueDate,
    boolean active
) {}