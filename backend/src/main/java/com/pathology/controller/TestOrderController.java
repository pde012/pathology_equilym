package com.pathology.controller;

import com.pathology.dto.TestOrderDTO;
import com.pathology.service.TestOrderService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class TestOrderController {

    private final TestOrderService testOrderService;

    public TestOrderController(TestOrderService testOrderService) {
        this.testOrderService = testOrderService;
    }

    @PostMapping
    public ResponseEntity<TestOrderDTO> createOrder(@Valid @RequestBody TestOrderDTO dto) {
        return ResponseEntity.ok(testOrderService.createOrder(dto));
    }

    @GetMapping("/today")
    public ResponseEntity<List<TestOrderDTO>> getTodaysOrders() {
        return ResponseEntity.ok(testOrderService.getTodaysOrders());
    }

    @GetMapping
    public ResponseEntity<List<TestOrderDTO>> getAllOrders() {
        return ResponseEntity.ok(testOrderService.getAllOrders());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TestOrderDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(testOrderService.getById(id));
    }
}
