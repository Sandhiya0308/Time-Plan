function validateManuallForm() {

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

    // Is the General Assembly drawing availabel?	
    if (!document.getElementById("DrawingNo").checked && !document.getElementById("DrawingYes").checked) {
        alert("Is the General Assembly drawing availabel? CHECK BOX is required");
        document.getElementById("DrawingNo").focus();
        return false;
    }

    let DrawingText = document.getElementById("DrawingText");
    if (DrawingText.value.trim() === "") {
        DrawingText.classList.add("is-invalid");
        alert("Is the General Assembly drawing availabel? TEXT FIELD is required");
        DrawingText.focus();
        return false;
    } else {
        DrawingText.classList.remove("is-invalid");
    }

    // 	Is the Sequence of operation available?
    if (!document.getElementById("OperationNo").checked && !document.getElementById("OperationYes").checked) {
        alert("Is the Sequence of operation available? CHECK BOX is required");
        document.getElementById("OperationNo").focus();
        return false;
    }

    let OperationText = document.getElementById("OperationText");
    if (OperationText.value.trim() === "") {
        OperationText.classList.add("is-invalid");
        alert("	Is the Sequence of operation available? TEXT FIELD is required");
        OperationText.focus();
        return false;
    } else {
        OperationText.classList.remove("is-invalid");
    }

    // Is Overall BOM available?
    if (!document.getElementById("CTCYes").checked && !document.getElementById("CTCNo").checked) {
        alert("Is Overall BOM available? CHECK BOX is required");
        document.getElementById("CTCYes").focus();
        return false;
    }

    let CTCText = document.getElementById("CTCText");
    if (CTCText.value.trim() === "") {
        CTCText.classList.add("is-invalid");
        alert("Is Overall BOM available? TEXT FIELD is required");
        CTCText.focus();
        return false;
    } else {
        CTCText.classList.remove("is-invalid");
    }

    // Is the Pneumatic circuit available?	
    if (!document.getElementById("PneumaticNo").checked && !document.getElementById("PneumaticYes").checked) {
        alert("Is the Pneumatic circuit available?	 CHECK BOX is required");
        document.getElementById("PneumaticNo").focus();
        return false;
    }

    let PneumaticText = document.getElementById("PneumaticText");
    if (PneumaticText.value.trim() === "") {
        PneumaticText.classList.add("is-invalid");
        alert("Is the Pneumatic circuit available?	 TEXT FIELD is required");
        PneumaticText.focus();
        return false;
    } else {
        PneumaticText.classList.remove("is-invalid");
    }

    // 	Is the Hydraulic circuit available?
    if (!document.getElementById("HydraulicYes").checked && !document.getElementById("HydraulicNo").checked) {
        alert("Is the Hydraulic circuit available? CHECK BOX is required");
        document.getElementById("HydraulicYes").focus();
        return false;
    }

    let HydraulicText = document.getElementById("HydraulicText");
    if (HydraulicText.value.trim() === "") {
        HydraulicText.classList.add("is-invalid");
        alert("	Is the Hydraulic circuit available? TEXT FIELD is required");
        HydraulicText.focus();
        return false;
    } else {
        HydraulicText.classList.remove("is-invalid");
    }

    // Is the Make list available?
    if (!document.getElementById("MakeListNo").checked && !document.getElementById("MakeListYes").checked) {
        alert("Is the Make list available? CHECK BOX is required");
        document.getElementById("MakeListNo").focus();
        return false;
    }

    let MakeListText = document.getElementById("MakeListText");
    if (MakeListText.value.trim() === "") {
        MakeListText.classList.add("is-invalid");
        alert("Is the Make list available? TEXT FIELD is required");
        MakeListText.focus();
        return false;
    } else {
        MakeListText.classList.remove("is-invalid");
    }

    // Is the Stationwise funtional explation
    if (!document.getElementById("StationwiseYes").checked && !document.getElementById("StationwiseNo").checked) {
        alert("Is the Stationwise funtional explation CHECK BOX is required");
        document.getElementById("StationwiseYes").focus();
        return false;
    }

    let StationwiseText = document.getElementById("StationwiseText");
    if (StationwiseText.value.trim() === "") {
        StationwiseText.classList.add("is-invalid");
        alert("Is the Stationwise funtional explation TEXT FIELD is required");
        StationwiseText.focus();
        return false;
    } else {
        StationwiseText.classList.remove("is-invalid");
    }

    // 	Is the subassembly drawing for replacement of wear parts are availabe ?
    if (!document.getElementById("WearPartsNo").checked && !document.getElementById("WearPartsYes").checked) {
        alert("Is the subassembly drawing for replacement of wear parts are availabe ? CHECK BOX is required");
        document.getElementById("WearPartsNo").focus();
        return false;
    }

    let WearPartsText = document.getElementById("WearPartsText");
    if (WearPartsText.value.trim() === "") {
        WearPartsText.classList.add("is-invalid");
        alert("	Is the subassembly drawing for replacement of wear parts are availabe ? TEXT FIELD is required");
        WearPartsText.focus();
        return false;
    } else {
        WearPartsText.classList.remove("is-invalid");
    }

    // Is the controls Single line diagram available?
    if (!document.getElementById("SingleLineYes").checked && !document.getElementById("SingleLineNo").checked) {
        alert("Is the controls Single line diagram available? CHECK BOX is required");
        document.getElementById("SingleLineYes").focus();
        return false;
    }

    let SingleLineText = document.getElementById("SingleLineText");
    if (SingleLineText.value.trim() === "") {
        SingleLineText.classList.add("is-invalid");
        alert("Is the controls Single line diagram available? TEXT FIELD is required");
        SingleLineText.focus();
        return false;
    } else {
        SingleLineText.classList.remove("is-invalid");
    }

    // Is the Programming flow chart available?	
    if (!document.getElementById("FlowChartNo").checked && !document.getElementById("FlowChartYes").checked) {
        alert("Is the Programming flow chart available?	 CHECK BOX is required");
        document.getElementById("FlowChartNo").focus();
        return false;
    }

    let FlowChartText = document.getElementById("FlowChartText");
    if (FlowChartText.value.trim() === "") {
        FlowChartText.classList.add("is-invalid");
        alert("Is the Programming flow chart available?	 TEXT FIELD is required");
        FlowChartText.focus();
        return false;
    } else {
        FlowChartText.classList.remove("is-invalid");
    }

    // 	Is the System architecture available?
    if (!document.getElementById("SysArchNo").checked && !document.getElementById("SysArchYes").checked) {
        alert("Is the System architecture available? CHECK BOX is required");
        document.getElementById("SysArchNo").focus();
        return false;
    }

    let SysArchText = document.getElementById("SysArchText");
    if (SysArchText.value.trim() === "") {
        SysArchText.classList.add("is-invalid");
        alert("	Is the System architecture available? TEXT FIELD is required");
        SysArchText.focus();
        return false;
    } else {
        SysArchText.classList.remove("is-invalid");
    }

    // Is the Control panel General Assembly drawing?
    if (!document.getElementById("ControlPanelNo").checked && !document.getElementById("ControlPanelYes").checked) {
        alert("Is the Control panel General Assembly drawing? CHECK BOX is required");
        document.getElementById("ControlPanelNo").focus();
        return false;
    }

    let ControlPanelText = document.getElementById("ControlPanelText");
    if (ControlPanelText.value.trim() === "") {
        ControlPanelText.classList.add("is-invalid");
        alert("Is the Control panel General Assembly drawing? TEXT FIELD is required");
        ControlPanelText.focus();
        return false;
    } else {
        ControlPanelText.classList.remove("is-invalid");
    }

    // Is the spare list available?
    if (!document.getElementById("SpareListNo").checked && !document.getElementById("SpareListYes").checked) {
        alert("Is the spare list available? CHECK BOX is required");
        document.getElementById("SpareListNo").focus();
        return false;
    }

    let SpareListText = document.getElementById("SpareListText");
    if (SpareListText.value.trim() === "") {
        SpareListText.classList.add("is-invalid");
        alert("Is the spare list available? TEXT FIELD is required");
        SpareListText.focus();
        return false;
    } else {
        SpareListText.classList.remove("is-invalid");
    }

    // 	Is the critical spare list available?
    if (!document.getElementById("CriticalSpareNo").checked && !document.getElementById("CriticalSpareYes").checked) {
        alert("Is the critical spare list available? CHECK BOX is required");
        document.getElementById("CriticalSpareNo").focus();
        return false;
    }

    let CriticalSpareText = document.getElementById("CriticalSpareText");
    if (CriticalSpareText.value.trim() === "") {
        CriticalSpareText.classList.add("is-invalid");
        alert("	Is the critical spare list available? TEXT FIELD is required");
        CriticalSpareText.focus();
        return false;
    } else {
        CriticalSpareText.classList.remove("is-invalid");
    }

    // Is the all the above points in compiled is the standard DAP document format?
    if (!document.getElementById("DAPNo").checked && !document.getElementById("DAPYes").checked) {
        alert("Is the all the above points in compiled is the standard DAP document format? CHECK BOX is required");
        document.getElementById("DAPNo").focus();
        return false;
    }

    let DAPText = document.getElementById("DAPText");
    if (DAPText.value.trim() === "") {
        DAPText.classList.add("is-invalid");
        alert("Is the all the above points in compiled is the standard DAP document format? TEXT FIELD is required");
        DAPText.focus();
        return false;
    } else {
        DAPText.classList.remove("is-invalid");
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
    if (!validateManuallForm()) {
        return;
    }

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('MANUALL', {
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
    titleCell.value = "Manuall - CHECKLIST";
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };

    worksheet.mergeCells('C5:F5');

    let AuthorCell = worksheet.getCell("D5");
    AuthorCell.value = "Author:";
    AuthorCell.font = { size: 13, bold: true };
    AuthorCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Insert Document Details in Column G
    worksheet.getCell("G2").value = "Document no : DC / R / 125";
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
        ["General", "Drawing Checking", "Is the General Assembly drawing availabel?",
            getCheck("DrawingNo"), getCheck("DrawingYes"), getValue("DrawingText"), getValue("DrawingRemarks")
        ],
        ["", "", "Is the Sequence of operation availabel?",
            getCheck("OperationNo"), getCheck("OperationYes"), getValue("OperationText"), getValue("OperationRemarks")
        ],
        ["", "", "Is Overall BOM available?",
            getCheck("CTCYes"), getCheck("CTCNo"), getValue("CTCText"), getValue("CTCRemarks")
        ],
        ["", "", "Is the Pneumatic circuit available?",
            getCheck("PneumaticNo"), getCheck("PneumaticYes"), getValue("PneumaticText"), getValue("PneumaticRemarks")
        ],
        ["", "", "Is the Hydraulic circuit available?",
            getCheck("HydraulicYes"), getCheck("HydraulicNo"), getValue("HydraulicText"), getValue("HydraulicRemarks")
        ],
        ["", "", "Is the Make list available?",
            getCheck("MakeListNo"), getCheck("MakeListYes"), getValue("MakeListText"), getValue("MakeListRemarks")
        ],
        ["", "", "Is the Stationwise funtional explation",
            getCheck("StationwiseYes"), getCheck("StationwiseNo"), getValue("StationwiseText"), getValue("StationwiseRemarks")
        ],
        ["", "", "Is the subassembly drawing for replacement of wear parts are availabe?",
            getCheck("WearPartsNo"), getCheck("WearPartsYes"), getValue("WearPartsText"), getValue("WearPartsRemarks")
        ],
        ["", "", "Is the controls Single line diagram available?",
            getCheck("SingleLineYes"), getCheck("SingleLineNo"), getValue("SingleLineText"), getValue("SingleLineRemarks")
        ],
        ["", "", "Is the Programming flow chart available?",
            getCheck("FlowChartNo"), getCheck("FlowChartYes"), getValue("FlowChartText"), getValue("FlowChartRemarks")
        ],
        ["", "", "Is the System architecture availabe?",
            getCheck("SysArchNo"), getCheck("SysArchYes"), getValue("SysArchText"), getValue("SysArchRemarks")
        ],
        ["", "", "Is the Control panel General Assembly drawing?",
            getCheck("ControlPanelNo"), getCheck("ControlPanelYes"), getValue("ControlPanelText"), getValue("ControlPanelRemarks")
        ],
        ["", "", "Is the spare list available?",
            getCheck("SpareListNo"), getCheck("SpareListYes"), getValue("SpareListText"), getValue("SpareListRemarks")
        ],
        ["", "", "Is the critical spare list available?",
            getCheck("CriticalSpareNo"), getCheck("CriticalSpareYes"), getValue("CriticalSpareText"), getValue("CriticalSpareRemarks")
        ],
        ["", "", "Is the all the above points in compiled is the standard DAP document format?",
            getCheck("DAPNo"), getCheck("DAPYes"), getValue("DAPText"), getValue("DAPRemarks")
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
    let fileName = `Manuall_Checklist_${currentDate}.xlsx`;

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

    setupCheckboxToggle("DrawingNo", "DrawingYes");
    setupCheckboxToggle("OperationNo", "OperationYes");
    setupCheckboxToggle("CTCYes", "CTCNo");
    setupCheckboxToggle("PneumaticNo", "PneumaticYes");
    setupCheckboxToggle("HydraulicYes", "HydraulicNo");
    setupCheckboxToggle("MakeListNo", "MakeListYes");
    setupCheckboxToggle("StationwiseYes", "StationwiseNo");
    setupCheckboxToggle("WearPartsNo", "WearPartsYes");
    setupCheckboxToggle("SingleLineYes", "SingleLineNo");
    setupCheckboxToggle("FlowChartNo", "FlowChartYes");
    setupCheckboxToggle("SysArchNo", "SysArchYes");
    setupCheckboxToggle("ControlPanelNo", "ControlPanelYes");
    setupCheckboxToggle("SpareListNo", "SpareListYes");
    setupCheckboxToggle("CriticalSpareNo", "CriticalSpareYes");
    setupCheckboxToggle("DAPNo", "DAPYes");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validateManuallForm()) {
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
            { content: "MANUALL- CHECKLIST", styles: { halign: 'center', fontStyle: 'bold', fontSize: 14, valign: 'middle' } },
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
            { content: "General", rowSpan: 15 },
            { content: "Drawing Checking", rowSpan: 15 },
            "Is the General Assembly drawing availabel?",
            getCheck("DrawingNo"),
            getCheck("DrawingYes"),
            getValue("DrawingText"),
            getValue("DrawingRemarks")
        ],
        [
            "Is the Sequence of operation available?",
            getCheck("OperationNo"),
            getCheck("OperationYes"),
            getValue("OperationText"),
            getValue("OperationRemarks")
        ],
        [
            "Is Overall BOM available?",
            getCheck("CTCYes"),
            getCheck("CTCNo"),
            getValue("CTCText"),
            getValue("CTCRemarks")
        ],
        [
            "Is the Pneumatic circuit available?",
            getCheck("PneumaticNo"),
            getCheck("PneumaticYes"),
            getValue("PneumaticText"),
            getValue("PneumaticRemarks")
        ],
        [
            "Is the Hydraulic circuit available?",
            getCheck("HydraulicYes"),
            getCheck("HydraulicNo"),
            getValue("HydraulicText"),
            getValue("HydraulicRemarks")
        ],
        [
            "Is the Make list available?",
            getCheck("MakeListNo"),
            getCheck("MakeListYes"),
            getValue("MakeListText"),
            getValue("MakeListRemarks")
        ],
        [
            "Is the Stationwise funtional explation",
            getCheck("StationwiseYes"),
            getCheck("StationwiseNo"),
            getValue("StationwiseText"),
            getValue("StationwiseRemarks")
        ],
        [
            "Is the subassembly drawing for replacement of wear parts are availabe ?",
            getCheck("WearPartsNo"),
            getCheck("WearPartsYes"),
            getValue("WearPartsText"),
            getValue("WearPartsRemarks")
        ],
        [
            "Is the controls Single line diagram available?",
            getCheck("SingleLineYes"),
            getCheck("SingleLineNo"),
            getValue("SingleLineText"),
            getValue("SingleLineRemarks")
        ],
        [
            "Is the Programming flow chart available?",
            getCheck("FlowChartNo"),
            getCheck("FlowChartYes"),
            getValue("FlowChartText"),
            getValue("FlowChartRemarks")
        ],
        [
            "Is the System architecture available?",
            getCheck("SysArchNo"),
            getCheck("SysArchYes"),
            getValue("SysArchText"),
            getValue("SysArchRemarks")
        ],
        [
            "Is the Control panel General Assembly drawing?",
            getCheck("ControlPanelNo"),
            getCheck("ControlPanelYes"),
            getValue("ControlPanelText"),
            getValue("ControlPanelRemarks")
        ],
        [
            "Is the spare list available?",
            getCheck("SpareListNo"),
            getCheck("SpareListYes"),
            getValue("SpareListText"),
            getValue("SpareListRemarks")
        ],
        [
            "Is the critical spare list available?",
            getCheck("CriticalSpareNo"),
            getCheck("CriticalSpareYes"),
            getValue("CriticalSpareText"),
            getValue("CriticalSpareRemarks")
        ],
        [
            "Is the all the above points in compiled is the standard DAP document format?",
            getCheck("DAPNo"),
            getCheck("DAPYes"),
            getValue("DAPText"),
            getValue("DAPRemarks")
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
    let fileName = `Manuall_Checklist_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}