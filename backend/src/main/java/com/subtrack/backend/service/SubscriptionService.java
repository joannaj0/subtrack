package com.subtrack.backend.service;

import com.subtrack.backend.dto.SubscriptionRequest;
import com.subtrack.backend.dto.SubscriptionResponse;
import com.subtrack.backend.entity.Subscription;
import com.subtrack.backend.exception.SubscriptionNotFoundException;
import com.subtrack.backend.repository.SubscriptionRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class SubscriptionService {

    private static final String DEFAULT_DOT_COLOR = "#64748b";

    private final SubscriptionRepository repository;

    public SubscriptionService(SubscriptionRepository repository) {
        this.repository = repository;
    }

    public List<SubscriptionResponse> findAll() {
        return repository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    public SubscriptionResponse findById(Long id) {
       return toResponse(getEntityById(id));
    }

    @Transactional
    public SubscriptionResponse create(SubscriptionRequest request) {
       Subscription subscription = new Subscription();
        applyRequest(subscription, request);
        return toResponse(repository.save(subscription));
    }

    @Transactional
    public SubscriptionResponse update(Long id, SubscriptionRequest request) {
        Subscription existing = getEntityById(id);
       applyRequest(existing, request);
        return toResponse(repository.save(existing)); }

    
    @Transactional
    public SubscriptionResponse updateActive(Long id, Boolean active) {
        Subscription existing = getEntityById(id);
        existing.setActive(Boolean.TRUE.equals(active));
        return toResponse(repository.save(existing));
    }
    
    @Transactional
    public void delete(Long id) {
        Subscription existing = getEntityById(id);
        repository.delete(existing);
    }

    private Subscription getEntityById(Long id) {
        return repository.findById(id)
        .orElseThrow(() -> new SubscriptionNotFoundException(id));
    }

    private String resolveDotColor(String rawColor) {
        String trimmed = rawColor.trim();
        if (trimmed.matches("^#[0-9a-fA-F]{6}$")) {
            return trimmed.toLowerCase();
        }
        return DEFAULT_DOT_COLOR;
    }

    private void applyRequest(Subscription target, SubscriptionRequest request) {
        target.setName(request.name());
        target.setPrice(request.price());
        target.setCurrency(request.currency());
        target.setBillingCycle(request.billingCycle());
        target.setCategory(request.category());
        target.setNextDueDate(request.nextDueDate());
        target.setActive(request.active());
        target.setDotColor(resolveDotColor(request.dotColor()));
    }

    private SubscriptionResponse toResponse(Subscription sub) {
        return new SubscriptionResponse(
                sub.getId(),
                sub.getName(),
                sub.getPrice(),
                sub.getCurrency(),
                sub.getBillingCycle(),
                sub.getCategory(),
                sub.getNextDueDate(),
                sub.isActive(),
                sub.getDotColor()
        );
    }
}