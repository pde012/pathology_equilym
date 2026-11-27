package com.pathology.repository;

import com.pathology.entity.TestResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TestResultRepository extends JpaRepository<TestResult, Long> {
    Optional<TestResult> findByOrderId(Long orderId);
    List<TestResult> findByStatus(TestResult.ResultStatus status);
}
