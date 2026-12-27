package com.subtrack.backend.service;

import com.subtrack.backend.entity.Subscription;
import com.subtrack.backend.exception.SubscriptionNotFoundException;
import com.subtrack.backend.repository.SubscriptionRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class SubscriptionService {

    private final SubscriptionRepository repository;

    public SubscriptionService(SubscriptionRepository repository) {
        this.repository = repository;
    }

    public List<Subscription> findAll() {
        return repository.findAll();
    }

    public Subscription findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new SubscriptionNotFoundException(id));
    }

    @Transactional
    public Subscription create(Subscription subscription) {
        return repository.save(subscription);
    }

    @Transactional
    public Subscription update(Long id, Subscription updated) {
        Subscription existing = findById(id);
        existing.setName(updated.getName());
        existing.setPrice(updated.getPrice());
        existing.setCurrency(updated.getCurrency());
        existing.setBillingCycle(updated.getBillingCycle());
        existing.setNextDueDate(updated.getNextDueDate());
        existing.setActive(updated.isActive());
        return repository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        Subscription existing = findById(id);
        repository.delete(existing);
    }
}