package com.pathology.controller;

import com.pathology.dto.TestMasterDTO;
import com.pathology.service.TestMasterService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tests")
public class TestMasterController {

    private final TestMasterService testMasterService;

    public TestMasterController(TestMasterService testMasterService) {
        this.testMasterService = testMasterService;
    }

    @PostMapping
    public ResponseEntity<TestMasterDTO> createTest(@Valid @RequestBody TestMasterDTO dto) {
        return ResponseEntity.ok(testMasterService.createTest(dto));
    }

    @GetMapping
    public ResponseEntity<List<TestMasterDTO>> getAllTests() {
        return ResponseEntity.ok(testMasterService.getAllTests());
    }

    @GetMapping("/search")
    public ResponseEntity<List<TestMasterDTO>> searchByName(@RequestParam String name) {
        return ResponseEntity.ok(testMasterService.searchByName(name));
    }

    @GetMapping("/{id}")
    public ResponseEntity<TestMasterDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(testMasterService.getById(id));
    }
}
