package com.pathology.repository;

import com.pathology.entity.TestOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface TestOrderRepository extends JpaRepository<TestOrder, Long> {
    List<TestOrder> findByOrderDate(LocalDate date);
    Optional<TestOrder> findByOrderNumber(String orderNumber);
    long countByOrderDate(LocalDate date);
}
