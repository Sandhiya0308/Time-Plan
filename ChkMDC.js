function validateMDCForm() {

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

    // Row 1: "Are CAD models (e.g., SolidWorks, AutoCAD) available, and is the process flow captured?"
    if (!document.getElementById("CADModelsNo").checked && !document.getElementById("CADModelsYes").checked) {
        alert("Please select the CHECK BOX for 'Are CAD models (e.g., SolidWorks, AutoCAD) available, and is the process flow captured?'.");
        document.getElementById("CADModelsNo").focus();
        return false;
    }

    let CADModelsText = document.getElementById("CADModelsText");
    if (CADModelsText.value.trim() === "") {
        CADModelsText.classList.add("is-invalid");
        alert("Are CAD models (e.g., SolidWorks, AutoCAD) available, and is the process flow captured? TEXT FIELD is required");
        CADModelsText.focus();
        return false;
    } else {
        CADModelsText.classList.remove("is-invalid");
    }

    // Row 2: "Is the Bill of Materials (BOM) available?"
    if (!document.getElementById("BOMNo").checked && !document.getElementById("BOMYes").checked) {
        alert("Please select the CHECK BOX for 'Is the Bill of Materials (BOM) available?'.");
        document.getElementById("BOMNo").focus();
        return false;
    }

    let BOMText = document.getElementById("BOMText");
    if (BOMText.value.trim() === "") {
        BOMText.classList.add("is-invalid");
        alert("Is the Bill of Materials (BOM) available? TEXT FIELD is required");
        BOMText.focus();
        return false;
    } else {
        BOMText.classList.remove("is-invalid");
    }

    // Row 3: "Are mounting locations and accessibility requirements considered?"
    if (!document.getElementById("RequirementsYes").checked && !document.getElementById("RequirementsNo").checked) {
        alert("Please select the CHECK BOX for 'Are mounting locations and accessibility requirements considered?'.");
        document.getElementById("RequirementsYes").focus();
        return false;
    }

    let RequirementsText = document.getElementById("RequirementsText");
    if (RequirementsText.value.trim() === "") {
        RequirementsText.classList.add("is-invalid");
        alert("Are mounting locations and accessibility requirements considered? TEXT FIELD is required");
        RequirementsText.focus();
        return false;
    } else {
        RequirementsText.classList.remove("is-invalid");
    }

    // Row 4: "Are connector locations and cable routing pathways defined?"
    if (!document.getElementById("PathwaysNo").checked && !document.getElementById("PathwaysYes").checked) {
        alert("Please select the CHECK BOX for 'Are connector locations and cable routing pathways defined?'.");
        document.getElementById("PathwaysNo").focus();
        return false;
    }

    let PathwaysText = document.getElementById("PathwaysText");
    if (PathwaysText.value.trim() === "") {
        PathwaysText.classList.add("is-invalid");
        alert("Are connector locations and cable routing pathways defined? TEXT FIELD is required");
        PathwaysText.focus();
        return false;
    } else {
        PathwaysText.classList.remove("is-invalid");
    }

    // Row 5: "Is clearance for wiring and electrical components considered?	"
    if (!document.getElementById("ElecComponentsNo").checked && !document.getElementById("ElecComponentsYes").checked) {
        alert("Please select the CHECK BOX for 'Is clearance for wiring and electrical components considered?	'.");
        document.getElementById("ElecComponentsNo").focus();
        return false;
    }

    let ElecComponentsText = document.getElementById("ElecComponentsText");
    if (ElecComponentsText.value.trim() === "") {
        ElecComponentsText.classList.add("is-invalid");
        alert("Is clearance for wiring and electrical components considered?	 TEXT FIELD is required");
        ElecComponentsText.focus();
        return false;
    } else {
        ElecComponentsText.classList.remove("is-invalid");
    }

    // Row 6: "Is sensor placement and its specifications considered?"
    if (!document.getElementById("SensorNo").checked && !document.getElementById("SensorYes").checked) {
        alert("Please select the CHECK BOX for 'Is sensor placement and its specifications considered?'.");
        document.getElementById("SensorNo").focus();
        return false;
    }

    let SensorText = document.getElementById("SensorText");
    if (SensorText.value.trim() === "") {
        SensorText.classList.add("is-invalid");
        alert("Is sensor placement and its specifications considered? TEXT FIELD is required");
        SensorText.focus();
        return false;
    } else {
        SensorText.classList.remove("is-invalid");
    }

    // Row 7: "Are actuator details (type, power, etc.) considered?"
    if (!document.getElementById("ActuatorNo").checked && !document.getElementById("ActuatorYes").checked) {
        alert("Please select the CHECK BOX for 'Are actuator details (type, power, etc.) considered?'.");
        document.getElementById("ActuatorNo").focus();
        return false;
    }

    let ActuatorText = document.getElementById("ActuatorText");
    if (ActuatorText.value.trim() === "") {
        ActuatorText.classList.add("is-invalid");
        alert("Are actuator details (type, power, etc.) considered? TEXT FIELD is required");
        ActuatorText.focus();
        return false;
    } else {
        ActuatorText.classList.remove("is-invalid");
    }

    // Row 8: "Are control unit mounting specifications considered?"
    if (!document.getElementById("ControlUnitNo").checked && !document.getElementById("ControlUnitYes").checked) {
        alert("Please select the CHECK BOX for 'Are control unit mounting specifications considered?'.");
        document.getElementById("ControlUnitNo").focus();
        return false;
    }

    let ControlUnitText = document.getElementById("ControlUnitText");
    if (ControlUnitText.value.trim() === "") {
        ControlUnitText.classList.add("is-invalid");
        alert("Are control unit mounting specifications considered? TEXT FIELD is required");
        ControlUnitText.focus();
        return false;
    } else {
        ControlUnitText.classList.remove("is-invalid");
    }

    // Row 9: "Are ventilation or cooling solutions considered?	"
    if (!document.getElementById("VentilationNo").checked && !document.getElementById("VentilationYes").checked) {
        alert("Please select the CHECK BOX for 'Are ventilation or cooling solutions considered?	'.");
        document.getElementById("VentilationNo").focus();
        return false;
    }

    let VentilationText = document.getElementById("VentilationText");
    if (VentilationText.value.trim() === "") {
        VentilationText.classList.add("is-invalid");
        alert("Are ventilation or cooling solutions considered?	 TEXT FIELD is required");
        VentilationText.focus();
        return false;
    } else {
        VentilationText.classList.remove("is-invalid");
    }

    // Row 10: "Is the location of panels, switches, buttons, and displays, etc considered?"
    if (!document.getElementById("PanelsNo").checked && !document.getElementById("PanelsYes").checked) {
        alert("Please select the CHECK BOX for 'Is the location of panels, switches, buttons, and displays, etc considered?'.");
        document.getElementById("PanelsNo").focus();
        return false;
    }

    let PanelsText = document.getElementById("PanelsText");
    if (PanelsText.value.trim() === "") {
        PanelsText.classList.add("is-invalid");
        alert("Is the location of panels, switches, buttons, and displays, etc considered? TEXT FIELD is required");
        PanelsText.focus();
        return false;
    } else {
        PanelsText.classList.remove("is-invalid");
    }

    // Row 11: "Is the accessibility of electrical components for maintenance considered?"
    if (!document.getElementById("AccessibilityNo").checked && !document.getElementById("AccessibilityYes").checked) {
        alert("Please select the CHECK BOX for 'Is the accessibility of electrical components for maintenance considered?'.");
        document.getElementById("AccessibilityNo").focus();
        return false;
    }

    let AccessibilityText = document.getElementById("AccessibilityText");
    if (AccessibilityText.value.trim() === "") {
        AccessibilityText.classList.add("is-invalid");
        alert("Is the accessibility of electrical components for maintenance considered? TEXT FIELD is required");
        AccessibilityText.focus();
        return false;
    } else {
        AccessibilityText.classList.remove("is-invalid");
    }

    // Row 12: "Are cable entry/exit points considered?"
    if (!document.getElementById("EntryExitNo").checked && !document.getElementById("EntryExitYes").checked) {
        alert("Please select the CHECK BOX for 'Are cable entry/exit points considered?'.");
        document.getElementById("EntryExitNo").focus();
        return false;
    }

    let EntryExitText = document.getElementById("EntryExitText");
    if (EntryExitText.value.trim() === "") {
        EntryExitText.classList.add("is-invalid");
        alert("Are cable entry/exit points considered? TEXT FIELD is required");
        EntryExitText.focus();
        return false;
    } else {
        EntryExitText.classList.remove("is-invalid");
    }

    // Row 13: "Are clips, ties, conduits, and cable trays specified in the design?"
    if (!document.getElementById("DesignNo").checked && !document.getElementById("DesignYes").checked) {
        alert("Please select the CHECK BOX for 'Are clips, ties, conduits, and cable trays specified in the design?'.");
        document.getElementById("DesignNo").focus();
        return false;
    }

    let DesignText = document.getElementById("DesignText");
    if (DesignText.value.trim() === "") {
        DesignText.classList.add("is-invalid");
        alert("Are clips, ties, conduits, and cable trays specified in the design? TEXT FIELD is required");
        DesignText.focus();
        return false;
    } else {
        DesignText.classList.remove("is-invalid");
    }

    // Row 14: "Is the sequence of operation document available?"
    if (!document.getElementById("SequenceNo").checked && !document.getElementById("SequenceYes").checked) {
        alert("Please select the CHECK BOX for 'Is the sequence of operation document available?'.");
        document.getElementById("SequenceNo").focus();
        return false;
    }

    let SequenceText = document.getElementById("SequenceText");
    if (SequenceText.value.trim() === "") {
        SequenceText.classList.add("is-invalid");
        alert("Is the sequence of operation document available? TEXT FIELD is required");
        SequenceText.focus();
        return false;
    } else {
        SequenceText.classList.remove("is-invalid");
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
    if (!validateMDCForm()) {
        return;
    }

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('Mechanical Design Checklist', {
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
    titleCell.value = "MECHANICAL DESIGN - CHECKLIST";
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };

    worksheet.mergeCells('C5:F5');

    let AuthorCell = worksheet.getCell("D5");
    AuthorCell.value = "Author:";
    AuthorCell.font = { size: 13, bold: true };
    AuthorCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Insert Document Details in Column G
    worksheet.getCell("G2").value = "Document no : DC / R / 112";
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
        ["Mechanical Design", "Finalized Mechanical Design Files", "Are CAD models (e.g., SolidWorks, AutoCAD) available, and is the process flow captured?",
            getCheck("CADModelsNo"), getCheck("CADModelsYes"), getValue("CADModelsText"), getValue("CADModelsRemarks")
        ],
        ["", "", "Is the Bill of Materials (BOM) available?",
            getCheck("BOMNo"), getCheck("BOMYes"), getValue("BOMText"), getValue("BOMRemarks")
        ],
        ["", "Electrical Design Requirements", "Are mounting locations and accessibility requirements considered?",
            getCheck("RequirementsYes"), getCheck("RequirementsNo"), getValue("RequirementsText"), getValue("RequirementsRemarks")
        ],
        ["", "", "Are connector locations and cable routing pathways defined?",
            getCheck("PathwaysNo"), getCheck("PathwaysYes"), getValue("PathwaysText"), getValue("PathwaysRemarks")
        ],
        ["", "", "Is clearance for wiring and electrical components considered?",
            getCheck("ElecComponentsNo"), getCheck("ElecComponentsYes"), getValue("ElecComponentsText"), getValue("ElecComponentsRemarks")
        ],
        ["", "", "Is sensor placement and its specifications considered?",
            getCheck("SensorNo"), getCheck("SensorYes"), getValue("SensorText"), getValue("SensorRemarks")
        ],
        ["", "", "Are actuator details (type, power, etc.) considered?",
            getCheck("ActuatorNo"), getCheck("ActuatorYes"), getValue("ActuatorText"), getValue("ActuatorRemarks")
        ],
        ["", "", "Are control unit mounting specifications considered?",
            getCheck("ControlUnitNo"), getCheck("ControlUnitYes"), getValue("ControlUnitText"), getValue("ControlUnitRemarks")
        ],
        ["", "", "Are ventilation or cooling solutions considered?",
            getCheck("VentilationNo"), getCheck("VentilationYes"), getValue("VentilationText"), getValue("VentilationRemarks")
        ],
        ["", "", "Is the location of panels, switches, buttons, and displays, etc considered?",
            getCheck("PanelsNo"), getCheck("PanelsYes"), getValue("PanelsText"), getValue("PanelsRemarks")
        ],
        ["", "", "Is the accessibility of electrical components for maintenance considered?",
            getCheck("AccessibilityNo"), getCheck("AccessibilityYes"), getValue("AccessibilityText"), getValue("AccessibilityRemarks")
        ],
        ["", "", "Are cable entry/exit points considered?",
            getCheck("EntryExitNo"), getCheck("EntryExitYes"), getValue("EntryExitText"), getValue("EntryExitRemarks")
        ],
        ["", "", "Are clips, ties, conduits, and cable trays specified in the design?",
            getCheck("DesignNo"), getCheck("DesignYes"), getValue("DesignText"), getValue("DesignRemarks")
        ],
        ["", "", "Is the sequence of operation document available?",
            getCheck("SequenceNo"), getCheck("SequenceYes"), getValue("SequenceText"), getValue("SequenceRemarks")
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
    let fileName = `MECHANICAL_DESIGN_Checklist_${currentDate}.xlsx`;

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
    setupCheckboxToggle("CADModelsNo", "CADModelsYes");
    setupCheckboxToggle("BOMNo", "BOMYes");
    setupCheckboxToggle("RequirementsYes", "RequirementsNo");
    setupCheckboxToggle("PathwaysNo", "PathwaysYes");
    setupCheckboxToggle("ElecComponentsNo", "ElecComponentsYes");
    setupCheckboxToggle("SensorNo", "SensorYes");
    setupCheckboxToggle("ActuatorNo", "ActuatorYes");
    setupCheckboxToggle("ControlUnitNo", "ControlUnitYes");
    setupCheckboxToggle("VentilationNo", "VentilationYes");
    setupCheckboxToggle("PanelsNo", "PanelsYes");
    setupCheckboxToggle("AccessibilityNo", "AccessibilityYes");
    setupCheckboxToggle("EntryExitNo", "EntryExitYes");
    setupCheckboxToggle("DesignNo", "DesignYes");
    setupCheckboxToggle("SequenceNo", "SequenceYes");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validateMDCForm()) {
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
            { content: "MECHANICAL DESIGN - CHECKLIST", styles: { halign: 'center', fontStyle: 'bold', fontSize: 14, valign: 'middle' } },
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
            { content: "Mechanical Design", rowSpan: 2 },
            { content: "Finalized Mechanical Design Files", rowSpan: 2 },
            "Are CAD models (e.g., SolidWorks, AutoCAD) available, and is the process flow captured?",
            getCheck("CADModelsNo"),
            getCheck("CADModelsYes"),
            getValue("CADModelsText"),
            getValue("CADModelsRemarks")
        ],
        [
            "Is the Bill of Materials (BOM) available?",
            getCheck("BOMNo"),
            getCheck("BOMYes"),
            getValue("BOMText"),
            getValue("BOMRemarks")
        ],
        [
            { content: " ", rowSpan: 12 },
            { content: "Electrical Design Requirements", rowSpan: 12 },
            "Are mounting locations and accessibility requirements considered?",
            getCheck("RequirementsYes"),
            getCheck("RequirementsNo"),
            getValue("RequirementsText"),
            getValue("RequirementsRemarks")
        ],
        [
            "Are connector locations and cable routing pathways defined?	",
            getCheck("PathwaysNo"),
            getCheck("PathwaysYes"),
            getValue("PathwaysText"),
            getValue("PathwaysRemarks")
        ],
        [
            "Is clearance for wiring and electrical components considered?",
            getCheck("ElecComponentsNo"),
            getCheck("ElecComponentsYes"),
            getValue("ElecComponentsText"),
            getValue("ElecComponentsRemarks")
        ],
        [
            "Is sensor placement and its specifications considered?",
            getCheck("SensorNo"),
            getCheck("SensorYes"),
            getValue("SensorText"),
            getValue("SensorRemarks")
        ],
        [
            "Are actuator details (type, power, etc.) considered?",
            getCheck("ActuatorNo"),
            getCheck("ActuatorYes"),
            getValue("ActuatorText"),
            getValue("ActuatorRemarks")
        ],
        [
            "Are control unit mounting specifications considered?",
            getCheck("ControlUnitNo"),
            getCheck("ControlUnitYes"),
            getValue("ControlUnitText"),
            getValue("ControlUnitRemarks")
        ],
        [
            "Are ventilation or cooling solutions considered?",
            getCheck("VentilationNo"),
            getCheck("VentilationYes"),
            getValue("VentilationText"),
            getValue("VentilationRemarks")
        ],
        [
            "Is the location of panels, switches, buttons, and displays, etc considered?",
            getCheck("PanelsNo"),
            getCheck("PanelsYes"),
            getValue("PanelsText"),
            getValue("PanelsRemarks")
        ],
        [
            "Is the accessibility of electrical components for maintenance considered?",
            getCheck("AccessibilityNo"),
            getCheck("AccessibilityYes"),
            getValue("AccessibilityText"),
            getValue("AccessibilityRemarks")
        ],
        [
            "Are cable entry/exit points considered?",
            getCheck("EntryExitNo"),
            getCheck("EntryExitYes"),
            getValue("EntryExitText"),
            getValue("EntryExitRemarks")
        ],
        [
            "Are clips, ties, conduits, and cable trays specified in the design?",
            getCheck("DesignNo"),
            getCheck("DesignYes"),
            getValue("DesignText"),
            getValue("DesignRemarks")
        ],
        [
            "Is the sequence of operation document available?",
            getCheck("SequenceNo"),
            getCheck("SequenceYes"),
            getValue("SequenceText"),
            getValue("SequenceRemarks")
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
    let fileName = `MDC_Checklist_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}