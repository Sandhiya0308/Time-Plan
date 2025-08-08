function validateIndentForm() {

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
    // Group 1: Parts indentation
    if (!document.getElementById("PartsNo").checked && !document.getElementById("PartsYes").checked) {
        alert("Please select the CHECK BOX for 'Is all the parts are indented as per BOM generated from Solidworks sub assembly'");
        document.getElementById("PartsNo").focus();
        return false;
    }

    let PartsText = document.getElementById("PartsText");
    if (PartsText.value.trim() === "") {
        PartsText.classList.add("is-invalid");
        alert("Is all the parts are indented as per BOM generated from Solidworks sub assembly TEXT FIELD is required");
        PartsText.focus();
        return false;
    } else {
        PartsText.classList.remove("is-invalid");
    }

    // Group 2: Quantity
    if (!document.getElementById("QtyNo").checked && !document.getElementById("QtyYes").checked) {
        alert("Please select the CHECK BOX for 'Is quantity entered as per Solidworks generated BOM?'.");
        document.getElementById("QtyNo").focus();
        return false;
    }

    let QtyText = document.getElementById("QtyText");
    if (QtyText.value.trim() === "") {
        QtyText.classList.add("is-invalid");
        alert("Is quantity entered as per Solidworks generated BOM? TEXT FIELD is required");
        QtyText.focus();
        return false;
    } else {
        QtyText.classList.remove("is-invalid");
    }

    // Group 3: Project number mentioned
    if (!document.getElementById("PartNo").checked && !document.getElementById("PartNOYes").checked) {
        alert("Please select the CHECK BOX for 'Is project number mentioned'.");
        document.getElementById("PartNo").focus();
        return false;
    }

    let PartNOText = document.getElementById("PartNOText");
    if (PartNOText.value.trim() === "") {
        PartNOText.classList.add("is-invalid");
        alert("Is project number mentioned TEXT FIELD is required");
        PartNOText.focus();
        return false;
    } else {
        PartNOText.classList.remove("is-invalid");
    }

    // Group 4: Right material available
    if (!document.getElementById("AvailableNo").checked && !document.getElementById("AvailableYes").checked) {
        alert("Please select the CHECK BOX for 'Is the right material available?'.");
        document.getElementById("AvailableNo").focus();
        return false;
    }

    let AvailableText = document.getElementById("AvailableText");
    if (AvailableText.value.trim() === "") {
        AvailableText.classList.add("is-invalid");
        alert("Is the right material available? TEXT FIELD is required");
        AvailableText.focus();
        return false;
    } else {
        AvailableText.classList.remove("is-invalid");
    }

    // Group 5: Revised revision number mentioned?
    if (!document.getElementById("RevisionNo").checked && !document.getElementById("RevisionNoYes").checked) {
        alert("Please select the CHECK BOX for 'If revised revision number mentioned?'.");
        document.getElementById("RevisionNo").focus();
        return false;
    }

    let RevisionNoText = document.getElementById("RevisionNoText");
    if (RevisionNoText.value.trim() === "") {
        RevisionNoText.classList.add("is-invalid");
        alert("If revised revision number mentioned? TEXT FIELD is required");
        RevisionNoText.focus();
        return false;
    } else {
        RevisionNoText.classList.remove("is-invalid");
    }

    // Group 6: Is part weight available in kg?
    if (!document.getElementById("RevisionTableNo").checked && !document.getElementById("RevisionTableYes").checked) {
        alert("Please select the CHECK BOX for 'Presence of revision table'.");
        document.getElementById("RevisionTableNo").focus();
        return false;
    }

    let RevisionTableText = document.getElementById("RevisionTableText");
    if (RevisionTableText.value.trim() === "") {
        RevisionTableText.classList.add("is-invalid");
        alert("Presence of revision table TEXT FIELD is required");
        RevisionTableText.focus();
        return false;
    } else {
        RevisionTableText.classList.remove("is-invalid");
    }

    // Group 6: Is part weight available in kg?
    if (!document.getElementById("KGNo").checked && !document.getElementById("KGYes").checked) {
        alert("Please select the CHECK BOX for 'Is part weight available in kg?'.");
        document.getElementById("KGNo").focus();
        return false;
    }

    let KGText = document.getElementById("KGText");
    if (KGText.value.trim() === "") {
        KGText.classList.add("is-invalid");
        alert("Is part weight available in kg? TEXT FIELD is required");
        KGText.focus();
        return false;
    } else {
        KGText.classList.remove("is-invalid");
    }

    // Group 7: Project number correctness
    if (!document.getElementById("CorrectNo").checked && !document.getElementById("CorrectYes").checked) {
        alert("Please select the CHECK BOX for 'Is the project number correct?'.");
        document.getElementById("CorrectNo").focus();
        return false;
    }

    let CorrectText = document.getElementById("CorrectText");
    if (CorrectText.value.trim() === "") {
        CorrectText.classList.add("is-invalid");
        alert("Is the project number correct? TEXT FIELD is required");
        CorrectText.focus();
        return false;
    } else {
        CorrectText.classList.remove("is-invalid");
    }

    // Group 8: Subassembly number and name
    if (!document.getElementById("subassemblyNo").checked && !document.getElementById("subassemblyNoYes").checked) {
        alert("Please select the CHECK BOX for 'Is the subassembly number and name correct?'.");
        document.getElementById("subassemblyNo").focus();
        return false;
    }

    let subassemblyNoText = document.getElementById("subassemblyNoText");
    if (subassemblyNoText.value.trim() === "") {
        subassemblyNoText.classList.add("is-invalid");
        alert("Is the subassembly number and name correct? TEXT FIELD is required");
        subassemblyNoText.focus();
        return false;
    } else {
        subassemblyNoText.classList.remove("is-invalid");
    }

    // Group 9: Station / OP number
    if (!document.getElementById("StationNo").checked && !document.getElementById("StationYes").checked) {
        alert("Please select the CHECK BOX for 'Is the Station / OP number correct?'.");
        document.getElementById("StationNo").focus();
        return false;
    }

    let StationText = document.getElementById("StationText");
    if (StationText.value.trim() === "") {
        StationText.classList.add("is-invalid");
        alert("Is the Station / OP number correct? TEXT FIELD is required");
        StationText.focus();
        return false;
    } else {
        StationText.classList.remove("is-invalid");
    }

    // Group 10: Process engineer cross-check
    if (!document.getElementById("EngineerNo").checked && !document.getElementById("EngineerYes").checked) {
        alert("Please select the CHECK BOX for 'Indent cross checked by Process engineer?'.");
        document.getElementById("EngineerNo").focus();
        return false;
    }

    let EngineerText = document.getElementById("EngineerText");
    if (EngineerText.value.trim() === "") {
        EngineerText.classList.add("is-invalid");
        alert("Indent cross checked by Process engineer? TEXT FIELD is required");
        EngineerText.focus();
        return false;
    } else {
        EngineerText.classList.remove("is-invalid");
    }

    // Group 11: Right Part number
    if (!document.getElementById("RightPartNo").checked && !document.getElementById("RightPartYes").checked) {
        alert("Please select the CHECK BOX for 'Right Part number mentioned'.");
        document.getElementById("RightPartNo").focus();
        return false;
    }

    let RightPartText = document.getElementById("RightPartText");
    if (RightPartText.value.trim() === "") {
        RightPartText.classList.add("is-invalid");
        alert("Right Part number mentioned TEXT FIELD is required");
        RightPartText.focus();
        return false;
    } else {
        RightPartText.classList.remove("is-invalid");
    }

    // Group 12: Right Description
    if (!document.getElementById("DescriptionNo").checked && !document.getElementById("DescriptionYes").checked) {
        alert("Please select the CHECK BOX for 'Right Description mentioned'.");
        document.getElementById("DescriptionNo").focus();
        return false;
    }

    let DescriptionText = document.getElementById("DescriptionText");
    if (DescriptionText.value.trim() === "") {
        DescriptionText.classList.add("is-invalid");
        alert("Right Description mentioned TEXT FIELD is required");
        DescriptionText.focus();
        return false;
    } else {
        DescriptionText.classList.remove("is-invalid");
    }

    // Group 13: Right specification
    if (!document.getElementById("SpecificationNo").checked && !document.getElementById("SpecificationYes").checked) {
        alert("Please select the CHECK BOX for 'Right specification mentioned?'.");
        document.getElementById("SpecificationNo").focus();
        return false;
    }

    let SpecificationText = document.getElementById("SpecificationText");
    if (SpecificationText.value.trim() === "") {
        SpecificationText.classList.add("is-invalid");
        alert("Right specification mentioned? TEXT FIELD is required");
        SpecificationText.focus();
        return false;
    } else {
        SpecificationText.classList.remove("is-invalid");
    }

    // Group 14: Total parts entered based on subassembly quantity
    if (!document.getElementById("TotalPartNo").checked && !document.getElementById("TotalPartYes").checked) {
        alert("Please select the CHECK BOX for 'Has the total parts been entered based on total quantity of subassembly required?'");
        document.getElementById("TotalPartNo").focus();
        return false;
    }

    let TotalPartText = document.getElementById("TotalPartText");
    if (TotalPartText.value.trim() === "") {
        TotalPartText.classList.add("is-invalid");
        alert("Has the total parts been entered based on total quantity of subassembly required? TEXT FIELD is required");
        TotalPartText.focus();
        return false;
    } else {
        TotalPartText.classList.remove("is-invalid");
    }

    // Group 15: Make of the product
    if (!document.getElementById("MakeOfProNo").checked && !document.getElementById("MakeOfProYes").checked) {
        alert("Please select the CHECK BOX for 'Make of the product is mentioned?'.");
        document.getElementById("MakeOfProNo").focus();
        return false;
    }

    let MakeOfProText = document.getElementById("MakeOfProText");
    if (MakeOfProText.value.trim() === "") {
        MakeOfProText.classList.add("is-invalid");
        alert("Make of Product TEXT FIELD is required");
        MakeOfProText.focus();
        return false;
    } else {
        MakeOfProText.classList.remove("is-invalid");
    }

    // Group 16: Alternative make suggestion
    if (!document.getElementById("AlternativeNo").checked && !document.getElementById("AlternativeYes").checked) {
        alert("Please select the CHECK BOX for 'Any alternative make can be suggested for parts?'.");
        document.getElementById("AlternativeNo").focus();
        return false;
    }

    let AlternativeText = document.getElementById("AlternativeText");
    if (AlternativeText.value.trim() === "") {
        AlternativeText.classList.add("is-invalid");
        alert("Any alternative make can be suggested for parts? TEXT FIELD is required");
        AlternativeText.focus();
        return false;
    } else {
        AlternativeText.classList.remove("is-invalid");
    }

    // Group 17: Special remarks
    if (!document.getElementById("SpecialNo").checked && !document.getElementById("SpecialYes").checked) {
        alert("Please select the CHECK BOX for 'Any special remarks needed and provided?'.");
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

    // Group 18: Indent date correctness
    if (!document.getElementById("IndentDateNo").checked && !document.getElementById("IndentDateYes").checked) {
        alert("Please select the CHECK BOX for 'Indent date is correct?'.");
        document.getElementById("IndentDateNo").focus();
        return false;
    }

    let IndentDateText = document.getElementById("IndentDateText");
    if (IndentDateText.value.trim() === "") {
        IndentDateText.classList.add("is-invalid");
        alert("Indent Date TEXT FIELD is required");
        IndentDateText.focus();
        return false;
    } else {
        IndentDateText.classList.remove("is-invalid");
    }

    // Group 19: Indent date correctness
    if (!document.getElementById("PlateDrawingNo").checked && !document.getElementById("PlateDrawingYes").checked) {
        alert("Have you ensured Machine/station name plate drawing is released in the respective indent?");
        document.getElementById("PlateDrawingNo").focus();
        return false;
    }

    let PlateDrawingText = document.getElementById("PlateDrawingText");
    if (PlateDrawingText.value.trim() === "") {
        PlateDrawingText.classList.add("is-invalid");
        alert("Indent Date TEXT FIELD is required");
        PlateDrawingText.focus();
        return false;
    } else {
        PlateDrawingText.classList.remove("is-invalid");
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
    if (!validateIndentForm()) {
        return;
    }

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('Indent Checklist', {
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
    titleCell.value = "INDENT - CHECKLIST";
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };

    worksheet.mergeCells('C5:F5');

    let AuthorCell = worksheet.getCell("D5");
    AuthorCell.value = "Author:";
    AuthorCell.font = { size: 13, bold: true };
    AuthorCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Insert Document Details in Column G
    worksheet.getCell("G2").value = "Document no : DC / R / 106";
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
        ["General", "Checking", "Is all the parts are indented as per BOM generated from Solidworks sub assembly",
            getCheck("PartsNo"), getCheck("PartsYes"), getValue("PartsText"), getValue("PartsRemarks")
        ],
        ["", "", "Is quantity entered as per Solidworks generated bom?",
            getCheck("QtyNo"), getCheck("QtyYes"), getValue("QtyText"), getValue("QtyRemarks")
        ],
        ["", "", "Is project number mentioned",
            getCheck("PartNo"), getCheck("PartNOYes"), getValue("PartNOText"), getValue("PartNORemarks")
        ],
        ["", "", "Is the right material available?",
            getCheck("AvailableNo"), getCheck("AvailableYes"), getValue("AvailableText"), getValue("AvailableRemarks")
        ],
        ["", "", "If revised revision number mentioned?",
            getCheck("RevisionNo"), getCheck("RevisionNoYes"), getValue("RevisionNoText"), getValue("RevisionNoRemarks")
        ],
        ["", "", "Presence of revision table",
            getCheck("RevisionTableNo"), getCheck("RevisionTableYes"), getValue("RevisionTableText"), getValue("RevisionTableRemarks")
        ],
        ["", "", "Is part weight available in kg?",
            getCheck("KGNo"), getCheck("KGYes"), getValue("KGText"), getValue("KGRemarks")
        ],
        ["", "", "Is the project number is correct?",
            getCheck("CorrectNo"), getCheck("CorrectYes"), getValue("CorrectText"), getValue("CorrectRemarks")
        ],
        ["", "", "Is the subassembly number and name is correct",
            getCheck("subassemblyNo"), getCheck("subassemblyNoYes"), getValue("subassemblyNoText"), getValue("subassemblyNoRemarks")
        ],
        ["", "", "Is the Station / OP number is correct?",
            getCheck("StationNo"), getCheck("StationYes"), getValue("StationText"), getValue("StationRemarks")
        ],
        ["", "", "Indent cross checked by Process engineer?",
            getCheck("EngineerNo"), getCheck("EngineerYes"), getValue("EngineerText"), getValue("EngineerRemarks")
        ],
        ["", "", "Right Part number mentioned",
            getCheck("RightPartNo"), getCheck("RightPartYes"), getValue("RightPartText"), getValue("RightPartRemarks")
        ],
        ["", "", "Right Description mentioned",
            getCheck("DescriptionNo"), getCheck("DescriptionYes"), getValue("DescriptionText"), getValue("DescriptionRemarks")
        ],
        ["", "", "Right specification mentioned",
            getCheck("SpecificationNo"), getCheck("SpecificationYes"), getValue("SpecificationText"), getValue("SpecificationRemarks")
        ],
        ["", "", "Has the total parts been entered based on total quantity of subassembly required?",
            getCheck("TotalPartNo"), getCheck("TotalPartYes"), getValue("TotalPartText"), getValue("TotalPartRemarks")
        ],
        ["", "", "Make of the producrt is mentioned?",
            getCheck("MakeOfProNo"), getCheck("MakeOfProYes"), getValue("MakeOfProText"), getValue("MakeOfProRemarks")
        ],
        ["", "", "Any alternative make can be suggested for parts?",
            getCheck("AlternativeNo"), getCheck("AlternativeYes"), getValue("AlternativeText"), getValue("AlternativeRemarks")
        ],
        ["", "", "Any special remarks needed and provided?",
            getCheck("SpecialNo"), getCheck("SpecialYes"), getValue("SpecialText"), getValue("SpecialRemarks")
        ],
        ["", "", "Indent date is correct?",
            getCheck("IndentDateNo"), getCheck("IndentDateYes"), getValue("IndentDateText"), getValue("IndentDateRemarks")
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
    let fileName = `INDENT_Checklist_${currentDate}.xlsx`;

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

    setupCheckboxToggle("PartsNo", "PartsYes");
    setupCheckboxToggle("QtyNo", "QtyYes");
    setupCheckboxToggle("PartNo", "PartNOYes");
    setupCheckboxToggle("AvailableNo", "AvailableYes");
    setupCheckboxToggle("RevisionNo", "RevisionNoYes");
    setupCheckboxToggle("RevisionTableNo", "RevisionTableYes");
    setupCheckboxToggle("KGNo", "KGYes");
    setupCheckboxToggle("CorrectNo", "CorrectYes");
    setupCheckboxToggle("subassemblyNo", "subassemblyNoYes");
    setupCheckboxToggle("StationNo", "StationYes");
    setupCheckboxToggle("EngineerNo", "EngineerYes");
    setupCheckboxToggle("RightPartNo", "RightPartYes");
    setupCheckboxToggle("DescriptionNo", "DescriptionYes");
    setupCheckboxToggle("SpecificationNo", "SpecificationYes");
    setupCheckboxToggle("TotalPartNo", "TotalPartYes");
    setupCheckboxToggle("MakeOfProNo", "MakeOfProYes");
    setupCheckboxToggle("AlternativeNo", "AlternativeYes");
    setupCheckboxToggle("SpecialNo", "SpecialYes");
    setupCheckboxToggle("IndentDateNo", "IndentDateYes");
    setupCheckboxToggle("PlateDrawingNo", "PlateDrawingYes");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validateIndentForm()) {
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
    let imgWidth = 100, imgHeight = 40;
    let xPos = 15; // Adjust for horizontal positioning
    let yPos = 15; // Adjust for vertical positioning

    const logoPath = localStorage.getItem('logoPath');

    // Create the image table (placing the logo inside a table)
    const imageData = [
        [
            { content: "                               ", styles: { halign: 'center' } }, // Placeholder for logo
            { content: "INDENT - CHECKLIST", styles: { halign: 'center', valign: 'middle', fontStyle: 'bold', fontSize: 14 } },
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
        styles: { cellPadding: 4, fontSize: 9 },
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
            // { content: "General", rowSpan: 20 },
            // { content: "Checking", rowSpan: 20 },
            "General",
            "Checking",
            "Is all the parts are indented as per BOM generated from Solidworks sub assembly",
            getCheck("PartsNo"),
            getCheck("PartsYes"),
            getValue("PartsText"),
            getValue("PartsRemarks")
        ],
        [
            "",
            "",
            "Is quantity entered as per Solidworks generated bom?",
            getCheck("QtyNo"),
            getCheck("QtyYes"),
            getValue("QtyText"),
            getValue("QtyRemarks")
        ],
        [
            "",
            "",
            "Is project number mentioned",
            getCheck("PartNo"),
            getCheck("PartNOYes"),
            getValue("PartNOText"),
            getValue("PartNORemarks")
        ],
        [
            "",
            "",
            "Is the right material available?",
            getCheck("AvailableNo"),
            getCheck("AvailableYes"),
            getValue("AvailableText"),
            getValue("AvailableRemarks")
        ],
        [
            "",
            "",
            "If revised revision number mentioned?",
            getCheck("RevisionNo"),
            getCheck("RevisionNoYes"),
            getValue("RevisionNoText"),
            getValue("RevisionNoRemarks")
        ],
        [
            "",
            "",
            "Presence of revision table",
            getCheck("RevisionTableNo"),
            getCheck("RevisionTableYes"),
            getValue("RevisionTableText"),
            getValue("RevisionTableRemarks")
        ],
        [
            "",
            "",
            "Is part weight available in kg?",
            getCheck("KGNo"),
            getCheck("KGYes"),
            getValue("KGText"),
            getValue("KGRemarks")
        ],
        [
            "",
            "",
            "Is the project number is correct?",
            getCheck("CorrectNo"),
            getCheck("CorrectYes"),
            getValue("CorrectText"),
            getValue("CorrectRemarks")
        ],
        [
            "",
            "",
            "Is the subassembly number and name is correct",
            getCheck("subassemblyNo"),
            getCheck("subassemblyNoYes"),
            getValue("subassemblyNoText"),
            getValue("subassemblyNoRemarks")
        ],
        [
            "",
            "",
            "Is the Station / OP number is correct?",
            getCheck("StationNo"),
            getCheck("StationYes"),
            getValue("StationText"),
            getValue("StationRemarks")
        ],
        [
            "",
            "",
            "Indent cross checked by Process engineer?",
            getCheck("EngineerNo"),
            getCheck("EngineerYes"),
            getValue("EngineerText"),
            getValue("EngineerRemarks")
        ],
        [
            "",
            "",
            "Right Part number mentioned",
            getCheck("RightPartNo"),
            getCheck("RightPartYes"),
            getValue("RightPartText"),
            getValue("RightPartRemarks")
        ],
        [
            "",
            "",
            "Right Description mentioned",
            getCheck("DescriptionNo"),
            getCheck("DescriptionYes"),
            getValue("DescriptionText"),
            getValue("DescriptionRemarks")
        ],
        [
            "",
            "",
            "Right specification mentioned?",
            getCheck("SpecificationNo"),
            getCheck("SpecificationYes"),
            getValue("SpecificationText"),
            getValue("SpecificationRemarks")
        ],
        [
            "",
            "",
            "Has the total parts been entered based on total quantity of subassembly required?",
            getCheck("TotalPartNo"),
            getCheck("TotalPartYes"),
            getValue("TotalPartText"),
            getValue("TotalPartRemarks")
        ],
        [
            "",
            "",
            "Make of the producrt is mentioned?",
            getCheck("MakeOfProNo"),
            getCheck("MakeOfProYes"),
            getValue("MakeOfProText"),
            getValue("MakeOfProRemarks")
        ],
        [
            "",
            "",
            "Any alternative make can be suggested for parts?",
            getCheck("AlternativeNo"),
            getCheck("AlternativeYes"),
            getValue("AlternativeText"),
            getValue("AlternativeRemarks")
        ],
        [
            "",
            "",
            "Any special remarks needed and provided?",
            getCheck("SpecialNo"),
            getCheck("SpecialYes"),
            getValue("SpecialText"),
            getValue("SpecialRemarks")
        ],
        [
            "",
            "",
            "Indent date is correct?",
            getCheck("IndentDateNo"),
            getCheck("IndentDateYes"),
            getValue("IndentDateText"),
            getValue("IndentDateRemarks")
        ],
        [
            "General",
            "Checking",
            "Have you ensured Machine/station name plate drawing is released in the respective indent?",
            getCheck("PlateDrawingNo"),
            getCheck("PlateDrawingYes"),
            getValue("PlateDrawingText"),
            getValue("PlateDrawingRemarks")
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
    let fileName = `INDENT_Checklist_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}