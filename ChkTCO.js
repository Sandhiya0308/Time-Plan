function validateTCOForm() {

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

    // Row 1: "Have the control materials been considered as per the customer make list?"
    if (!document.getElementById("MakeListNo").checked && !document.getElementById("MakeListYes").checked) {
        alert("Please select the CHECK BOX for 'Have the control materials been considered as per the customer make list?'.");
        document.getElementById("MakeListNo").focus();
        return false;
    }

    let MakeListText = document.getElementById("MakeListText");
    if (MakeListText.value.trim() === "") {
        MakeListText.classList.add("is-invalid");
        alert("Have the control materials been considered as per the customer make list? TEXT FIELD is required");
        MakeListText.focus();
        return false;
    } else {
        MakeListText.classList.remove("is-invalid");
    }

    // Row 2: "Has any additional scope been captured apart from the RFQ?"
    if (!document.getElementById("RFQNo").checked && !document.getElementById("RFQYes").checked) {
        alert("Please select the CHECK BOX for 'Has any additional scope been captured apart from the RFQ?'.");
        document.getElementById("RFQNo").focus();
        return false;
    }

    let RFQText = document.getElementById("RFQText");
    if (RFQText.value.trim() === "") {
        RFQText.classList.add("is-invalid");
        alert("Has any additional scope been captured apart from the RFQ? TEXT FIELD is required");
        RFQText.focus();
        return false;
    } else {
        RFQText.classList.remove("is-invalid");
    }

    // Row 3: "Have the customer and BGR scopes been mentioned properly?"
    if (!document.getElementById("MentionedYes").checked && !document.getElementById("MentionedNo").checked) {
        alert("Please select the CHECK BOX for 'Have the customer and BGR scopes been mentioned properly?'.");
        document.getElementById("MentionedYes").focus();
        return false;
    }

    let MentionedText = document.getElementById("MentionedText");
    if (MentionedText.value.trim() === "") {
        MentionedText.classList.add("is-invalid");
        alert("Have the customer and BGR scopes been mentioned properly? TEXT FIELD is required");
        MentionedText.focus();
        return false;
    } else {
        MentionedText.classList.remove("is-invalid");
    }

    // Row 4: "Are there any verbally agreed points?"
    if (!document.getElementById("VerballyNo").checked && !document.getElementById("VerballyYes").checked) {
        alert("Please select the CHECK BOX for 'Are there any verbally agreed points?'.");
        document.getElementById("VerballyNo").focus();
        return false;
    }

    let VerballyText = document.getElementById("VerballyText");
    if (VerballyText.value.trim() === "") {
        VerballyText.classList.add("is-invalid");
        alert("Are there any verbally agreed points? TEXT FIELD is required");
        VerballyText.focus();
        return false;
    } else {
        VerballyText.classList.remove("is-invalid");
    }

    // Row 5: "Is the exclusion from the RFQ mentioned clearly?"
    if (!document.getElementById("RFQMentionedNo").checked && !document.getElementById("RFQMentionedYes").checked) {
        alert("Please select the CHECK BOX for 'Is the exclusion from the RFQ mentioned clearly?'.");
        document.getElementById("RFQMentionedNo").focus();
        return false;
    }

    let RFQMentionedText = document.getElementById("RFQMentionedText");
    if (RFQMentionedText.value.trim() === "") {
        RFQMentionedText.classList.add("is-invalid");
        alert("Is the exclusion from the RFQ mentioned clearly? TEXT FIELD is required");
        RFQMentionedText.focus();
        return false;
    } else {
        RFQMentionedText.classList.remove("is-invalid");
    }

    // Row 6: "Are there any assumptions considered for critical items?"
    if (!document.getElementById("CriticalItemsNo").checked && !document.getElementById("CriticalItemsYes").checked) {
        alert("Please select the CHECK BOX for 'Are there any assumptions considered for critical items?'.");
        document.getElementById("CriticalItemsNo").focus();
        return false;
    }

    let CriticalItemsText = document.getElementById("CriticalItemsText");
    if (CriticalItemsText.value.trim() === "") {
        CriticalItemsText.classList.add("is-invalid");
        alert("Are there any assumptions considered for critical items? TEXT FIELD is required");
        CriticalItemsText.focus();
        return false;
    } else {
        CriticalItemsText.classList.remove("is-invalid");
    }

    // Row 7: "Is the preliminary control architecture available in the offer, and is it feasible?"
    if (!document.getElementById("FeasibleNo").checked && !document.getElementById("FeasibleYes").checked) {
        alert("Please select the CHECK BOX for 'Is the preliminary control architecture available in the offer, and is it feasible?'.");
        document.getElementById("FeasibleNo").focus();
        return false;
    }

    let FeasibleText = document.getElementById("FeasibleText");
    if (FeasibleText.value.trim() === "") {
        FeasibleText.classList.add("is-invalid");
        alert("Is the preliminary control architecture available in the offer, and is it feasible? TEXT FIELD is required");
        FeasibleText.focus();
        return false;
    } else {
        FeasibleText.classList.remove("is-invalid");
    }

    // Row 8: "Are realistic delivery dates considered?"
    if (!document.getElementById("DeliveryDatesNo").checked && !document.getElementById("DeliveryDatesYes").checked) {
        alert("Please select the CHECK BOX for 'Are realistic delivery dates considered?'.");
        document.getElementById("DeliveryDatesNo").focus();
        return false;
    }

    let DeliveryDatesText = document.getElementById("DeliveryDatesText");
    if (DeliveryDatesText.value.trim() === "") {
        DeliveryDatesText.classList.add("is-invalid");
        alert("Are realistic delivery dates considered? TEXT FIELD is required");
        DeliveryDatesText.focus();
        return false;
    } else {
        DeliveryDatesText.classList.remove("is-invalid");
    }

    // Row 9: "Is there any grey area that needs to be confirmed with the customer?"
    if (!document.getElementById("GreyAreaNo").checked && !document.getElementById("GreyAreaYes").checked) {
        alert("Please select the CHECK BOX for 'Is there any grey area that needs to be confirmed with the customer?'.");
        document.getElementById("GreyAreaNo").focus();
        return false;
    }

    let GreyAreaText = document.getElementById("GreyAreaText");
    if (GreyAreaText.value.trim() === "") {
        GreyAreaText.classList.add("is-invalid");
        alert("Is there any grey area that needs to be confirmed with the customer? TEXT FIELD is required");
        GreyAreaText.focus();
        return false;
    } else {
        GreyAreaText.classList.remove("is-invalid");
    }

    // Row 10: "Are bottleneck points captured? Pain Points: Challenges identified during sales discussions"
    if (!document.getElementById("bottleNeckNo").checked && !document.getElementById("bottleNeckYes").checked) {
        alert("Please select the CHECK BOX for 'Are bottleneck points captured? Pain Points: Challenges identified during sales discussions'.");
        document.getElementById("bottleNeckNo").focus();
        return false;
    }

    let bottleNeckText = document.getElementById("bottleNeckText");
    if (bottleNeckText.value.trim() === "") {
        bottleNeckText.classList.add("is-invalid");
        alert("Are bottleneck points captured? Pain Points: Challenges identified during sales discussions TEXT FIELD is required");
        bottleNeckText.focus();
        return false;
    } else {
        bottleNeckText.classList.remove("is-invalid");
    }

    // Row 11: "Is there any dependecy to complete the project either from client or third parties or others"
    if (!document.getElementById("WarrantyNo").checked && !document.getElementById("WarrantyYes").checked) {
        alert("Please select the CHECK BOX for 'Is there any dependecy to complete the project either from client or third parties or others'.");
        document.getElementById("WarrantyNo").focus();
        return false;
    }

    let WarrantyText = document.getElementById("WarrantyText");
    if (WarrantyText.value.trim() === "") {
        WarrantyText.classList.add("is-invalid");
        alert("Is there any dependecy to complete the project either from client or third parties or others TEXT FIELD is required");
        WarrantyText.focus();
        return false;
    } else {
        WarrantyText.classList.remove("is-invalid");
    }

    // Row 12: "Is there any dependecy to complete the project either from client or third parties or others"
    if (!document.getElementById("DependecyNo").checked && !document.getElementById("DependecyYes").checked) {
        alert("Please select the CHECK BOX for 'Is there any dependecy to complete the project either from client or third parties or others'.");
        document.getElementById("DependecyNo").focus();
        return false;
    }

    let DependecyText = document.getElementById("DependecyText");
    if (DependecyText.value.trim() === "") {
        DependecyText.classList.add("is-invalid");
        alert("Is there any dependecy to complete the project either from client or third parties or others TEXT FIELD is required");
        DependecyText.focus();
        return false;
    } else {
        DependecyText.classList.remove("is-invalid");
    }

    // Row 13: "Are there any known risks or potential challenges identified during the sales process?"
    if (!document.getElementById("RisksNo").checked && !document.getElementById("RisksYes").checked) {
        alert("Please select the CHECK BOX for 'Are there any known risks or potential challenges identified during the sales process?'.");
        document.getElementById("RisksNo").focus();
        return false;
    }

    let RisksText = document.getElementById("RisksText");
    if (RisksText.value.trim() === "") {
        RisksText.classList.add("is-invalid");
        alert("Are there any known risks or potential challenges identified during the sales process? TEXT FIELD is required");
        RisksText.focus();
        return false;
    } else {
        RisksText.classList.remove("is-invalid");
    }

    // Row 14: "Is there any mitigation plan identified for the potential challenges?"
    if (!document.getElementById("MitigationNo").checked && !document.getElementById("MitigationYes").checked) {
        alert("Please select the CHECK BOX for 'Is there any mitigation plan identified for the potential challenges?'.");
        document.getElementById("MitigationNo").focus();
        return false;
    }

    let MitigationText = document.getElementById("MitigationText");
    if (MitigationText.value.trim() === "") {
        MitigationText.classList.add("is-invalid");
        alert("Is there any mitigation plan identified for the potential challenges? TEXT FIELD is required");
        MitigationText.focus();
        return false;
    } else {
        MitigationText.classList.remove("is-invalid");
    }

    // Row 15: "Are there any outstanding issues or unresolved matters that need attention?"
    if (!document.getElementById("OutstandingNo").checked && !document.getElementById("OutstandingYes").checked) {
        alert("Please select the CHECK BOX for 'Are there any outstanding issues or unresolved matters that need attention?'.");
        document.getElementById("OutstandingNo").focus();
        return false;
    }

    let OutstandingText = document.getElementById("OutstandingText");
    if (OutstandingText.value.trim() === "") {
        OutstandingText.classList.add("is-invalid");
        alert("Are there any outstanding issues or unresolved matters that need attention? TEXT FIELD is required");
        OutstandingText.focus();
        return false;
    } else {
        OutstandingText.classList.remove("is-invalid");
    }

    // Row 16: "Are there any special tools or software required and considered?"
    if (!document.getElementById("SoftwareNo").checked && !document.getElementById("SoftwareYes").checked) {
        alert("Please select the CHECK BOX for 'Are there any special tools or software required and considered?'.");
        document.getElementById("SoftwareNo").focus();
        return false;
    }

    let SoftwareText = document.getElementById("SoftwareText");
    if (SoftwareText.value.trim() === "") {
        SoftwareText.classList.add("is-invalid");
        alert("Are there any special tools or software required and considered? TEXT FIELD is required");
        SoftwareText.focus();
        return false;
    } else {
        SoftwareText.classList.remove("is-invalid");
    }

    // Row 17: "Are key milestones captured?"
    if (!document.getElementById("MilestonesNo").checked && !document.getElementById("MilestonesYes").checked) {
        alert("Please select the CHECK BOX for 'Are key milestones captured?'.");
        document.getElementById("MilestonesNo").focus();
        return false;
    }

    let MilestonesText = document.getElementById("MilestonesText");
    if (MilestonesText.value.trim() === "") {
        MilestonesText.classList.add("is-invalid");
        alert("Are key milestones captured? TEXT FIELD is required");
        MilestonesText.focus();
        return false;
    } else {
        MilestonesText.classList.remove("is-invalid");
    }

    // Row 18: "Is man-days cost consider properly for design,electrician, PLC and Robot programmer for FAT & SAT"
    if (!document.getElementById("FATNo").checked && !document.getElementById("FATYes").checked) {
        alert("Please select the CHECK BOX for 'Is man-days cost consider properly for design,electrician, PLC and Robot programmer for FAT & SAT'.");
        document.getElementById("FATNo").focus();
        return false;
    }

    let FATText = document.getElementById("FATText");
    if (FATText.value.trim() === "") {
        FATText.classList.add("is-invalid");
        alert("Is man-days cost consider properly for design,electrician, PLC and Robot programmer for FAT & SAT TEXT FIELD is required");
        FATText.focus();
        return false;
    } else {
        FATText.classList.remove("is-invalid");
    }

    // Row 19: "Is man-days cost considered for post handover issues?"
    if (!document.getElementById("HandoverNo").checked && !document.getElementById("HandoverYes").checked) {
        alert("Please select the CHECK BOX for 'Is man-days cost considered for post handover issues?'.");
        document.getElementById("HandoverNo").focus();
        return false;
    }

    let HandoverText = document.getElementById("HandoverText");
    if (HandoverText.value.trim() === "") {
        HandoverText.classList.add("is-invalid");
        alert("Is man-days cost considered for post handover issues? TEXT FIELD is required");
        HandoverText.focus();
        return false;
    } else {
        HandoverText.classList.remove("is-invalid");
    }

    // Row 20: "Is man-days cost considered for production support?"
    if (!document.getElementById("ProductionNo").checked && !document.getElementById("ProductionYes").checked) {
        alert("Please select the CHECK BOX for 'Is man-days cost considered for production support?'.");
        document.getElementById("ProductionNo").focus();
        return false;
    }

    let ProductionText = document.getElementById("ProductionText");
    if (ProductionText.value.trim() === "") {
        ProductionText.classList.add("is-invalid");
        alert("Is man-days cost considered for production support? TEXT FIELD is required");
        ProductionText.focus();
        return false;
    } else {
        ProductionText.classList.remove("is-invalid");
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
    if (!validateTCOForm()) {
        return;
    }

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('Techno Commercial Offer Checklist', {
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
    titleCell.value = "TCO CONTROLS - CHECKLIST";
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };

    worksheet.mergeCells('C5:F5');

    let AuthorCell = worksheet.getCell("D5");
    AuthorCell.value = "Author:";
    AuthorCell.font = { size: 13, bold: true };
    AuthorCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Insert Document Details in Column G
    worksheet.getCell("G2").value = "Document no : DC / R / 110";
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
        ["List Creation", "General points", "Have the control materials been considered as per the customer make list?",
            getCheck("MakeListNo"), getCheck("MakeListYes"), getValue("MakeListText"), getValue("MakeListRemarks")
        ],
        ["", "", "Has any additional scope been captured apart from the RFQ?",
            getCheck("RFQNo"), getCheck("RFQYes"), getValue("RFQText"), getValue("RFQRemarks")
        ],
        ["", "", "Have the customer and BGR scopes been mentioned properly?",
            getCheck("MentionedYes"), getCheck("MentionedNo"), getValue("MentionedText"), getValue("MentionedRemarks")
        ],
        ["", "", "Are there any verbally agreed points?",
            getCheck("VerballyNo"), getCheck("VerballyYes"), getValue("VerballyText"), getValue("VerballyRemarks")
        ],
        ["", "", "Is the exclusion from the RFQ mentioned clearly?",
            getCheck("RFQMentionedNo"), getCheck("RFQMentionedYes"), getValue("RFQMentionedText"), getValue("RFQMentionedRemarks")
        ],
        ["", "", "Are there any assumptions considered for critical items?",
            getCheck("CriticalItemsNo"), getCheck("CriticalItemsYes"), getValue("CriticalItemsText"), getValue("CriticalItemsRemarks")
        ],
        ["", "", "Is the preliminary control architecture available in the offer, and is it feasible?	",
            getCheck("FeasibleNo"), getCheck("FeasibleYes"), getValue("FeasibleText"), getValue("FeasibleRemarks")
        ],
        ["", "", "Are realistic delivery dates considered?",
            getCheck("DeliveryDatesNo"), getCheck("DeliveryDatesYes"), getValue("DeliveryDatesText"), getValue("DeliveryDatesRemarks")
        ],
        ["", "", "Is there any grey area that needs to be confirmed with the customer?",
            getCheck("GreyAreaNo"), getCheck("GreyAreaYes"), getValue("GreyAreaText"), getValue("GreyAreaRemarks")
        ],
        ["", "", "Are bottleneck points captured? Pain Points: Challenges identified during sales discussions",
            getCheck("bottleNeckNo"), getCheck("bottleNeckYes"), getValue("bottleNeckText"), getValue("bottleNeckRemarks")
        ],
        ["", "", "Is the warranty period aligned with the standard product warranty for all control items?",
            getCheck("WarrantyNo"), getCheck("WarrantyYes"), getValue("WarrantyText"), getValue("WarrantyRemarks")
        ],
        ["", "", "Is there any dependecy to complete the project either from client or third parties or others",
            getCheck("DependecyNo"), getCheck("DependecyYes"), getValue("DependecyText"), getValue("DependecyRemarks")
        ],
        ["", "", "Are there any known risks or potential challenges identified during the sales process?",
            getCheck("RisksNo"), getCheck("RisksYes"), getValue("RisksText"), getValue("RisksRemarks")
        ],
        ["", "", "Is there any mitigation plan identified for the potential challenges?	",
            getCheck("MitigationNo"), getCheck("MitigationYes"), getValue("MitigationText"), getValue("MitigationRemarks")
        ],
        ["", "", "Are there any outstanding issues or unresolved matters that need attention?",
            getCheck("OutstandingNo"), getCheck("OutstandingYes"), getValue("OutstandingText"), getValue("OutstandingRemarks")
        ],
        ["", "", "Are there any special tools or software required and considered?",
            getCheck("SoftwareNo"), getCheck("SoftwareYes"), getValue("SoftwareText"), getValue("SoftwareRemarks")
        ],
        ["", "", "Are key milestones captured?",
            getCheck("MilestonesNo"), getCheck("MilestonesYes"), getValue("MilestonesText"), getValue("MilestonesRemarks")
        ],
        ["", "", "Is man-days cost consider properly for design,electrician, PLC and Robot programmer for FAT & SAT",
            getCheck("FATNo"), getCheck("FATYes"), getValue("FATText"), getValue("FATRemarks")
        ],
        ["", "", "Is man-days cost considered for post handover issues?",
            getCheck("HandoverNo"), getCheck("HandoverYes"), getValue("HandoverText"), getValue("HandoverRemarks")
        ],
        ["", "", "Is man-days cost considered for production support?",
            getCheck("ProductionNo"), getCheck("ProductionYes"), getValue("ProductionText"), getValue("ProductionRemarks")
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
    let fileName = `TCO_CONTROLS_Checklist_${currentDate}.xlsx`;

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
    setupCheckboxToggle("MakeListNo", "MakeListYes");
    setupCheckboxToggle("RFQNo", "RFQYes");
    setupCheckboxToggle("MentionedYes", "MentionedNo");
    setupCheckboxToggle("VerballyNo", "VerballyYes");
    setupCheckboxToggle("RFQMentionedNo", "RFQMentionedYes");
    setupCheckboxToggle("CriticalItemsNo", "CriticalItemsYes");
    setupCheckboxToggle("FeasibleNo", "FeasibleYes");
    setupCheckboxToggle("DeliveryDatesNo", "DeliveryDatesYes");
    setupCheckboxToggle("GreyAreaNo", "GreyAreaYes");
    setupCheckboxToggle("bottleNeckNo", "bottleNeckYes");
    setupCheckboxToggle("WarrantyNo", "WarrantyYes");
    setupCheckboxToggle("DependecyNo", "DependecyYes");
    setupCheckboxToggle("RisksNo", "RisksYes");
    setupCheckboxToggle("MitigationNo", "MitigationYes");
    setupCheckboxToggle("RFQMentionedNo", "MitigationYes");
    setupCheckboxToggle("OutstandingNo", "OutstandingYes");
    setupCheckboxToggle("SoftwareNo", "SoftwareYes");
    setupCheckboxToggle("MilestonesNo", "MilestonesYes");
    setupCheckboxToggle("FATNo", "FATYes");
    setupCheckboxToggle("HandoverNo", "HandoverYes");
    setupCheckboxToggle("ProductionNo", "ProductionYes");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validateTCOForm()) {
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
            { content: "TECHNO COMMERCIAL OFFER- CHECKLIST", styles: { halign: 'center', fontStyle: 'bold', fontSize: 14, valign: 'middle' } },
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
            { content: "List Creation", rowSpan: 20 },
            { content: "General points", rowSpan: 20 },
            "Have the control materials been considered as per the customer make list?",
            getCheck("MakeListNo"),
            getCheck("MakeListYes"),
            getValue("MakeListText"),
            getValue("MakeListRemarks")
        ],
        [
            "Has any additional scope been captured apart from the RFQ?",
            getCheck("RFQNo"),
            getCheck("RFQYes"),
            getValue("RFQText"),
            getValue("RFQRemarks")
        ],
        [
            "Have the customer and BGR scopes been mentioned properly?",
            getCheck("MentionedYes"),
            getCheck("MentionedNo"),
            getValue("MentionedText"),
            getValue("MentionedRemarks")
        ],
        [
            "Are there any verbally agreed points?",
            getCheck("VerballyNo"),
            getCheck("VerballyYes"),
            getValue("VerballyText"),
            getValue("VerballyRemarks")
        ],
        [
            "Is the exclusion from the RFQ mentioned clearly?",
            getCheck("RFQMentionedNo"),
            getCheck("RFQMentionedYes"),
            getValue("RFQMentionedText"),
            getValue("RFQMentionedRemarks")
        ],
        [
            "Are there any assumptions considered for critical items?",
            getCheck("CriticalItemsNo"),
            getCheck("CriticalItemsYes"),
            getValue("CriticalItemsText"),
            getValue("CriticalItemsRemarks")
        ],
        [
            "Is the preliminary control architecture available in the offer, and is it feasible?	",
            getCheck("FeasibleNo"),
            getCheck("FeasibleYes"),
            getValue("FeasibleText"),
            getValue("FeasibleRemarks")
        ],
        [
            "Are realistic delivery dates considered?",
            getCheck("DeliveryDatesNo"),
            getCheck("DeliveryDatesYes"),
            getValue("DeliveryDatesText"),
            getValue("DeliveryDatesRemarks")
        ],
        [
            "Is there any grey area that needs to be confirmed with the customer?",
            getCheck("GreyAreaNo"),
            getCheck("GreyAreaYes"),
            getValue("GreyAreaText"),
            getValue("GreyAreaRemarks")
        ],
        [
            "Are bottleneck points captured? Pain Points: Challenges identified during sales discussions",
            getCheck("bottleNeckNo"),
            getCheck("bottleNeckYes"),
            getValue("bottleNeckText"),
            getValue("bottleNeckRemarks")
        ],
        [
            "Is the warranty period aligned with the standard product warranty for all control items?",
            getCheck("WarrantyNo"),
            getCheck("WarrantyYes"),
            getValue("WarrantyText"),
            getValue("WarrantyRemarks")
        ],
        [
            "Is there any dependecy to complete the project either from client or third parties or others",
            getCheck("DependecyNo"),
            getCheck("DependecyYes"),
            getValue("DependecyText"),
            getValue("DependecyRemarks")
        ],
        [
            "Are there any known risks or potential challenges identified during the sales process?",
            getCheck("RisksNo"),
            getCheck("RisksYes"),
            getValue("RisksText"),
            getValue("RisksRemarks")
        ],
        [
            "Is there any mitigation plan identified for the potential challenges?",
            getCheck("MitigationNo"),
            getCheck("MitigationYes"),
            getValue("MitigationText"),
            getValue("MitigationRemarks")
        ],
        [
            "Are there any outstanding issues or unresolved matters that need attention?",
            getCheck("OutstandingNo"),
            getCheck("OutstandingYes"),
            getValue("OutstandingText"),
            getValue("OutstandingRemarks")
        ],
        [
            "Are there any special tools or software required and considered?",
            getCheck("SoftwareNo"),
            getCheck("SoftwareYes"),
            getValue("SoftwareText"),
            getValue("SoftwareRemarks")
        ],
        [
            "Are key milestones captured?",
            getCheck("MilestonesNo"),
            getCheck("MilestonesYes"),
            getValue("MilestonesText"),
            getValue("MilestonesRemarks")
        ],
        [
            "Is man-days cost consider properly for design,electrician, PLC and Robot programmer for FAT & SAT",
            getCheck("FATNo"),
            getCheck("FATYes"),
            getValue("FATText"),
            getValue("FATRemarks")
        ],
        [
            "Is man-days cost considered for post handover issues?",
            getCheck("HandoverNo"),
            getCheck("HandoverYes"),
            getValue("HandoverText"),
            getValue("HandoverRemarks")
        ],
        [
            "Is man-days cost considered for production support?",
            getCheck("ProductionNo"),
            getCheck("ProductionYes"),
            getValue("ProductionText"),
            getValue("ProductionRemarks")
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
    let fileName = `TCO_CONTROLS_Checklist_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}