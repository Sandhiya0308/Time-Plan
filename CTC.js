function validateCTCForm() {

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

    // 	Is all the process is considered in the cycle time chart
    if (!document.getElementById("CTCNo").checked && !document.getElementById("CTCYes").checked) {
        alert("Is all the process is considered in the cycle time chart CHECK BOX is required");
        document.getElementById("CTCNo").focus();
        return false;
    }

    let CTCText = document.getElementById("CTCText");
    if (CTCText.value.trim() === "") {
        CTCText.classList.add("is-invalid");
        alert("	Is all the process is considered in the cycle time chart TEXT FIELD is required");
        CTCText.focus();
        return false;
    } else {
        CTCText.classList.remove("is-invalid");
    }

    // Is the overall cycle time have 20% contigency on the overall performance
    if (!document.getElementById("PerformanceNo").checked && !document.getElementById("PerformanceYes").checked) {
        alert("Is the overall cycle time have 20% contigency on the overall performance CHECK BOX is required");
        document.getElementById("PerformanceNo").focus();
        return false;
    }

    let PerformanceText = document.getElementById("PerformanceText");
    if (PerformanceText.value.trim() === "") {
        PerformanceText.classList.add("is-invalid");
        alert("Is the overall cycle time have 20% contigency on the overall performance TEXT FIELD is required");
        PerformanceText.focus();
        return false;
    } else {
        PerformanceText.classList.remove("is-invalid");
    }

    // Have we used the standard Template for the cycle time chart creation
    if (!document.getElementById("TemplateYes").checked && !document.getElementById("TemplateNo").checked) {
        alert("Have we used the standard Template for the cycle time chart creation CHECK BOX is required");
        document.getElementById("TemplateYes").focus();
        return false;
    }

    let TemplateText = document.getElementById("TemplateText");
    if (TemplateText.value.trim() === "") {
        TemplateText.classList.add("is-invalid");
        alert("Have we used the standard Template for the cycle time chart creation TEXT FIELD is required");
        TemplateText.focus();
        return false;
    } else {
        TemplateText.classList.remove("is-invalid");
    }

    // Cycle time cross checked by robot simulation?
    if (!document.getElementById("RobotNo").checked && !document.getElementById("RobotYes").checked) {
        alert("Cycle time cross checked by robot simulation? CHECK BOX is required");
        document.getElementById("RobotNo").focus();
        return false;
    }

    let RobotText = document.getElementById("RobotText");
    if (RobotText.value.trim() === "") {
        RobotText.classList.add("is-invalid");
        alert("Cycle time cross checked by robot simulation? TEXT FIELD is required");
        RobotText.focus();
        return false;
    } else {
        RobotText.classList.remove("is-invalid");
    }

    // Is the time taken for the initialising of the process is considered		
    if (!document.getElementById("InitialisingNo").checked && !document.getElementById("InitialisingYes").checked) {
        alert("Is the time taken for the initialising of the process is considered CHECK BOX is required");
        document.getElementById("InitialisingNo").focus();
        return false;
    }

    let InitialisingText = document.getElementById("InitialisingText");
    if (InitialisingText.value.trim() === "") {
        InitialisingText.classList.add("is-invalid");
        alert("Is the time taken for the initialising of the process is considered TEXT FIELD is required");
        InitialisingText.focus();
        return false;
    } else {
        InitialisingText.classList.remove("is-invalid");
    }

    // Any alternative process can be suggested for the application?
    if (!document.getElementById("AlternativeNo").checked && !document.getElementById("AlternativeYes").checked) {
        alert("Any alternative process can be suggested for the application? CHECK BOX is required");
        document.getElementById("AlternativeNo").focus();
        return false;
    }

    let AlternativeText = document.getElementById("AlternativeText");
    if (AlternativeText.value.trim() === "") {
        AlternativeText.classList.add("is-invalid");
        alert("Any alternative process can be suggested for the application? TEXT FIELD is required");
        AlternativeText.focus();
        return false;
    } else {
        AlternativeText.classList.remove("is-invalid");
    }

    // Any special remarks needed and provided?
    if (!document.getElementById("SpecialNo").checked && !document.getElementById("SpecialYes").checked) {
        alert("Any special remarks needed and provided? CHECK BOX is required");
        document.getElementById("SpecialNo").focus();
        return false;
    }

    let SpecialText = document.getElementById("SpecialText");
    if (SpecialText.value.trim() === "") {
        SpecialText.classList.add("is-invalid");
        alert("Any special remarks needed and provided? TEXT FIELD is required");
        SpecialText.focus();
        return false;
    } else {
        SpecialText.classList.remove("is-invalid");
    }

    // Cycle time data (time considerd for the Standard items like cylinder movement, robot) is correct?
    if (!document.getElementById("CTCDateNo").checked && !document.getElementById("CTCDateYes").checked) {
        alert("Cycle time data (time considerd for the Standard items like cylinder movement, robot) is correct? CHECK BOX is required");
        document.getElementById("CTCDateNo").focus();
        return false;
    }

    let CTCDateText = document.getElementById("CTCDateText");
    if (CTCDateText.value.trim() === "") {
        CTCDateText.classList.add("is-invalid");
        alert("Cycle time data (time considerd for the Standard items like cylinder movement, robot) is correct? TEXT FIELD is required");
        CTCDateText.focus();
        return false;
    } else {
        CTCDateText.classList.remove("is-invalid");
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
    if (!validateCTCForm()) {
        return;
    }

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('Cycle Time Chart', {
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
    titleCell.value = "CYCLE TIME CHART - CHECKLIST";
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };

    worksheet.mergeCells('C5:F5');

    let AuthorCell = worksheet.getCell("D5");
    AuthorCell.value = "Author:";
    AuthorCell.font = { size: 13, bold: true };
    AuthorCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Insert Document Details in Column G
    worksheet.getCell("G2").value = "Document no : DC / R / 114";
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
        ["General", "Checking", "Is all the process is considered in the cycle time chart",
            getCheck("CTCNo"), getCheck("CTCYes"), getValue("CTCText"), getValue("CTCRemarks")
        ],
        ["", "", "Is the overall cycle time have 20% contigency on the overall performance	",
            getCheck("PerformanceNo"), getCheck("PerformanceYes"), getValue("PerformanceText"), getValue("PerformanceRemarks")
        ],
        ["", "", "Have we used the standard Template for the cycle time chart creation",
            getCheck("TemplateYes"), getCheck("TemplateNo"), getValue("TemplateText"), getValue("TemplateRemarks")
        ],
        ["", "", "Cycle time cross checked by robot simulation?",
            getCheck("RobotNo"), getCheck("RobotYes"), getValue("RobotText"), getValue("RobotRemarks")
        ],
        ["", "", "Is the time taken for the initialising of the process is considered",
            getCheck("InitialisingNo"), getCheck("InitialisingYes"), getValue("InitialisingText"), getValue("InitialisingRemarks")
        ],
        ["", "", "Any alternative process can be suggested for the application?",
            getCheck("AlternativeNo"), getCheck("AlternativeYes"), getValue("AlternativeText"), getValue("AlternativeRemarks")
        ],
        ["", "", "Any special remarks needed and provided?",
            getCheck("SpecialNo"), getCheck("SpecialYes"), getValue("SpecialText"), getValue("SpecialRemarks")
        ],
        ["", "", "Cycle time data (time considerd for the standard items like cylinder movement, robot) is correct?",
            getCheck("CTCDateNo"), getCheck("CTCDateYes"), getValue("CTCDateText"), getValue("CTCDateRemarks")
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
    let fileName = `CTC_Checklist_${currentDate}.xlsx`;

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

    setupCheckboxToggle("CTCNo", "CTCYes");
    setupCheckboxToggle("PerformanceNo", "PerformanceYes");
    setupCheckboxToggle("TemplateYes", "TemplateNo");
    setupCheckboxToggle("RobotNo", "RobotYes");
    setupCheckboxToggle("InitialisingNo", "InitialisingYes");
    setupCheckboxToggle("AlternativeNo", "AlternativeYes");
    setupCheckboxToggle("SpecialNo", "SpecialYes");
    setupCheckboxToggle("CTCDateNo", "CTCDateYes");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validateCTCForm()) {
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
            { content: "CYCLE TIME CHART - CHECKLIST", styles: { halign: 'center', fontStyle: 'bold', fontSize: 14, valign: 'middle' } },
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
            { content: "General", rowSpan: 8 },
            { content: "Checking", rowSpan: 8 },
            "Is all the process is considered in the cycle time chart",
            getCheck("CTCNo"),
            getCheck("CTCYes"),
            getValue("CTCText"),
            getValue("CTCRemarks")
        ],
        [
            "Is the overall cycle time have 20% contigency on the overall performance",
            getCheck("PerformanceNo"),
            getCheck("PerformanceYes"),
            getValue("PerformanceText"),
            getValue("PerformanceRemarks")
        ],
        [
            "Have we used the standard Template for the cycle time chart creation",
            getCheck("TemplateYes"),
            getCheck("TemplateNo"),
            getValue("TemplateText"),
            getValue("TemplateRemarks")
        ],
        [
            "Cycle time cross checked by robot simulation?",
            getCheck("RobotNo"),
            getCheck("RobotYes"),
            getValue("RobotText"),
            getValue("RobotRemarks")
        ],
        [
            "Is the time taken for the initialising of the process is considered",
            getCheck("InitialisingNo"),
            getCheck("InitialisingYes"),
            getValue("InitialisingText"),
            getValue("InitialisingRemarks")
        ],
        [
            "Any alternative process can be suggested for the application?",
            getCheck("AlternativeNo"),
            getCheck("AlternativeYes"),
            getValue("AlternativeText"),
            getValue("AlternativeRemarks")
        ],
        [
            "Any special remarks needed and provided?",
            getCheck("SpecialNo"),
            getCheck("SpecialYes"),
            getValue("SpecialText"),
            getValue("SpecialRemarks")
        ],
        [
            "Cycle time data (time considerd for the standard items like cylinder movement, robot) is correct?",
            getCheck("CTCDateNo"),
            getCheck("CTCDateYes"),
            getValue("CTCDateText"),
            getValue("CTCDateRemarks")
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
    let fileName = `CTC_Checklist_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}