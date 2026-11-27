package com.pathology.service;

import com.pathology.dto.TestOrderDTO;
import com.pathology.entity.TestMaster;
import com.pathology.entity.TestOrder;
import com.pathology.repository.TestOrderRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TestOrderService {

    private final TestOrderRepository testOrderRepository;
    private final TestMasterService testMasterService;

    public TestOrderService(TestOrderRepository testOrderRepository,
                            TestMasterService testMasterService) {
        this.testOrderRepository = testOrderRepository;
        this.testMasterService = testMasterService;
    }

    public TestOrderDTO createOrder(TestOrderDTO dto) {
        TestMaster test = testMasterService.getEntityById(dto.getTestId());

        TestOrder order = new TestOrder();
        order.setPatientName(dto.getPatientName());
        order.setPhone(dto.getPhone());
        order.setTest(test);
        order.setOrderDate(LocalDate.now());
        order.setStatus(TestOrder.OrderStatus.PENDING);
        order.setOrderNumber(generateOrderNumber());

        order = testOrderRepository.save(order);
        return toDTO(order);
    }

    public List<TestOrderDTO> getTodaysOrders() {
        return testOrderRepository.findByOrderDate(LocalDate.now())
                .stream().map(this::toDTO).collect(Collectors.toList());
    }

    public List<TestOrderDTO> getAllOrders() {
        return testOrderRepository.findAll()
                .stream().map(this::toDTO).collect(Collectors.toList());
    }

    public TestOrderDTO getById(Long id) {
        TestOrder order = testOrderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found: " + id));
        return toDTO(order);
    }

    public TestOrder getEntityById(Long id) {
        return testOrderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found: " + id));
    }

    public void updateOrderStatus(Long id, TestOrder.OrderStatus status) {
        TestOrder order = getEntityById(id);
        order.setStatus(status);
        testOrderRepository.save(order);
    }

    private String generateOrderNumber() {
        String datePart = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        long count = testOrderRepository.countByOrderDate(LocalDate.now()) + 1;
        return "ORD-" + datePart + "-" + String.format("%04d", count);
    }

    private TestOrderDTO toDTO(TestOrder order) {
        TestOrderDTO dto = new TestOrderDTO();
        dto.setId(order.getId());
        dto.setOrderNumber(order.getOrderNumber());
        dto.setPatientName(order.getPatientName());
        dto.setPhone(order.getPhone());
        dto.setTestId(order.getTest().getId());
        dto.setTestName(order.getTest().getTestName());
        dto.setTestCode(order.getTest().getTestCode());
        dto.setSampleType(order.getTest().getSampleType());
        dto.setOrderDate(order.getOrderDate());
        dto.setStatus(order.getStatus().name());
        return dto;
    }
}
