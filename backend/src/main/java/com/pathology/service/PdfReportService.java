package com.pathology.service;

import com.itextpdf.text.*;
import com.itextpdf.text.pdf.draw.LineSeparator;
import com.itextpdf.text.pdf.*;
import com.pathology.dto.TestResultDTO;
import com.pathology.entity.TestOrder;
import com.pathology.repository.TestOrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;

@Service
public class PdfReportService {
    private final TestResultService testResultService;
    private final TestOrderRepository testOrderRepository;

    public PdfReportService(TestResultService testResultService,
                        TestOrderRepository testOrderRepository) {
    this.testResultService = testResultService;
    this.testOrderRepository = testOrderRepository;
}

    public byte[] generateReport(Long orderId) throws Exception {
        TestResultDTO result = testResultService.getResultByOrderId(orderId);
        TestOrder order = testOrderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        Document document = new Document(PageSize.A4);
        PdfWriter.getInstance(document, baos);
        document.open();

        // Header
        Font titleFont = new Font(Font.FontFamily.HELVETICA, 20, Font.BOLD, new BaseColor(0, 100, 200));
        Font headerFont = new Font(Font.FontFamily.HELVETICA, 12, Font.BOLD);
        Font normalFont = new Font(Font.FontFamily.HELVETICA, 11, Font.NORMAL);
        Font labelFont = new Font(Font.FontFamily.HELVETICA, 11, Font.BOLD);

        Paragraph title = new Paragraph("PATHOLOGY LAB REPORT", titleFont);
        title.setAlignment(Element.ALIGN_CENTER);
        title.setSpacingAfter(5f);
        document.add(title);

        Paragraph subtitle = new Paragraph("Test Result Certificate", new Font(Font.FontFamily.HELVETICA, 12, Font.ITALIC));
        subtitle.setAlignment(Element.ALIGN_CENTER);
        subtitle.setSpacingAfter(20f);
        document.add(subtitle);

        // Divider
        LineSeparator ls = new LineSeparator();
ls.setLineColor(new BaseColor(0, 100, 200));
document.add(new Chunk(ls));
        document.add(Chunk.NEWLINE);

        // Order Info Table
        PdfPTable infoTable = new PdfPTable(2);
        infoTable.setWidthPercentage(100);
        infoTable.setSpacingAfter(15f);
        infoTable.setSpacingBefore(10f);

        addTableRow(infoTable, "Order Number:", result.getOrderNumber(), labelFont, normalFont);
        addTableRow(infoTable, "Patient Name:", result.getPatientName(), labelFont, normalFont);
        addTableRow(infoTable, "Phone:", order.getPhone(), labelFont, normalFont);
        addTableRow(infoTable, "Order Date:", order.getOrderDate().format(DateTimeFormatter.ofPattern("dd-MM-yyyy")), labelFont, normalFont);
        addTableRow(infoTable, "Test Name:", result.getTestName(), labelFont, normalFont);
        addTableRow(infoTable, "Sample Type:", order.getTest().getSampleType(), labelFont, normalFont);
        addTableRow(infoTable, "Normal Range:", order.getTest().getNormalRange() != null ? order.getTest().getNormalRange() : "N/A", labelFont, normalFont);
        document.add(infoTable);

        // Result Section
        Paragraph resultTitle = new Paragraph("TEST RESULT", headerFont);
        resultTitle.setSpacingBefore(10f);
        resultTitle.setSpacingAfter(5f);
        document.add(resultTitle);
        document.add(new Chunk(ls));

        PdfPTable resultTable = new PdfPTable(2);
        resultTable.setWidthPercentage(100);
        resultTable.setSpacingBefore(10f);
        resultTable.setSpacingAfter(10f);

        Font resultValueFont = new Font(Font.FontFamily.HELVETICA, 14, Font.BOLD, new BaseColor(0, 150, 0));
        addTableRow(resultTable, "Result Value:", result.getResultValue(), labelFont, resultValueFont);
        addTableRow(resultTable, "Status:", result.getStatus(), labelFont, normalFont);
        if (result.getTechnicianNotes() != null && !result.getTechnicianNotes().isEmpty()) {
            addTableRow(resultTable, "Technician Notes:", result.getTechnicianNotes(), labelFont, normalFont);
        }
        if (result.getEnteredAt() != null) {
            addTableRow(resultTable, "Reported At:", result.getEnteredAt().format(DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm")), labelFont, normalFont);
        }
        document.add(resultTable);

        // Footer
        document.add(new Chunk(ls));
        Paragraph footer = new Paragraph("\nThis report is computer-generated and digitally verified.\nPathology Module - Demo System", new Font(Font.FontFamily.HELVETICA, 9, Font.ITALIC, BaseColor.GRAY));
        footer.setAlignment(Element.ALIGN_CENTER);
        footer.setSpacingBefore(15f);
        document.add(footer);

        document.close();
        return baos.toByteArray();
    }

    private void addTableRow(PdfPTable table, String label, String value, Font labelFont, Font valueFont) {
        PdfPCell labelCell = new PdfPCell(new Phrase(label, labelFont));
        labelCell.setBorder(Rectangle.NO_BORDER);
        labelCell.setPadding(5f);
        labelCell.setBackgroundColor(new BaseColor(240, 240, 240));

        PdfPCell valueCell = new PdfPCell(new Phrase(value != null ? value : "", valueFont));
        valueCell.setBorder(Rectangle.NO_BORDER);
        valueCell.setPadding(5f);

        table.addCell(labelCell);
        table.addCell(valueCell);
    }
}
