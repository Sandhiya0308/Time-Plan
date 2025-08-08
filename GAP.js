function validateGAPListForm() {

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

    // Row 1: "Has the RFQ from customer studied?"
    if (!document.getElementById("RFQNo").checked && !document.getElementById("RFQYes").checked) {
        alert("Please select the CHECK BOX for 'Has the RFQ from customer studied?'");
        document.getElementById("RFQNo").focus();
        return false;
    }

    let RFQText = document.getElementById("RFQText");
    if (RFQText.value.trim() === "") {
        RFQText.classList.add("is-invalid");
        alert("Has the RFQ from customer studied? TEXT FIELD is required");
        RFQText.focus();
        return false;
    } else {
        RFQText.classList.remove("is-invalid");
    }

    // Row 2: "Has the TCO from Sales and application studied?"
    if (!document.getElementById("TCONo").checked && !document.getElementById("TCOYes").checked) {
        alert("Please select the CHECK BOX for 'Has the TCO from Sales and application studied?'");
        document.getElementById("TCONo").focus();
        return false;
    }

    let TCOText = document.getElementById("TCOText");
    if (TCOText.value.trim() === "") {
        TCOText.classList.add("is-invalid");
        alert("Has the TCO from Sales and application studied? TEXT FIELD is required");
        TCOText.focus();
        return false;
    } else {
        TCOText.classList.remove("is-invalid");
    }

    // Row 3: "Scope of supply between RFQ and TCO is same / doesn't have any differences?"
    if (!document.getElementById("RFQ&TCOYes").checked && !document.getElementById("RFQ&TCONo").checked) {
        alert("Please select the CHECK BOX for 'Scope of supply between RFQ and TCO is same / doesn't have any differences?'");
        document.getElementById("RFQ&TCOYes").focus();
        return false;
    }

    let RFQTCOText = document.getElementById("RFQ&TCOText");
    if (RFQTCOText.value.trim() === "") {
        RFQTCOText.classList.add("is-invalid");
        alert("Scope of supply between RFQ and TCO is same / doesn't have any differences? TEXT FIELD is required");
        RFQTCOText.focus();
        return false;
    } else {
        RFQTCOText.classList.remove("is-invalid");
    }

    // Row 4: "Check whether all the requirements of customer in RFQ is addressed in TCO?"
    if (!document.getElementById("RequirementsNo").checked && !document.getElementById("RequirementsYes").checked) {
        alert("Please select the CHECK BOX for 'Check whether all the requirements of customer in RFQ is addressed in TCO?'");
        document.getElementById("RequirementsNo").focus();
        return false;
    }

    let RequirementsText = document.getElementById("RequirementsText");
    if (RequirementsText.value.trim() === "") {
        RequirementsText.classList.add("is-invalid");
        alert("Check whether all the requirements of customer in RFQ is addressed in TCO? TEXT FIELD is required");
        RequirementsText.focus();
        return false;
    } else {
        RequirementsText.classList.remove("is-invalid");
    }

    // Row 5: "Check whether the Prove out criterial in RFQ and TCO Matches"
    if (!document.getElementById("CriterialNo").checked && !document.getElementById("CriterialYes").checked) {
        alert("Please select the CHECK BOX for 'Check whether the Prove out criterial in RFQ and TCO Matches'");
        document.getElementById("CriterialNo").focus();
        return false;
    }

    let CriterialText = document.getElementById("CriterialText");
    if (CriterialText.value.trim() === "") {
        CriterialText.classList.add("is-invalid");
        alert("Check whether the Prove out criterial in RFQ and TCO Matches TEXT FIELD is required");
        CriterialText.focus();
        return false;
    } else {
        CriterialText.classList.remove("is-invalid");
    }

    // Row 6: "Check the Cycle time requirement in RFQ matches our TCO"
    if (!document.getElementById("CycleTimeNo").checked && !document.getElementById("CycleTimeYes").checked) {
        alert("Please select the CHECK BOX for 'Check the Cycle time requirement in RFQ matches our TCO'");
        document.getElementById("CycleTimeNo").focus();
        return false;
    }

    let CycleTimeText = document.getElementById("CycleTimeText");
    if (CycleTimeText.value.trim() === "") {
        CycleTimeText.classList.add("is-invalid");
        alert("Check the Cycle time requirement in RFQ matches our TCO TEXT FIELD is required");
        CycleTimeText.focus();
        return false;
    } else {
        CycleTimeText.classList.remove("is-invalid");
    }

    // Row 7: "Have we mentioned Gap list from CFT team that is unresolved?"
    if (!document.getElementById("GapListNo").checked && !document.getElementById("GapListYes").checked) {
        alert("Please select the CHECK BOX for 'Have we mentioned Gap list from CFT team that is unresolved?'");
        document.getElementById("GapListNo").focus();
        return false;
    }

    let GapListText = document.getElementById("GapListText");
    if (GapListText.value.trim() === "") {
        GapListText.classList.add("is-invalid");
        alert("Have we mentioned Gap list from CFT team that is unresolved? TEXT FIELD is required");
        GapListText.focus();
        return false;
    } else {
        GapListText.classList.remove("is-invalid");
    }

    // Row 8: "If any requirements in RFQ vs TCO has a mismatch, is it mentioned in the GAP list?"
    if (!document.getElementById("MismatchNo").checked && !document.getElementById("MismatchYes").checked) {
        alert("Please select the CHECK BOX for 'If any requirements in RFQ vs TCO has a mismatch, is it mentioned in the GAP list?'");
        document.getElementById("MismatchNo").focus();
        return false;
    }

    let MismatchText = document.getElementById("MismatchText");
    if (MismatchText.value.trim() === "") {
        MismatchText.classList.add("is-invalid");
        alert("If any requirements in RFQ vs TCO has a mismatch, is it mentioned in the GAP list? TEXT FIELD is required");
        MismatchText.focus();
        return false;
    } else {
        MismatchText.classList.remove("is-invalid");
    }

    // Row 9: "Does the gaplist has covered all the gaps listed during Kick off and CFT reviews?"
    if (!document.getElementById("KickOffNo").checked && !document.getElementById("KickOffYes").checked) {
        alert("Please select the CHECK BOX for 'Does the gaplist has covered all the gaps listed during Kick off and CFT reviews?'");
        document.getElementById("KickOffNo").focus();
        return false;
    }

    let KickOffText = document.getElementById("KickOffText");
    if (KickOffText.value.trim() === "") {
        KickOffText.classList.add("is-invalid");
        alert("Does the gaplist has covered all the gaps listed during Kick off and CFT reviews? TEXT FIELD is required");
        KickOffText.focus();
        return false;
    } else {
        KickOffText.classList.remove("is-invalid");
    }

    // Row 10: "Is all the details, date and Project numbers are mentioned in the gap list"
    if (!document.getElementById("MentionedNo").checked && !document.getElementById("MentionedYes").checked) {
        alert("Please select the CHECK BOX for 'Is all the details, date and Project numbers are mentioned in the gap list'");
        document.getElementById("MentionedNo").focus();
        return false;
    }

    let MentionedText = document.getElementById("MentionedText");
    if (MentionedText.value.trim() === "") {
        MentionedText.classList.add("is-invalid");
        alert("Is all the details, date and Project numbers are mentioned in the gap list TEXT FIELD is required");
        MentionedText.focus();
        return false;
    } else {
        MentionedText.classList.remove("is-invalid");
    }

    // Row 11: "Has the gap list is reviewed with your immediate reporting member?"
    if (!document.getElementById("ReportingNo").checked && !document.getElementById("ReportingYes").checked) {
        alert("Please select the CHECK BOX for 'Has the gap list been reviewed with your immediate reporting member?'");
        document.getElementById("ReportingNo").focus();
        return false;
    }

    let ReportingText = document.getElementById("ReportingText");
    if (ReportingText.value.trim() === "") {
        ReportingText.classList.add("is-invalid");
        alert("Has the gap list is reviewed with your immediate reporting member? TEXT FIELD is required");
        ReportingText.focus();
        return false;
    } else {
        ReportingText.classList.remove("is-invalid");
    }

    // Row 12: "Packaging"
    if (!document.getElementById("PackagingNo").checked && !document.getElementById("PackagingYes").checked) {
        alert("Please select the CHECK BOX for 'Packaging'");
        document.getElementById("PackagingNo").focus();
        return false;
    }

    let PackagingText = document.getElementById("PackagingText");
    if (PackagingText.value.trim() === "") {
        PackagingText.classList.add("is-invalid");
        alert("Packaging TEXT FIELD is required");
        PackagingText.focus();
        return false;
    } else {
        PackagingText.classList.remove("is-invalid");
    }

    //Approval fields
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
    if (!validateGAPListForm()) {
        return;
    }

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('GAP Checklist', {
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

    worksheet.mergeCells('C2:F4');

    let titleCell = worksheet.getCell("C2");
    titleCell.value = "GAP LIST - CHECKLIST";
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };

    worksheet.mergeCells('C5:F5');

    let AuthorCell = worksheet.getCell("D5");
    AuthorCell.value = "Author:";
    AuthorCell.font = { size: 13, bold: true };
    AuthorCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Insert Document Details in Column G
    worksheet.getCell("G2").value = "Document no : DC / R / 105";
    worksheet.getCell("G3").value = "Origin date : 01.03.2025";
    worksheet.getCell("G4").value = "Revision no : 01";
    worksheet.getCell("G5").value = "Revision date : 01.03.2025";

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
        ["List Creation", "Comparison", "Has the RFQ from customer studied?",
            getCheck("RFQNo"), getCheck("RFQYes"), getValue("RFQText"), getValue("RFQRemarks")
        ],
        ["", "", "Has the TCO from Sales and application studied?",
            getCheck("TCONo"), getCheck("TCOYes"), getValue("TCOText"), getValue("TCORemarks")
        ],
        ["", "", "Scope of supply between RFQ and TCO is same / doesn't have any differences?",
            getCheck("RFQ&TCOYes"), getCheck("RFQ&TCONo"), getValue("RFQ&TCOText"), getValue("RFQ&TCORemarks")
        ],
        ["", "", "Check wether all the requirements of customer in RFQ is addressed in TCO?",
            getCheck("RequirementsNo"), getCheck("RequirementsYes"), getValue("RequirementsText"), getValue("RequirementsRemarks")
        ],
        ["", "", "Check wether the Prove out criterial in RFQ and TCO Matches",
            getCheck("CriterialNo"), getCheck("CriterialYes"), getValue("CriterialText"), getValue("CriterialRemarks")
        ],
        ["", "", "Check the Cycle time requirement in RFQ matches our TCO",
            getCheck("CycleTimeNo"), getCheck("CycleTimeYes"), getValue("CycleTimeText"), getValue("CycleTimeRemarks")
        ],
        ["", "", "Have we mentioned Gap list from CFT team that is unressolved?",
            getCheck("GapListNo"), getCheck("GapListYes"), getValue("GapListText"), getValue("GapListRemarks")
        ],
        ["", "", "If any requirements in RFQ vs TCO has a mismatch ,is it mentioned in the GAP list.?",
            getCheck("MismatchNo"), getCheck("MismatchYes"), getValue("MismatchText"), getValue("MismatchRemarks")
        ],
        ["", "", "Does the gaplist has covered all the gaps listed during Kick off and CFT reviews?",
            getCheck("KickOffNo"), getCheck("KickOffYes"), getValue("KickOffText"), getValue("KickOffRemarks")
        ],
        ["", "", "Is all the details, date and Project numbers are mentioned in the gap list",
            getCheck("MentionedNo"), getCheck("MentionedYes"), getValue("MentionedText"), getValue("MentionedRemarks")
        ],
        ["", "", "Has the gap list is reviewed with your immediate reporting member?",
            getCheck("ReportingNo"), getCheck("ReportingYes"), getValue("ReportingText"), getValue("ReportingRemarks")
        ],
        ["", "", "Packaging",
            getCheck("PackagingNo"), getCheck("PackagingYes"), getValue("PackagingText"), getValue("PackagingRemarks")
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
    let fileName = `GAP_Checklist_${currentDate}.xlsx`;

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

    setupCheckboxToggle("RFQNo", "RFQYes");
    setupCheckboxToggle("TCONo", "TCOYes");
    setupCheckboxToggle("RFQ&TCOYes", "RFQ&TCONo");
    setupCheckboxToggle("RequirementsNo", "RequirementsYes");
    setupCheckboxToggle("CriterialNo", "CriterialYes");
    setupCheckboxToggle("CycleTimeNo", "CycleTimeYes");
    setupCheckboxToggle("GapListNo", "GapListYes");
    setupCheckboxToggle("MismatchNo", "MismatchYes");
    setupCheckboxToggle("KickOffNo", "KickOffYes");
    setupCheckboxToggle("MentionedNo", "MentionedYes");
    setupCheckboxToggle("ReportingNo", "ReportingYes");
    setupCheckboxToggle("PackagingNo", "PackagingYes");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validateGAPListForm()) {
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
            { content: "GAP LIST - CHECKLIST", styles: { halign: 'center', valign: 'middle', fontStyle: 'bold', fontSize: 14 } },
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
            { content: "List Creation", rowSpan: 12 },
            { content: "Comparison", rowSpan: 12 },
            "Has the RFQ from customer studied?",
            getCheck("RFQNo"),
            getCheck("RFQYes"),
            getValue("RFQText"),
            getValue("RFQRemarks")
        ],
        [
            "Has the TCO from Sales and application studied?",
            getCheck("TCONo"),
            getCheck("TCOYes"),
            getValue("TCOText"),
            getValue("TCORemarks")
        ],
        [
            "Scope of supply between RFQ and TCO is same / doesn't have any differences?",
            getCheck("RFQ&TCOYes"),
            getCheck("RFQ&TCONo"),
            getValue("RFQ&TCOText"),
            getValue("RFQ&TCORemarks")
        ],
        [
            "Check wether all the requirements of customer in RFQ is addressed in TCO?",
            getCheck("RequirementsNo"),
            getCheck("RequirementsYes"),
            getValue("RequirementsText"),
            getValue("RequirementsRemarks")
        ],
        [
            "Check wether the Prove out criterial in RFQ and TCO Matches",
            getCheck("CriterialNo"),
            getCheck("CriterialYes"),
            getValue("CriterialText"),
            getValue("CriterialRemarks")
        ],
        [
            "Check the Cycle time requirement in RFQ matches our TCO",
            getCheck("CycleTimeNo"),
            getCheck("CycleTimeYes"),
            getValue("CycleTimeText"),
            getValue("CycleTimeRemarks")
        ],
        [
            "Have we mentioned Gap list from CFT team that is unressolved?",
            getCheck("GapListNo"),
            getCheck("GapListYes"),
            getValue("GapListText"),
            getValue("GapListRemarks")
        ],
        [
            "If any requirements in RFQ vs TCO has a mismatch ,is it mentioned in the GAP list?",
            getCheck("MismatchNo"),
            getCheck("MismatchYes"),
            getValue("MismatchText"),
            getValue("MismatchRemarks")
        ],
        [
            "Does the gaplist has covered all the gaps listed during Kick off and CFT reviews?",
            getCheck("KickOffNo"),
            getCheck("KickOffYes"),
            getValue("KickOffText"),
            getValue("KickOffRemarks")
        ],
        [
            "Is all the details, date and Project numbers are mentioned in the gap list",
            getCheck("MentionedNo"),
            getCheck("MentionedYes"),
            getValue("MentionedText"),
            getValue("MentionedRemarks")
        ],
        [
            "Has the gap list is reviewed with your immediate reporting member?",
            getCheck("ReportingNo"),
            getCheck("ReportingYes"),
            getValue("ReportingText"),
            getValue("ReportingRemarks")
        ],
        [
            "Packaging",
            getCheck("PackagingNo"),
            getCheck("PackagingYes"),
            getValue("PackagingText"),
            getValue("PackagingRemarks")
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
    let fileName = `GAP_Checklist_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}