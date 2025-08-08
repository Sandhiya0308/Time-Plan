function validateTechCommOfferForm() {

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

    // Group 1: Scope of supply
    if (!document.getElementById("SupplyNo").checked && !document.getElementById("SupplyYes").checked) {
        alert("Please select the CHECK BOX for 'Scope of supply'.");
        document.getElementById("SupplyNo").focus();
        return false;
    }

    let SupplyText = document.getElementById("SupplyText");
    if (SupplyText.value.trim() === "") {
        SupplyText.classList.add("is-invalid");
        alert("Scope of supply TEXT FIELD is required");
        SupplyText.focus();
        return false;
    } else {
        SupplyText.classList.remove("is-invalid");
    }

    // Group 2: Process Flow
    if (!document.getElementById("ProcessFlowNo").checked && !document.getElementById("ProcessFlowYes").checked) {
        alert("Please select the CHECK BOX for 'Process Flow'.");
        document.getElementById("ProcessFlowNo").focus();
        return false;
    }

    let ProcessFlowText = document.getElementById("ProcessFlowText");
    if (ProcessFlowText.value.trim() === "") {
        ProcessFlowText.classList.add("is-invalid");
        alert("Process Flow TEXT FIELD is required");
        ProcessFlowText.focus();
        return false;
    } else {
        ProcessFlowText.classList.remove("is-invalid");
    }

    // Group 3: Major BOM
    if (!document.getElementById("MajorBOMYes").checked && !document.getElementById("MajorBOMNo").checked) {
        alert("Please select the CHECK BOX for 'Major BOM'.");
        document.getElementById("MajorBOMYes").focus();
        return false;
    }

    let MajorBOMText = document.getElementById("MajorBOMText");
    if (MajorBOMText.value.trim() === "") {
        MajorBOMText.classList.add("is-invalid");
        alert("Major BOM TEXT FIELD is required");
        MajorBOMText.focus();
        return false;
    } else {
        MajorBOMText.classList.remove("is-invalid");
    }

    // Group 4: Project time line
    if (!document.getElementById("TimeLineNo").checked && !document.getElementById("TimeLineYes").checked) {
        alert("Please select the CHECK BOX for 'Project time line'.");
        document.getElementById("TimeLineNo").focus();
        return false;
    }

    let TimeLineText = document.getElementById("TimeLineText");
    if (TimeLineText.value.trim() === "") {
        TimeLineText.classList.add("is-invalid");
        alert("Project time line TEXT FIELD is required");
        TimeLineText.focus();
        return false;
    } else {
        TimeLineText.classList.remove("is-invalid");
    }

    // Group 5: Risk analysis document
    if (!document.getElementById("DocNo").checked && !document.getElementById("DocNoYes").checked) {
        alert("Please select the CHECK BOX for 'Risk analysis document'.");
        document.getElementById("DocNo").focus();
        return false;
    }

    let DocNoText = document.getElementById("DocNoText");
    if (DocNoText.value.trim() === "") {
        DocNoText.classList.add("is-invalid");
        alert("Risk analysis document TEXT FIELD is required");
        DocNoText.focus();
        return false;
    } else {
        DocNoText.classList.remove("is-invalid");
    }

    // Group 6: Pre order acceptance with CFT team
    if (!document.getElementById("CFTNo").checked && !document.getElementById("CFTYes").checked) {
        alert("Please select the CHECK BOX for 'Pre order acceptance with CFT team'.");
        document.getElementById("CFTNo").focus();
        return false;
    }

    let CFTText = document.getElementById("CFTText");
    if (CFTText.value.trim() === "") {
        CFTText.classList.add("is-invalid");
        alert("Pre order acceptance with CFT team TEXT FIELD is required");
        CFTText.focus();
        return false;
    } else {
        CFTText.classList.remove("is-invalid");
    }

    // Group 7: Customer component drawing (Before process, after process)
    if (!document.getElementById("CustomerNo").checked && !document.getElementById("CustomerYes").checked) {
        alert("Please select the CHECK BOX for 'Customer component drawing (Before process, after process)'.");
        document.getElementById("CustomerNo").focus();
        return false;
    }

    let CustomerText = document.getElementById("CustomerText");
    if (CustomerText.value.trim() === "") {
        CustomerText.classList.add("is-invalid");
        alert("Customer component drawing TEXT FIELD is required");
        CustomerText.focus();
        return false;
    } else {
        CustomerText.classList.remove("is-invalid");
    }

    // Group 8: Process automationt
    if (!document.getElementById("AutomationNo").checked && !document.getElementById("AutomationYes").checked) {
        alert("Please select the CHECK BOX for 'Process automationt'.");
        document.getElementById("AutomationNo").focus();
        return false;
    }

    let AutomationText = document.getElementById("AutomationText");
    if (AutomationText.value.trim() === "") {
        AutomationText.classList.add("is-invalid");
        alert("Process automationt TEXT FIELD is required");
        AutomationText.focus();
        return false;
    } else {
        AutomationText.classList.remove("is-invalid");
    }

    // Group 9: Pick and place
    if (!document.getElementById("PickNo").checked && !document.getElementById("PickYes").checked) {
        alert("Please select the CHECK BOX for 'Pick and place'.");
        document.getElementById("PickNo").focus();
        return false;
    }

    let PickText = document.getElementById("PickText");
    if (PickText.value.trim() === "") {
        PickText.classList.add("is-invalid");
        alert("Pick and place TEXT FIELD is required");
        PickText.focus();
        return false;
    } else {
        PickText.classList.remove("is-invalid");
    }
    //
    //  Group 10: Material handling
    if (!document.getElementById("MaterialHandlingNo").checked && !document.getElementById("MaterialHandlingYes").checked) {
        alert("Please select the CHECK BOX for 'Material handling'.");
        document.getElementById("MaterialHandlingNo").focus();
        return false;
    }

    let MaterialHandlingText = document.getElementById("MaterialHandlingText");
    if (MaterialHandlingText.value.trim() === "") {
        MaterialHandlingText.classList.add("is-invalid");
        alert("Material Handling TEXT FIELD is required");
        MaterialHandlingText.focus();
        return false;
    } else {
        MaterialHandlingText.classList.remove("is-invalid");
    }

    // Group 11: Packaging
    if (!document.getElementById("PackagingNo").checked && !document.getElementById("PackagingYes").checked) {
        alert("Please select the CHECK BOX for 'Packaging'.");
        document.getElementById("PackagingNo").focus();
        return false;
    }

    let PackagingText = document.getElementById("PackagingText");
    if (PackagingText.value.trim() === "") {
        PackagingText.classList.add("is-invalid");
        alert("Packaging TEXT FIELD is required");
        PackagingText.focus();
        return false;
    } else {
        PackagingText.classList.remove("is-invalid");
    }

    // Group 12: Segment Study – Automative
    if (!document.getElementById("AutomativeNo").checked && !document.getElementById("AutomativeYes").checked) {
        alert("Please select the CHECK BOX for 'Automative'");
        document.getElementById("AutomativeNo").focus();
        return false;
    }

    let AutomativeText = document.getElementById("AutomativeText");
    if (AutomativeText.value.trim() === "") {
        AutomativeText.classList.add("is-invalid");
        alert("Automative TEXT FIELD is required");
        AutomativeText.focus();
        return false;
    } else {
        AutomativeText.classList.remove("is-invalid");
    }

    // Group 13: FMCG
    if (!document.getElementById("FMCGNo").checked && !document.getElementById("FMCGYes").checked) {
        alert("Please select the CHECK BOX for 'FMCG'");
        document.getElementById("FMCGNo").focus();
        return false;
    }

    let FMCGText = document.getElementById("FMCGText");
    if (FMCGText.value.trim() === "") {
        FMCGText.classList.add("is-invalid");
        alert("FMCG TEXT FIELD is required");
        FMCGText.focus();
        return false;
    } else {
        FMCGText.classList.remove("is-invalid");
    }

    // Group 14: Electronics
    if (!document.getElementById("ElectronicsNo").checked && !document.getElementById("ElectronicsYes").checked) {
        alert("Please select the CHECK BOX for 'Electronics'");
        document.getElementById("ElectronicsNo").focus();
        return false;
    }

    let ElectronicsText = document.getElementById("ElectronicsText");
    if (ElectronicsText.value.trim() === "") {
        ElectronicsText.classList.add("is-invalid");
        alert("Electronics TEXT FIELD is required");
        ElectronicsText.focus();
        return false;
    } else {
        ElectronicsText.classList.remove("is-invalid");
    }

    // Group 15: Food and beverage
    if (!document.getElementById("FoodNo").checked && !document.getElementById("FoodYes").checked) {
        alert("Please select the CHECK BOX for 'Food and beverage'");
        document.getElementById("FoodNo").focus();
        return false;
    }

    let FoodText = document.getElementById("FoodText");
    if (FoodText.value.trim() === "") {
        FoodText.classList.add("is-invalid");
        alert("Food and beverage TEXT FIELD is required");
        FoodText.focus();
        return false;
    } else {
        FoodText.classList.remove("is-invalid");
    }

    // Group 16: Aerospace
    if (!document.getElementById("AerospaceNo").checked && !document.getElementById("AerospaceYes").checked) {
        alert("Please select the CHECK BOX for 'Aerospace'");
        document.getElementById("AerospaceNo").focus();
        return false;
    }

    let AerospaceText = document.getElementById("AerospaceText");
    if (AerospaceText.value.trim() === "") {
        AerospaceText.classList.add("is-invalid");
        alert("Aerospace TEXT FIELD is required");
        AerospaceText.focus();
        return false;
    } else {
        AerospaceText.classList.remove("is-invalid");
    }

    // Group 17: General
    if (!document.getElementById("GeneralNo").checked && !document.getElementById("GeneralYes").checked) {
        alert("Please select the CHECK BOX for 'General'");
        document.getElementById("GeneralNo").focus();
        return false;
    }

    let GeneralText = document.getElementById("GeneralText");
    if (GeneralText.value.trim() === "") {
        GeneralText.classList.add("is-invalid");
        alert("General TEXT FIELD is required");
        GeneralText.focus();
        return false;
    } else {
        GeneralText.classList.remove("is-invalid");
    }

    // Group 18: Comparison – Repeat order (Repeat order)
    if (!document.getElementById("RepeatNo").checked && !document.getElementById("RepeatYes").checked) {
        alert("Please select the CHECK BOX for 'Repeat order or New or R&D (Repeat order)'.");
        document.getElementById("RepeatNo").focus();
        return false;
    }

    let RepeatText = document.getElementById("RepeatText");
    if (RepeatText.value.trim() === "") {
        RepeatText.classList.add("is-invalid");
        alert("Repeat order or New or R&D TEXT FIELD is required");
        RepeatText.focus();
        return false;
    } else {
        RepeatText.classList.remove("is-invalid");
    }

    // Group 19: Comparison – New order
    if (!document.getElementById("NewNo").checked && !document.getElementById("NewYes").checked) {
        alert("Please select the CHECK BOX for 'Similar application available but not done by BGR NEO. (New order)'.");
        document.getElementById("NewNo").focus();
        return false;
    }

    let NewText = document.getElementById("NewText");
    if (NewText.value.trim() === "") {
        NewText.classList.add("is-invalid");
        alert("Similar application available but not done by BGR NEO TEXT FIELD is required");
        NewText.focus();
        return false;
    } else {
        NewText.classList.remove("is-invalid");
    }

    // Group 20: Comparison – R&D
    if (!document.getElementById("R&DNo").checked && !document.getElementById("R&DYes").checked) {
        alert("Please select the CHECK BOX for 'Not done anywhere else. (R&D)'.");
        document.getElementById("R&DNo").focus();
        return false;
    }

    let RDText = document.getElementById("R&DText");
    if (RDText.value.trim() === "") {
        RDText.classList.add("is-invalid");
        alert("Not done anywhere else TEXT FIELD is required");
        RDText.focus();
        return false;
    } else {
        RDText.classList.remove("is-invalid");
    }

    // Group 21: USP
    if (!document.getElementById("BGRNEOUSPNo").checked && !document.getElementById("BGRNEOUSPYes").checked) {
        alert("Please select the CHECK BOX for 'Can we use any of the item asIs the solution can be BGR NEO USP'.");
        document.getElementById("BGRNEOUSPNo").focus();
        return false;
    }

    let BGRNEOUSPText = document.getElementById("BGRNEOUSPText");
    if (BGRNEOUSPText.value.trim() === "") {
        BGRNEOUSPText.classList.add("is-invalid");
        alert("Can we use any of the item asIs the solution can be BGR NEO USP TEXT FIELD is required");
        BGRNEOUSPText.focus();
        return false;
    } else {
        BGRNEOUSPText.classList.remove("is-invalid");
    }

    // Group 22: Guarantees / Acceptance criteria – Cycle time
    if (!document.getElementById("speckNo").checked && !document.getElementById("speckYes").checked) {
        alert("Please select the CHECK BOX for 'BGR NEO have achieved same cycle time in previous projects with similar speck'");
        document.getElementById("speckNo").focus();
        return false;
    }

    let speckText = document.getElementById("speckText");
    if (speckText.value.trim() === "") {
        speckText.classList.add("is-invalid");
        alert("BGR NEO have achieved same cycle time in previous projects with similar speck TEXT FIELD is required");
        speckText.focus();
        return false;
    } else {
        speckText.classList.remove("is-invalid");
    }

    // Group 23: Guarantees / Acceptance criteria – Similar cycle time (similar concept)
    if (!document.getElementById("SimilarNo").checked && !document.getElementById("SimilarYes").checked) {
        alert("Please select the CHECK BOX for 'Similar cycle time not done by BGR NEO but done by competitors with similar concept'.");
        document.getElementById("SimilarNo").focus();
        return false;
    }

    let SimilarText = document.getElementById("SimilarText");
    if (SimilarText.value.trim() === "") {
        SimilarText.classList.add("is-invalid");
        alert("Similar cycle time not done by BGR NEO but done by competitors with similar concept TEXT FIELD is required");
        SimilarText.focus();
        return false;
    } else {
        SimilarText.classList.remove("is-invalid");
    }

    // Group 24: Guarantees / Acceptance criteria – Similar cycle time (different concept)
    if (!document.getElementById("DifferentNo").checked && !document.getElementById("DifferentYes").checked) {
        alert("Please select the CHECK BOX for 'Similar cycle time not done by BGR NEO but done by competitors with different concept'.");
        document.getElementById("DifferentNo").focus();
        return false;
    }

    let DifferentText = document.getElementById("DifferentText");
    if (DifferentText.value.trim() === "") {
        DifferentText.classList.add("is-invalid");
        alert("Similar cycle time not done by BGR NEO but done by competitors with different concept TEXT FIELD is required");
        DifferentText.focus();
        return false;
    } else {
        DifferentText.classList.remove("is-invalid");
    }

    // Group 25: Guarantees / Acceptance criteria – Not done anywhere else
    if (!document.getElementById("NotDoneNo").checked && !document.getElementById("NotDoneYes").checked) {
        alert("Please select the CHECK BOX for 'Not done anywhere else'.");
        document.getElementById("NotDoneNo").focus();
        return false;
    }

    let NotDoneText = document.getElementById("NotDoneText");
    if (NotDoneText.value.trim() === "") {
        NotDoneText.classList.add("is-invalid");
        alert("Not done anywhere else TEXT FIELD is required");
        NotDoneText.focus();
        return false;
    } else {
        NotDoneText.classList.remove("is-invalid");
    }

    // Group 26: Cycle time chart
    if (!document.getElementById("TimeChartNo").checked && !document.getElementById("TimeChartYes").checked) {
        alert("Please select the CHECK BOX for 'Cycle time chart'.");
        document.getElementById("TimeChartNo").focus();
        return false;
    }

    let TimeChartText = document.getElementById("TimeChartText");
    if (TimeChartText.value.trim() === "") {
        TimeChartText.classList.add("is-invalid");
        alert("Cycle time chart TEXT FIELD is required");
        TimeChartText.focus();
        return false;
    } else {
        TimeChartText.classList.remove("is-invalid");
    }

    // Group 27: Performance FAT & SAT – Position accuracy
    if (!document.getElementById("PositionNo").checked && !document.getElementById("PositionYes").checked) {
        alert("Please select the CHECK BOX for 'Position accuracy requirement is required'.");
        document.getElementById("PositionNo").focus();
        return false;
    }

    let PositionText = document.getElementById("PositionText");
    if (PositionText.value.trim() === "") {
        PositionText.classList.add("is-invalid");
        alert("Position accuracy requirement TEXT FIELD is required");
        PositionText.focus();
        return false;
    } else {
        PositionText.classList.remove("is-invalid");
    }

    // Group 28: Performance FAT & SAT – Orientation accuracy
    if (!document.getElementById("AccuracyNo").checked && !document.getElementById("AccuracyYes").checked) {
        alert("Please select the CHECK BOX for 'Orientation accuracy requirement is required'.");
        document.getElementById("AccuracyNo").focus();
        return false;
    }

    let AccuracyText = document.getElementById("AccuracyText");
    if (AccuracyText.value.trim() === "") {
        AccuracyText.classList.add("is-invalid");
        alert("Orientation accuracy requirement TEXT FIELD is required");
        AccuracyText.focus();
        return false;
    } else {
        AccuracyText.classList.remove("is-invalid");
    }

    // Group 29: Performance FAT & SAT – Surface finish
    if (!document.getElementById("SurfaceFinishNo").checked && !document.getElementById("SurfaceFinishYes").checked) {
        alert("Please select the CHECK BOX for 'Surface finish requirement is required'.");
        document.getElementById("SurfaceFinishNo").focus();
        return false;
    }

    let SurfaceFinishText = document.getElementById("SurfaceFinishText");
    if (SurfaceFinishText.value.trim() === "") {
        SurfaceFinishText.classList.add("is-invalid");
        alert("Surface finish requirement TEXT FIELD is required");
        SurfaceFinishText.focus();
        return false;
    } else {
        SurfaceFinishText.classList.remove("is-invalid");
    }

    // Group 30: Performance FAT & SAT – Diameter accuracy
    if (!document.getElementById("DiameterNo").checked && !document.getElementById("DiameterYes").checked) {
        alert("Please select the CHECK BOX for 'Diameter accuracy requirement is required'.");
        document.getElementById("DiameterNo").focus();
        return false;
    }

    let DiameterText = document.getElementById("DiameterText");
    if (DiameterText.value.trim() === "") {
        DiameterText.classList.add("is-invalid");
        alert("Diameter accuracy requirement TEXT FIELD is required");
        DiameterText.focus();
        return false;
    } else {
        DiameterText.classList.remove("is-invalid");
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
    if (!validateTechCommOfferForm()) {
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
    titleCell.value = "TECHNO COMMERCIAL OFFER - CHECKLIST";
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };

    worksheet.mergeCells('C5:F5');

    let AuthorCell = worksheet.getCell("D5");
    AuthorCell.value = "Author:";
    AuthorCell.font = { size: 13, bold: true };
    AuthorCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Insert Document Details in Column G
    worksheet.getCell("G2").value = "Document no : DC / R / 108";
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
        ["What is the Application", "Application study", "Scope of supply",
            getCheck("SupplyNo"), getCheck("SupplyYes"), getValue("SupplyText"), getValue("SupplyRemarks")
        ],
        ["", "", "Process Flow",
            getCheck("ProcessFlowNo"), getCheck("ProcessFlowYes"), getValue("ProcessFlowText"), getValue("ProcessFlowRemarks")
        ],
        ["", "", "Major BOM",
            getCheck("MajorBOMYes"), getCheck("MajorBOMNo"), getValue("MajorBOMText"), getValue("MajorBOMRemarks")
        ],
        ["", "", "Project time line",
            getCheck("TimeLineNo"), getCheck("TimeLineYes"), getValue("TimeLineText"), getValue("TimeLineRemarks")
        ],
        ["", "", "Risk analysis document",
            getCheck("DocNo"), getCheck("DocNoYes"), getValue("DocNoText"), getValue("DocNoRemarks")
        ],
        ["", "", "Pre order acceptance with CFT team",
            getCheck("CFTNo"), getCheck("CFTYes"), getValue("CFTText"), getValue("CFTRemarks")
        ],
        ["", "", "Customer component drawing (Before process, after process)",
            getCheck("CustomerNo"), getCheck("CustomerYes"), getValue("CustomerText"), getValue("CustomerRemarks")
        ],
        ["", "", "Process automation",
            getCheck("AutomationNo"), getCheck("AutomationYes"), getValue("AutomationText"), getValue("AutomationRemarks")
        ],
        ["", "", "Pick and place",
            getCheck("PickNo"), getCheck("PickYes"), getValue("PickText"), getValue("PickRemarks")
        ],
        ["", "", "Material handling",
            getCheck("MaterialHandlingNo"), getCheck("MaterialHandlingYes"), getValue("MaterialHandlingText"), getValue("MaterialHandlingRemarks")
        ],
        ["", "", "Packaging",
            getCheck("PackagingNo"), getCheck("PackagingYes"), getValue("PackagingText"), getValue("PackagingRemarks")
        ],
        ["What is the Segment", "Segment study", "Automative",
            getCheck("AutomativeNo"), getCheck("AutomativeYes"), getValue("AutomativeText"), getValue("AutomativeRemarks")
        ],
        ["", "", "FMCG",
            getCheck("FMCGNo"), getCheck("FMCGYes"), getValue("FMCGText"), getValue("FMCGRemarks")
        ],
        ["", "", "Electronics",
            getCheck("ElectronicsNo"), getCheck("ElectronicsYes"), getValue("ElectronicsText"), getValue("ElectronicsRemarks")
        ],
        ["", "", "Food and beverage",
            getCheck("FoodNo"), getCheck("FoodYes"), getValue("FoodText"), getValue("FoodRemarks")
        ],
        ["", "", "Aerospace",
            getCheck("AerospaceNo"), getCheck("AerospaceYes"), getValue("AerospaceText"), getValue("AerospaceRemarks")
        ],
        ["", "", "General",
            getCheck("GeneralNo"), getCheck("GeneralYes"), getValue("GeneralText"), getValue("GeneralRemarks")
        ],
        ["Comparison", "Repeat order or New or R&D", "Have done similar kind of application. (Repeat order)",
            getCheck("RepeatNo"), getCheck("RepeatYes"), getValue("RepeatText"), getValue("RepeatRemarks")
        ],
        ["", "", "Similar application available but not done by BGR NEO. (New order)",
            getCheck("NewNo"), getCheck("NewYes"), getValue("NewText"), getValue("NewRemarks")
        ],
        ["", "", "Not done any where else. (R&D)",
            getCheck("R&DNo"), getCheck("R&DYes"), getValue("R&DText"), getValue("R&DRemarks")
        ],
        ["What is the USP", "Unique selling point study", "Can we use any of the item asIs the solution can be BGR NEO USP",
            getCheck("BGRNEOUSPNo"), getCheck("BGRNEOUSPYes"), getValue("BGRNEOUSPText"), getValue("BGRNEOUSPRemarks")
        ],
        ["Guarantees / Acceptance criteria", "Cycle time", "BGR NEO have achieved same cycle time in previous projects with similar speck",
            getCheck("speckNo"), getCheck("speckYes"), getValue("speckText"), getValue("speckRemarks")
        ],
        ["", "", "Similar cycle time not done by BGR NEO but done by competitors with similar concept",
            getCheck("SimilarNo"), getCheck("SimilarYes"), getValue("SimilarText"), getValue("SimilarRemarks")
        ],
        ["", "", "Similar cycle time not done by BGR NEO but done by competitors with different concept",
            getCheck("DifferentNo"), getCheck("DifferentYes"), getValue("DifferentText"), getValue("DifferentRemarks")
        ],
        ["", "", "Not done any where else",
            getCheck("NotDoneNo"), getCheck("NotDoneYes"), getValue("NotDoneText"), getValue("NotDoneRemarks")
        ],
        ["", "", "Cycle time chart",
            getCheck("TimeChartNo"), getCheck("TimeChartYes"), getValue("TimeChartText"), getValue("TimeChartRemarks")
        ],
        ["", "Performance FAT & SAT", "Position accuracy requirement is required",
            getCheck("PositionNo"), getCheck("PositionYes"), getValue("PositionText"), getValue("PositionRemarks")
        ],
        ["", "", "Orientation accuracy requirement is required",
            getCheck("AccuracyNo"), getCheck("AccuracyYes"), getValue("AccuracyText"), getValue("AccuracyRemarks")
        ],
        ["", "", "Surface finish requirement is required",
            getCheck("SurfaceFinishNo"), getCheck("SurfaceFinishYes"), getValue("SurfaceFinishText"), getValue("SurfaceFinishRemarks")
        ],
        ["", "", "Diameter accuracy requirement is required",
            getCheck("DiameterNo"), getCheck("DiameterYes"), getValue("DiameterText"), getValue("DiameterRemarks")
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
    let fileName = `TECHNO_COMMERCIAL_OFFER_${currentDate}.xlsx`;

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

    setupCheckboxToggle("SupplyNo", "SupplyYes");
    setupCheckboxToggle("ProcessFlowNo", "ProcessFlowYes");
    setupCheckboxToggle("MajorBOMYes", "MajorBOMNo");
    setupCheckboxToggle("TimeLineNo", "TimeLineYes");
    setupCheckboxToggle("DocNo", "DocNoYes");
    setupCheckboxToggle("CFTNo", "CFTYes");
    setupCheckboxToggle("CustomerNo", "CustomerYes");
    setupCheckboxToggle("AutomationNo", "AutomationYes");
    setupCheckboxToggle("PickNo", "PickYes");
    setupCheckboxToggle("MaterialHandlingNo", "MaterialHandlingYes");
    setupCheckboxToggle("PackagingNo", "PackagingYes");
    setupCheckboxToggle("AutomativeNo", "AutomativeYes");
    setupCheckboxToggle("FMCGNo", "FMCGYes");
    setupCheckboxToggle("ElectronicsNo", "ElectronicsYes");
    setupCheckboxToggle("FoodNo", "FoodYes");
    setupCheckboxToggle("AerospaceNo", "AerospaceYes");
    setupCheckboxToggle("GeneralNo", "GeneralYes");
    setupCheckboxToggle("RepeatNo", "RepeatYes");
    setupCheckboxToggle("NewNo", "NewYes");
    setupCheckboxToggle("R&DNo", "R&DYes");
    setupCheckboxToggle("BGRNEOUSPNo", "BGRNEOUSPYes");
    setupCheckboxToggle("speckNo", "speckYes");
    setupCheckboxToggle("SimilarNo", "SimilarYes");
    setupCheckboxToggle("DifferentNo", "DifferentYes");
    setupCheckboxToggle("NotDoneNo", "NotDoneYes");
    setupCheckboxToggle("TimeChartNo", "TimeChartYes");
    setupCheckboxToggle("PositionNo", "PositionYes");
    setupCheckboxToggle("AccuracyNo", "AccuracyYes");
    setupCheckboxToggle("SurfaceFinishNo", "SurfaceFinishYes");
    setupCheckboxToggle("DiameterNo", "DiameterYes");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validateTechCommOfferForm()) {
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
            { content: "TECHNO COMMERCIAL OFFER - CHECKLIST", styles: { halign: 'center', valign: 'middle', fontStyle: 'bold', fontSize: 14 } },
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
            { content: "What is the Application", rowSpan: 11 },
            { content: "Application study", rowSpan: 11 },
            "Scope of supply",
            getCheck("SupplyNo"),
            getCheck("SupplyYes"),
            getValue("SupplyText"),
            getValue("SupplyRemarks")
        ],
        [
            "Process Flow",
            getCheck("ProcessFlowNo"),
            getCheck("ProcessFlowYes"),
            getValue("ProcessFlowText"),
            getValue("ProcessFlowRemarks")
        ],
        [
            "Major BOM",
            getCheck("MajorBOMYes"),
            getCheck("MajorBOMNo"),
            getValue("MajorBOMText"),
            getValue("MajorBOMRemarks")
        ],
        [
            "Project time line",
            getCheck("TimeLineNo"),
            getCheck("TimeLineYes"),
            getValue("TimeLineText"),
            getValue("TimeLineRemarks")
        ],
        [
            "Risk analysis document",
            getCheck("DocNo"),
            getCheck("DocNoYes"),
            getValue("DocNoText"),
            getValue("DocNoRemarks")
        ],
        [
            "Pre order acceptance with CFT team",
            getCheck("CFTNo"),
            getCheck("CFTYes"),
            getValue("CFTText"),
            getValue("CFTRemarks")
        ],
        [
            "Customer component drawing (Before process, after process)",
            getCheck("CustomerNo"),
            getCheck("CustomerYes"),
            getValue("CustomerText"),
            getValue("CustomerRemarks")
        ],
        [
            "Process automation",
            getCheck("AutomationNo"),
            getCheck("AutomationYes"),
            getValue("AutomationText"),
            getValue("AutomationRemarks")
        ],
        [
            "Pick and place",
            getCheck("PickNo"),
            getCheck("PickYes"),
            getValue("PickText"),
            getValue("PickRemarks")
        ],
        [
            "Material handling",
            getCheck("MaterialHandlingNo"),
            getCheck("MaterialHandlingYes"),
            getValue("MaterialHandlingText"),
            getValue("MaterialHandlingRemarks")
        ],
        [
            "Packaging",
            getCheck("PackagingNo"),
            getCheck("PackagingYes"),
            getValue("PackagingText"),
            getValue("PackagingRemarks")
        ],
        [
            { content: "What is the Segment", rowSpan: 6 },
            { content: "Segment study", rowSpan: 6 },
            "Automative",
            getCheck("AutomativeNo"),
            getCheck("AutomativeYes"),
            getValue("AutomativeText"),
            getValue("AutomativeRemarks")
        ],
        [
            "FMCG",
            getCheck("FMCGNo"),
            getCheck("FMCGYes"),
            getValue("FMCGText"),
            getValue("FMCGRemarks")
        ],
        [
            "Electronics",
            getCheck("ElectronicsNo"),
            getCheck("ElectronicsYes"),
            getValue("ElectronicsText"),
            getValue("ElectronicsRemarks")
        ],
        [
            "Food and beverage",
            getCheck("FoodNo"),
            getCheck("FoodYes"),
            getValue("FoodText"),
            getValue("FoodRemarks")
        ],
        [
            "Aerospace",
            getCheck("AerospaceNo"),
            getCheck("AerospaceYes"),
            getValue("AerospaceText"),
            getValue("AerospaceRemarks")
        ],
        [
            "General",
            getCheck("GeneralNo"),
            getCheck("GeneralYes"),
            getValue("GeneralText"),
            getValue("GeneralRemarks")
        ],
        [
            { content: "Comparison", rowSpan: 3 },
            { content: "Repeat order or New or R&D", rowSpan: 3 },
            "Have done similar kind of application. (Repeat order)",
            getCheck("RepeatNo"),
            getCheck("RepeatYes"),
            getValue("RepeatText"),
            getValue("RepeatRemarks")
        ],
        [
            "Similar application available but not done by BGR NEO. (New order)",
            getCheck("NewNo"),
            getCheck("NewYes"),
            getValue("NewText"),
            getValue("NewRemarks")
        ],
        [
            "Not done any where else(R&D)",
            getCheck("R&DNo"),
            getCheck("R&DYes"),
            getValue("R&DText"),
            getValue("R&DRemarks")
        ],
        [
            { content: "What is the USP", rowSpan: 1 },
            { content: "Unique selling point study", rowSpan: 1 },
            "Can we use any of the item asIs the solution can be BGR NEO USP",
            getCheck("BGRNEOUSPNo"),
            getCheck("BGRNEOUSPYes"),
            getValue("BGRNEOUSPText"),
            getValue("BGRNEOUSPRemarks")
        ],
        [
            { content: "Guarantees / Acceptance criteria", rowSpan: 9 },
            { content: "Cycle time", rowSpan: 5 },
            "BGR NEO have achieved same cycle time in previous projects with similar speck",
            getCheck("speckNo"),
            getCheck("speckYes"),
            getValue("speckText"),
            getValue("speckRemarks")
        ],
        [
            "Similar cycle time not done by BGR NEO but done by competitors with similar concept",
            getCheck("SimilarNo"),
            getCheck("SimilarYes"),
            getValue("SimilarText"),
            getValue("SimilarRemarks")
        ],
        [
            "Similar cycle time not done by BGR NEO but done by competitors with different concept",
            getCheck("DifferentNo"),
            getCheck("DifferentYes"),
            getValue("DifferentText"),
            getValue("DifferentRemarks")
        ],
        [
            "Not done any where else",
            getCheck("NotDoneNo"),
            getCheck("NotDoneYes"),
            getValue("NotDoneText"),
            getValue("NotDoneRemarks")
        ],
        [
            "Cycle time chart",
            getCheck("TimeChartNo"),
            getCheck("TimeChartYes"),
            getValue("TimeChartText"),
            getValue("TimeChartRemarks")
        ],
        [
            { content: "Performance FAT & SAT", rowSpan: 4 },
            "Position accuracy requirement is required",
            getCheck("PositionNo"),
            getCheck("PositionYes"),
            getValue("PositionText"),
            getValue("PositionRemarks")
        ],
        [
            "Orientation accuracy requirement is required",
            getCheck("AccuracyNo"),
            getCheck("AccuracyYes"),
            getValue("AccuracyText"),
            getValue("AccuracyRemarks")
        ],
        [
            "Surface finish requirement is required",
            getCheck("SurfaceFinishNo"),
            getCheck("SurfaceFinishYes"),
            getValue("SurfaceFinishText"),
            getValue("SurfaceFinishRemarks")
        ],
        [
            "Diameter accuracy requirement is required",
            getCheck("DiameterNo"),
            getCheck("DiameterYes"),
            getValue("DiameterText"),
            getValue("DiameterRemarks")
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
    let fileName = `TCO_Checklist_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}