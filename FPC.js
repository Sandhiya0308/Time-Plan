function validateFPCForm() {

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

    // 	Is the 5/3 center exaust vale with NRV considered for vertical cylinders?
    if (!document.getElementById("VerticalNo").checked && !document.getElementById("VerticalYes").checked) {
        alert("Is the 5/3 center exaust vale with NRV considered for vertical cylinders? CHECK BOX is required");
        document.getElementById("VerticalNo").focus();
        return false;
    }

    let VerticalText = document.getElementById("VerticalText");
    if (VerticalText.value.trim() === "") {
        VerticalText.classList.add("is-invalid");
        alert("	Is the 5/3 center exaust vale with NRV considered for vertical cylinders? TEXT FIELD is required");
        VerticalText.focus();
        return false;
    } else {
        VerticalText.classList.remove("is-invalid");
    }

    // Is the 5/3 center exaust vale with out NRV considered for horizontal cylinders?
    if (!document.getElementById("HorizontalNo").checked && !document.getElementById("HorizontalYes").checked) {
        alert("Is the 5/3 center exaust vale with out NRV considered for horizontal cylinders? CHECK BOX is required");
        document.getElementById("HorizontalNo").focus();
        return false;
    }

    let HorizontalText = document.getElementById("HorizontalText");
    if (HorizontalText.value.trim() === "") {
        HorizontalText.classList.add("is-invalid");
        alert("Is the 5/3 center exaust vale with out NRV considered for horizontal cylinders? TEXT FIELD is required");
        HorizontalText.focus();
        return false;
    } else {
        HorizontalText.classList.remove("is-invalid");
    }

    // Is the sizing of the FRL is done based on the conception of the air supply	
    if (!document.getElementById("FRLYes").checked && !document.getElementById("FRLNo").checked) {
        alert("Is the sizing of the FRL is done based on the conception of the air supply	 CHECK BOX is required");
        document.getElementById("FRLYes").focus();
        return false;
    }

    let FRLText = document.getElementById("FRLText");
    if (FRLText.value.trim() === "") {
        FRLText.classList.add("is-invalid");
        alert("Is the sizing of the FRL is done based on the conception of the air supply	 TEXT FIELD is required");
        FRLText.focus();
        return false;
    } else {
        FRLText.classList.remove("is-invalid");
    }

    // Is the flow control valve is considered for all cylinders?
    if (!document.getElementById("ValveYes").checked && !document.getElementById("ValveNo").checked) {
        alert("Is the flow control valve is considered for all cylinders? CHECK BOX is required");
        document.getElementById("ValveYes").focus();
        return false;
    }

    let ValveText = document.getElementById("ValveText");
    if (ValveText.value.trim() === "") {
        ValveText.classList.add("is-invalid");
        alert("Is the flow control valve is considered for all cylinders? TEXT FIELD is required");
        ValveText.focus();
        return false;
    } else {
        ValveText.classList.remove("is-invalid");
    }

    // Is the rooting of the pneumatic system to cyliber is planned in 3D model
    if (!document.getElementById("PneumaticYes").checked && !document.getElementById("PneumaticNo").checked) {
        alert("Is the rooting of the pneumatic system to cyliber is planned in 3D model CHECK BOX is required");
        document.getElementById("PneumaticYes").focus();
        return false;
    }

    let PneumaticText = document.getElementById("PneumaticText");
    if (PneumaticText.value.trim() === "") {
        PneumaticText.classList.add("is-invalid");
        alert("Is the rooting of the pneumatic system to cyliber is planned in 3D model TEXT FIELD is required");
        PneumaticText.focus();
        return false;
    } else {
        PneumaticText.classList.remove("is-invalid");
    }

    // Is the factor of safety for the diameter of the lifing cylinder is greater than 2	
    if (!document.getElementById("GreaterYes").checked && !document.getElementById("GreaterNo").checked) {
        alert("Is the factor of safety for the diameter of the lifing cylinder is greater than 2	 CHECK BOX is required");
        document.getElementById("GreaterYes").focus();
        return false;
    }

    let GreaterText = document.getElementById("GreaterText");
    if (GreaterText.value.trim() === "") {
        GreaterText.classList.add("is-invalid");
        alert("Is the factor of safety for the diameter of the lifing cylinder is greater than 2	 TEXT FIELD is required");
        GreaterText.focus();
        return false;
    } else {
        GreaterText.classList.remove("is-invalid");
    }

    // Is the 5/3 center closed valve is considered for vertical cylinders?	
    if (!document.getElementById("ClosedValveYes").checked && !document.getElementById("ClosedValveNo").checked) {
        alert("Is the 5/3 center closed valve is considered for vertical cylinders?	 CHECK BOX is required");
        document.getElementById("ClosedValveYes").focus();
        return false;
    }

    let ClosedValveText = document.getElementById("ClosedValveText");
    if (ClosedValveText.value.trim() === "") {
        ClosedValveText.classList.add("is-invalid");
        alert("Is the 5/3 center closed valve is considered for vertical cylinders?	 TEXT FIELD is required");
        ClosedValveText.focus();
        return false;
    } else {
        ClosedValveText.classList.remove("is-invalid");
    }

    // Is the 5/3 center exaust valve considered for horizontal cylinders?	
    if (!document.getElementById("ExaustValveYes").checked && !document.getElementById("ExaustValveNo").checked) {
        alert("Is the 5/3 center exaust valve considered for horizontal cylinders?	 CHECK BOX is required");
        document.getElementById("ExaustValveYes").focus();
        return false;
    }

    let ExaustValveText = document.getElementById("ExaustValveText");
    if (ExaustValveText.value.trim() === "") {
        ExaustValveText.classList.add("is-invalid");
        alert("Is the 5/3 center exaust valve considered for horizontal cylinders?	 TEXT FIELD is required");
        ExaustValveText.focus();
        return false;
    } else {
        ExaustValveText.classList.remove("is-invalid");
    }

    // Is the sizing of the pump and motor is done based on the required pressure and flow with a factor of safety not less than 1.5 times	
    if (!document.getElementById("PumpYes").checked && !document.getElementById("PumpNo").checked) {
        alert("Is the sizing of the pump and motor is done based on the required pressure and flow with a factor of safety not less than 1.5 times	 CHECK BOX is required");
        document.getElementById("PumpYes").focus();
        return false;
    }

    let PumpText = document.getElementById("PumpText");
    if (PumpText.value.trim() === "") {
        PumpText.classList.add("is-invalid");
        alert("Is the sizing of the pump and motor is done based on the required pressure and flow with a factor of safety not less than 1.5 times	 TEXT FIELD is required");
        PumpText.focus();
        return false;
    } else {
        PumpText.classList.remove("is-invalid");
    }

    // Is the flow control valve is considered for all cylinders?	
    if (!document.getElementById("FlowYes").checked && !document.getElementById("FlowNo").checked) {
        alert("Is the flow control valve is considered for all cylinders?	 CHECK BOX is required");
        document.getElementById("FlowYes").focus();
        return false;
    }

    let FlowText = document.getElementById("FlowText");
    if (FlowText.value.trim() === "") {
        FlowText.classList.add("is-invalid");
        alert("Is the flow control valve is considered for all cylinders?	 TEXT FIELD is required");
        FlowText.focus();
        return false;
    } else {
        FlowText.classList.remove("is-invalid");
    }

    // Is the rooting of the pneumatic system to cylinder is planned in 3D model	
    if (!document.getElementById("CyliberYes").checked && !document.getElementById("CyliberNo").checked) {
        alert("Is the rooting of the pneumatic system to cyliber is planned in 3D model	 CHECK BOX is required");
        document.getElementById("CyliberYes").focus();
        return false;
    }

    let CyliberText = document.getElementById("CyliberText");
    if (CyliberText.value.trim() === "") {
        CyliberText.classList.add("is-invalid");
        alert("Is the rooting of the pneumatic system to cyliber is planned in 3D model	 TEXT FIELD is required");
        CyliberText.focus();
        return false;
    } else {
        CyliberText.classList.remove("is-invalid");
    }

    // Is the factor of safety for the diameter of the lifing cylinder is greater than 2
    if (!document.getElementById("LifingYes").checked && !document.getElementById("LifingNo").checked) {
        alert("Is the factor of safety for the diameter of the lifing cylinder is greater than 2 CHECK BOX is required");
        document.getElementById("LifingYes").focus();
        return false;
    }

    let LifingText = document.getElementById("LifingText");
    if (LifingText.value.trim() === "") {
        LifingText.classList.add("is-invalid");
        alert("Is the factor of safety for the diameter of the lifing cylinder is greater than 2 TEXT FIELD is required");
        LifingText.focus();
        return false;
    } else {
        LifingText.classList.remove("is-invalid");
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
    if (!validateFPCForm()) {
        return;
    }

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('FPC', {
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
    titleCell.value = "FLUID POWER CIRCUIT - CHECKLIST";
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };

    worksheet.mergeCells('C5:F5');

    let AuthorCell = worksheet.getCell("D5");
    AuthorCell.value = "Author:";
    AuthorCell.font = { size: 13, bold: true };
    AuthorCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Insert Document Details in Column G
    worksheet.getCell("G2").value = "Document no : DC / R / 119";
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
        ["Pneumatic circuit", "Application study", "Is the 5/3 center exaust vale with NRV considered for vertical cylinders?",
            getCheck("VerticalNo"), getCheck("VerticalYes"), getValue("VerticalText"), getValue("VerticalRemarks")
        ],
        ["", "", "Is the 5/3 center exaust vale with out NRV considered for horizontal cylinders?",
            getCheck("HorizontalNo"), getCheck("HorizontalYes"), getValue("HorizontalText"), getValue("HorizontalRemarks")
        ],
        ["", "", "Is the sizing of the FRL is done based on the conception of the air supply",
            getCheck("FRLYes"), getCheck("FRLNo"), getValue("FRLText"), getValue("FRLRemarks")
        ],
        ["", "", "Is the flow control valve is considered for all cylinders?",
            getCheck("ValveYes"), getCheck("ValveNo"), getValue("ValveText"), getValue("ValveRemarks")
        ],
        ["", "", "Is the rooting of the pneumatic system to cyliner is planned in 3D model",
            getCheck("PneumaticYes"), getCheck("PneumaticNo"), getValue("PneumaticText"), getValue("PneumaticRemarks")
        ],
        ["", "", "Is the factor of safety for the diameter of the lifing cylinder is greater than 2",
            getCheck("GreaterYes"), getCheck("GreaterNo"), getValue("GreaterText"), getValue("GreaterRemarks")
        ],
        ["hydrolic circuit", "Application study", "Is the 5/3 center closed valve is considered for vertical cylinders?",
            getCheck("ClosedValveYes"), getCheck("ClosedValveNo"), getValue("ClosedValveText"), getValue("ClosedValveRemarks")
        ],
        ["", "", "Is the 5/3 center exaust valve considered for horizontal cylinders?",
            getCheck("ExaustValveYes"), getCheck("ExaustValveNo"), getValue("ExaustValveText"), getValue("ExaustValveRemarks")
        ],
        ["", "", "Is the sizing of the pump and motor is done based on the required pressure and flow with a factor of safety not less than 1.5 times",
            getCheck("PumpYes"), getCheck("PumpNo"), getValue("PumpText"), getValue("PumpRemarks")
        ],
        ["", "", "Is the flow control valve is considered for all cylinders?",
            getCheck("FlowYes"), getCheck("FlowNo"), getValue("FlowText"), getValue("FlowRemarks")
        ],
        ["", "", "Is the rooting of the pneumatic system to cylinder is planned in 3D model",
            getCheck("CyliberYes"), getCheck("CyliberNo"), getValue("CyliberText"), getValue("CyliberRemarks")
        ],
        ["", "", "Is the factor of safety for the diameter of the lifing cylinder is greater than 2",
            getCheck("LifingYes"), getCheck("LifingNo"), getValue("LifingText"), getValue("LifingRemarks")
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
    let fileName = `FPC_Checklist_${currentDate}.xlsx`;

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

    setupCheckboxToggle("VerticalNo", "VerticalYes");
    setupCheckboxToggle("HorizontalNo", "HorizontalYes");
    setupCheckboxToggle("FRLYes", "FRLNo");
    setupCheckboxToggle("ValveYes", "ValveNo");
    setupCheckboxToggle("PneumaticYes", "PneumaticNo");
    setupCheckboxToggle("GreaterYes", "GreaterNo");
    setupCheckboxToggle("ClosedValveYes", "ClosedValveNo");
    setupCheckboxToggle("ExaustValveYes", "ExaustValveNo");
    setupCheckboxToggle("PumpYes", "PumpNo");
    setupCheckboxToggle("FlowYes", "FlowNo");
    setupCheckboxToggle("CyliberYes", "CyliberNo");
    setupCheckboxToggle("LifingYes", "LifingNo");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validateFPCForm()) {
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
            { content: "FLUID POWER CIRCUIT - CHECKLIST", styles: { halign: 'center', fontStyle: 'bold', fontSize: 14, valign: 'middle' } },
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
            { content: "Pneumatic circuit", rowSpan: 6 },
            { content: "Application study", rowSpan: 6 },
            "Is the 5/3 center exaust vale with NRV considered for vertical cylinders?",
            getCheck("VerticalNo"),
            getCheck("VerticalYes"),
            getValue("VerticalText"),
            getValue("VerticalRemarks")
        ],
        [
            "Is the 5/3 center exaust vale with out NRV considered for horizontal cylinders?",
            getCheck("HorizontalNo"),
            getCheck("HorizontalYes"),
            getValue("HorizontalText"),
            getValue("HorizontalRemarks")
        ],
        [
            "Is the sizing of the FRL is done based on the conception of the air supply",
            getCheck("FRLYes"),
            getCheck("FRLNo"),
            getValue("FRLText"),
            getValue("FRLRemarks")
        ],
        [
            "Is the flow control valve is considered for all cylinders?",
            getCheck("ValveYes"),
            getCheck("ValveNo"),
            getValue("ValveText"),
            getValue("ValveRemarks")
        ],
        [
            "Is the rooting of the pneumatic system to cyliner is planned in 3D model",
            getCheck("PneumaticYes"),
            getCheck("PneumaticNo"),
            getValue("PneumaticText"),
            getValue("PneumaticRemarks")
        ],
        [
            "Is the factor of safety for the diameter of the lifing cylinder is greater than 2",
            getCheck("GreaterYes"),
            getCheck("GreaterNo"),
            getValue("GreaterText"),
            getValue("GreaterRemarks")
        ],
        [
            { content: "hydrolic  circuit", rowSpan: 6 },
            { content: "Application study", rowSpan: 6 },
            "Is the 5/3 center closed valve is considered for vertical cylinders?",
            getCheck("ClosedValveYes"),
            getCheck("ClosedValveNo"),
            getValue("ClosedValveText"),
            getValue("ClosedValveRemarks")
        ],
        [
            "Is the 5/3 center exaust valve considered for horizontal cylinders?",
            getCheck("ExaustValveYes"),
            getCheck("ExaustValveNo"),
            getValue("ExaustValveText"),
            getValue("ExaustValveRemarks")
        ],
        [
            "Is the sizing of the pump and motor is done based on the required pressure and flow with a factor of safety not less than 1.5 times",
            getCheck("PumpYes"),
            getCheck("PumpNo"),
            getValue("PumpText"),
            getValue("PumpRemarks")
        ],
        [
            "Is the flow control valve is considered for all cylinders?",
            getCheck("FlowYes"),
            getCheck("FlowNo"),
            getValue("FlowText"),
            getValue("FlowRemarks")
        ],
        [
            "Is the rooting of the pneumatic system to cylinder is planned in 3D model",
            getCheck("CyliberYes"),
            getCheck("CyliberNo"),
            getValue("CyliberText"),
            getValue("CyliberRemarks")
        ],
        [
            "Is the factor of safety for the diameter of the lifing cylinder is greater than 2",
            getCheck("LifingYes"),
            getCheck("LifingNo"),
            getValue("LifingText"),
            getValue("LifingRemarks")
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
    let fileName = `FluidPowerCircuit_Checklist_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}