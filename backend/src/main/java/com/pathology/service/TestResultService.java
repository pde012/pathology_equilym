package com.pathology.service;

import com.pathology.dto.TestResultDTO;
import com.pathology.entity.TestOrder;
import com.pathology.entity.TestResult;
import com.pathology.repository.TestResultRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TestResultService {

    private final TestResultRepository testResultRepository;
    private final TestOrderService testOrderService;

    public TestResultService(TestResultRepository testResultRepository,
                             TestOrderService testOrderService) {
        this.testResultRepository = testResultRepository;
        this.testOrderService = testOrderService;
    }

    public TestResultDTO enterResult(TestResultDTO dto) {
        testResultRepository.findByOrderId(dto.getOrderId()).ifPresent(r -> {
            throw new RuntimeException("Result already entered for order ID: " + dto.getOrderId());
        });

        TestOrder order = testOrderService.getEntityById(dto.getOrderId());

        TestResult result = new TestResult();
        result.setOrder(order);
        result.setResultValue(dto.getResultValue());
        result.setTechnicianNotes(dto.getTechnicianNotes());
        result.setStatus(TestResult.ResultStatus.COMPLETED);

        result = testResultRepository.save(result);

        testOrderService.updateOrderStatus(order.getId(), TestOrder.OrderStatus.COMPLETED);

        return toDTO(result);
    }

    public TestResultDTO getResultByOrderId(Long orderId) {
        TestResult result = testResultRepository.findByOrderId(orderId)
                .orElseThrow(() -> new RuntimeException("No result found for order ID: " + orderId));
        return toDTO(result);
    }

    public List<TestResultDTO> getAllCompletedResults() {
        return testResultRepository.findByStatus(TestResult.ResultStatus.COMPLETED)
                .stream().map(this::toDTO).collect(Collectors.toList());
    }

    public TestResultDTO getById(Long id) {
        TestResult result = testResultRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Result not found: " + id));
        return toDTO(result);
    }

    private TestResultDTO toDTO(TestResult result) {
        TestResultDTO dto = new TestResultDTO();
        dto.setId(result.getId());
        dto.setOrderId(result.getOrder().getId());
        dto.setOrderNumber(result.getOrder().getOrderNumber());
        dto.setPatientName(result.getOrder().getPatientName());
        dto.setTestName(result.getOrder().getTest().getTestName());
        dto.setResultValue(result.getResultValue());
        dto.setTechnicianNotes(result.getTechnicianNotes());
        dto.setStatus(result.getStatus().name());
        dto.setEnteredAt(result.getEnteredAt());
        return dto;
    }
}
