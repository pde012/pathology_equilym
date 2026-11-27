package com.pathology.service;

import com.pathology.dto.TestMasterDTO;
import com.pathology.entity.TestMaster;
import com.pathology.repository.TestMasterRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TestMasterService {

    private final TestMasterRepository testMasterRepository;

    public TestMasterService(TestMasterRepository testMasterRepository) {
        this.testMasterRepository = testMasterRepository;
    }

    public TestMasterDTO createTest(TestMasterDTO dto) {
        if (testMasterRepository.existsByTestCode(dto.getTestCode())) {
            throw new RuntimeException("Test code already exists: " + dto.getTestCode());
        }
        TestMaster entity = toEntity(dto);
        entity = testMasterRepository.save(entity);
        return toDTO(entity);
    }

    public List<TestMasterDTO> getAllTests() {
        return testMasterRepository.findAll()
                .stream().map(this::toDTO).collect(Collectors.toList());
    }

    public List<TestMasterDTO> searchByName(String name) {
        return testMasterRepository.findByTestNameContainingIgnoreCase(name)
                .stream().map(this::toDTO).collect(Collectors.toList());
    }

    public TestMasterDTO getById(Long id) {
        TestMaster entity = testMasterRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Test not found: " + id));
        return toDTO(entity);
    }

    public TestMaster getEntityById(Long id) {
        return testMasterRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Test not found: " + id));
    }

    private TestMaster toEntity(TestMasterDTO dto) {
        TestMaster entity = new TestMaster();
        entity.setId(dto.getId());
        entity.setTestName(dto.getTestName());
        entity.setTestCode(dto.getTestCode());
        entity.setSampleType(dto.getSampleType());
        entity.setNormalRange(dto.getNormalRange());
        entity.setPrice(dto.getPrice());
        return entity;
    }

    private TestMasterDTO toDTO(TestMaster entity) {
        TestMasterDTO dto = new TestMasterDTO();
        dto.setId(entity.getId());
        dto.setTestName(entity.getTestName());
        dto.setTestCode(entity.getTestCode());
        dto.setSampleType(entity.getSampleType());
        dto.setNormalRange(entity.getNormalRange());
        dto.setPrice(entity.getPrice());
        return dto;
    }
}
