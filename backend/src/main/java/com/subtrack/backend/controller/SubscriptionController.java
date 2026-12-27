package com.subtrack.backend.controller;

import com.subtrack.backend.entity.Subscription;
import com.subtrack.backend.service.SubscriptionService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/subscriptions")
public class SubscriptionController {

    private final SubscriptionService service;

    public SubscriptionController(SubscriptionService service) {
        this.service = service;
    }

    @GetMapping
    public List<Subscription> findAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Subscription findById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Subscription create(@Valid @RequestBody Subscription subscription) {
        return service.create(subscription);
    }

    @PutMapping("/{id}")
    public Subscription update(@PathVariable Long id, @Valid @RequestBody Subscription subscription) {
        return service.update(id, subscription);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}