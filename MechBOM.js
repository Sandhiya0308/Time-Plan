function validateBOMForm() {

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

    // Is all the BOM generated from Solidworks sub assembly
    if (!document.getElementById("BOMNo").checked && !document.getElementById("BOMYes").checked) {
        alert("Is all the BOM generated from Solidworks sub assembly CHECK BOX is required");
        document.getElementById("BOMNo").focus();
        return false;
    }

    let BOMText = document.getElementById("BOMText");
    if (BOMText.value.trim() === "") {
        BOMText.classList.add("is-invalid");
        alert("Is all the BOM generated from Solidworks sub assembly TEXT FIELD is required");
        BOMText.focus();
        return false;
    } else {
        BOMText.classList.remove("is-invalid");
    }

    // Is quantity entered as per Solidworks generated bom?
    if (!document.getElementById("QuantityNo").checked && !document.getElementById("QuantityYes").checked) {
        alert("Is quantity entered as per Solidworks generated bom? CHECK BOX is required");
        document.getElementById("QuantityNo").focus();
        return false;
    }

    let QuantityText = document.getElementById("QuantityText");
    if (QuantityText.value.trim() === "") {
        QuantityText.classList.add("is-invalid");
        alert("Is quantity entered as per Solidworks generated bom? TEXT FIELD is required");
        QuantityText.focus();
        return false;
    } else {
        QuantityText.classList.remove("is-invalid");
    }

    // 	Is project number mentioned
    if (!document.getElementById("ProNumYes").checked && !document.getElementById("ProNumNo").checked) {
        alert("Is project number mentioned CHECK BOX is required");
        document.getElementById("ProNumYes").focus();
        return false;
    }

    let ProNumText = document.getElementById("ProNumText");
    if (ProNumText.value.trim() === "") {
        ProNumText.classList.add("is-invalid");
        alert("	Is project number mentioned TEXT FIELD is required");
        ProNumText.focus();
        return false;
    } else {
        ProNumText.classList.remove("is-invalid");
    }

    // Is the right material available?
    if (!document.getElementById("RightMatNo").checked && !document.getElementById("RightMatYes").checked) {
        alert("Is the right material available? CHECK BOX is required");
        document.getElementById("RightMatNo").focus();
        return false;
    }

    let RightMatText = document.getElementById("RightMatText");
    if (RightMatText.value.trim() === "") {
        RightMatText.classList.add("is-invalid");
        alert("Is the right material available? TEXT FIELD is required");
        RightMatText.focus();
        return false;
    } else {
        RightMatText.classList.remove("is-invalid");
    }

    // If revised revision number mentioned?	
    if (!document.getElementById("RevNumYes").checked && !document.getElementById("RevNumNo").checked) {
        alert("If revised revision number mentioned?	 CHECK BOX is required");
        document.getElementById("RevNumYes").focus();
        return false;
    }

    let RevNumText = document.getElementById("RevNumText");
    if (RevNumText.value.trim() === "") {
        RevNumText.classList.add("is-invalid");
        alert("If revised revision number mentioned?	 TEXT FIELD is required");
        RevNumText.focus();
        return false;
    } else {
        RevNumText.classList.remove("is-invalid");
    }

    // 	Presence of revision table
    if (!document.getElementById("RevTableNo").checked && !document.getElementById("RevTableYes").checked) {
        alert("Presence of revision table CHECK BOX is required");
        document.getElementById("RevTableNo").focus();
        return false;
    }

    let RevTableText = document.getElementById("RevTableText");
    if (RevTableText.value.trim() === "") {
        RevTableText.classList.add("is-invalid");
        alert("	Presence of revision table TEXT FIELD is required");
        RevTableText.focus();
        return false;
    } else {
        RevTableText.classList.remove("is-invalid");
    }

    // Is part weight available in kg?
    if (!document.getElementById("PartWeightYes").checked && !document.getElementById("PartWeightNo").checked) {
        alert("Is part weight available in kg? CHECK BOX is required");
        document.getElementById("PartWeightYes").focus();
        return false;
    }

    let PartWeightText = document.getElementById("PartWeightText");
    if (PartWeightText.value.trim() === "") {
        PartWeightText.classList.add("is-invalid");
        alert("Is part weight available in kg? TEXT FIELD is required");
        PartWeightText.focus();
        return false;
    } else {
        PartWeightText.classList.remove("is-invalid");
    }

    // Is the project number is correct?	
    if (!document.getElementById("ProNoNo").checked && !document.getElementById("ProNoYes").checked) {
        alert("Is the project number is correct?	 CHECK BOX is required");
        document.getElementById("ProNoNo").focus();
        return false;
    }

    let ProNoText = document.getElementById("ProNoText");
    if (ProNoText.value.trim() === "") {
        ProNoText.classList.add("is-invalid");
        alert("Is the project number is correct?	 TEXT FIELD is required");
        ProNoText.focus();
        return false;
    } else {
        ProNoText.classList.remove("is-invalid");
    }

    // 	Is the subassembly number and name is correct
    if (!document.getElementById("NumNameYes").checked && !document.getElementById("NumNameNo").checked) {
        alert("Is the subassembly number and name is correct CHECK BOX is required");
        document.getElementById("NumNameYes").focus();
        return false;
    }

    let NumNameText = document.getElementById("NumNameText");
    if (NumNameText.value.trim() === "") {
        NumNameText.classList.add("is-invalid");
        alert("	Is the subassembly number and name is correct TEXT FIELD is required");
        NumNameText.focus();
        return false;
    } else {
        NumNameText.classList.remove("is-invalid");
    }

    // Is the Station / OP number is correct?
    if (!document.getElementById("StationNo").checked && !document.getElementById("StationYes").checked) {
        alert("Is the Station / OP number is correct? CHECK BOX is required");
        document.getElementById("StationNo").focus();
        return false;
    }

    let StationText = document.getElementById("StationText");
    if (StationText.value.trim() === "") {
        StationText.classList.add("is-invalid");
        alert("Is the Station / OP number is correct? TEXT FIELD is required");
        StationText.focus();
        return false;
    } else {
        StationText.classList.remove("is-invalid");
    }

    // BOM cross checked by Process engineer?
    if (!document.getElementById("ProcessEnggNo").checked && !document.getElementById("ProcessEnggYes").checked) {
        alert("BOM cross checked by Process engineer? CHECK BOX is required");
        document.getElementById("ProcessEnggNo").focus();
        return false;
    }

    let ProcessEnggText = document.getElementById("ProcessEnggText");
    if (ProcessEnggText.value.trim() === "") {
        ProcessEnggText.classList.add("is-invalid");
        alert("BOM cross checked by Process engineer? TEXT FIELD is required");
        ProcessEnggText.focus();
        return false;
    } else {
        ProcessEnggText.classList.remove("is-invalid");
    }

    // 	Right Part number mentioned
    if (!document.getElementById("MentionedNo").checked && !document.getElementById("MentionedYes").checked) {
        alert("Right Part number mentioned CHECK BOX is required");
        document.getElementById("MentionedNo").focus();
        return false;
    }

    let MentionedText = document.getElementById("MentionedText");
    if (MentionedText.value.trim() === "") {
        MentionedText.classList.add("is-invalid");
        alert("	Right Part number mentioned TEXT FIELD is required");
        MentionedText.focus();
        return false;
    } else {
        MentionedText.classList.remove("is-invalid");
    }

    // Right Description mentioned
    if (!document.getElementById("DescriptionNo").checked && !document.getElementById("DescriptionYes").checked) {
        alert("Right Description mentioned CHECK BOX is required");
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

    // Right specification mentioned?	
    if (!document.getElementById("SpecificationNo").checked && !document.getElementById("SpecificationYes").checked) {
        alert("Right specification mentioned?	 CHECK BOX is required");
        document.getElementById("SpecificationNo").focus();
        return false;
    }

    let SpecificationText = document.getElementById("SpecificationText");
    if (SpecificationText.value.trim() === "") {
        SpecificationText.classList.add("is-invalid");
        alert("Right specification mentioned?	 TEXT FIELD is required");
        SpecificationText.focus();
        return false;
    } else {
        SpecificationText.classList.remove("is-invalid");
    }

    // 	Has the total parts been entered based on total quantity of subassembly required?
    if (!document.getElementById("TotalQtyNo").checked && !document.getElementById("TotalQtyYes").checked) {
        alert("Has the total parts been entered based on total quantity of subassembly required? CHECK BOX is required");
        document.getElementById("TotalQtyNo").focus();
        return false;
    }

    let TotalQtyText = document.getElementById("TotalQtyText");
    if (TotalQtyText.value.trim() === "") {
        TotalQtyText.classList.add("is-invalid");
        alert("	Has the total parts been entered based on total quantity of subassembly required? TEXT FIELD is required");
        TotalQtyText.focus();
        return false;
    } else {
        TotalQtyText.classList.remove("is-invalid");
    }

    // Make of the producrt is mentioned?
    if (!document.getElementById("MakeOfProNo").checked && !document.getElementById("MakeOfProYes").checked) {
        alert("Make of the producrt is mentioned? CHECK BOX is required");
        document.getElementById("MakeOfProNo").focus();
        return false;
    }

    let MakeOfProText = document.getElementById("MakeOfProText");
    if (MakeOfProText.value.trim() === "") {
        MakeOfProText.classList.add("is-invalid");
        alert("Make of the producrt is mentioned? TEXT FIELD is required");
        MakeOfProText.focus();
        return false;
    } else {
        MakeOfProText.classList.remove("is-invalid");
    }

    // Any alternative make can be suggested for parts?
    if (!document.getElementById("SuggestedPartsNo").checked && !document.getElementById("SuggestedPartsYes").checked) {
        alert("Any alternative make can be suggested for parts? CHECK BOX is required");
        document.getElementById("SuggestedPartsNo").focus();
        return false;
    }

    let SuggestedPartsText = document.getElementById("SuggestedPartsText");
    if (SuggestedPartsText.value.trim() === "") {
        SuggestedPartsText.classList.add("is-invalid");
        alert("Any alternative make can be suggested for parts? TEXT FIELD is required");
        SuggestedPartsText.focus();
        return false;
    } else {
        SuggestedPartsText.classList.remove("is-invalid");
    }

    // 	Any special remarks needed and provided?
    if (!document.getElementById("SpecialNo").checked && !document.getElementById("SpecialYes").checked) {
        alert("Any special remarks needed and provided? CHECK BOX is required");
        document.getElementById("SpecialNo").focus();
        return false;
    }

    let SpecialText = document.getElementById("SpecialText");
    if (SpecialText.value.trim() === "") {
        SpecialText.classList.add("is-invalid");
        alert("	Any special remarks needed and provided? TEXT FIELD is required");
        SpecialText.focus();
        return false;
    } else {
        SpecialText.classList.remove("is-invalid");
    }

    // BOM date is correct?
    if (!document.getElementById("BOMDateNo").checked && !document.getElementById("BOMDateYes").checked) {
        alert("BOM date is correct? CHECK BOX is required");
        document.getElementById("BOMDateNo").focus();
        return false;
    }

    let BOMDateText = document.getElementById("BOMDateText");
    if (BOMDateText.value.trim() === "") {
        BOMDateText.classList.add("is-invalid");
        alert("BOM date is correct? TEXT FIELD is required");
        BOMDateText.focus();
        return false;
    } else {
        BOMDateText.classList.remove("is-invalid");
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
    if (!validateBOMForm()) {
        return;
    }

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('BOM', {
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
    titleCell.value = "BOM - CHECKLIST";
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };

    worksheet.mergeCells('C5:F5');

    let AuthorCell = worksheet.getCell("D5");
    AuthorCell.value = "Author:";
    AuthorCell.font = { size: 13, bold: true };
    AuthorCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Insert Document Details in Column G
    worksheet.getCell("G2").value = "Document no : DC / R / 124";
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
        ["General", "Checking", "Is all the BOM generated from Solidworks sub assembly",
            getCheck("BOMNo"), getCheck("BOMYes"), getValue("BOMText"), getValue("BOMRemarks")
        ],
        ["", "", "Is quantity entered as per Solidworks generated bom?",
            getCheck("QuantityNo"), getCheck("QuantityYes"), getValue("QuantityText"), getValue("QuantityRemarks")
        ],
        ["", "", "Is project number mentioned",
            getCheck("ProNumYes"), getCheck("ProNumNo"), getValue("ProNumText"), getValue("ProNumRemarks")
        ],
        ["", "", "Is the right material available?",
            getCheck("RightMatNo"), getCheck("RightMatYes"), getValue("RightMatText"), getValue("RightMatRemarks")
        ],
        ["", "", "If revised revision number mentioned?",
            getCheck("RevNumYes"), getCheck("RevNumNo"), getValue("RevNumText"), getValue("RevNumRemarks")
        ],
        ["", "", "Presence of revision table",
            getCheck("RevTableNo"), getCheck("RevTableYes"), getValue("RevTableText"), getValue("RevTableRemarks")
        ],
        ["", "", "Is part weight available in kg?",
            getCheck("PartWeightYes"), getCheck("PartWeightNo"), getValue("PartWeightText"), getValue("PartWeightRemarks")
        ],
        ["", "", "Is the project number is correct?",
            getCheck("ProNoNo"), getCheck("ProNoYes"), getValue("ProNoText"), getValue("ProNoRemarks")
        ],
        ["", "", "Is the subassembly number and name is correct",
            getCheck("NumNameYes"), getCheck("NumNameNo"), getValue("NumNameText"), getValue("NumNameRemarks")
        ],
        ["", "", "Is the Station / OP number is correct?",
            getCheck("StationNo"), getCheck("StationYes"), getValue("StationText"), getValue("StationRemarks")
        ],
        ["", "", "BOM cross checked by Process engineer?",
            getCheck("ProcessEnggNo"), getCheck("ProcessEnggYes"), getValue("ProcessEnggText"), getValue("ProcessEnggRemarks")
        ],
        ["", "", "Right Part number mentioned",
            getCheck("MentionedNo"), getCheck("MentionedYes"), getValue("MentionedText"), getValue("MentionedRemarks")
        ],
        ["", "", "Right Description mentioned",
            getCheck("DescriptionNo"), getCheck("DescriptionYes"), getValue("DescriptionText"), getValue("DescriptionRemarks")
        ],
        ["", "", "Right specification mentioned?",
            getCheck("SpecificationNo"), getCheck("SpecificationYes"), getValue("SpecificationText"), getValue("SpecificationRemarks")
        ],
        ["", "", "Has the total parts been entered based on total quantity of subassembly required?",
            getCheck("TotalQtyNo"), getCheck("TotalQtyYes"), getValue("TotalQtyText"), getValue("TotalQtyRemarks")
        ],
        ["", "", "Make of the producrt is mentioned?",
            getCheck("MakeOfProNo"), getCheck("MakeOfProYes"), getValue("MakeOfProText"), getValue("MakeOfProRemarks")
        ],
        ["", "", "Any alternative make can be suggested for parts?",
            getCheck("SuggestedPartsNo"), getCheck("SuggestedPartsYes"), getValue("SuggestedPartsText"), getValue("SuggestedPartsRemarks")
        ],
        ["", "", "Any special remarks needed and provided?",
            getCheck("SpecialNo"), getCheck("SpecialYes"), getValue("SpecialText"), getValue("SpecialRemarks")
        ],
        ["", "", "BOM date is correct?",
            getCheck("BOMDateNo"), getCheck("BOMDateYes"), getValue("BOMDateText"), getValue("BOMDateRemarks")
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
    let fileName = `BOM_Checklist_${currentDate}.xlsx`;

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

    setupCheckboxToggle("BOMNo", "BOMYes");
    setupCheckboxToggle("QuantityNo", "QuantityYes");
    setupCheckboxToggle("ProNumYes", "ProNumNo");
    setupCheckboxToggle("RightMatNo", "RightMatYes");
    setupCheckboxToggle("RevNumYes", "RevNumNo");
    setupCheckboxToggle("RevTableNo", "RevTableYes");
    setupCheckboxToggle("PartWeightYes", "PartWeightNo");
    setupCheckboxToggle("ProNoNo", "ProNoYes");
    setupCheckboxToggle("NumNameYes", "NumNameNo");
    setupCheckboxToggle("StationNo", "StationYes");
    setupCheckboxToggle("ProcessEnggNo", "ProcessEnggYes");
    setupCheckboxToggle("MentionedNo", "MentionedYes");
    setupCheckboxToggle("DescriptionNo", "DescriptionYes");
    setupCheckboxToggle("SpecificationNo", "SpecificationYes");
    setupCheckboxToggle("TotalQtyNo", "TotalQtyYes");
    setupCheckboxToggle("MakeOfProNo", "MakeOfProYes");
    setupCheckboxToggle("SuggestedPartsNo", "SuggestedPartsYes");
    setupCheckboxToggle("SpecialNo", "SpecialYes");
    setupCheckboxToggle("BOMDateNo", "BOMDateYes");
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
            { content: "BOM- CHECKLIST", styles: { halign: 'center', fontStyle: 'bold', fontSize: 14, valign: 'middle' } },
            { content: "Document No: DC / R / 124\nOrigin Date: 19.03.2025\nRevision No: 02\nRevision Date: 19.03.2025", styles: { halign: 'left', fontSize: 10 } }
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
            { content: "General", rowSpan: 19 },
            { content: "Checking", rowSpan: 19 },
            "Is all the BOM generated from Solidworks sub assembly",
            getCheck("BOMNo"),
            getCheck("BOMYes"),
            getValue("BOMText"),
            getValue("BOMRemarks")
        ],
        [
            "Is quantity entered as per Solidworks generated bom?",
            getCheck("QuantityNo"),
            getCheck("QuantityYes"),
            getValue("QuantityText"),
            getValue("QuantityRemarks")
        ],
        [
            "Is project number mentioned",
            getCheck("ProNumYes"),
            getCheck("ProNumNo"),
            getValue("ProNumText"),
            getValue("ProNumRemarks")
        ],
        [
            "Is the right material available?",
            getCheck("RightMatNo"),
            getCheck("RightMatYes"),
            getValue("RightMatText"),
            getValue("RightMatRemarks")
        ],
        [
            "If revised revision number mentioned?",
            getCheck("RevNumYes"),
            getCheck("RevNumNo"),
            getValue("RevNumText"),
            getValue("RevNumRemarks")
        ],
        [
            "Presence of revision table",
            getCheck("RevTableNo"),
            getCheck("RevTableYes"),
            getValue("RevTableText"),
            getValue("RevTableRemarks")
        ],
        [
            "Is part weight available in kg?",
            getCheck("PartWeightYes"),
            getCheck("PartWeightNo"),
            getValue("PartWeightText"),
            getValue("PartWeightRemarks")
        ],
        [
            "Is the project number is correct?",
            getCheck("ProNoNo"),
            getCheck("ProNoYes"),
            getValue("ProNoText"),
            getValue("ProNoRemarks")
        ],
        [
            "Is the subassembly number and name is correct",
            getCheck("NumNameYes"),
            getCheck("NumNameNo"),
            getValue("NumNameText"),
            getValue("NumNameRemarks")
        ],
        [
            "Is the Station / OP number is correct?",
            getCheck("StationNo"),
            getCheck("StationYes"),
            getValue("StationText"),
            getValue("StationRemarks")
        ],
        [
            "BOM cross checked by Process engineer?",
            getCheck("ProcessEnggNo"),
            getCheck("ProcessEnggYes"),
            getValue("ProcessEnggText"),
            getValue("ProcessEnggRemarks")
        ],
        [
            "Right Part number mentioned",
            getCheck("MentionedNo"),
            getCheck("MentionedYes"),
            getValue("MentionedText"),
            getValue("MentionedRemarks")
        ],
        [
            "Right Description mentioned",
            getCheck("DescriptionNo"),
            getCheck("DescriptionYes"),
            getValue("DescriptionText"),
            getValue("DescriptionRemarks")
        ],
        [
            "Right specification mentioned?",
            getCheck("SpecificationNo"),
            getCheck("SpecificationYes"),
            getValue("SpecificationText"),
            getValue("SpecificationRemarks")
        ],
        [
            "Has the total parts been entered based on total quantity of subassembly required?",
            getCheck("TotalQtyNo"),
            getCheck("TotalQtyYes"),
            getValue("TotalQtyText"),
            getValue("TotalQtyRemarks")
        ],
        [
            "Make of the producrt is mentioned?",
            getCheck("MakeOfProNo"),
            getCheck("MakeOfProYes"),
            getValue("MakeOfProText"),
            getValue("MakeOfProRemarks")
        ],
        [
            "Any alternative make can be suggested for parts?",
            getCheck("SuggestedPartsNo"),
            getCheck("SuggestedPartsYes"),
            getValue("SuggestedPartsText"),
            getValue("SuggestedPartsRemarks")
        ],
        [
            "Any special remarks needed and provided?",
            getCheck("SpecialNo"),
            getCheck("SpecialYes"),
            getValue("SpecialText"),
            getValue("SpecialRemarks")
        ],
        [
            "BOM date is correct?",
            getCheck("BOMDateNo"),
            getCheck("BOMDateYes"),
            getValue("BOMDateText"),
            getValue("BOMDateRemarks")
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
    let fileName = `BOM_Checklist_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}