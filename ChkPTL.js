function validatePTLForm() {

    // Validate Project Details
    let ProjectNo = document.getElementById("ProjectNo");
    if (ProjectNo.value.trim() === "") {
        ProjectNo.classList.add("is-invalid");
        alert("Project No field is required");
        ProjectNo.focus();
        return false;
    } else {
        ProjectNo.classList.remove("is-invalid");
    }

    let ProjectName = document.getElementById("ProjectName");
    if (ProjectName.value.trim() === "") {
        ProjectName.classList.add("is-invalid");
        alert("Project Name field is required");
        ProjectName.focus();
        return false;
    } else {
        ProjectName.classList.remove("is-invalid");
    }

    // Row 1: "Is the project kickoff completion date mentioned within 3 days after the PO is received from the customer?"
    if (!document.getElementById("KickoffNo").checked && !document.getElementById("KickoffYes").checked) {
        alert("Please select the CHECK BOX for 'Is the project kickoff completion date mentioned within 3 days after the PO is received from the customer?'.");
        document.getElementById("KickoffNo").focus();
        return false;
    }

    let KickoffText = document.getElementById("KickoffText");
    if (KickoffText.value.trim() === "") {
        KickoffText.classList.add("is-invalid");
        alert("Is the project kickoff completion date mentioned within 3 days after the PO is received from the customer? TEXT FIELD is required");
        KickoffText.focus();
        return false;
    } else {
        KickoffText.classList.remove("is-invalid");
    }

    // Row 2: "Are design submission and approval dates broken down into key activities and tasks?"
    if (!document.getElementById("DesignNo").checked && !document.getElementById("DesignYes").checked) {
        alert("Please select the CHECK BOX for 'Are design submission and approval dates broken down into key activities and tasks?'.");
        document.getElementById("DesignNo").focus();
        return false;
    }

    let DesignText = document.getElementById("DesignText");
    if (DesignText.value.trim() === "") {
        DesignText.classList.add("is-invalid");
        alert("Are design submission and approval dates broken down into key activities and tasks? TEXT FIELD is required");
        DesignText.focus();
        return false;
    } else {
        DesignText.classList.remove("is-invalid");
    }

    // Row 3: "Are procurement timelines for long lead items considered?"
    if (!document.getElementById("ProcurementYes").checked && !document.getElementById("ProcurementNo").checked) {
        alert("Please select the CHECK BOX for 'Are procurement timelines for long lead items considered?'.");
        document.getElementById("ProcurementYes").focus();
        return false;
    }

    let ProcurementText = document.getElementById("ProcurementText");
    if (ProcurementText.value.trim() === "") {
        ProcurementText.classList.add("is-invalid");
        alert("Are procurement timelines for long lead items considered? TEXT FIELD is required");
        ProcurementText.focus();
        return false;
    } else {
        ProcurementText.classList.remove("is-invalid");
    }

    // Row 4: "Is there a timeline for manufacturing, assembly, and testing phases?"
    if (!document.getElementById("TestingPhaseNo").checked && !document.getElementById("TestingPhaseYes").checked) {
        alert("Please select the CHECK BOX for 'Is there a timeline for manufacturing, assembly, and testing phases?'.");
        document.getElementById("TestingPhaseNo").focus();
        return false;
    }

    let TestingPhaseText = document.getElementById("TestingPhaseText");
    if (TestingPhaseText.value.trim() === "") {
        TestingPhaseText.classList.add("is-invalid");
        alert("Is there a timeline for manufacturing, assembly, and testing phases? TEXT FIELD is required");
        TestingPhaseText.focus();
        return false;
    } else {
        TestingPhaseText.classList.remove("is-invalid");
    }

    // Row 5: "Are SCM procurement timelines defined? Note: Including indent-to-PO conversion dates"
    if (!document.getElementById("SCMNo").checked && !document.getElementById("SCMYes").checked) {
        alert("Please select the CHECK BOX for 'Are SCM procurement timelines defined? Note: Including indent-to-PO conversion dates'.");
        document.getElementById("SCMNo").focus();
        return false;
    }

    let SCMText = document.getElementById("SCMText");
    if (SCMText.value.trim() === "") {
        SCMText.classList.add("is-invalid");
        alert("Are SCM procurement timelines defined? Note: Including indent-to-PO conversion dates TEXT FIELD is required");
        SCMText.focus();
        return false;
    } else {
        SCMText.classList.remove("is-invalid");
    }

    // Row 6: "Are dates mentioned for Factory Acceptance Test (FAT) and Site Acceptance Test (SAT)?"
    if (!document.getElementById("SiteAcceptNo").checked && !document.getElementById("SiteAcceptYes").checked) {
        alert("Please select the CHECK BOX for 'Are dates mentioned for Factory Acceptance Test (FAT) and Site Acceptance Test (SAT)?'.");
        document.getElementById("SiteAcceptNo").focus();
        return false;
    }

    let SiteAcceptText = document.getElementById("SiteAcceptText");
    if (SiteAcceptText.value.trim() === "") {
        SiteAcceptText.classList.add("is-invalid");
        alert("Are dates mentioned for Factory Acceptance Test (FAT) and Site Acceptance Test (SAT)? TEXT FIELD is required");
        SiteAcceptText.focus();
        return false;
    } else {
        SiteAcceptText.classList.remove("is-invalid");
    }

    // Row 7: "Are dates considered for troubleshooting, modifications, or rework if required?"
    if (!document.getElementById("TroubleshootingNo").checked && !document.getElementById("TroubleshootingYes").checked) {
        alert("Please select the CHECK BOX for 'Are dates considered for troubleshooting, modifications, or rework if required?'.");
        document.getElementById("TroubleshootingNo").focus();
        return false;
    }

    let TroubleshootingText = document.getElementById("TroubleshootingText");
    if (TroubleshootingText.value.trim() === "") {
        TroubleshootingText.classList.add("is-invalid");
        alert("Are dates considered for troubleshooting, modifications, or rework if required? TEXT FIELD is required");
        TroubleshootingText.focus();
        return false;
    } else {
        TroubleshootingText.classList.remove("is-invalid");
    }

    // Row 8: "Are dispatch and logistics timelines captured?"
    if (!document.getElementById("LogisticsNo").checked && !document.getElementById("LogisticsYes").checked) {
        alert("Please select the CHECK BOX for 'Are dispatch and logistics timelines captured?'.");
        document.getElementById("LogisticsNo").focus();
        return false;
    }

    let LogisticsText = document.getElementById("LogisticsText");
    if (LogisticsText.value.trim() === "") {
        LogisticsText.classList.add("is-invalid");
        alert("Are dispatch and logistics timelines captured? TEXT FIELD is required");
        LogisticsText.focus();
        return false;
    } else {
        LogisticsText.classList.remove("is-invalid");
    }

    // Row 9: "Are tasks sequenced logically to avoid overlap or conflicts?"
    if (!document.getElementById("ConflictsNo").checked && !document.getElementById("ConflictsYes").checked) {
        alert("Please select the CHECK BOX for 'Are tasks sequenced logically to avoid overlap or conflicts?'.");
        document.getElementById("ConflictsNo").focus();
        return false;
    }

    let ConflictsText = document.getElementById("ConflictsText");
    if (ConflictsText.value.trim() === "") {
        ConflictsText.classList.add("is-invalid");
        alert("Are tasks sequenced logically to avoid overlap or conflicts? TEXT FIELD is required");
        ConflictsText.focus();
        return false;
    } else {
        ConflictsText.classList.remove("is-invalid");
    }

    // Row 10: "Are internal trials and validation dates captured?"
    if (!document.getElementById("InternalNo").checked && !document.getElementById("InternalYes").checked) {
        alert("Please select the CHECK BOX for 'Are internal trials and validation dates captured?'.");
        document.getElementById("InternalNo").focus();
        return false;
    }

    let InternalText = document.getElementById("InternalText");
    if (InternalText.value.trim() === "") {
        InternalText.classList.add("is-invalid");
        alert("Are internal trials and validation dates captured? TEXT FIELD is required");
        InternalText.focus();
        return false;
    } else {
        InternalText.classList.remove("is-invalid");
    }

    // Row 11: "Are contingency plans defined for delays, material shortages, or unforeseen issues?"
    if (!document.getElementById("ContingencyNo").checked && !document.getElementById("ContingencyYes").checked) {
        alert("Please select the CHECK BOX for 'Are contingency plans defined for delays, material shortages, or unforeseen issues?'.");
        document.getElementById("ContingencyNo").focus();
        return false;
    }

    let ContingencyText = document.getElementById("ContingencyText");
    if (ContingencyText.value.trim() === "") {
        ContingencyText.classList.add("is-invalid");
        alert("Are contingency plans defined for delays, material shortages, or unforeseen issues? TEXT FIELD is required");
        ContingencyText.focus();
        return false;
    } else {
        ContingencyText.classList.remove("is-invalid");
    }

    // Row 12: "Are customer approval timelines captured to avoid delays?"
    if (!document.getElementById("CapturedNo").checked && !document.getElementById("CapturedYes").checked) {
        alert("Please select the CHECK BOX for 'Are customer approval timelines captured to avoid delays?'.");
        document.getElementById("CapturedNo").focus();
        return false;
    }

    let CapturedText = document.getElementById("CapturedText");
    if (CapturedText.value.trim() === "") {
        CapturedText.classList.add("is-invalid");
        alert("Are customer approval timelines captured to avoid delays? TEXT FIELD is required");
        CapturedText.focus();
        return false;
    } else {
        CapturedText.classList.remove("is-invalid");
    }

    // Row 13: "Are timelines ensured for necessary certifications and approvals?"
    if (!document.getElementById("CertificationsNo").checked && !document.getElementById("CertificationsYes").checked) {
        alert("Please select the CHECK BOX for 'Are timelines ensured for necessary certifications and approvals?'.");
        document.getElementById("CertificationsNo").focus();
        return false;
    }

    let CertificationsText = document.getElementById("CertificationsText");
    if (CertificationsText.value.trim() === "") {
        CertificationsText.classList.add("is-invalid");
        alert("Are timelines ensured for necessary certifications and approvals? TEXT FIELD is required");
        CertificationsText.focus();
        return false;
    } else {
        CertificationsText.classList.remove("is-invalid");
    }

    // Row 14: "Is buffer time defined for unexpected delays in material delivery?"
    if (!document.getElementById("BufferTimeNo").checked && !document.getElementById("BufferTimeYes").checked) {
        alert("Please select the CHECK BOX for 'Is buffer time defined for unexpected delays in material delivery?'.");
        document.getElementById("BufferTimeNo").focus();
        return false;
    }

    let BufferTimeText = document.getElementById("BufferTimeText");
    if (BufferTimeText.value.trim() === "") {
        BufferTimeText.classList.add("is-invalid");
        alert("Is buffer time defined for unexpected delays in material delivery? TEXT FIELD is required");
        BufferTimeText.focus();
        return false;
    } else {
        BufferTimeText.classList.remove("is-invalid");
    }

    // Row 15: "Is there a plan for audits, safety checks, and compliance verification?"
    if (!document.getElementById("VerificationNo").checked && !document.getElementById("VerificationYes").checked) {
        alert("Please select the CHECK BOX for 'Is there a plan for audits, safety checks, and compliance verification?'.");
        document.getElementById("VerificationNo").focus();
        return false;
    }

    let VerificationText = document.getElementById("VerificationText");
    if (VerificationText.value.trim() === "") {
        VerificationText.classList.add("is-invalid");
        alert("Is there a plan for audits, safety checks, and compliance verification? TEXT FIELD is required");
        VerificationText.focus();
        return false;
    } else {
        VerificationText.classList.remove("is-invalid");
    }

    // Row 16: "Is time allocated for final documentation, training sessions, and customer handover?"
    if (!document.getElementById("FinalNo").checked && !document.getElementById("FinalYes").checked) {
        alert("Please select the CHECK BOX for 'Is time allocated for final documentation, training sessions, and customer handover?'.");
        document.getElementById("FinalNo").focus();
        return false;
    }

    let FinalText = document.getElementById("FinalText");
    if (FinalText.value.trim() === "") {
        FinalText.classList.add("is-invalid");
        alert("Is time allocated for final documentation, training sessions, and customer handover? TEXT FIELD is required");
        FinalText.focus();
        return false;
    } else {
        FinalText.classList.remove("is-invalid");
    }

    // Row 17: "Is buffer time captured for addressing post-handover issues?"
    if (!document.getElementById("AddressingNo").checked && !document.getElementById("AddressingYes").checked) {
        alert("Please select the CHECK BOX for 'Is buffer time captured for addressing post-handover issues?'.");
        document.getElementById("AddressingNo").focus();
        return false;
    }

    let AddressingText = document.getElementById("AddressingText");
    if (AddressingText.value.trim() === "") {
        AddressingText.classList.add("is-invalid");
        alert("Is buffer time captured for addressing post-handover issues? TEXT FIELD is required");
        AddressingText.focus();
        return false;
    } else {
        AddressingText.classList.remove("is-invalid");
    }

    // Validate Approval fields
    let PreparedBy = document.getElementById("PreparedBy");
    if (PreparedBy.value.trim() === "") {
        PreparedBy.classList.add("is-invalid");
        alert("Prepared by field is required");
        PreparedBy.focus();
        return false;
    } else {
        PreparedBy.classList.remove("is-invalid");
    }

    let ReviewedBy = document.getElementById("ReviewedBy");
    if (ReviewedBy.value.trim() === "") {
        ReviewedBy.classList.add("is-invalid");
        alert("Reviewed by field is required");
        ReviewedBy.focus();
        return false;
    } else {
        ReviewedBy.classList.remove("is-invalid");
    }

    let ApprovedBy = document.getElementById("ApprovedBy");
    if (ApprovedBy.value.trim() === "") {
        ApprovedBy.classList.add("is-invalid");
        alert("Approved by field is required");
        ApprovedBy.focus();
        return false;
    } else {
        ApprovedBy.classList.remove("is-invalid");
    }
    return true;
}

async function exportToExcel() {
    if (!validatePTLForm()) {
        return;
    }

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('Project Schedule Checklist', {
        properties: { tabColor: { argb: 'FF0000' } }
    });

    worksheet.pageSetup = {
        paperSize: 9, orientation: 'landscape', fitToPage: true,
        fitToWidth: 1, fitToHeight: 0
    };
    worksheet.pageSetup.margins = { left: 0.4, right: 0.3, top: 0.5, bottom: 0.5, header: 0.2, footer: 0.2 };

    worksheet.columns = [
        { key: 'col1', width: 20 }, { key: 'col2', width: 20 }, { key: 'col3', width: 60 },
        { key: 'col4', width: 5 }, { key: 'col5', width: 5 }, { key: 'col6', width: 40 },
        { key: 'col7', width: 35 }
    ];

    worksheet.getRow(2).height = 40;
    worksheet.mergeCells('A2:B5');

    worksheet.mergeCells('C2:F5');

    let titleCell = worksheet.getCell("C2");
    titleCell.value = "PROJECT SCHEDULE";
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Insert Document Details in Column G
    worksheet.getCell("G2").value = "Document no : DC / R / 111";
    worksheet.getCell("G3").value = "Origin date : 10.03.2025";
    worksheet.getCell("G4").value = "Revision no : 01";
    worksheet.getCell("G5").value = "Revision date : 10.03.2025";

    worksheet.getCell("A6").value = "Project No:";
    worksheet.getCell("A6").font = { size: 13, bold: true };
    worksheet.getCell("B6").value = getValue("ProjectNo");
    worksheet.getCell("B6").alignment = { wrapText: true, vertical: 'top' };

    worksheet.getCell("F6").value = "Project Name:";
    worksheet.getCell("F6").font = { size: 13, bold: true };
    worksheet.getCell("G6").value = getValue("ProjectName");
    worksheet.getCell("G6").alignment = { wrapText: true, vertical: 'top' };

    let headerRow = worksheet.addRow([
        "Function Category",
        "Active Category",
        "Points",
        "No",
        "Yes",
        "Documents / Link / Comments / Email",
        "Remarks"
    ]);
    headerRow.eachCell(cell => {
        cell.font = { bold: true };
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFF00' } };
        cell.alignment = { horizontal: 'center', vertical: 'middle' };
        cell.border = { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } };
    });

    function getValue(id) {
        return document.getElementById(id)?.value || "";
    }
    function getCheck(id) {
        return document.getElementById(id)?.checked ? "✔" : "";
    }

    let dataRows = [
        ["Project schedule", "Milestones and Key Dates", "Is the project kickoff completion date mentioned within 3 days after the PO is received from the customer?",
            getCheck("KickoffNo"), getCheck("KickoffYes"), getValue("KickoffText"), getValue("KickoffRemarks")
        ],
        ["", "", "Are design submission and approval dates broken down into key activities and tasks?",
            getCheck("DesignNo"), getCheck("DesignYes"), getValue("DesignText"), getValue("DesignRemarks")
        ],
        ["", "", "Are procurement timelines for long lead items considered?",
            getCheck("ProcurementYes"), getCheck("ProcurementNo"), getValue("ProcurementText"), getValue("ProcurementRemarks")
        ],
        ["", "", "Is there a timeline for manufacturing, assembly, and testing phases?",
            getCheck("TestingPhaseNo"), getCheck("TestingPhaseYes"), getValue("TestingPhaseText"), getValue("TestingPhaseRemarks")
        ],
        ["", "", "Are SCM procurement timelines defined? Note: Including indent-to-PO conversion dates",
            getCheck("SCMNo"), getCheck("SCMYes"), getValue("SCMText"), getValue("SCMRemarks")
        ],
        ["", "", "Are dates mentioned for Factory Acceptance Test (FAT) and Site Acceptance Test (SAT)?",
            getCheck("SiteAcceptNo"), getCheck("SiteAcceptYes"), getValue("SiteAcceptText"), getValue("SiteAcceptRemarks")
        ],
        ["", "", "Are dates considered for troubleshooting, modifications, or rework if required?",
            getCheck("TroubleshootingNo"), getCheck("TroubleshootingYes"), getValue("TroubleshootingText"), getValue("TroubleshootingRemarks")
        ],
        ["", "", "Are dispatch and logistics timelines captured?",
            getCheck("LogisticsNo"), getCheck("LogisticsYes"), getValue("LogisticsText"), getValue("LogisticsRemarks")
        ],
        ["", "", "Are tasks sequenced logically to avoid overlap or conflicts?",
            getCheck("ConflictsNo"), getCheck("ConflictsYes"), getValue("ConflictsText"), getValue("ConflictsRemarks")
        ],
        ["", "", "Are internal trials and validation dates captured?",
            getCheck("InternalNo"), getCheck("InternalYes"), getValue("InternalText"), getValue("InternalRemarks")
        ],
        ["", "Risk Management and Compliance and Safety", "Are contingency plans defined for delays, material shortages, or unforeseen issues?",
            getCheck("ContingencyNo"), getCheck("ContingencyYes"), getValue("ContingencyText"), getValue("ContingencyRemarks")
        ],
        ["", "", "Are customer approval timelines captured to avoid delays?",
            getCheck("CapturedNo"), getCheck("CapturedYes"), getValue("CapturedText"), getValue("CapturedRemarks")
        ],
        ["", "", "Are timelines ensured for necessary certifications and approvals?",
            getCheck("CertificationsNo"), getCheck("CertificationsYes"), getValue("CertificationsText"), getValue("CertificationsRemarks")
        ],
        ["", "", "Is buffer time defined for unexpected delays in material delivery?	",
            getCheck("BufferTimeNo"), getCheck("BufferTimeYes"), getValue("BufferTimeText"), getValue("BufferTimeRemarks")
        ],
        ["", "", "Is there a plan for audits, safety checks, and compliance verification?",
            getCheck("VerificationNo"), getCheck("VerificationYes"), getValue("VerificationText"), getValue("VerificationRemarks")
        ],
        ["", "Handover and Documentation", "Is time allocated for final documentation, training sessions, and customer handover?",
            getCheck("FinalNo"), getCheck("FinalYes"), getValue("FinalText"), getValue("FinalRemarks")
        ],
        ["", "", "Is buffer time captured for addressing post-handover issues?	",
            getCheck("AddressingNo"), getCheck("AddressingYes"), getValue("AddressingText"), getValue("AddressingRemarks")
        ]
    ];
    dataRows.forEach(row => worksheet.addRow(row));

    // Dynamically add the "Comments" row after the table
    const commentsRow = worksheet.addRow([]);
    const commentsRowIndex = commentsRow.number;

    // Insert "Comments" label in the first cell of the row
    worksheet.getCell(`A${commentsRowIndex}`).value = "Comments";
    worksheet.getCell(`A${commentsRowIndex}`).font = { bold: true };
    worksheet.getCell(`A${commentsRowIndex}`).alignment = { horizontal: "left", vertical: "top" };

    // Insert comment value in the next cell and merge across columns B to G
    const commentValue = getValue("Comments");
    worksheet.getCell(`B${commentsRowIndex}`).value = commentValue;
    worksheet.mergeCells(`B${commentsRowIndex}:G${commentsRowIndex}`);

    // Format the merged comment cell
    let commentsCell = worksheet.getCell(`B${commentsRowIndex}`);
    commentsCell.alignment = { horizontal: "left", vertical: "top", wrapText: true };
    commentsCell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" }
    };

    // Dynamically adjust the row height based on the comment text
    const baseHeight = 15;            // approximate height per line in points
    const maxCharsPerLine = 150;       // maximum characters before wrapping
    let estimatedLineCount = 0;

    if (commentValue) {
        const lines = commentValue.split('\n');
        lines.forEach(line => {
            // Ensure that each line accounts for wrapping if it exceeds maxCharsPerLine
            estimatedLineCount += Math.ceil(line.length / maxCharsPerLine) || 1;
        });
    } else {
        estimatedLineCount = 1;
    }

    worksheet.getRow(commentsRowIndex).height = estimatedLineCount * baseHeight;


    let footerRow = worksheet.addRow(["Prepared by", "Reviewed by", "Approved by"]);
    footerRow.eachCell(cell => {
        cell.font = { bold: true };
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFF00' } };
        cell.alignment = { horizontal: 'center', vertical: 'middle' };
        cell.border = { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } };
    });
    worksheet.addRow([getValue("PreparedBy"), getValue("ReviewedBy"), getValue("ApprovedBy")]);

    worksheet.eachRow({ includeEmpty: false }, row => {
        row.eachCell({ includeEmpty: false }, cell => {
            cell.alignment = { wrapText: true, vertical: 'top' };
            cell.border = { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } };
        });
    });

    saveExcelFile(workbook);
}

function saveExcelFile(workbook) {
    let currentDate = new Date().toISOString().slice(0, 10);
    let fileName = `PROJECT_SCHEDULE_Checklist_${currentDate}.xlsx`;

    workbook.xlsx.writeBuffer().then((buffer) => {
        const blob = new Blob([buffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });
        saveAs(blob, fileName);

        // Show modal if using Bootstrap
        let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
        myModal.show();
    });
}

document.addEventListener("DOMContentLoaded", function () {
    function setupCheckboxToggle(checkbox1Id, checkbox2Id) {
        let checkbox1 = document.getElementById(checkbox1Id);
        let checkbox2 = document.getElementById(checkbox2Id);
        checkbox1.addEventListener("change", function () {
            checkbox2.disabled = this.checked;
        });
        checkbox2.addEventListener("change", function () {
            checkbox1.disabled = this.checked;
        });
    }
    setupCheckboxToggle("KickoffNo", "KickoffYes");
    setupCheckboxToggle("DesignNo", "DesignYes");
    setupCheckboxToggle("ProcurementYes", "ProcurementNo");
    setupCheckboxToggle("TestingPhaseNo", "TestingPhaseYes");
    setupCheckboxToggle("SCMNo", "SCMYes");
    setupCheckboxToggle("SiteAcceptNo", "SiteAcceptYes");
    setupCheckboxToggle("TroubleshootingNo", "TroubleshootingYes");
    setupCheckboxToggle("LogisticsNo", "LogisticsYes");
    setupCheckboxToggle("ConflictsNo", "ConflictsYes");
    setupCheckboxToggle("InternalNo", "InternalYes");
    setupCheckboxToggle("ContingencyNo", "ContingencyYes");
    setupCheckboxToggle("CapturedNo", "CapturedYes");
    setupCheckboxToggle("CertificationsNo", "CertificationsYes");
    setupCheckboxToggle("BufferTimeNo", "BufferTimeYes");
    setupCheckboxToggle("VerificationNo", "VerificationYes");
    setupCheckboxToggle("FinalNo", "FinalYes");
    setupCheckboxToggle("AddressingNo", "AddressingYes");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validatePTLForm()) {
        return;
    }

    const { jsPDF } = window.jspdf;
    // Create a new jsPDF instance: orientation "landscape", unit "pt", format "A4"
    const doc = new jsPDF('landscape', 'pt', 'A4');

    // Function to get input values
    function getValue(id) {
        return document.getElementById(id)?.value || "";
    }
    function getCheck(id) {
        return document.getElementById(id)?.checked ? "#" : "";
    }

    // Define image dimensions and position
    let imgWidth = 100, imgHeight = 50;
    let xPos = 15; // Adjust for horizontal positioning
    let yPos = 15; // Adjust for vertical positioning

    const logoPath = localStorage.getItem('logoPath');

    // Create the image table (placing the logo inside a table)
    const imageData = [
        [
            { content: "                               ", styles: { halign: 'center' } }, // Placeholder for logo
            { content: "PROJECT SCHEDULE- CHECKLIST", styles: { halign: 'center', fontStyle: 'bold', fontSize: 14, valign: 'middle' } },
            { content: "Document No: DC / R / 101\nOrigin Date: 01.03.2025\nRevision No: 01\nRevision Date: 01.03.2025", styles: { halign: 'left', fontSize: 10 } }
        ]
    ];

    doc.autoTable({
        startY: 10,
        head: imageData,
        body: [],
        theme: 'grid',
        headStyles: {
            fillColor: [255, 255, 255],
            textColor: [0, 0, 0],
            fontStyle: 'bold'
        },
        styles: { cellPadding: 8, fontSize: 10 },
        columnStyles: {
            0: { cellWidth: 150 },   // Space for logo
            1: { cellWidth: 150 },  // Title gets more space
            2: { cellWidth: 150 }   // Document details
        },
        didDrawCell: function (data) {
            if (data.section === 'head' && data.row.index === 0 && data.column.index === 0 && logoPath) {
                try {
                    doc.addImage(logoPath, 'PNG', data.cell.x + 4, data.cell.y + 5, imgWidth, imgHeight);
                } catch (error) {
                    console.error("Error adding image:", error);
                }
            }
        },
        tableLineColor: [0, 0, 0],
        tableLineWidth: 0.5
    });

    // (B) PROJECT DETAILS TABLE (Project No & Project Name)
    const projectData = [
        [
            { content: "Project No:", styles: { fontStyle: 'bold', halign: 'right' } },
            { content: getValue("ProjectNo"), styles: { halign: 'left' } },
            { content: "Project Name:", styles: { fontStyle: 'bold', halign: 'right' } },
            { content: getValue("ProjectName"), styles: { halign: 'left' } }
        ]
    ];

    doc.autoTable({
        startY: doc.lastAutoTable.finalY + 10,
        head: [],
        body: projectData,
        theme: 'grid',
        bodyStyles: {
            textColor: [0, 0, 0]
        },
        styles: { cellPadding: 5, fontSize: 10 },
        columnStyles: {
            0: { cellWidth: 80 },
            1: { cellWidth: 200 },
            2: { cellWidth: 80 },
            3: { cellWidth: 300 }
        },
        tableLineColor: [0, 0, 0],
        tableLineWidth: 0.5
    });

    // (C) MAIN CHECKLIST TABLE WITH ROWSPAN
    let currentY = doc.lastAutoTable.finalY + 10;

    // 1) HEAD row (column headers)
    const headRow = [
        [
            "Function Category",
            "Active Category",
            "Points",
            "No",
            "Yes",
            "Documents / Link / Comments / Email",
            "Remarks"
        ]
    ];

    const bodyRows = [
        [
            { content: "Project schedule", rowSpan: 10 },
            { content: "Milestones and Key Dates", rowSpan: 10 },
            "Is the project kickoff completion date mentioned within 3 days after the PO is received from the customer?",
            getCheck("KickoffNo"),
            getCheck("KickoffYes"),
            getValue("KickoffText"),
            getValue("KickoffRemarks")
        ],
        [
            "Are design submission and approval dates broken down into key activities and tasks?",
            getCheck("DesignNo"),
            getCheck("DesignYes"),
            getValue("DesignText"),
            getValue("DesignRemarks")
        ],
        [
            "Are procurement timelines for long lead items considered?",
            getCheck("ProcurementYes"),
            getCheck("ProcurementNo"),
            getValue("ProcurementText"),
            getValue("ProcurementRemarks")
        ],
        [
            "Is there a timeline for manufacturing, assembly, and testing phases?",
            getCheck("TestingPhaseNo"),
            getCheck("TestingPhaseYes"),
            getValue("TestingPhaseText"),
            getValue("TestingPhaseRemarks")
        ],
        [
            "Are SCM procurement timelines defined? Note: Including indent-to-PO conversion dates",
            getCheck("SCMNo"),
            getCheck("SCMYes"),
            getValue("SCMText"),
            getValue("SCMRemarks")
        ],
        [
            "Are dates mentioned for Factory Acceptance Test (FAT) and Site Acceptance Test (SAT)?",
            getCheck("SiteAcceptNo"),
            getCheck("SiteAcceptYes"),
            getValue("SiteAcceptText"),
            getValue("SiteAcceptRemarks")
        ],
        [
            "Are dates considered for troubleshooting, modifications, or rework if required?",
            getCheck("TroubleshootingNo"),
            getCheck("TroubleshootingYes"),
            getValue("TroubleshootingText"),
            getValue("TroubleshootingRemarks")
        ],
        [
            "Are dispatch and logistics timelines captured?",
            getCheck("LogisticsNo"),
            getCheck("LogisticsYes"),
            getValue("LogisticsText"),
            getValue("LogisticsRemarks")
        ],
        [
            "Are tasks sequenced logically to avoid overlap or conflicts?",
            getCheck("ConflictsNo"),
            getCheck("ConflictsYes"),
            getValue("ConflictsText"),
            getValue("ConflictsRemarks")
        ],
        [
            "Are internal trials and validation dates captured?",
            getCheck("InternalNo"),
            getCheck("InternalYes"),
            getValue("InternalText"),
            getValue("InternalRemarks")
        ],
        [
            { content: " ", rowSpan: 5 },
            { content: "Risk Management and Compliance and Safety", rowSpan: 5 },
            "Are contingency plans defined for delays, material shortages, or unforeseen issues?",
            getCheck("ContingencyNo"),
            getCheck("ContingencyYes"),
            getValue("ContingencyText"),
            getValue("ContingencyRemarks")
        ],
        [
            "Are customer approval timelines captured to avoid delays?",
            getCheck("CapturedNo"),
            getCheck("CapturedYes"),
            getValue("CapturedText"),
            getValue("CapturedRemarks")
        ],
        [
            "Are timelines ensured for necessary certifications and approvals?",
            getCheck("CertificationsNo"),
            getCheck("CertificationsYes"),
            getValue("CertificationsText"),
            getValue("CertificationsRemarks")
        ],
        [
            "Is buffer time defined for unexpected delays in material delivery?",
            getCheck("BufferTimeNo"),
            getCheck("BufferTimeYes"),
            getValue("BufferTimeText"),
            getValue("BufferTimeRemarks")
        ],
        [
            "Is there a plan for audits, safety checks, and compliance verification?",
            getCheck("VerificationNo"),
            getCheck("VerificationYes"),
            getValue("VerificationText"),
            getValue("VerificationRemarks")
        ],
        [
            { content: " ", rowSpan: 2 },
            { content: "Handover and Documentation", rowSpan: 2 },
            "Is time allocated for final documentation, training sessions, and customer handover?",
            getCheck("FinalNo"),
            getCheck("FinalYes"),
            getValue("FinalText"),
            getValue("FinalRemarks")
        ],
        [
            "Is buffer time captured for addressing post-handover issues?",
            getCheck("AddressingNo"),
            getCheck("AddressingYes"),
            getValue("AddressingText"),
            getValue("AddressingRemarks")
        ]
    ];

    doc.autoTable({
        startY: currentY,
        head: headRow,
        body: bodyRows,
        styles: {
            fontSize: 10,
            cellPadding: 4,
            valign: 'middle'
        },
        headStyles: {
            fillColor: [255, 255, 0], // White background for header
            textColor: [0, 0, 0],
            lineWidth: 0.5,
            lineColor: [0, 0, 0],
            halign: 'center'
        },
        bodyStyles: {
            lineWidth: 0.5,
            lineColor: [0, 0, 0],
            textColor: [0, 0, 0]
        },
        columnStyles: {
            0: { cellWidth: 100 }, // "Function Category"
            1: { cellWidth: 100 }, // "Active Category"
            2: { cellWidth: 221 }, // "Points"
            3: { cellWidth: 25 },  // "No"
            4: { cellWidth: 25 },  // "Yes"
            5: { cellWidth: 190 }, // "Documents/Link..."
            6: { cellWidth: 100 }   // "Remarks"
        },
        tableLineColor: [0, 0, 0],
        tableLineWidth: 0.5
    });

    // Get Y position after the table
    let finalY = doc.lastAutoTable.finalY + 10;

    // (D) COMMENTS AS A TABLE ROW (colSpan)
    doc.autoTable({
        startY: finalY,
        theme: 'grid',
        head: [],
        body: [
            [
                { content: "Comments", styles: { fontStyle: 'bold', textColor: [0, 0, 0] } },
                { content: getValue("Comments"), colSpan: 6, styles: { halign: 'left' } }
            ]
        ],
        styles: {
            fontSize: 10,
            cellPadding: 5,
            valign: 'top',
            textColor: [0, 0, 0]
        },
        columnStyles: {
            0: { cellWidth: 100 }
        },
        tableLineColor: [0, 0, 0],
        tableLineWidth: 0.5
    });

    finalY = doc.lastAutoTable.finalY + 10;

    // (E) APPROVAL TABLE (Prepared / Reviewed / Approved)
    const approvalHead = [
        ["Prepared by", "Reviewed by", "Approved by"]
    ];

    const approvalBody = [
        [getValue("PreparedBy"), getValue("ReviewedBy"), getValue("ApprovedBy")]
    ];

    doc.autoTable({
        startY: finalY,
        head: approvalHead,
        body: approvalBody,
        styles: {
            fontSize: 10,
            cellPadding: 6,
            valign: 'middle'
        },
        headStyles: {
            fillColor: [255, 255, 0],
            textColor: [0, 0, 0],
            lineWidth: 0.5,
            lineColor: [0, 0, 0],
            halign: 'center',
            fontStyle: 'bold'
        },
        bodyStyles: {
            lineWidth: 0.5,
            lineColor: [0, 0, 0],
            textColor: [0, 0, 0],
            halign: 'center'
        },
        columnStyles: {
            0: { cellWidth: 254 },
            1: { cellWidth: 254 },
            2: { cellWidth: 254 }
        },
        tableLineColor: [0, 0, 0],
        tableLineWidth: 0.5
    });

    // (F) SAVE THE PDF (with date in filename)
    let currentDate = new Date().toISOString().slice(0, 10);
    let fileName = `PROJECT_SCHEDULE_Checklist_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}