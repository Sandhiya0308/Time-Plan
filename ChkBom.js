function validateBOMForm() {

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

    // Row 1: "PLC, HMI, VFD, Drive, Communication module, and other automation items are selected correctly with make, part number, and quantity"
    if (!document.getElementById("PLCNo").checked && !document.getElementById("PLCYes").checked) {
        alert("Please select the CHECK BOX for 'PLC, HMI, VFD, Drive, Communication module, and other automation items are selected correctly with make, part number, and quantity'.");
        document.getElementById("PLCNo").focus();
        return false;
    }

    let PLCText = document.getElementById("PLCText");
    if (PLCText.value.trim() === "") {
        PLCText.classList.add("is-invalid");
        alert("PLC, HMI, VFD, Drive, Communication module, and other automation items are selected correctly with make, part number, and quantity TEXT FIELD is required");
        PLCText.focus();
        return false;
    } else {
        PLCText.classList.remove("is-invalid");
    }

    // Row 2: "All switchgear items are selected correctly with make, part number, and quantity"
    if (!document.getElementById("switchgearNo").checked && !document.getElementById("switchgearNoYes").checked) {
        alert("Please select the CHECK BOX for 'All switchgear items are selected correctly with make, part number, and quantity'.");
        document.getElementById("switchgearNo").focus();
        return false;
    }

    let switchgearNoText = document.getElementById("switchgearNoText");
    if (switchgearNoText.value.trim() === "") {
        switchgearNoText.classList.add("is-invalid");
        alert("All switchgear items are selected correctly with make, part number, and quantity TEXT FIELD is required");
        switchgearNoText.focus();
        return false;
    } else {
        switchgearNoText.classList.remove("is-invalid");
    }

    // Row 3: "Panel, JB, other enclosures, and cooling systems are considered correctly with make, part number, and quantity"
    if (!document.getElementById("PanelYes").checked && !document.getElementById("PanelNo").checked) {
        alert("Please select the CHECK BOX for 'Panel, JB, other enclosures, and cooling systems are considered correctly with make, part number, and quantity'.");
        document.getElementById("PanelYes").focus();
        return false;
    }

    let PanelText = document.getElementById("PanelText");
    if (PanelText.value.trim() === "") {
        PanelText.classList.add("is-invalid");
        alert("Panel, JB, other enclosures, and cooling systems are considered correctly with make, part number, and quantity TEXT FIELD is required");
        PanelText.focus();
        return false;
    } else {
        PanelText.classList.remove("is-invalid");
    }

    // Row 4: "Lead time is available for all the items and aligns with our project schedule"
    if (!document.getElementById("LeadTimeNo").checked && !document.getElementById("LeadTimeYes").checked) {
        alert("Please select the CHECK BOX for 'Lead time is available for all the items and aligns with our project schedule'.");
        document.getElementById("LeadTimeNo").focus();
        return false;
    }

    let LeadTimeText = document.getElementById("LeadTimeText");
    if (LeadTimeText.value.trim() === "") {
        LeadTimeText.classList.add("is-invalid");
        alert("Lead time is available for all the items and aligns with our project schedule TEXT FIELD is required");
        LeadTimeText.focus();
        return false;
    } else {
        LeadTimeText.classList.remove("is-invalid");
    }

    // Row 5: "Costing is considered for all consumable items such as cable ties, conduit glands, cable trays, tags, signages, etc"
    if (!document.getElementById("CostingNo").checked && !document.getElementById("CostingYes").checked) {
        alert("Please select the CHECK BOX for 'Costing is considered for all consumable items such as cable ties, conduit glands, cable trays, tags, signages, etc'.");
        document.getElementById("CostingNo").focus();
        return false;
    }

    let CostingText = document.getElementById("CostingText");
    if (CostingText.value.trim() === "") {
        CostingText.classList.add("is-invalid");
        alert("Costing is considered for all consumable items such as cable ties, conduit glands, cable trays, tags, signages, etc TEXT FIELD is required");
        CostingText.focus();
        return false;
    } else {
        CostingText.classList.remove("is-invalid");
    }

    // Row 6: "Ensure the correct prices are considered for all items, along with calculation formulas and the total cost"
    if (!document.getElementById("CorrectPriceNo").checked && !document.getElementById("CorrectPriceYes").checked) {
        alert("Please select the CHECK BOX for 'Ensure the correct prices are considered for all items, along with calculation formulas and the total cost'.");
        document.getElementById("CorrectPriceNo").focus();
        return false;
    }

    let CorrectPriceText = document.getElementById("CorrectPriceText");
    if (CorrectPriceText.value.trim() === "") {
        CorrectPriceText.classList.add("is-invalid");
        alert("Ensure the correct prices are considered for all items, along with calculation formulas and the total cost TEXT FIELD is required");
        CorrectPriceText.focus();
        return false;
    } else {
        CorrectPriceText.classList.remove("is-invalid");
    }

    // Row 7: "Software licenses are considered for any special modules like OPC, communication, and others"
    if (!document.getElementById("OPCNo").checked && !document.getElementById("OPCYes").checked) {
        alert("Please select the CHECK BOX for 'Software licenses are considered for any special modules like OPC, communication, and others'.");
        document.getElementById("OPCNo").focus();
        return false;
    }

    let OPCText = document.getElementById("OPCText");
    if (OPCText.value.trim() === "") {
        OPCText.classList.add("is-invalid");
        alert("Software licenses are considered for any special modules like OPC, communication, and others TEXT FIELD is required");
        OPCText.focus();
        return false;
    } else {
        OPCText.classList.remove("is-invalid");
    }

    // Row 8: "Active products must be considered and should not be phased out within 4 years"
    if (!document.getElementById("ActiveProductsNo").checked && !document.getElementById("ActiveProductsYes").checked) {
        alert("Please select the CHECK BOX for 'Active products must be considered and should not be phased out within 4 years'.");
        document.getElementById("ActiveProductsNo").focus();
        return false;
    }

    let ActiveProductsText = document.getElementById("ActiveProductsText");
    if (ActiveProductsText.value.trim() === "") {
        ActiveProductsText.classList.add("is-invalid");
        alert("Active products must be considered and should not be phased out within 4 years TEXT FIELD is required");
        ActiveProductsText.focus();
        return false;
    } else {
        ActiveProductsText.classList.remove("is-invalid");
    }

    // Row 9: "Pre-matured and recently launched products should not be selected"
    if (!document.getElementById("LaunchedProductsNo").checked && !document.getElementById("LaunchedProductsYes").checked) {
        alert("Please select the CHECK BOX for 'Pre-matured and recently launched products should not be selected'.");
        document.getElementById("LaunchedProductsNo").focus();
        return false;
    }

    let LaunchedProductsText = document.getElementById("LaunchedProductsText");
    if (LaunchedProductsText.value.trim() === "") {
        LaunchedProductsText.classList.add("is-invalid");
        alert("Pre-matured and recently launched products should not be selected TEXT FIELD is required");
        LaunchedProductsText.focus();
        return false;
    } else {
        LaunchedProductsText.classList.remove("is-invalid");
    }

    // Row 10: "Safety items must be considered in costing"
    if (!document.getElementById("SafetyNo").checked && !document.getElementById("SafetyYes").checked) {
        alert("Please select the CHECK BOX for 'Safety items must be considered in costing'.");
        document.getElementById("SafetyNo").focus();
        return false;
    }

    let SafetyText = document.getElementById("SafetyText");
    if (SafetyText.value.trim() === "") {
        SafetyText.classList.add("is-invalid");
        alert("Safety items must be considered in costing TEXT FIELD is required");
        SafetyText.focus();
        return false;
    } else {
        SafetyText.classList.remove("is-invalid");
    }

    // Row 11: "A detailed cost breakup is required if any turnkey supplier quotation is considered for costing"
    if (!document.getElementById("CostBreakupNo").checked && !document.getElementById("CostBreakupYes").checked) {
        alert("Please select the CHECK BOX for 'A detailed cost breakup is required if any turnkey supplier quotation is considered for costing'.");
        document.getElementById("CostBreakupNo").focus();
        return false;
    }

    let CostBreakupText = document.getElementById("CostBreakupText");
    if (CostBreakupText.value.trim() === "") {
        CostBreakupText.classList.add("is-invalid");
        alert("A detailed cost breakup is required if any turnkey supplier quotation is considered for costing TEXT FIELD is required");
        CostBreakupText.focus();
        return false;
    } else {
        CostBreakupText.classList.remove("is-invalid");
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
    if (!validateBOMForm()) {
        return;
    }

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('Major BOM Checklist', {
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
    titleCell.value = "MAJOR BILL OF MATERIALS - CHECKLIST";
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };

    worksheet.mergeCells('C5:F5');

    let AuthorCell = worksheet.getCell("D5");
    AuthorCell.value = "Author:";
    AuthorCell.font = { size: 13, bold: true };
    AuthorCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Insert Document Details in Column G
    worksheet.getCell("G2").value = "Document no : DC / R / 109";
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
        ["Selection of major BOM", "Application study", "PLC, HMI, VFD, Drive, Communication module, etc.",
            getCheck("PLCNo"), getCheck("PLCYes"), getValue("PLCText"), getValue("PLCRemarks")
        ],
        ["", "", "All switchgear items are selected correctly with make, part number, and quantity",
            getCheck("switchgearNo"), getCheck("switchgearNoYes"), getValue("switchgearNoText"), getValue("switchgearNoRemarks")
        ],
        ["", "", "Panel, JB, other enclosures, and cooling systems are considered correctly with make, part number, and quantity",
            getCheck("PanelYes"), getCheck("PanelNo"), getValue("PanelText"), getValue("PanelRemarks")
        ],
        ["", "", "Lead time is available for all the items and aligns with our project schedule",
            getCheck("LeadTimeNo"), getCheck("LeadTimeYes"), getValue("LeadTimeText"), getValue("LeadTimeRemarks")
        ],
        ["", "", "Costing is considered for all consumable items such as cable ties, conduit glands, cable trays, tags, signages, etc",
            getCheck("CostingNo"), getCheck("CostingYes"), getValue("CostingText"), getValue("CostingRemarks")
        ],
        ["", "", "Ensure the correct prices are considered for all items, along with calculation formulas and the total cost",
            getCheck("CorrectPriceNo"), getCheck("CorrectPriceYes"), getValue("CorrectPriceText"), getValue("CorrectPriceRemarks")
        ],
        ["", "", "Software licenses are considered for any special modules like OPC, communication, and others",
            getCheck("OPCNo"), getCheck("OPCYes"), getValue("OPCText"), getValue("OPCRemarks")
        ],
        ["", "", "Active products must be considered and should not be phased out within 4 years. Even if phased out, a minimum of 10 years of service support is required",
            getCheck("ActiveProductsNo"), getCheck("ActiveProductsYes"), getValue("ActiveProductsText"), getValue("ActiveProductsRemarks")
        ],
        ["", "", "Pre-matured and recently launched products should not be selected",
            getCheck("LaunchedProductsNo"), getCheck("LaunchedProductsYes"), getValue("LaunchedProductsText"), getValue("LaunchedProductsRemarks")
        ],
        ["", "", "Safety items must be considered in costing",
            getCheck("SafetyNo"), getCheck("SafetyYes"), getValue("SafetyText"), getValue("SafetyRemarks")
        ],
        ["", "", "A detailed cost breakup is required if any turnkey supplier quotation is considered for costing",
            getCheck("CostBreakupNo"), getCheck("CostBreakupYes"), getValue("CostBreakupText"), getValue("CostBreakupRemarks")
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
    const baseHeight = 15; // approximate height per line in points
    const maxCharsPerLine = 150; // maximum characters before wrapping
    let estimatedLineCount = 0;

    if (commentValue) {
        const lines = commentValue.split('\n');
        lines.forEach(line => {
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
    let fileName = `BOM_CONTROLS_Checklist_${currentDate}.xlsx`;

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
    setupCheckboxToggle("PLCNo", "PLCYes");
    setupCheckboxToggle("switchgearNo", "switchgearNoYes");
    setupCheckboxToggle("PanelYes", "PanelNo");
    setupCheckboxToggle("LeadTimeNo", "LeadTimeYes");
    setupCheckboxToggle("CostingNo", "CostingYes");
    setupCheckboxToggle("CorrectPriceNo", "CorrectPriceYes");
    setupCheckboxToggle("OPCNo", "OPCYes");
    setupCheckboxToggle("ActiveProductsNo", "ActiveProductsYes");
    setupCheckboxToggle("LaunchedProductsNo", "LaunchedProductsYes");
    setupCheckboxToggle("SafetyNo", "SafetyYes");
    setupCheckboxToggle("CostBreakupNo", "CostBreakupYes");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validateBOMForm()) {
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
            { content: "BILL OF MATERIAL- CHECKLIST", styles: { halign: 'center', fontStyle: 'bold', fontSize: 14, valign: 'middle' } },
            { content: "Document No: DC / R / 109\nOrigin Date: 01.03.2025\nRevision No: 02\nRevision Date: 03.04.2025", styles: { halign: 'left', fontSize: 10 } }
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
            { content: "Selection of major BOM", rowSpan: 11 },
            { content: "Application study", rowSpan: 11 },
            "PLC, HMI, VFD, Drive, Communication module, and other automation items are selected correctly with make, part number, and quantity",
            getCheck("PLCNo"),
            getCheck("PLCYes"),
            getValue("PLCText"),
            getValue("PLCRemarks")
        ],
        [
            "All switchgear items are selected correctly with make, part number, and quantity",
            getCheck("switchgearNo"),
            getCheck("switchgearNoYes"),
            getValue("switchgearNoText"),
            getValue("switchgearNoRemarks")
        ],
        [
            "Panel, JB, other enclosures, and cooling systems are considered correctly with make, part number, and quantity",
            getCheck("PanelYes"),
            getCheck("PanelNo"),
            getValue("PanelText"),
            getValue("PanelRemarks")
        ],
        [
            "Lead time is available for all the items and aligns with our project schedule",
            getCheck("LeadTimeNo"),
            getCheck("LeadTimeYes"),
            getValue("LeadTimeText"),
            getValue("LeadTimeRemarks")
        ],
        [
            "Costing is considered for all consumable items such as cable ties, conduit glands, cable trays, tags, signages, etc",
            getCheck("CostingNo"),
            getCheck("CostingYes"),
            getValue("CostingText"),
            getValue("CostingRemarks")
        ],
        [
            "Ensure the correct prices are considered for all items, along with calculation formulas and the total cost",
            getCheck("CorrectPriceNo"),
            getCheck("CorrectPriceYes"),
            getValue("CorrectPriceText"),
            getValue("CorrectPriceRemarks")
        ],
        [
            "Software licenses are considered for any special modules like OPC, communication, and others",
            getCheck("OPCNo"),
            getCheck("OPCYes"),
            getValue("OPCText"),
            getValue("OPCRemarks")
        ],
        [
            "Active products must be considered and should not be phased out within 4 years. Even if phased out, a minimum of 10 years of service support is required",
            getCheck("ActiveProductsNo"),
            getCheck("ActiveProductsYes"),
            getValue("ActiveProductsText"),
            getValue("ActiveProductsRemarks")
        ],
        [
            "Pre-matured and recently launched products should not be selected",
            getCheck("LaunchedProductsNo"),
            getCheck("LaunchedProductsYes"),
            getValue("LaunchedProductsText"),
            getValue("LaunchedProductsRemarks")
        ],
        [
            "Safety items must be considered in costing",
            getCheck("SafetyNo"),
            getCheck("SafetyYes"),
            getValue("SafetyText"),
            getValue("SafetyRemarks")
        ],
        [
            "A detailed cost breakup is required if any turnkey supplier quotation is considered for costing",
            getCheck("CostBreakupNo"),
            getCheck("CostBreakupYes"),
            getValue("CostBreakupText"),
            getValue("CostBreakupRemarks")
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
    let fileName = `BOM_CONTROLS_Checklist_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}