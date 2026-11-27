package com.pathology.controller;

import com.pathology.dto.TestResultDTO;
import com.pathology.service.TestResultService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/results")
public class TestResultController {

    private final TestResultService testResultService;

    public TestResultController(TestResultService testResultService) {
        this.testResultService = testResultService;
    }

    @PostMapping
    public ResponseEntity<TestResultDTO> enterResult(@Valid @RequestBody TestResultDTO dto) {
        return ResponseEntity.ok(testResultService.enterResult(dto));
    }

    @GetMapping("/order/{orderId}")
    public ResponseEntity<TestResultDTO> getResultByOrderId(@PathVariable Long orderId) {
        return ResponseEntity.ok(testResultService.getResultByOrderId(orderId));
    }

    @GetMapping("/completed")
    public ResponseEntity<List<TestResultDTO>> getAllCompletedResults() {
        return ResponseEntity.ok(testResultService.getAllCompletedResults());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TestResultDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(testResultService.getById(id));
    }
}
