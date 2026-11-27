package com.pathology.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "test_result")
public class TestResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "order_id", nullable = false, unique = true)
    private TestOrder order;

    @Column(nullable = false)
    private String resultValue;

    @Column(length = 1000)
    private String technicianNotes;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private ResultStatus status = ResultStatus.COMPLETED;

    @Column(nullable = false)
    private LocalDateTime enteredAt;

    @PrePersist
    public void prePersist() {
        this.enteredAt = LocalDateTime.now();
    }

    public enum ResultStatus {
        COMPLETED
    }

    public TestResult() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public TestOrder getOrder() { return order; }
    public void setOrder(TestOrder order) { this.order = order; }

    public String getResultValue() { return resultValue; }
    public void setResultValue(String resultValue) { this.resultValue = resultValue; }

    public String getTechnicianNotes() { return technicianNotes; }
    public void setTechnicianNotes(String technicianNotes) { this.technicianNotes = technicianNotes; }

    public ResultStatus getStatus() { return status; }
    public void setStatus(ResultStatus status) { this.status = status; }

    public LocalDateTime getEnteredAt() { return enteredAt; }
    public void setEnteredAt(LocalDateTime enteredAt) { this.enteredAt = enteredAt; }
}
