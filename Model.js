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

    // 	All features are created as per standard practice
    if (!document.getElementById("PracticeNo").checked && !document.getElementById("PracticeYes").checked) {
        alert("All features are created as per standard practice CHECK BOX is required");
        document.getElementById("PracticeNo").focus();
        return false;
    }

    let PracticeText = document.getElementById("PracticeText");
    if (PracticeText.value.trim() === "") {
        PracticeText.classList.add("is-invalid");
        alert("	All features are created as per standard practice TEXT FIELD is required");
        PracticeText.focus();
        return false;
    } else {
        PracticeText.classList.remove("is-invalid");
    }

    // Is all the sketch are fully defined
    if (!document.getElementById("SketchNo").checked && !document.getElementById("SketchYes").checked) {
        alert("Is all the sketch are fully defined CHECK BOX is required");
        document.getElementById("SketchNo").focus();
        return false;
    }

    let SketchText = document.getElementById("SketchText");
    if (SketchText.value.trim() === "") {
        SketchText.classList.add("is-invalid");
        alert("Is all the sketch are fully defined TEXT FIELD is required");
        SketchText.focus();
        return false;
    } else {
        SketchText.classList.remove("is-invalid");
    }

    // Is the part is ergonomicaly designed	
    if (!document.getElementById("ErgonomicalyNo").checked && !document.getElementById("ErgonomicalyYes").checked) {
        alert("Is the part is ergonomicaly designed	 CHECK BOX is required");
        document.getElementById("ErgonomicalyNo").focus();
        return false;
    }

    let ErgonomicalyText = document.getElementById("ErgonomicalyText");
    if (ErgonomicalyText.value.trim() === "") {
        ErgonomicalyText.classList.add("is-invalid");
        alert("Is the part is ergonomicaly designed	 TEXT FIELD is required");
        ErgonomicalyText.focus();
        return false;
    } else {
        ErgonomicalyText.classList.remove("is-invalid");
    }

    // 	Is the part is will solve the purpose
    if (!document.getElementById("SolveYes").checked && !document.getElementById("SolveNo").checked) {
        alert("Is the part is will solve the purpose CHECK BOX is required");
        document.getElementById("SolveYes").focus();
        return false;
    }

    let SolveText = document.getElementById("SolveText");
    if (SolveText.value.trim() === "") {
        SolveText.classList.add("is-invalid");
        alert("	Is the part is will solve the purpose TEXT FIELD is required");
        SolveText.focus();
        return false;
    } else {
        SolveText.classList.remove("is-invalid");
    }

    // Is it is accessibale for replacement
    if (!document.getElementById("ReplacementNo").checked && !document.getElementById("ReplacementYes").checked) {
        alert("Is it is accessibale for replacement CHECK BOX is required");
        document.getElementById("ReplacementNo").focus();
        return false;
    }

    let ReplacementText = document.getElementById("ReplacementText");
    if (ReplacementText.value.trim() === "") {
        ReplacementText.classList.add("is-invalid");
        alert("Is it is accessibale for replacement TEXT FIELD is required");
        ReplacementText.focus();
        return false;
    } else {
        ReplacementText.classList.remove("is-invalid");
    }

    // Is the part can be assembled	
    if (!document.getElementById("AssembledYes").checked && !document.getElementById("AssembledNo").checked) {
        alert("Is the part can be assembled	 CHECK BOX is required");
        document.getElementById("AssembledYes").focus();
        return false;
    }

    let AssembledText = document.getElementById("AssembledText");
    if (AssembledText.value.trim() === "") {
        AssembledText.classList.add("is-invalid");
        alert("Is the part can be assembled	 TEXT FIELD is required");
        AssembledText.focus();
        return false;
    } else {
        AssembledText.classList.remove("is-invalid");
    }

    // 	Is the part can be manufactured
    if (!document.getElementById("ManufacturedNo").checked && !document.getElementById("ManufacturedYes").checked) {
        alert("Is the part can be manufactured CHECK BOX is required");
        document.getElementById("ManufacturedNo").focus();
        return false;
    }

    let ManufacturedText = document.getElementById("ManufacturedText");
    if (ManufacturedText.value.trim() === "") {
        ManufacturedText.classList.add("is-invalid");
        alert("	Is the part can be manufactured TEXT FIELD is required");
        ManufacturedText.focus();
        return false;
    } else {
        ManufacturedText.classList.remove("is-invalid");
    }

    // Is the budget estimated for the part will be meet
    if (!document.getElementById("BudgetYes").checked && !document.getElementById("BudgetNo").checked) {
        alert("Is the budget estimated for the part will be meet CHECK BOX is required");
        document.getElementById("BudgetYes").focus();
        return false;
    }

    let BudgetText = document.getElementById("BudgetText");
    if (BudgetText.value.trim() === "") {
        BudgetText.classList.add("is-invalid");
        alert("Is the budget estimated for the part will be meet TEXT FIELD is required");
        BudgetText.focus();
        return false;
    } else {
        BudgetText.classList.remove("is-invalid");
    }

    // Is hardening process and spec mentioned	
    if (!document.getElementById("HardeningNo").checked && !document.getElementById("HardeningYes").checked) {
        alert("Is hardening process and spec mentioned	 CHECK BOX is required");
        document.getElementById("HardeningNo").focus();
        return false;
    }

    let HardeningText = document.getElementById("HardeningText");
    if (HardeningText.value.trim() === "") {
        HardeningText.classList.add("is-invalid");
        alert("Is hardening process and spec mentioned	 TEXT FIELD is required");
        HardeningText.focus();
        return false;
    } else {
        HardeningText.classList.remove("is-invalid");
    }

    // Painting or coating mentioned
    if (!document.getElementById("PaintingYes").checked && !document.getElementById("PaintingNo").checked) {
        alert("Painting or coating mentioned CHECK BOX is required");
        document.getElementById("PaintingYes").focus();
        return false;
    }

    let PaintingText = document.getElementById("PaintingText");
    if (PaintingText.value.trim() === "") {
        PaintingText.classList.add("is-invalid");
        alert("Painting or coating mentioned TEXT FIELD is required");
        PaintingText.focus();
        return false;
    } else {
        PaintingText.classList.remove("is-invalid");
    }

    // STEPPED SHAFT SEATING PLACE UNDER CUT SHOULD BE PROVIDED
    if (!document.getElementById("ShaftSeatingNo").checked && !document.getElementById("ShaftSeatingYes").checked) {
        alert("STEPPED SHAFT SEATING PLACE UNDER CUT SHOULD BE PROVIDED CHECK BOX is required");
        document.getElementById("ShaftSeatingNo").focus();
        return false;
    }

    let ShaftSeatingText = document.getElementById("ShaftSeatingText");
    if (ShaftSeatingText.value.trim() === "") {
        ShaftSeatingText.classList.add("is-invalid");
        alert("STEPPED SHAFT SEATING PLACE UNDER CUT SHOULD BE PROVIDED TEXT FIELD is required");
        ShaftSeatingText.focus();
        return false;
    } else {
        ShaftSeatingText.classList.remove("is-invalid");
    }

    // Painting or coating finish mentioned( glossy,Mat, Natural)	
    if (!document.getElementById("NaturalYes").checked && !document.getElementById("NaturalNo").checked) {
        alert("Painting or coating finish mentioned( glossy,Mat, Natural)	 CHECK BOX is required");
        document.getElementById("NaturalYes").focus();
        return false;
    }

    let NaturalText = document.getElementById("NaturalText");
    if (NaturalText.value.trim() === "") {
        NaturalText.classList.add("is-invalid");
        alert("Painting or coating finish mentioned( glossy,Mat, Natural)	 TEXT FIELD is required");
        NaturalText.focus();
        return false;
    } else {
        NaturalText.classList.remove("is-invalid");
    }

    // Have you ensured no cut-outs and holes interfere along sheet bending line?(Check in flat-pattern view)	
    if (!document.getElementById("SheetBendingYes").checked && !document.getElementById("SheetBendingNo").checked) {
        alert("Have you ensured no cut-outs and holes interfere along sheet bending line?(Check in flat-pattern view) CHECK BOX is required");
        document.getElementById("SheetBendingYes").focus();
        return false;
    }

    let SheetBendingText = document.getElementById("SheetBendingText");
    if (SheetBendingText.value.trim() === "") {
        SheetBendingText.classList.add("is-invalid");
        alert("Have you ensured no cut-outs and holes interfere along sheet bending line?(Check in flat-pattern view) TEXT FIELD is required");
        SheetBendingText.focus();
        return false;
    } else {
        SheetBendingText.classList.remove("is-invalid");
    }

    // 	Appropriate GD&T Provided?
    if (!document.getElementById("GDTNo").checked && !document.getElementById("GDTYes").checked) {
        alert("Appropriate GD&T Provided? CHECK BOX is required");
        document.getElementById("GDTNo").focus();
        return false;
    }

    let GDTText = document.getElementById("GDTText");
    if (GDTText.value.trim() === "") {
        GDTText.classList.add("is-invalid");
        alert("	Appropriate GD&T Provided? TEXT FIELD is required");
        GDTText.focus();
        return false;
    } else {
        GDTText.classList.remove("is-invalid");
    }

    // Datum provided as per machining feasibility?
    if (!document.getElementById("FeasibilityYes").checked && !document.getElementById("FeasibilityNo").checked) {
        alert("Datum provided as per machining feasibility? CHECK BOX is required");
        document.getElementById("FeasibilityYes").focus();
        return false;
    }

    let FeasibilityText = document.getElementById("FeasibilityText");
    if (FeasibilityText.value.trim() === "") {
        FeasibilityText.classList.add("is-invalid");
        alert("Datum provided as per machining feasibility? TEXT FIELD is required");
        FeasibilityText.focus();
        return false;
    } else {
        FeasibilityText.classList.remove("is-invalid");
    }

    // Surface finish provided in the area based on application?	
    if (!document.getElementById("SurfaceNo").checked && !document.getElementById("SurfaceYes").checked) {
        alert("Surface finish provided in the area based on application? CHECK BOX is required");
        document.getElementById("SurfaceNo").focus();
        return false;
    }

    let SurfaceText = document.getElementById("SurfaceText");
    if (SurfaceText.value.trim() === "") {
        SurfaceText.classList.add("is-invalid");
        alert("Surface finish provided in the area based on application? TEXT FIELD is required");
        SurfaceText.focus();
        return false;
    } else {
        SurfaceText.classList.remove("is-invalid");
    }

    // Is the right material is selected?	
    if (!document.getElementById("RightMatYes").checked && !document.getElementById("RightMatNo").checked) {
        alert("Is the right material is selected? CHECK BOX is required");
        document.getElementById("RightMatYes").focus();
        return false;
    }

    let RightMatText = document.getElementById("RightMatText");
    if (RightMatText.value.trim() === "") {
        RightMatText.classList.add("is-invalid");
        alert("Is the right material is selected? TEXT FIELD is required");
        RightMatText.focus();
        return false;
    } else {
        RightMatText.classList.remove("is-invalid");
    }

    // For all couterbore and free hole tolerance if the pitch is more than 100mm tolerance should be ± 0.1mm	
    if (!document.getElementById("couterboreNo").checked && !document.getElementById("couterboreYes").checked) {
        alert("For all couterbore and free hole tolerance if the pitch is more than 100mm tolerance should be ± 0.1mm	 CHECK BOX is required");
        document.getElementById("couterboreNo").focus();
        return false;
    }

    let couterboreText = document.getElementById("couterboreText");
    if (couterboreText.value.trim() === "") {
        couterboreText.classList.add("is-invalid");
        alert("For all couterbore and free hole tolerance if the pitch is more than 100mm tolerance should be ± 0.1mm	 TEXT FIELD is required");
        couterboreText.focus();
        return false;
    } else {
        couterboreText.classList.remove("is-invalid");
    }

    // Section views for hidded and other important features added?
    if (!document.getElementById("HiddedNo").checked && !document.getElementById("HiddedYes").checked) {
        alert("Section views for hidded and other important features added? CHECK BOX is required");
        document.getElementById("HiddedNo").focus();
        return false;
    }

    let HiddedText = document.getElementById("HiddedText");
    if (HiddedText.value.trim() === "") {
        HiddedText.classList.add("is-invalid");
        alert("Section views for hidded and other important features added? TEXT FIELD is required");
        HiddedText.focus();
        return false;
    } else {
        HiddedText.classList.remove("is-invalid");
    }

    // Is counter bore properly conveyed for its orientation?	
    if (!document.getElementById("OrientationYes").checked && !document.getElementById("OrientationNo").checked) {
        alert("Is counter bore properly conveyed for its orientation? CHECK BOX is required");
        document.getElementById("OrientationYes").focus();
        return false;
    }

    let OrientationText = document.getElementById("OrientationText");
    if (OrientationText.value.trim() === "") {
        OrientationText.classList.add("is-invalid");
        alert("Is counter bore properly conveyed for its orientation? TEXT FIELD is required");
        OrientationText.focus();
        return false;
    } else {
        OrientationText.classList.remove("is-invalid");
    }

    // 	All sharp edge to be chamfered
    if (!document.getElementById("ChamferedNo").checked && !document.getElementById("ChamferedYes").checked) {
        alert("All sharp edge to be chamfered CHECK BOX is required");
        document.getElementById("ChamferedNo").focus();
        return false;
    }

    let ChamferedText = document.getElementById("ChamferedText");
    if (ChamferedText.value.trim() === "") {
        ChamferedText.classList.add("is-invalid");
        alert("	All sharp edge to be chamfered TEXT FIELD is required");
        ChamferedText.focus();
        return false;
    } else {
        ChamferedText.classList.remove("is-invalid");
    }

    // Weldment cutlist should be updated and added
    if (!document.getElementById("CutlistNo").checked && !document.getElementById("CutlistYes").checked) {
        alert("Weldment cutlist should be updated and added CHECK BOX is required");
        document.getElementById("CutlistNo").focus();
        return false;
    }

    let CutlistText = document.getElementById("CutlistText");
    if (CutlistText.value.trim() === "") {
        CutlistText.classList.add("is-invalid");
        alert("Weldment cutlist should be updated and added TEXT FIELD is required");
        CutlistText.focus();
        return false;
    } else {
        CutlistText.classList.remove("is-invalid");
    }

    // Weld map to be added	
    if (!document.getElementById("MapYes").checked && !document.getElementById("MapNo").checked) {
        alert("Weld map to be added	 CHECK BOX is required");
        document.getElementById("MapYes").focus();
        return false;
    }

    let MapText = document.getElementById("MapText");
    if (MapText.value.trim() === "") {
        MapText.classList.add("is-invalid");
        alert("Weld map to be added	 TEXT FIELD is required");
        MapText.focus();
        return false;
    } else {
        MapText.classList.remove("is-invalid");
    }

    // Weldment notes is present	
    if (!document.getElementById("NotesNo").checked && !document.getElementById("NotesYes").checked) {
        alert("Weldment notes is present	 CHECK BOX is required");
        document.getElementById("NotesNo").focus();
        return false;
    }

    let NotesText = document.getElementById("NotesText");
    if (NotesText.value.trim() === "") {
        NotesText.classList.add("is-invalid");
        alert("Weldment notes is present	 TEXT FIELD is required");
        NotesText.focus();
        return false;
    } else {
        NotesText.classList.remove("is-invalid");
    }

    // Individual members/weldment dimensions to be given in separate page	
    if (!document.getElementById("SeparatePageYes").checked && !document.getElementById("SeparatePageNo").checked) {
        alert("Individual members/weldment dimensions to be given in separate page	 CHECK BOX is required");
        document.getElementById("SeparatePageYes").focus();
        return false;
    }

    let SeparatePageText = document.getElementById("SeparatePageText");
    if (SeparatePageText.value.trim() === "") {
        SeparatePageText.classList.add("is-invalid");
        alert("Individual members/weldment dimensions to be given in separate page	 TEXT FIELD is required");
        SeparatePageText.focus();
        return false;
    } else {
        SeparatePageText.classList.remove("is-invalid");
    }

    // Powder coating / painting to be entered with RAL code	
    if (!document.getElementById("RALNo").checked && !document.getElementById("RALYes").checked) {
        alert("Powder coating / painting to be entered with RAL code	 CHECK BOX is required");
        document.getElementById("RALNo").focus();
        return false;
    }

    let RALText = document.getElementById("RALText");
    if (RALText.value.trim() === "") {
        RALText.classList.add("is-invalid");
        alert("Powder coating / painting to be entered with RAL code	 TEXT FIELD is required");
        RALText.focus();
        return false;
    } else {
        RALText.classList.remove("is-invalid");
    }

    // Painting finish Glossy/Mate is mentioned	
    if (!document.getElementById("MentionedNo").checked && !document.getElementById("MentionedYes").checked) {
        alert("Painting finish Glossy/Mate is mentioned	 CHECK BOX is required");
        document.getElementById("MentionedNo").focus();
        return false;
    }

    let MentionedText = document.getElementById("MentionedText");
    if (MentionedText.value.trim() === "") {
        MentionedText.classList.add("is-invalid");
        alert("Painting finish Glossy/Mate is mentioned	 TEXT FIELD is required");
        MentionedText.focus();
        return false;
    } else {
        MentionedText.classList.remove("is-invalid");
    }

    // Type of weld (Stitch/TAK/Continuous ) is mentioned	
    if (!document.getElementById("TypeYes").checked && !document.getElementById("TypeNo").checked) {
        alert("Type of weld (Stitch/TAK/Continuous ) is mentioned CHECK BOX is required");
        document.getElementById("TypeYes").focus();
        return false;
    }

    let TypeText = document.getElementById("TypeText");
    if (TypeText.value.trim() === "") {
        TypeText.classList.add("is-invalid");
        alert("Type of weld (Stitch/TAK/Continuous ) is mentioned TEXT FIELD is required");
        TypeText.focus();
        return false;
    } else {
        TypeText.classList.remove("is-invalid");
    }

    // Any special weld method suggestions required is mentioned	
    if (!document.getElementById("RequiredNo").checked && !document.getElementById("RequiredYes").checked) {
        alert("Any special weld method suggestions required is mentioned CHECK BOX is required");
        document.getElementById("RequiredNo").focus();
        return false;
    }

    let RequiredText = document.getElementById("RequiredText");
    if (RequiredText.value.trim() === "") {
        RequiredText.classList.add("is-invalid");
        alert("Any special weld method suggestions required is mentioned TEXT FIELD is required");
        RequiredText.focus();
        return false;
    } else {
        RequiredText.classList.remove("is-invalid");
    }

    // Is the sheet thickness and type of sheet mentioned?	
    if (!document.getElementById("ThicknessNo").checked && !document.getElementById("ThicknessYes").checked) {
        alert("Is the sheet thickness and type of sheet mentioned? CHECK BOX is required");
        document.getElementById("ThicknessNo").focus();
        return false;
    }

    let ThicknessText = document.getElementById("ThicknessText");
    if (ThicknessText.value.trim() === "") {
        ThicknessText.classList.add("is-invalid");
        alert("Is the sheet thickness and type of sheet mentioned? TEXT FIELD is required");
        ThicknessText.focus();
        return false;
    } else {
        ThicknessText.classList.remove("is-invalid");
    }

    // Bending radius is more than 1.5T?	
    if (!document.getElementById("BendingYes").checked && !document.getElementById("BendingNo").checked) {
        alert("Bending radius is more than 1.5T? CHECK BOX is required");
        document.getElementById("BendingYes").focus();
        return false;
    }

    let BendingText = document.getElementById("BendingText");
    if (BendingText.value.trim() === "") {
        BendingText.classList.add("is-invalid");
        alert("Bending radius is more than 1.5T? TEXT FIELD is required");
        BendingText.focus();
        return false;
    } else {
        BendingText.classList.remove("is-invalid");
    }

    // Unfolded view provided?	
    if (!document.getElementById("UnfoldedNo").checked && !document.getElementById("UnfoldedYes").checked) {
        alert("Unfolded view provided? CHECK BOX is required");
        document.getElementById("UnfoldedNo").focus();
        return false;
    }

    let UnfoldedText = document.getElementById("UnfoldedText");
    if (UnfoldedText.value.trim() === "") {
        UnfoldedText.classList.add("is-invalid");
        alert("Unfolded view provided? TEXT FIELD is required");
        UnfoldedText.focus();
        return false;
    } else {
        UnfoldedText.classList.remove("is-invalid");
    }

    // Unfolded view has over all dimensions,bending location and angle?	
    if (!document.getElementById("LocationYes").checked && !document.getElementById("LocationNo").checked) {
        alert("Unfolded view has over all dimensions,bending location and angle? CHECK BOX is required");
        document.getElementById("LocationYes").focus();
        return false;
    }

    let LocationText = document.getElementById("LocationText");
    if (LocationText.value.trim() === "") {
        LocationText.classList.add("is-invalid");
        alert("Unfolded view has over all dimensions,bending location and angle? TEXT FIELD is required");
        LocationText.focus();
        return false;
    } else {
        LocationText.classList.remove("is-invalid");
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
    let worksheet = workbook.addWorksheet('3D Model', {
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
    titleCell.value = "3D MODEL - CHECKLIST";
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };

    worksheet.mergeCells('C5:F5');

    let AuthorCell = worksheet.getCell("D5");
    AuthorCell.value = "Author:";
    AuthorCell.font = { size: 13, bold: true };
    AuthorCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Insert Document Details in Column G
    worksheet.getCell("G2").value = "Document no : DC / R / 117";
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
        ["General", "Drawing Checking", "All features are created as per standard practice",
            getCheck("PracticeNo"), getCheck("PracticeYes"), getValue("PracticeText"), getValue("PracticeRemarks")
        ],
        ["", "", "Is all the sketch are fully defined",
            getCheck("SketchNo"), getCheck("SketchYes"), getValue("SketchText"), getValue("SketchRemarks")
        ],
        ["", "", "Is the part is ergonomicaly designed",
            getCheck("ErgonomicalyNo"), getCheck("ErgonomicalyYes"), getValue("ErgonomicalyText"), getValue("ErgonomicalyRemarks")
        ],
        ["", "", "Is the part is will solve the purpose",
            getCheck("SolveYes"), getCheck("SolveNo"), getValue("SolveText"), getValue("SolveRemarks")
        ],
        ["", "", "Is it is accessibale for replacement",
            getCheck("ReplacementNo"), getCheck("ReplacementYes"), getValue("ReplacementText"), getValue("ReplacementRemarks")
        ],
        ["", "", "Is the part can be assembled",
            getCheck("AssembledYes"), getCheck("AssembledNo"), getValue("AssembledText"), getValue("AssembledRemarks")
        ],
        ["", "", "Is the part can be manufactured",
            getCheck("ManufacturedNo"), getCheck("ManufacturedYes"), getValue("ManufacturedText"), getValue("ManufacturedRemarks")
        ],
        ["", "", "Is the budget estimated for the part will be meet",
            getCheck("BudgetYes"), getCheck("BudgetNo"), getValue("BudgetText"), getValue("BudgetRemarks")
        ],
        ["", "", "Is hardening process and spec mentioned",
            getCheck("HardeningNo"), getCheck("HardeningYes"), getValue("HardeningText"), getValue("HardeningRemarks")
        ],
        ["", "", "Painting or coating mentioned",
            getCheck("PaintingYes"), getCheck("PaintingNo"), getValue("PaintingText"), getValue("PaintingRemarks")
        ],
        ["", "", "STEPPED SHAFT SEATING PLACE UNDER CUT SHOULD BE PROVIDED",
            getCheck("ShaftSeatingNo"), getCheck("ShaftSeatingYes"), getValue("ShaftSeatingText"), getValue("ShaftSeatingRemarks")
        ],
        ["", "", "Painting or coating finish mentioned( glossy,Mat, Natural)",
            getCheck("NaturalYes"), getCheck("NaturalNo"), getValue("NaturalText"), getValue("NaturalRemarks")
        ],
        ["", "", "Have you ensured no cut-outs and holes interfere along sheet bending line?(Check in flat-pattern view)",
            getCheck("SheetBendingYes"), getCheck("SheetBendingNo"), getValue("SheetBendingText"), getValue("SheetBendingRemarks")
        ],
        ["Machining", "", "Appropriate GD&T Provided?",
            getCheck("GDTNo"), getCheck("GDTYes"), getValue("GDTText"), getValue("GDTRemarks ")
        ],
        ["", "", "Datum provided as per machining feasibility?",
            getCheck("FeasibilityYes"), getCheck("FeasibilityNo"), getValue("FeasibilityText"), getValue("FeasibilityRemarks")
        ],
        ["", "", "Surface finish provided in the area based on application?",
            getCheck("SurfaceNo"), getCheck("SurfaceYes"), getValue("SurfaceText"), getValue("SurfaceRemarks")
        ],
        ["", "", "Is the right material is selected?",
            getCheck("RightMatYes"), getCheck("RightMatNo"), getValue("RightMatText"), getValue("RightMatRemarks")
        ],
        ["", "", "For all couterbore and free hole tolerance if the pitch is more than 100mm tolerance should be ± 0.1mm",
            getCheck("couterboreNo"), getCheck("couterboreYes"), getValue("couterboreText"), getValue("couterboreRemarks")
        ],
        ["", "", "Section views for hidded and other important features added?",
            getCheck("HiddedNo"), getCheck("HiddedYes"), getValue("HiddedText"), getValue("HiddedRemarks")
        ],
        ["", "", "Is counter bore properly conveyed for its orientation?",
            getCheck("OrientationYes"), getCheck("OrientationNo"), getValue("OrientationText"), getValue("OrientationRemarks ")
        ],
        ["", "", "All sharp edge to be chamfered",
            getCheck("ChamferedNo"), getCheck("ChamferedYes"), getValue("ChamferedText"), getValue("ChamferedRemarks")
        ],
        ["Weldments", "", "Weldment cutlist should be updated and added",
            getCheck("CutlistNo"), getCheck("CutlistYes"), getValue("CutlistText"), getValue("CutlistRemarks")
        ],
        ["", "", "Weld map to be added",
            getCheck("MapYes"), getCheck("MapNo"), getValue("MapText"), getValue("MapRemarks")
        ],
        ["", "", "Weldment notes is present",
            getCheck("NotesNo"), getCheck("NotesYes"), getValue("NotesText"), getValue("NotesRemarks")
        ],
        ["", "", "Individual members/weldment dimensions to be given in separate page",
            getCheck("SeparatePageYes"), getCheck("SeparatePageNo"), getValue("SeparatePageText"), getValue("SeparatePageRemarks ")
        ],
        ["", "", "Powder coating / painting to be entered with RAL code",
            getCheck("RALNo"), getCheck("RALYes"), getValue("RALText"), getValue("RALRemarks")
        ],
        ["", "", "Painting finish Glossy/Mate is mentioned",
            getCheck("MentionedNo"), getCheck("MentionedYes"), getValue("MentionedText"), getValue("MentionedRemarks")
        ],
        ["", "", "Type of weld (Stitch/TAK/Continuous ) is mentioned",
            getCheck("TypeYes"), getCheck("TypeNo"), getValue("TypeText"), getValue("TypeRemarks")
        ],
        ["", "", "Any special weld method suggestions required is mentioned",
            getCheck("RequiredNo"), getCheck("RequiredYes"), getValue("RequiredText"), getValue("RequiredRemarks ")
        ],
        ["Sheet metal", "", "IS the sheet thickness and type of sheet mentioned?",
            getCheck("ThicknessNo"), getCheck("ThicknessYes"), getValue("ThicknessText"), getValue("ThicknessRemarks")
        ],
        ["", "", "Bending radius is more than 1.5T?",
            getCheck("BendingYes"), getCheck("BendingNo"), getValue("BendingText"), getValue("BendingRemarks")
        ],
        ["", "", "Unfolded view provided?",
            getCheck("UnfoldedNo"), getCheck("UnfoldedYes"), getValue("UnfoldedText"), getValue("UnfoldedRemarks")
        ],
        ["", "", "Unfolded view has over all dimensions,bending location and angle?",
            getCheck("LocationYes"), getCheck("LocationNo"), getValue("LocationText"), getValue("LocationRemarks ")
        ],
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
    let fileName = `3DModel_Checklist_${currentDate}.xlsx`;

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

    setupCheckboxToggle("PracticeNo", "PracticeYes");
    setupCheckboxToggle("SketchNo", "SketchYes");
    setupCheckboxToggle("ErgonomicalyNo", "ErgonomicalyYes");
    setupCheckboxToggle("SolveYes", "SolveNo");
    setupCheckboxToggle("ReplacementNo", "ReplacementYes");
    setupCheckboxToggle("AssembledYes", "AssembledNo");
    setupCheckboxToggle("ManufacturedNo", "ManufacturedYes");
    setupCheckboxToggle("BudgetYes", "BudgetNo");
    setupCheckboxToggle("HardeningNo", "HardeningYes");
    setupCheckboxToggle("PaintingYes", "PaintingNo");
    setupCheckboxToggle("ShaftSeatingNo", "ShaftSeatingYes");
    setupCheckboxToggle("NaturalYes", "NaturalNo");
    setupCheckboxToggle("GDTNo", "GDTYes");
    setupCheckboxToggle("FeasibilityYes", "FeasibilityNo");
    setupCheckboxToggle("SurfaceNo", "SurfaceYes");
    setupCheckboxToggle("RightMatYes", "RightMatNo");
    setupCheckboxToggle("couterboreNo", "couterboreYes");
    setupCheckboxToggle("HiddedNo", "HiddedYes");
    setupCheckboxToggle("OrientationYes", "OrientationNo");
    setupCheckboxToggle("ChamferedNo", "ChamferedYes");
    setupCheckboxToggle("CutlistNo", "CutlistYes");
    setupCheckboxToggle("MapYes", "MapNo");
    setupCheckboxToggle("NotesNo", "NotesYes");
    setupCheckboxToggle("SeparatePageYes", "SeparatePageNo");
    setupCheckboxToggle("RALNo", "RALYes");
    setupCheckboxToggle("MentionedNo", "MentionedYes");
    setupCheckboxToggle("TypeYes", "TypeNo");
    setupCheckboxToggle("RequiredNo", "RequiredYes");
    setupCheckboxToggle("ThicknessNo", "ThicknessYes");
    setupCheckboxToggle("BendingYes", "BendingNo");
    setupCheckboxToggle("UnfoldedNo", "UnfoldedYes");
    setupCheckboxToggle("LocationYes", "LocationNo");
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
            { content: "3D MODEL - CHECKLIST", styles: { halign: 'center', fontStyle: 'bold', fontSize: 14, valign: 'middle' } },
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
            { content: "General", rowSpan: 13 },
            { content: "Drawing Checking", rowSpan: 13 },
            "All features are created as per standard practice",
            getCheck("PracticeNo"),
            getCheck("PracticeYes"),
            getValue("PracticeText"),
            getValue("PracticeRemarks")
        ],
        [
            "Is all the sketch are fully defined",
            getCheck("SketchNo"),
            getCheck("SketchYes"),
            getValue("SketchText"),
            getValue("SketchRemarks")
        ],
        [
            "Is the part is ergonomicaly designed",
            getCheck("ErgonomicalyNo"),
            getCheck("ErgonomicalyYes"),
            getValue("ErgonomicalyText"),
            getValue("ErgonomicalyRemarks")
        ],
        [
            "Is the part is will solve the purpose",
            getCheck("SolveYes"),
            getCheck("SolveNo"),
            getValue("SolveText"),
            getValue("SolveRemarks")
        ],
        [
            "Is it is accessibale for replacement",
            getCheck("ReplacementNo"),
            getCheck("ReplacementYes"),
            getValue("ReplacementText"),
            getValue("ReplacementRemarks")
        ],
        [
            "Is the part can be assembled",
            getCheck("AssembledYes"),
            getCheck("AssembledNo"),
            getValue("AssembledText"),
            getValue("AssembledRemarks")
        ],
        [
            "Is the part can be manufactured",
            getCheck("ManufacturedNo"),
            getCheck("ManufacturedYes"),
            getValue("ManufacturedText"),
            getValue("ManufacturedRemarks")
        ],
        [
            "Is the budget estimated for the part will be meet",
            getCheck("BudgetYes"),
            getCheck("BudgetNo"),
            getValue("BudgetText"),
            getValue("BudgetRemarks")
        ],
        [
            "Is hardening process and spec mentioned",
            getCheck("HardeningNo"),
            getCheck("HardeningYes"),
            getValue("HardeningText"),
            getValue("HardeningRemarks")
        ],
        [
            "Painting or coating mentioned",
            getCheck("PaintingYes"),
            getCheck("PaintingNo"),
            getValue("PaintingText"),
            getValue("PaintingRemarks")
        ],
        [
            "STEPPED SHAFT SEATING PLACE UNDER CUT SHOULD BE PROVIDED",
            getCheck("ShaftSeatingNo"),
            getCheck("ShaftSeatingYes"),
            getValue("ShaftSeatingText"),
            getValue("ShaftSeatingRemarks")
        ],
        [
            "Painting or coating finish mentioned( glossy,Mat, Natural)",
            getCheck("NaturalYes"),
            getCheck("NaturalNo"),
            getValue("NaturalText"),
            getValue("NaturalRemarks")
        ],
        [
            "Have you ensured no cut-outs and holes interfere along sheet bending line?(Check in flat-pattern view)",
            getCheck("SheetBendingYes"),
            getCheck("SheetBendingNo"),
            getValue("SheetBendingText"),
            getValue("SheetBendingRemarks")
        ],
        [
            { content: "Machining", rowSpan: 8 },
            { content: " ", rowSpan: 8 },
            "Appropriate GD&T Provided?",
            getCheck("GDTNo"),
            getCheck("GDTYes"),
            getValue("GDTText"),
            getValue("GDTRemarks")
        ],
        [
            "Datum provided as per machining feasibility?",
            getCheck("FeasibilityYes"),
            getCheck("FeasibilityNo"),
            getValue("FeasibilityText"),
            getValue("FeasibilityRemarks")
        ],
        [
            "Surface finish provided in the area based on application?",
            getCheck("SurfaceNo"),
            getCheck("SurfaceYes"),
            getValue("SurfaceText"),
            getValue("SurfaceRemarks")
        ],
        [
            "Is the right material is selected?",
            getCheck("RightMatYes"),
            getCheck("RightMatNo"),
            getValue("RightMatText"),
            getValue("RightMatRemarks")
        ],
        [
            "For all couterbore and free hole tolerance if the pitch is more than 100mm tolerance should be ± 0.1mm",
            getCheck("couterboreNo"),
            getCheck("couterboreYes"),
            getValue("couterboreText"),
            getValue("couterboreRemarks")
        ],
        [
            "Section views for hidded and other important features added?",
            getCheck("HiddedNo"),
            getCheck("HiddedYes"),
            getValue("HiddedText"),
            getValue("HiddedRemarks")
        ],
        [
            "Is counter bore properly conveyed for its orientation?",
            getCheck("OrientationYes"),
            getCheck("OrientationNo"),
            getValue("OrientationText"),
            getValue("OrientationRemarks")
        ],
        [
            "All sharp edge to be chamfered",
            getCheck("ChamferedNo"),
            getCheck("ChamferedYes"),
            getValue("ChamferedText"),
            getValue("ChamferedRemarks")
        ],
        [
            { content: "Weldments", rowSpan: 8 },
            { content: " ", rowSpan: 8 },
            "Weldment cutlist should be updated and added",
            getCheck("CutlistNo"),
            getCheck("CutlistYes"),
            getValue("CutlistText"),
            getValue("CutlistRemarks")
        ],
        [
            "Weld map to be added",
            getCheck("MapYes"),
            getCheck("MapNo"),
            getValue("MapText"),
            getValue("MapRemarks")
        ],
        [
            "Weldment notes is present",
            getCheck("NotesNo"),
            getCheck("NotesYes"),
            getValue("NotesText"),
            getValue("NotesRemarks")
        ],
        [
            "Individual members/weldment dimensions to be given in separate page",
            getCheck("SeparatePageYes"),
            getCheck("SeparatePageNo"),
            getValue("SeparatePageText"),
            getValue("SeparatePageRemarks")
        ],
        [
            "Powder coating / painting to be entered with RAL code",
            getCheck("RALNo"),
            getCheck("RALYes"),
            getValue("RALText"),
            getValue("RALRemarks")
        ],
        [
            "Painting finish Glossy/Mate is mentioned",
            getCheck("MentionedNo"),
            getCheck("MentionedYes"),
            getValue("MentionedText"),
            getValue("MentionedRemarks")
        ],
        [
            "Type of weld (Stitch/TAK/Continuous ) is mentioned",
            getCheck("TypeYes"),
            getCheck("TypeNo"),
            getValue("TypeText"),
            getValue("TypeRemarks")
        ],
        [
            "Any special weld method suggestions required is mentioned",
            getCheck("RequiredNo"),
            getCheck("RequiredYes"),
            getValue("RequiredText"),
            getValue("RequiredRemarks")
        ],
        [
            { content: "Sheet metal", rowSpan: 4 },
            { content: " ", rowSpan: 4 },
            "Is the sheet thickness and type of sheet mentioned?",
            getCheck("ThicknessNo"),
            getCheck("ThicknessYes"),
            getValue("ThicknessText"),
            getValue("ThicknessRemarks")
        ],
        [
            "Bending radius is more than 1.5T?",
            getCheck("BendingYes"),
            getCheck("BendingNo"),
            getValue("BendingText"),
            getValue("BendingRemarks")
        ],
        [
            "Unfolded view provided?",
            getCheck("UnfoldedNo"),
            getCheck("UnfoldedYes"),
            getValue("UnfoldedText"),
            getValue("UnfoldedRemarks")
        ],
        [
            "Unfolded view has over all dimensions,bending location and angle?",
            getCheck("LocationYes"),
            getCheck("LocationNo"),
            getValue("LocationText"),
            getValue("LocationRemarks")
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
    let fileName = `3DModel_Checklist_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}