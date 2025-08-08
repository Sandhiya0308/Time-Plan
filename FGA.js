function validateFGAForm() {

    // Validate Project Details
    let projectNo = document.getElementById("ProjectNo");
    if (projectNo.value.trim() === "") {
        projectNo.classList.add("is-invalid");
        alert("Project No field is required");
        projectNo.focus();
        return false;
    } else {
        projectNo.classList.remove("is-invalid");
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

    // 	Has the number of station segrigation done
    if (!document.getElementById("SegrigationNo").checked && !document.getElementById("SegrigationYes").checked) {
        alert("Has the number of station segrigation done CHECK BOX is required");
        document.getElementById("SegrigationNo").focus();
        return false;
    }

    let SegrigationText = document.getElementById("SegrigationText");
    if (SegrigationText.value.trim() === "") {
        SegrigationText.classList.add("is-invalid");
        alert("	Has the number of station segrigation done TEXT FIELD is required");
        SegrigationText.focus();
        return false;
    } else {
        SegrigationText.classList.remove("is-invalid");
    }

    // Has all the process in the system is defined
    if (!document.getElementById("ProcessNo").checked && !document.getElementById("ProcessYes").checked) {
        alert("Has all the process in the system is defined CHECK BOX is required");
        document.getElementById("ProcessNo").focus();
        return false;
    }

    let ProcessText = document.getElementById("ProcessText");
    if (ProcessText.value.trim() === "") {
        ProcessText.classList.add("is-invalid");
        alert("Has all the process in the system is defined TEXT FIELD is required");
        ProcessText.focus();
        return false;
    } else {
        ProcessText.classList.remove("is-invalid");
    }

    // The Concept general assembly drawing should have the complete working concept	
    if (!document.getElementById("CmpltConceptYes").checked && !document.getElementById("CmpltConceptNo").checked) {
        alert("The Concept general assembly drawing should have the complete working concept	 CHECK BOX is required");
        document.getElementById("CmpltConceptYes").focus();
        return false;
    }

    let CmpltConceptText = document.getElementById("CmpltConceptText");
    if (CmpltConceptText.value.trim() === "") {
        CmpltConceptText.classList.add("is-invalid");
        alert("The Concept general assembly drawing should have the complete working concept	 TEXT FIELD is required");
        CmpltConceptText.focus();
        return false;
    } else {
        CmpltConceptText.classList.remove("is-invalid");
    }

    // The Concept general assembly drawing layout should have the overall dimension
    if (!document.getElementById("OverallDimensionYes").checked && !document.getElementById("OverallDimensionNo").checked) {
        alert("The Concept general assembly drawing layout should have the overall dimension CHECK BOX is required");
        document.getElementById("OverallDimensionYes").focus();
        return false;
    }

    let OverallDimensionText = document.getElementById("OverallDimensionText");
    if (OverallDimensionText.value.trim() === "") {
        OverallDimensionText.classList.add("is-invalid");
        alert("The Concept general assembly drawing layout should have the overall dimension TEXT FIELD is required");
        OverallDimensionText.focus();
        return false;
    } else {
        OverallDimensionText.classList.remove("is-invalid");
    }

    // The direction of the material flow to be mentioned in the Concept general assembly drawing
    if (!document.getElementById("DirectionYes").checked && !document.getElementById("DirectionNo").checked) {
        alert("The direction of the material flow to be mentioned in the Concept general assembly drawing CHECK BOX is required");
        document.getElementById("DirectionYes").focus();
        return false;
    }

    let DirectionText = document.getElementById("DirectionText");
    if (DirectionText.value.trim() === "") {
        DirectionText.classList.add("is-invalid");
        alert("The direction of the material flow to be mentioned in the Concept general assembly drawing TEXT FIELD is required");
        DirectionText.focus();
        return false;
    } else {
        DirectionText.classList.remove("is-invalid");
    }

    // Location of the input electrical power & Pneumatic power to be mentioned in Concept general assembly drawing	
    if (!document.getElementById("LocationYes").checked && !document.getElementById("LocationNo").checked) {
        alert("Location of the input electrical power & Pneumatic power to be mentioned in Concept general assembly drawing	 CHECK BOX is required");
        document.getElementById("LocationYes").focus();
        return false;
    }

    let LocationText = document.getElementById("LocationText");
    if (LocationText.value.trim() === "") {
        LocationText.classList.add("is-invalid");
        alert("Location of the input electrical power & Pneumatic power to be mentioned in Concept general assembly drawing	 TEXT FIELD is required");
        LocationText.focus();
        return false;
    } else {
        LocationText.classList.remove("is-invalid");
    }

    // Major BOM
    if (!document.getElementById("BOMYes").checked && !document.getElementById("BOMNo").checked) {
        alert("Major BOM CHECK BOX is required");
        document.getElementById("BOMYes").focus();
        return false;
    }

    let BOMText = document.getElementById("BOMText");
    if (BOMText.value.trim() === "") {
        BOMText.classList.add("is-invalid");
        alert("Major BOM TEXT FIELD is required");
        BOMText.focus();
        return false;
    } else {
        BOMText.classList.remove("is-invalid");
    }

    // IRevision history of the Concept general assembly drawing	
    if (!document.getElementById("HistoryYes").checked && !document.getElementById("HistoryNo").checked) {
        alert("IRevision history of the Concept general assembly drawing CHECK BOX is required");
        document.getElementById("HistoryYes").focus();
        return false;
    }

    let HistoryText = document.getElementById("HistoryText");
    if (HistoryText.value.trim() === "") {
        HistoryText.classList.add("is-invalid");
        alert("IRevision history of the Concept general assembly drawing TEXT FIELD is required");
        HistoryText.focus();
        return false;
    } else {
        HistoryText.classList.remove("is-invalid");
    }

    // Validate Approval Fields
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
        alert("Approved By field is required");
        ApprovedBy.focus();
        return false;
    } else {
        ApprovedBy.classList.remove("is-invalid");
    }

    return true;
}

async function exportToExcel() {
    if (!validateFGAForm()) {
        return;
    }

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('FGA', {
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
    titleCell.value = "FINAL GENERAL ASSEMBLY DRAWING - CHECKLIST";
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };

    worksheet.mergeCells('C5:F5');

    let AuthorCell = worksheet.getCell("D5");
    AuthorCell.value = "Author:";
    AuthorCell.font = { size: 13, bold: true };
    AuthorCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Insert Document Details in Column G
    worksheet.getCell("G2").value = "Document no : DC / R / 120";
    worksheet.getCell("G3").value = "Origin date : 19.03.2025";
    worksheet.getCell("G4").value = "Revision no : 01";
    worksheet.getCell("G5").value = "Revision date : 19.03.2025";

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
        ["What is the Application", "Application study", "Has the number of station segrigation done",
            getCheck("SegrigationNo"), getCheck("SegrigationYes"), getValue("SegrigationText"), getValue("SegrigationRemarks")
        ],
        ["", "", "Has all the process in the system is defined",
            getCheck("ProcessNo"), getCheck("ProcessYes"), getValue("ProcessText"), getValue("ProcessRemarks")
        ],
        ["", "", "The Concept general assembly drawing should have the complete working concept",
            getCheck("CmpltConceptYes"), getCheck("CmpltConceptNo"), getValue("CmpltConceptText"), getValue("CmpltConceptRemarks")
        ],
        ["", "", "The Concept general assembly drawing layout should have the overall dimension",
            getCheck("OverallDimensionYes"), getCheck("OverallDimensionNo"), getValue("OverallDimensionText"), getValue("OverallDimensionRemarks")
        ],
        ["", "", "The direction of the material flow to be mentioned in the Concept general assembly drawing",
            getCheck("DirectionYes"), getCheck("DirectionNo"), getValue("DirectionText"), getValue("DirectionRemarks")
        ],
        ["", "", "Location of the input electrical power & Pneumatic power to be mentioned in Concept general assembly drawing",
            getCheck("LocationYes"), getCheck("LocationNo"), getValue("LocationText"), getValue("LocationRemarks")
        ],
        ["", "", "Major BOM",
            getCheck("BOMYes"), getCheck("BOMNo"), getValue("BOMText"), getValue("BOMRemarks")
        ],
        ["", "", "Revision history of the Concept general assembly drawing",
            getCheck("HistoryYes"), getCheck("HistoryNo"), getValue("HistoryText"), getValue("HistoryRemarks")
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
    const baseHeight = 15;
    const maxCharsPerLine = 150;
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
    let fileName = `FGA_Checklist_${currentDate}.xlsx`;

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

    setupCheckboxToggle("SegrigationNo", "SegrigationYes");
    setupCheckboxToggle("ProcessNo", "ProcessYes");
    setupCheckboxToggle("CmpltConceptYes", "CmpltConceptNo");
    setupCheckboxToggle("OverallDimensionYes", "OverallDimensionNo");
    setupCheckboxToggle("DirectionYes", "DirectionNo");
    setupCheckboxToggle("LocationYes", "LocationNo");
    setupCheckboxToggle("BOMYes", "BOMNo");
    setupCheckboxToggle("HistoryYes", "HistoryNo");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validateFGAForm()) {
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
            { content: "FINAL GENERAL ASSEMBLY DRAWING - CHECKLIST", styles: { halign: 'center', fontStyle: 'bold', fontSize: 14, valign: 'middle' } },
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
            { content: "What is the Application", rowSpan: 8 },
            { content: "Application study", rowSpan: 8 },
            "Has the number of station segregation done",
            getCheck("SegrigationNo"),
            getCheck("SegrigationYes"),
            getValue("SegrigationText"),
            getValue("SegrigationRemarks")
        ],
        [
            "Has all the process in the system is defined",
            getCheck("ProcessNo"),
            getCheck("ProcessYes"),
            getValue("ProcessText"),
            getValue("ProcessRemarks")
        ],
        [
            "The Concept general assembly drawing should have the complete working concept",
            getCheck("CmpltConceptYes"),
            getCheck("CmpltConceptNo"),
            getValue("CmpltConceptText"),
            getValue("CmpltConceptRemarks")
        ],
        [
            "The Concept general assembly drawing layout should have the overall dimension",
            getCheck("OverallDimensionYes"),
            getCheck("OverallDimensionNo"),
            getValue("OverallDimensionText"),
            getValue("OverallDimensionRemarks")
        ],
        [
            "The direction of the material flow to be mentioned in the Concept general assembly drawing",
            getCheck("DirectionYes"),
            getCheck("DirectionNo"),
            getValue("DirectionText"),
            getValue("DirectionRemarks")
        ],
        [
            "Location of the input electrical power & Pneumatic power to be mentioned in Concept general assembly drawing",
            getCheck("LocationYes"),
            getCheck("LocationNo"),
            getValue("LocationText"),
            getValue("LocationRemarks")
        ],
        [
            "Major BOM",
            getCheck("BOMYes"),
            getCheck("BOMNo"),
            getValue("BOMText"),
            getValue("BOMRemarks")
        ],
        [
            "Revision history of the Concept general assembly drawing",
            getCheck("HistoryYes"),
            getCheck("HistoryNo"),
            getValue("HistoryText"),
            getValue("HistoryRemarks")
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
    let fileName = `FinalGeneralAssembly_Checklist_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}