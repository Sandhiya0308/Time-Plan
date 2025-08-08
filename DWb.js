function validateDWBForm() {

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

    // 	Is calculation for all actuators are done
    if (!document.getElementById("ActuatorsNo").checked && !document.getElementById("ActuatorsYes").checked) {
        alert("Is calculation for all actuators are done CHECK BOX is required");
        document.getElementById("ActuatorsNo").focus();
        return false;
    }

    let ActuatorsText = document.getElementById("ActuatorsText");
    if (ActuatorsText.value.trim() === "") {
        ActuatorsText.classList.add("is-invalid");
        alert("	Is calculation for all actuators are done TEXT FIELD is required");
        ActuatorsText.focus();
        return false;
    } else {
        ActuatorsText.classList.remove("is-invalid");
    }

    // Is calculation for all motors are done
    if (!document.getElementById("MotorsNo").checked && !document.getElementById("MotorsYes").checked) {
        alert("Is calculation for all motors are done CHECK BOX is required");
        document.getElementById("MotorsNo").focus();
        return false;
    }

    let MotorsText = document.getElementById("MotorsText");
    if (MotorsText.value.trim() === "") {
        MotorsText.classList.add("is-invalid");
        alert("Is calculation for all motors are done TEXT FIELD is required");
        MotorsText.focus();
        return false;
    } else {
        MotorsText.classList.remove("is-invalid");
    }

    // Is calculation for all gearbox are done	
    if (!document.getElementById("GearboxNo").checked && !document.getElementById("GearboxYes").checked) {
        alert("Is calculation for all gearbox are done	 CHECK BOX is required");
        document.getElementById("GearboxNo").focus();
        return false;
    }

    let GearboxText = document.getElementById("GearboxText");
    if (GearboxText.value.trim() === "") {
        GearboxText.classList.add("is-invalid");
        alert("Is calculation for all gearbox are done	 TEXT FIELD is required");
        GearboxText.focus();
        return false;
    } else {
        GearboxText.classList.remove("is-invalid");
    }

    // 	Is calculation for all ballscrew are done
    if (!document.getElementById("BallScrewYes").checked && !document.getElementById("BallScrewNo").checked) {
        alert("Is calculation for all ballscrew are done CHECK BOX is required");
        document.getElementById("BallScrewYes").focus();
        return false;
    }

    let BallScrewText = document.getElementById("BallScrewText");
    if (BallScrewText.value.trim() === "") {
        BallScrewText.classList.add("is-invalid");
        alert("	Is calculation for all ballscrew are done TEXT FIELD is required");
        BallScrewText.focus();
        return false;
    } else {
        BallScrewText.classList.remove("is-invalid");
    }

    // Is calculation for all coulpling are done
    if (!document.getElementById("CoulplingNo").checked && !document.getElementById("CoulplingYes").checked) {
        alert("Is calculation for all coulpling are done CHECK BOX is required");
        document.getElementById("CoulplingNo").focus();
        return false;
    }

    let CoulplingText = document.getElementById("CoulplingText");
    if (CoulplingText.value.trim() === "") {
        CoulplingText.classList.add("is-invalid");
        alert("Is calculation for all coulpling are done TEXT FIELD is required");
        CoulplingText.focus();
        return false;
    } else {
        CoulplingText.classList.remove("is-invalid");
    }

    // Is calculation for all LMRail are done	
    if (!document.getElementById("LMRailYes").checked && !document.getElementById("LMRailNo").checked) {
        alert("Is calculation for all LMRail are done	 CHECK BOX is required");
        document.getElementById("LMRailYes").focus();
        return false;
    }

    let LMRailText = document.getElementById("LMRailText");
    if (LMRailText.value.trim() === "") {
        LMRailText.classList.add("is-invalid");
        alert("Is calculation for all LMRail are done	 TEXT FIELD is required");
        LMRailText.focus();
        return false;
    } else {
        LMRailText.classList.remove("is-invalid");
    }

    // 	Is calculation for all LM Shaft are done
    if (!document.getElementById("LMShaftNo").checked && !document.getElementById("LMShaftYes").checked) {
        alert("Is calculation for all LM Shaft are done CHECK BOX is required");
        document.getElementById("LMShaftNo").focus();
        return false;
    }

    let LMShaftText = document.getElementById("LMShaftText");
    if (LMShaftText.value.trim() === "") {
        LMShaftText.classList.add("is-invalid");
        alert("	Is calculation for all LM Shaft are done TEXT FIELD is required");
        LMShaftText.focus();
        return false;
    } else {
        LMShaftText.classList.remove("is-invalid");
    }

    // Is calculation for all bearings are done
    if (!document.getElementById("BearingsYes").checked && !document.getElementById("BearingsNo").checked) {
        alert("Is calculation for all bearings are done CHECK BOX is required");
        document.getElementById("BearingsYes").focus();
        return false;
    }

    let BearingsText = document.getElementById("BearingsText");
    if (BearingsText.value.trim() === "") {
        BearingsText.classList.add("is-invalid");
        alert("Is calculation for all bearings are done TEXT FIELD is required");
        BearingsText.focus();
        return false;
    } else {
        BearingsText.classList.remove("is-invalid");
    }

    // Is calculation for all levelling foot are done	
    if (!document.getElementById("LevellingNo").checked && !document.getElementById("LevellingYes").checked) {
        alert("Is calculation for all levelling foot are done	 CHECK BOX is required");
        document.getElementById("LevellingNo").focus();
        return false;
    }

    let LevellingText = document.getElementById("LevellingText");
    if (LevellingText.value.trim() === "") {
        LevellingText.classList.add("is-invalid");
        alert("Is calculation for all levelling foot are done	 TEXT FIELD is required");
        LevellingText.focus();
        return false;
    } else {
        LevellingText.classList.remove("is-invalid");
    }

    //Is calculation for all load cell are done
    if (!document.getElementById("LoadCellYes").checked && !document.getElementById("LoadCellNo").checked) {
        alert("Is calculation for all load cell are done CHECK BOX is required");
        document.getElementById("LoadCellYes").focus();
        return false;
    }

    let LoadCellText = document.getElementById("LoadCellText");
    if (LoadCellText.value.trim() === "") {
        LoadCellText.classList.add("is-invalid");
        alert("Is calculation for all load cell are done TEXT FIELD is required");
        LoadCellText.focus();
        return false;
    } else {
        LoadCellText.classList.remove("is-invalid");
    }

    // Is calculation for all LVDT are done
    if (!document.getElementById("LVDTNo").checked && !document.getElementById("LVDTYes").checked) {
        alert("Is calculation for all LVDT are done CHECK BOX is required");
        document.getElementById("LVDTNo").focus();
        return false;
    }

    let LVDTText = document.getElementById("LVDTText");
    if (LVDTText.value.trim() === "") {
        LVDTText.classList.add("is-invalid");
        alert("Is calculation for all LVDT are done TEXT FIELD is required");
        LVDTText.focus();
        return false;
    } else {
        LVDTText.classList.remove("is-invalid");
    }

    // Is calculation for all profile and accessories are done	
    if (!document.getElementById("ProfileYes").checked && !document.getElementById("ProfileNo").checked) {
        alert("Is calculation for all profile and accessories are done	 CHECK BOX is required");
        document.getElementById("ProfileYes").focus();
        return false;
    }

    let ProfileText = document.getElementById("ProfileText");
    if (ProfileText.value.trim() === "") {
        ProfileText.classList.add("is-invalid");
        alert("Is calculation for all profile and accessories are done	 TEXT FIELD is required");
        ProfileText.focus();
        return false;
    } else {
        ProfileText.classList.remove("is-invalid");
    }

    // 	Is calculation for all Robot are done
    if (!document.getElementById("RobotNo").checked && !document.getElementById("RobotYes").checked) {
        alert("Is calculation for all Robot are done CHECK BOX is required");
        document.getElementById("RobotNo").focus();
        return false;
    }

    let RobotText = document.getElementById("RobotText");
    if (RobotText.value.trim() === "") {
        RobotText.classList.add("is-invalid");
        alert("	Is calculation for all Robot are done TEXT FIELD is required");
        RobotText.focus();
        return false;
    } else {
        RobotText.classList.remove("is-invalid");
    }

    // Is calculation for all servo slide are done
    if (!document.getElementById("ServoSlideYes").checked && !document.getElementById("ServoSlideNo").checked) {
        alert("Is calculation for all servo slide are done CHECK BOX is required");
        document.getElementById("ServoSlideYes").focus();
        return false;
    }

    let ServoSlideText = document.getElementById("ServoSlideText");
    if (ServoSlideText.value.trim() === "") {
        ServoSlideText.classList.add("is-invalid");
        alert("Is calculation for all servo slide are done TEXT FIELD is required");
        ServoSlideText.focus();
        return false;
    } else {
        ServoSlideText.classList.remove("is-invalid");
    }

    // Is calculation for all linear track are done	
    if (!document.getElementById("LineTrackNo").checked && !document.getElementById("LineTrackYes").checked) {
        alert("Is calculation for all linear track are done	 CHECK BOX is required");
        document.getElementById("LineTrackNo").focus();
        return false;
    }

    let LineTrackText = document.getElementById("LineTrackText");
    if (LineTrackText.value.trim() === "") {
        LineTrackText.classList.add("is-invalid");
        alert("Is calculation for all linear track are done	 TEXT FIELD is required");
        LineTrackText.focus();
        return false;
    } else {
        LineTrackText.classList.remove("is-invalid");
    }

    // Is calculation for all lifter are done	
    if (!document.getElementById("LifterYes").checked && !document.getElementById("LifterNo").checked) {
        alert("Is calculation for all lifter are done	 CHECK BOX is required");
        document.getElementById("LifterYes").focus();
        return false;
    }

    let LifterText = document.getElementById("LifterText");
    if (LifterText.value.trim() === "") {
        LifterText.classList.add("is-invalid");
        alert("Is calculation for all lifter are done	 TEXT FIELD is required");
        LifterText.focus();
        return false;
    } else {
        LifterText.classList.remove("is-invalid");
    }

    // Is DFMEA for process in design are done	
    if (!document.getElementById("DFMEANo").checked && !document.getElementById("DFMEAYes").checked) {
        alert("Is DFMEA for process in design are done	 CHECK BOX is required");
        document.getElementById("DFMEANo").focus();
        return false;
    }

    let DFMEAText = document.getElementById("DFMEAText");
    if (DFMEAText.value.trim() === "") {
        DFMEAText.classList.add("is-invalid");
        alert("Is DFMEA for process in design are done	 TEXT FIELD is required");
        DFMEAText.focus();
        return false;
    } else {
        DFMEAText.classList.remove("is-invalid");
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
    if (!validateDWBForm()) {
        return;
    }

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('Design Work Book', {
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
    titleCell.value = "DESIGN WORK BOOK - CHECKLIST";
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };

    worksheet.mergeCells('C5:F5');

    let AuthorCell = worksheet.getCell("D5");
    AuthorCell.value = "Author:";
    AuthorCell.font = { size: 13, bold: true };
    AuthorCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Insert Document Details in Column G
    worksheet.getCell("G2").value = "Document no : DC / R / 116";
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
        ["Calculation", "Drawing Checking", "Is calculation for all actuators are done",
            getCheck("ActuatorsNo"), getCheck("ActuatorsYes"), getValue("ActuatorsText"), getValue("ActuatorsRemarks")
        ],
        ["", "", "Is calculation for all motors are done",
            getCheck("MotorsNo"), getCheck("MotorsYes"), getValue("MotorsText"), getValue("MotorsRemarks")
        ],
        ["", "", "Is calculation for all gearbox are done",
            getCheck("GearboxNo"), getCheck("GearboxYes"), getValue("GearboxText"), getValue("GearboxRemarks")
        ],
        ["", "", "Is calculation for all ballscrew are done",
            getCheck("BallScrewYes"), getCheck("BallScrewNo"), getValue("BallScrewText"), getValue("BallScrewRemarks")
        ],
        ["", "", "Is calculation for all coulpling are done",
            getCheck("CoulplingNo"), getCheck("CoulplingYes"), getValue("CoulplingText"), getValue("CoulplingRemarks")
        ],
        ["", "", "Is calculation for all LMRail are done",
            getCheck("LMRailYes"), getCheck("LMRailNo"), getValue("LMRailText"), getValue("LMRailRemarks")
        ],
        ["", "", "Is calculation for all LM Shaft are done",
            getCheck("LMShaftNo"), getCheck("LMShaftYes"), getValue("LMShaftText"), getValue("LMShaftRemarks")
        ],
        ["", "", "Is calculation for all bearings are done",
            getCheck("BearingsYes"), getCheck("BearingsNo"), getValue("BearingsText"), getValue("BearingsRemarks")
        ],
        ["", "", "Is calculation for all levelling foot are done",
            getCheck("LevellingNo"), getCheck("LevellingYes"), getValue("LevellingText"), getValue("LevellingRemarks")
        ],
        ["", "", "Is calculation for all load cell are done",
            getCheck("LoadCellYes"), getCheck("LoadCellNo"), getValue("LoadCellText"), getValue("LoadCellRemarks")
        ],
        ["", "", "Is calculation for all LVDT are done",
            getCheck("LVDTNo"), getCheck("LVDTYes"), getValue("LVDTText"), getValue("LVDTRemarks")
        ],
        ["", "", "Is calculation for all profile and accessories are done",
            getCheck("ProfileYes"), getCheck("ProfileNo"), getValue("ProfileText"), getValue("ProfileRemarks")
        ],
        ["", "", "Is calculation for all Robot are done",
            getCheck("RobotNo"), getCheck("RobotYes"), getValue("RobotText"), getValue("RobotRemarks")
        ],
        ["", "", "Is calculation for all servo slide are done",
            getCheck("ServoSlideYes"), getCheck("ServoSlideNo"), getValue("ServoSlideText"), getValue("ServoSlideRemarks")
        ],
        ["", "", "Is calculation for all linear track are done",
            getCheck("LineTrackNo"), getCheck("LineTrackYes"), getValue("LineTrackText"), getValue("LineTrackRemarks")
        ],
        ["", "", "Is calculation for all lifter are done",
            getCheck("LifterYes"), getCheck("LifterNo"), getValue("LifterText"), getValue("LifterRemarks")
        ],
        ["", "", "Is DFMEA for process in design are done",
            getCheck("DFMEANo"), getCheck("DFMEAYes"), getValue("DFMEAText"), getValue("DFMEARemarks")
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
    let fileName = `DWB_Checklist_${currentDate}.xlsx`;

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

    setupCheckboxToggle("ActuatorsNo", "ActuatorsYes");
    setupCheckboxToggle("MotorsNo", "MotorsYes");
    setupCheckboxToggle("GearboxNo", "GearboxYes");
    setupCheckboxToggle("BallScrewYes", "BallScrewNo");
    setupCheckboxToggle("CoulplingNo", "CoulplingYes");
    setupCheckboxToggle("LMRailYes", "LMRailNo");
    setupCheckboxToggle("LMShaftNo", "LMShaftYes");
    setupCheckboxToggle("BearingsYes", "BearingsNo");
    setupCheckboxToggle("LevellingNo", "LevellingYes");
    setupCheckboxToggle("LoadCellYes", "LoadCellNo");
    setupCheckboxToggle("LVDTNo", "LVDTYes");
    setupCheckboxToggle("ProfileYes", "ProfileNo");
    setupCheckboxToggle("RobotNo", "RobotYes");
    setupCheckboxToggle("ServoSlideYes", "ServoSlideNo");
    setupCheckboxToggle("LineTrackNo", "LineTrackYes");
    setupCheckboxToggle("LifterYes", "LifterNo");
    setupCheckboxToggle("DFMEANo", "DFMEAYes");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validateDWBForm()) {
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
            { content: "DESIGN WORK BOOK - CHECKLIST", styles: { halign: 'center', fontStyle: 'bold', fontSize: 14, valign: 'middle' } },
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
            { content: "Calculation", rowSpan: 17 },
            { content: "Drawing Checking", rowSpan: 17 },
            "Is calculation for all actuators are done",
            getCheck("ActuatorsNo"),
            getCheck("ActuatorsYes"),
            getValue("ActuatorsText"),
            getValue("ActuatorsRemarks")
        ],
        [
            "Is calculation for all motors are done",
            getCheck("MotorsNo"),
            getCheck("MotorsYes"),
            getValue("MotorsText"),
            getValue("MotorsRemarks")
        ],
        [
            "Is calculation for all gearbox are done",
            getCheck("GearboxNo"),
            getCheck("GearboxYes"),
            getValue("GearboxText"),
            getValue("GearboxRemarks")
        ],
        [
            "Is calculation for all ballscrew are done",
            getCheck("BallScrewYes"),
            getCheck("BallScrewNo"),
            getValue("BallScrewText"),
            getValue("BallScrewRemarks")
        ],
        [
            "Is calculation for all coulpling are done",
            getCheck("CoulplingNo"),
            getCheck("CoulplingYes"),
            getValue("CoulplingText"),
            getValue("CoulplingRemarks")
        ],
        [
            "Is calculation for all LMRail are done",
            getCheck("LMRailYes"),
            getCheck("LMRailNo"),
            getValue("LMRailText"),
            getValue("LMRailRemarks")
        ],
        [
            "Is calculation for all LM Shaft are done",
            getCheck("LMShaftNo"),
            getCheck("LMShaftYes"),
            getValue("LMShaftText"),
            getValue("LMShaftRemarks")
        ],
        [
            "Is calculation for all bearings are done",
            getCheck("BearingsYes"),
            getCheck("BearingsNo"),
            getValue("BearingsText"),
            getValue("BearingsRemarks")
        ],
        [
            "Is calculation for all levelling foot are done",
            getCheck("LevellingNo"),
            getCheck("LevellingYes"),
            getValue("LevellingText"),
            getValue("LevellingRemarks")
        ],
        [
            "Is calculation for all load cell are done",
            getCheck("LoadCellYes"),
            getCheck("LoadCellNo"),
            getValue("LoadCellText"),
            getValue("LoadCellRemarks")
        ],
        [
            "Is calculation for all LVDT are done",
            getCheck("LVDTNo"),
            getCheck("LVDTYes"),
            getValue("LVDTText"),
            getValue("LVDTRemarks")
        ],
        [
            "Is calculation for all profile and accessories are done",
            getCheck("ProfileYes"),
            getCheck("ProfileNo"),
            getValue("ProfileText"),
            getValue("ProfileRemarks")
        ],
        [
            "Is calculation for all Robot are done",
            getCheck("RobotNo"),
            getCheck("RobotYes"),
            getValue("RobotText"),
            getValue("RobotRemarks")
        ],
        [
            "Is calculation for all servo slide are done",
            getCheck("ServoSlideYes"),
            getCheck("ServoSlideNo"),
            getValue("ServoSlideText"),
            getValue("ServoSlideRemarks")
        ],
        [
            "Is calculation for all linear track are done",
            getCheck("LineTrackNo"),
            getCheck("LineTrackYes"),
            getValue("LineTrackText"),
            getValue("LineTrackRemarks")
        ],
        [
            "Is calculation for all lifter are done",
            getCheck("LifterYes"),
            getCheck("LifterNo"),
            getValue("LifterText"),
            getValue("LifterRemarks")
        ],
        [
            "Is DFMEA for process in design are done",
            getCheck("DFMEANo"),
            getCheck("DFMEAYes"),
            getValue("DFMEAText"),
            getValue("DFMEARemarks")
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
    let fileName = `DWB_Checklist_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}