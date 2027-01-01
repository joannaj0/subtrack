package com.subtrack.backend.dto;

import com.subtrack.backend.entity.Subscription.BillingCycle;
import com.subtrack.backend.entity.Subscription.SubscriptionCategory;
import java.math.BigDecimal;
import java.time.LocalDate;

public record SubscriptionResponse(
    Long id,
    String name,
    BigDecimal price,
    String currency,
    BillingCycle billingCycle,
    SubscriptionCategory category,
    LocalDate nextDueDate,
    boolean active,
    String dotColor
) {}