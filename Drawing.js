function validatePartDrawingForm() {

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

    // 1. All features dimensions to be mentioned
    if (!document.getElementById("DimensionsNo").checked && !document.getElementById("DimensionsYes").checked) {
        alert("Please select the CHECK BOX for 'All features dimensions to be mentioned'");
        document.getElementById("DimensionsNo").focus();
        return false;
    }

    let DimensionsText = document.getElementById("DimensionsText");
    if (DimensionsText.value.trim() === "") {
        DimensionsText.classList.add("is-invalid");
        alert("All features dimensions to be mentioned TEXT FIELD is required");
        DimensionsText.focus();
        return false;
    } else {
        DimensionsText.classList.remove("is-invalid");
    }

    // 2. Is drawing number present as per Nomenclature
    if (!document.getElementById("NomenclatureNo").checked && !document.getElementById("NomenclatureYes").checked) {
        alert("Please select the CHECK BOX for 'Is drawing number present as per Nomenclature'");
        document.getElementById("NomenclatureNo").focus();
        return false;
    }

    let NomenclatureText = document.getElementById("NomenclatureText");
    if (NomenclatureText.value.trim() === "") {
        NomenclatureText.classList.add("is-invalid");
        alert("Is drawing number present as per Nomenclature TEXT FIELD is required");
        NomenclatureText.focus();
        return false;
    } else {
        NomenclatureText.classList.remove("is-invalid");
    }

    // 3. Is project number mentioned
    if (!document.getElementById("ProNumYes").checked && !document.getElementById("ProNumNo").checked) {
        alert("Please select the CHECK BOX for 'Is project number mentioned'.");
        document.getElementById("ProNumYes").focus();
        return false;
    }

    let ProNumText = document.getElementById("ProNumText");
    if (ProNumText.value.trim() === "") {
        ProNumText.classList.add("is-invalid");
        alert("Is project number mentioned TEXT FIELD is required");
        ProNumText.focus();
        return false;
    } else {
        ProNumText.classList.remove("is-invalid");
    }

    // 4. Is the right material available?
    if (!document.getElementById("RightMatNo").checked && !document.getElementById("RightMatYes").checked) {
        alert("Please select the CHECK BOX for 'Is the right material available?'.");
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

    // 5. If revised revision number mentioned?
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

    // 6. Presence of revision table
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

    // 7. Is part weight available in kg?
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

    // 8. Is surface finish mentioned as per requirement
    if (!document.getElementById("SurfaceNo").checked && !document.getElementById("SurfaceYes").checked) {
        alert("Please select the CHECK BOX for 'Is surface finish mentioned as per requirement'.");
        document.getElementById("SurfaceNo").focus();
        return false;
    }

    let SurfaceText = document.getElementById("SurfaceText");
    if (SurfaceText.value.trim() === "") {
        SurfaceText.classList.add("is-invalid");
        alert("Is surface finish mentioned as per requirement TEXT FIELD is required");
        SurfaceText.focus();
        return false;
    } else {
        SurfaceText.classList.remove("is-invalid");
    }

    // 9. Is hardening process and spec mentioned
    if (!document.getElementById("HardeningNo").checked && !document.getElementById("HardeningYes").checked) {
        alert("Please select the CHECK BOX for 'Is hardening process and spec mentioned'.");
        document.getElementById("HardeningNo").focus();
        return false;
    }

    let HardeningText = document.getElementById("HardeningText");
    if (HardeningText.value.trim() === "") {
        HardeningText.classList.add("is-invalid");
        alert("Is hardening process and spec mentioned TEXT FIELD is required");
        HardeningText.focus();
        return false;
    } else {
        HardeningText.classList.remove("is-invalid");
    }

    // 10. Painting or coating mentioned
    if (!document.getElementById("PaintingNo").checked && !document.getElementById("PaintingYes").checked) {
        alert("Please select the CHECK BOX for 'Painting or coating mentioned'.");
        document.getElementById("PaintingNo").focus();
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

    // 11. Stepped shaft seating place undercut should be provided
    if (!document.getElementById("UndercutNo").checked && !document.getElementById("UndercutYes").checked) {
        alert("Please select the CHECK BOX for 'Stepped shaft seating place undercut should be provided'.");
        document.getElementById("UndercutNo").focus();
        return false;
    }

    let UndercutText = document.getElementById("UndercutText");
    if (UndercutText.value.trim() === "") {
        UndercutText.classList.add("is-invalid");
        alert("Stepped shaft seating place undercut should be provided TEXT FIELD is required");
        UndercutText.focus();
        return false;
    } else {
        UndercutText.classList.remove("is-invalid");
    }

    // 12. Bearing hub concentricity and perpendicularity to the budding face (Datum) need to check
    if (!document.getElementById("ConcentricityNo").checked && !document.getElementById("ConcentricityYes").checked) {
        alert("Please select the CHECK BOX for 'Bearing hub concentricity and perpendicularity to the budding face (Datum) need to check'.");
        document.getElementById("ConcentricityNo").focus();
        return false;
    }

    let ConcentricityText = document.getElementById("ConcentricityText");
    if (ConcentricityText.value.trim() === "") {
        ConcentricityText.classList.add("is-invalid");
        alert("Bearing hub concentricity and perpendicularity to the budding face (Datum) need to check TEXT FIELD is required");
        ConcentricityText.focus();
        return false;
    } else {
        ConcentricityText.classList.remove("is-invalid");
    }

    // 13. Isometric view added
    if (!document.getElementById("IsometricNo").checked && !document.getElementById("IsometricYes").checked) {
        alert("Please select the CHECK BOX for 'Isometric view added'.");
        document.getElementById("IsometricNo").focus();
        return false;
    }

    let IsometricText = document.getElementById("IsometricText");
    if (IsometricText.value.trim() === "") {
        IsometricText.classList.add("is-invalid");
        alert("Isometric TEXT FIELD is required");
        IsometricText.focus();
        return false;
    } else {
        IsometricText.classList.remove("is-invalid");
    }

    // 14. Painting or coating finish mentioned (Glossy, Mat, Natural)
    if (!document.getElementById("CoatingNo").checked && !document.getElementById("CoatingYes").checked) {
        alert("Please select the CHECK BOX for 'Painting or coating finish mentioned (Glossy, Mat, Natural)'.");
        document.getElementById("CoatingNo").focus();
        return false;
    }

    let CoatingText = document.getElementById("CoatingText");
    if (CoatingText.value.trim() === "") {
        CoatingText.classList.add("is-invalid");
        alert("Painting or coating finish mentioned TEXT FIELD is required");
        CoatingText.focus();
        return false;
    } else {
        CoatingText.classList.remove("is-invalid");
    }

    // 15. Appropriate GD&T Provided?
    if (!document.getElementById("GD&TNo").checked && !document.getElementById("GD&TYes").checked) {
        alert("Please select the CHECK BOX for 'Appropriate GD&T Provided?'.");
        document.getElementById("GD&TNo").focus();
        return false;
    }

    let GD = document.getElementById("GD&TText");
    if (GD.value.trim() === "") {
        GD.classList.add("is-invalid");
        alert("Appropriate GD&T Provided? TEXT FIELD is required");
        GD.focus();
        return false;
    } else {
        GD.classList.remove("is-invalid");
    }

    // 16. Datum provided as per machining feasibility?
    if (!document.getElementById("DatumNo").checked && !document.getElementById("DatumYes").checked) {
        alert("Please select the CHECK BOX for 'Datum provided as per machining feasibility?'.");
        document.getElementById("DatumNo").focus();
        return false;
    }

    let DatumText = document.getElementById("DatumText");
    if (DatumText.value.trim() === "") {
        DatumText.classList.add("is-invalid");
        alert("Datum provided as per machining feasibility? TEXT FIELD is required");
        DatumText.focus();
        return false;
    } else {
        DatumText.classList.remove("is-invalid");
    }

    // 17. Surface finish provided in the area based on application?
    if (!document.getElementById("AreaBasedNo").checked && !document.getElementById("AreaBasedYes").checked) {
        alert("Please select the CHECK BOX for 'Surface finish provided in the area based on application?'.");
        document.getElementById("AreaBasedNo").focus();
        return false;
    }

    let AreaBasedText = document.getElementById("AreaBasedText");
    if (AreaBasedText.value.trim() === "") {
        AreaBasedText.classList.add("is-invalid");
        alert("Surface finish provided in the area based on application? TEXT FIELD is required");
        AreaBasedText.focus();
        return false;
    } else {
        AreaBasedText.classList.remove("is-invalid");
    }

    // 18. Dowel holes position tolerance checked as per Standards? (+-0.01mm)
    if (!document.getElementById("DowelNo").checked && !document.getElementById("DowelYes").checked) {
        alert("Please select the CHECK BOX for 'Dowel holes position tolerance checked as per Standards? (+-0.01mm)'.");
        document.getElementById("DowelNo").focus();
        return false;
    }

    let DowelText = document.getElementById("DowelText");
    if (DowelText.value.trim() === "") {
        DowelText.classList.add("is-invalid");
        alert("Dowel holes position tolerance checked as per Standards? (+-0.01mm) TEXT FIELD is required");
        DowelText.focus();
        return false;
    } else {
        DowelText.classList.remove("is-invalid");
    }

    // 19. Perpendicularity given for functional and dowel holes?
    if (!document.getElementById("PerpendicularityNo").checked && !document.getElementById("PerpendicularityYes").checked) {
        alert("Please select the CHECK BOX for 'Perpendicularity given for functional and dowel holes?'.");
        document.getElementById("PerpendicularityNo").focus();
        return false;
    }

    let PerpendicularityText = document.getElementById("PerpendicularityText");
    if (PerpendicularityText.value.trim() === "") {
        PerpendicularityText.classList.add("is-invalid");
        alert("Perpendicularity given for functional and dowel holes? TEXT FIELD is required");
        PerpendicularityText.focus();
        return false;
    } else {
        PerpendicularityText.classList.remove("is-invalid");
    }

    // 20. All dimensions & Centre Line for holes mentioned
    if (!document.getElementById("HolesNo").checked && !document.getElementById("HolesYes").checked) {
        alert("Please select the CHECK BOX for 'All dimensions & Centre Line for holes mentioned'.");
        document.getElementById("HolesNo").focus();
        return false;
    }

    let HolesText = document.getElementById("HolesText");
    if (HolesText.value.trim() === "") {
        HolesText.classList.add("is-invalid");
        alert("All dimensions & Centre Line for holes mentioned TEXT FIELD is required");
        HolesText.focus();
        return false;
    } else {
        HolesText.classList.remove("is-invalid");
    }

    // 21. Check Machining notes Added
    if (!document.getElementById("MachiningNo").checked && !document.getElementById("MachiningYes").checked) {
        alert("Please select the CHECK BOX for 'Check Machining notes Added'.");
        document.getElementById("MachiningNo").focus();
        return false;
    }

    let MachiningText = document.getElementById("MachiningText");
    if (MachiningText.value.trim() === "") {
        MachiningText.classList.add("is-invalid");
        alert("Check Machining notes Added TEXT FIELD is required");
        MachiningText.focus();
        return false;
    } else {
        MachiningText.classList.remove("is-invalid");
    }

    // 22. For all counterbore and free hole tolerance if the pitch is more than 100mm tolerance should be ± 0.1MM (Counterbore)
    if (!document.getElementById("CounterboreNo").checked && !document.getElementById("CounterboreYes").checked) {
        alert("Please select the CHECK BOX for 'Counterbore tolerance' (For free holes with pitch >100mm).");
        document.getElementById("CounterboreNo").focus();
        return false;
    }

    let CounterboreText = document.getElementById("CounterboreText");
    if (CounterboreText.value.trim() === "") {
        CounterboreText.classList.add("is-invalid");
        alert("For all counterbore and free hole tolerance if the pitch is more than 100mm tolerance should be ± 0.1MM (Counterbore) TEXT FIELD is required");
        CounterboreText.focus();
        return false;
    } else {
        CounterboreText.classList.remove("is-invalid");
    }

    // 23. Section views for hidden and other important features added?
    if (!document.getElementById("HiddenNo").checked && !document.getElementById("HiddenYes").checked) {
        alert("Please select the CHECK BOX for 'Section views for hidden and other important features added?'.");
        document.getElementById("HiddenNo").focus();
        return false;
    }

    let HiddenText = document.getElementById("HiddenText");
    if (HiddenText.value.trim() === "") {
        HiddenText.classList.add("is-invalid");
        alert("Section views for hidden and other important features added? TEXT FIELD is required");
        HiddenText.focus();
        return false;
    } else {
        HiddenText.classList.remove("is-invalid");
    }

    // 24. Is counter bore properly conveyed for its orientation? (Orientation)
    if (!document.getElementById("OrientationNo").checked && !document.getElementById("OrientationYes").checked) {
        alert("Please select the CHECK BOX for 'Is counter bore properly conveyed for its orientation?' (Orientation).");
        document.getElementById("OrientationNo").focus();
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

    // 25. Is counter bore properly conveyed for its orientation? (Chamfered)
    if (!document.getElementById("ChamferedNo").checked && !document.getElementById("ChamferedYes").checked) {
        alert("Please select the CHECK BOX for 'Is counter bore properly conveyed for its orientation?' (Chamfered).");
        document.getElementById("ChamferedNo").focus();
        return false;
    }

    let ChamferedText = document.getElementById("ChamferedText");
    if (ChamferedText.value.trim() === "") {
        ChamferedText.classList.add("is-invalid");
        alert("Is counter bore properly conveyed for its orientation? TEXT FIELD is required");
        ChamferedText.focus();
        return false;
    } else {
        ChamferedText.classList.remove("is-invalid");
    }

    // 26. Weldment cut list should be updated and added
    if (!document.getElementById("UpdatedNo").checked && !document.getElementById("UpdatedYes").checked) {
        alert("Please select the CHECK BOX for 'Weldment cut list should be updated and added'.");
        document.getElementById("UpdatedNo").focus();
        return false;
    }

    let UpdatedText = document.getElementById("UpdatedText");
    if (UpdatedText.value.trim() === "") {
        UpdatedText.classList.add("is-invalid");
        alert("Weldment cut list should be updated and added TEXT FIELD is required");
        UpdatedText.focus();
        return false;
    } else {
        UpdatedText.classList.remove("is-invalid");
    }

    // 27. Weld map to be added
    if (!document.getElementById("AddedNo").checked && !document.getElementById("AddedYes").checked) {
        alert("Please select the CHECK BOX for 'Weld map to be added'.");
        document.getElementById("AddedNo").focus();
        return false;
    }

    let AddedText = document.getElementById("AddedText");
    if (AddedText.value.trim() === "") {
        AddedText.classList.add("is-invalid");
        alert("Weld map to be added TEXT FIELD is required");
        AddedText.focus();
        return false;
    } else {
        AddedText.classList.remove("is-invalid");
    }

    // 28. Weldment notes is present
    if (!document.getElementById("PresentNo").checked && !document.getElementById("PresentYes").checked) {
        alert("Please select the CHECK BOX for 'Weldment notes is present'.");
        document.getElementById("PresentNo").focus();
        return false;
    }

    let PresentText = document.getElementById("PresentText");
    if (PresentText.value.trim() === "") {
        PresentText.classList.add("is-invalid");
        alert("Weldment notes is present TEXT FIELD is required");
        PresentText.focus();
        return false;
    } else {
        PresentText.classList.remove("is-invalid");
    }

    // 29. Isometric view presence
    if (!document.getElementById("PresenceNo").checked && !document.getElementById("PresenceYes").checked) {
        alert("Please select the CHECK BOX for 'Isometric view presence'.");
        document.getElementById("PresenceNo").focus();
        return false;
    }

    let PresenceText = document.getElementById("PresenceText");
    if (PresenceText.value.trim() === "") {
        PresenceText.classList.add("is-invalid");
        alert("Isometric View TEXT FIELD is required");
        PresenceText.focus();
        return false;
    } else {
        PresenceText.classList.remove("is-invalid");
    }

    // 30. Individual members/weldment dimensions to be given in separate page
    if (!document.getElementById("IndividualNo").checked && !document.getElementById("IndividualYes").checked) {
        alert("Please select the CHECK BOX for 'Individual members/weldment dimensions to be given in separate page'.");
        document.getElementById("IndividualNo").focus();
        return false;
    }

    let IndividualText = document.getElementById("IndividualText");
    if (IndividualText.value.trim() === "") {
        IndividualText.classList.add("is-invalid");
        alert("Individual members/weldment dimensions to be given in separate page TEXT FIELD is required");
        IndividualText.focus();
        return false;
    } else {
        IndividualText.classList.remove("is-invalid");
    }

    // 31. Powder coating / painting to be entered with RAL code
    if (!document.getElementById("PowderNo").checked && !document.getElementById("PowderYes").checked) {
        alert("Please select the CHECK BOX for 'Powder coating / painting to be entered with RAL code'.");
        document.getElementById("PowderNo").focus();
        return false;
    }

    let PowderText = document.getElementById("PowderText");
    if (PowderText.value.trim() === "") {
        PowderText.classList.add("is-invalid");
        alert("Powder coating / painting to be entered with RAL code TEXT FIELD is required");
        PowderText.focus();
        return false;
    } else {
        PowderText.classList.remove("is-invalid");
    }

    // 32. Painting finish Glossy/Mate is mentioned
    if (!document.getElementById("GlossyNo").checked && !document.getElementById("GlossyYes").checked) {
        alert("Please select the CHECK BOX for 'Painting finish Glossy/Mate is mentioned'.");
        document.getElementById("GlossyNo").focus();
        return false;
    }

    let GlossyText = document.getElementById("GlossyText");
    if (GlossyText.value.trim() === "") {
        GlossyText.classList.add("is-invalid");
        alert("Painting finish Glossy/Mate is mentioned TEXT FIELD is required");
        GlossyText.focus();
        return false;
    } else {
        GlossyText.classList.remove("is-invalid");
    }

    // 33. Type of weld (Stitch/TAK/Continuous ) is mentioned
    if (!document.getElementById("StitchNo").checked && !document.getElementById("StitchYes").checked) {
        alert("Please select the CHECK BOX for 'Type of weld (Stitch/TAK/Continuous ) is mentioned'.");
        document.getElementById("StitchNo").focus();
        return false;
    }

    let StitchText = document.getElementById("StitchText");
    if (StitchText.value.trim() === "") {
        StitchText.classList.add("is-invalid");
        alert("Type of weld (Stitch/TAK/Continuous ) is mentioned TEXT FIELD is required");
        StitchText.focus();
        return false;
    } else {
        StitchText.classList.remove("is-invalid");
    }

    // 34. Any special weld method suggestions required is mentioned
    if (!document.getElementById("WeldMethodNo").checked && !document.getElementById("WeldMethodYes").checked) {
        alert("Please select the CHECK BOX for 'Any special weld method suggestions required is mentioned'.");
        document.getElementById("WeldMethodNo").focus();
        return false;
    }

    let WeldMethodText = document.getElementById("WeldMethodText");
    if (WeldMethodText.value.trim() === "") {
        WeldMethodText.classList.add("is-invalid");
        alert("Any special weld method suggestions required is mentioned TEXT FIELD is required");
        WeldMethodText.focus();
        return false;
    } else {
        WeldMethodText.classList.remove("is-invalid");
    }

    // 35. Is the sheet thickness and type of sheet mentioned?
    if (!document.getElementById("ThicknessNo").checked && !document.getElementById("ThicknessYes").checked) {
        alert("Please select the CHECK BOX for 'Is the sheet thickness and type of sheet mentioned?'.");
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

    // 36. Bending radius is more than 1.5T?
    if (!document.getElementById("BendingNo").checked && !document.getElementById("BendingYes").checked) {
        alert("Please select the CHECK BOX for 'Bending radius is more than 1.5T?'.");
        document.getElementById("BendingNo").focus();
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

    // 37. Unfolded view provided?
    if (!document.getElementById("UnfoldedNo").checked && !document.getElementById("UnfoldedYes").checked) {
        alert("Please select the CHECK BOX for 'Unfolded view provided?'.");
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

    // 38. Unfolded view has over all dimensions, bending location and angle?
    if (!document.getElementById("LocationNo").checked && !document.getElementById("LocationYes").checked) {
        alert("Please select the CHECK BOX for 'Unfolded view has over all dimensions, bending location and angle?'.");
        document.getElementById("LocationNo").focus();
        return false;
    }

    let LocationText = document.getElementById("LocationText");
    if (LocationText.value.trim() === "") {
        LocationText.classList.add("is-invalid");
        alert("Unfolded view has over all dimensions, bending location and angle? TEXT FIELD is required");
        LocationText.focus();
        return false;
    } else {
        LocationText.classList.remove("is-invalid");
    }

    // 39. AutoCAD drawing created with 1:1 Unfolded view
    if (!document.getElementById("AutoCADNo").checked && !document.getElementById("AutoCADYes").checked) {
        alert("Please select the CHECK BOX for 'AutoCAD drawing created with 1:1 Unfolded view'.");
        document.getElementById("AutoCADNo").focus();
        return false;
    }

    let AutoCADText = document.getElementById("AutoCADText");
    if (AutoCADText.value.trim() === "") {
        AutoCADText.classList.add("is-invalid");
        alert("AutoCAD drawing created with 1:1 Unfolded view TEXT FIELD is required");
        AutoCADText.focus();
        return false;
    } else {
        AutoCADText.classList.remove("is-invalid");
    }

    // 40. Have you ensured no cut-outs and holes interfere along sheet bending line?(Check in flat-pattern view)
    if (!document.getElementById("SheetBendingNo").checked && !document.getElementById("AutoCADYes").checked) {
        alert("Please select the CHECK BOX for 'Have you ensured no cut-outs and holes interfere along sheet bending line?(Check in flat-pattern view)'.");
        document.getElementById("SheetBendingNo").focus();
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

    //approval fields
    let PreparedBy = document.getElementById("PreparedBy");
    if (PreparedBy.value.trim() === "") {
        PreparedBy.classList.add("is-invalid");
        alert("Prepared By field is required");
        PreparedBy.focus();
        return false;
    } else {
        PreparedBy.classList.remove("is-invalid");
    }

    let ReviewedBy = document.getElementById("ReviewedBy");
    if (ReviewedBy.value.trim() === "") {
        ReviewedBy.classList.add("is-invalid");
        alert("Reviewed By field is required");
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
    if (!validatePartDrawingForm()) {
        return;
    }

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('Part Drawing Checklist', {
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
    titleCell.value = "DRAWINGS - CHECKLIST";
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };

    worksheet.mergeCells('C5:F5');

    let AuthorCell = worksheet.getCell("D5");
    AuthorCell.value = "Author:";
    AuthorCell.font = { size: 13, bold: true };
    AuthorCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Insert Document Details in Column G
    worksheet.getCell("G2").value = "Document no : DC / R / 103";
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
        ["General", "Drawing Checking", "All features dimensions to be mentioned",
            getCheck("DimensionsNo"), getCheck("DimensionsYes"), getValue("DimensionsText"), getValue("DimensionsRemarks")
        ],
        ["", "", "Is drawing number present as per Nomenclature",
            getCheck("NomenclatureNo"), getCheck("NomenclatureYes"), getValue("NomenclatureText"), getValue("NomenclatureRemarks")
        ],
        ["", "", "The Concept general assembly drawing should have the complete working concept",
            getCheck("ConceptNo"), getCheck("ConceptYes"), getValue("ConceptText"), getValue("ConceptRemarks")
        ],
        ["", "", "Is project number mentioned",
            getCheck("ProNumYes"), getCheck("ProNumNo"), getValue("ProNumText"), getValue("ProNumRemarks")
        ],
        ["", "", "Is the right material available?",
            getCheck("RightMatNo"), getCheck("RightMatYes"), getValue("RightMatText"), getValue("RightMatRemarks")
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
        ["", "", "Is surface finish mentioned as per requirement",
            getCheck("StationNo"), getCheck("StationYes"), getValue("SurfaceText"), getValue("SurfaceRemarks")
        ],
        ["", "", "Is hardening process and spec mentioned",
            getCheck("HardeningNo"), getCheck("HardeningYes"), getValue("HardeningText"), getValue("HardeningRemarks")
        ],
        ["", "", "Painting or coating mentioned",
            getCheck("PaintingNo"), getCheck("PaintingYes"), getValue("PaintingText"), getValue("PaintingRemarks")
        ],
        ["", "", "Stepped shaft seating place undercut should be provided",
            getCheck("UndercutNo"), getCheck("UndercutYes"), getValue("UndercutText"), getValue("UndercutRemarks")
        ],
        ["", "", "Bearing hub concentricity and perpendicularity to the budding face (Datum) need to check",
            getCheck("ConcentricityNo"), getCheck("ConcentricityYes"), getValue("ConcentricityText"), getValue("ConcentricityRemarks")
        ],
        ["", "", "Isometric view added",
            getCheck("IsometricNo"), getCheck("IsometricYes"), getValue("IsometricText"), getValue("IsometricRemarks")
        ],
        ["", "", "Painting or coating finish mentioned (Glossy, Mat, Natural)",
            getCheck("CoatingNo"), getCheck("CoatingYes"), getValue("CoatingText"), getValue("CoatingRemarks")
        ],
        ["Machining", "Drawing Checking", "Appropriate GD&T Provided?",
            getCheck("GD&TNo"), getCheck("GD&TYes"), getValue("GD&TText"), getValue("GD&TRemarks")
        ],
        ["", "", "Datum provided as per machining feasibility?",
            getCheck("DatumNo"), getCheck("DatumYes"), getValue("DatumText"), getValue("DatumRemarks")
        ],
        ["", "", "Surface finish provided in the area based on application?",
            getCheck("AreaBasedNo"), getCheck("AreaBasedYes"), getValue("AreaBasedText"), getValue("AreaBasedRemarks")
        ],
        ["", "", "Dowel holes position tolerance checked as per Standards? (+-0.01mm)",
            getCheck("DowelNo"), getCheck("DowelYes"), getValue("DowelText"), getValue("DowelRemarks")
        ],
        ["", "", "Perpendicularity given for functional and dowel holes?",
            getCheck("PerpendicularityNo"), getCheck("PerpendicularityYes"), getValue("PerpendicularityText"), getValue("PerpendicularityRemarks")
        ],
        ["", "", "All dimensions & Centre Line for holes mentioned",
            getCheck("HolesNo"), getCheck("HolesYes"), getValue("HolesText"), getValue("HolesRemarks")
        ],
        ["", "", "Check Machining notes Added",
            getCheck("MachiningNo"), getCheck("MachiningYes"), getValue("MachiningText"), getValue("MachiningRemarks")
        ],
        ["", "", "For all counterbore and free hole tolerance if the pitch is more than 100mm tolerance should be ± 0.1MM",
            getCheck("CounterboreNo"), getCheck("CounterboreYes"), getValue("CounterboreText"), getValue("CounterboreRemarks")
        ],
        ["", "", "Section views for hidden and other important features added?",
            getCheck("HiddenNo"), getCheck("HiddenYes"), getValue("HiddenText"), getValue("HiddenRemarks")
        ],
        ["", "", "Is counter bore properly conveyed for its orientation?",
            getCheck("OrientationNo"), getCheck("OrientationYes"), getValue("OrientationText"), getValue("OrientationRemarks")
        ],
        ["", "", "All sharp edge to be chamfered",
            getCheck("ChamferedNo"), getCheck("ChamferedYes"), getValue("ChamferedText"), getValue("ChamferedRemarks")
        ],
        ["Weldments", "Drawing Checking", "Weldment cut list should be updated and adde",
            getCheck("UpdatedNo"), getCheck("UpdatedYes"), getValue("UpdatedText"), getValue("UpdatedRemarks")
        ],
        ["", "", "Weld map to be added",
            getCheck("AddedNo"), getCheck("AddedYes"), getValue("AddedText"), getValue("AddedRemarks")
        ],
        ["", "", "Weldment notes is present",
            getCheck("PresentNo"), getCheck("PresentYes"), getValue("PresentText"), getValue("PresentRemarks")
        ],
        ["", "", "Isometric view presence",
            getCheck("PresenceNo"), getCheck("PresenceYes"), getValue("PresenceText"), getValue("PresenceRemarks")
        ],
        ["", "", "Individual members/weldment dimensions to be given in separate page",
            getCheck("IndividualNo"), getCheck("IndividualYes"), getValue("IndividualText"), getValue("IndividualRemarks")
        ],
        ["", "", "Powder coating / painting to be entered with RAL code",
            getCheck("PowderNo"), getCheck("PowderYes"), getValue("PowderText"), getValue("PowderRemarks")
        ],
        ["", "", "Painting finish Glossy/Mate is mentioned",
            getCheck("GlossyNo"), getCheck("GlossyYes"), getValue("GlossyText"), getValue("GlossyRemarks")
        ],
        ["", "", "Type of weld (Stitch/TAK/Continuous ) is mentioned",
            getCheck("StitchNo"), getCheck("StitchYes"), getValue("StitchText"), getValue("StitchRemarks")
        ],
        ["", "", "Any special weld method suggestions required is mentioned",
            getCheck("WeldMethodNo"), getCheck("WeldMethodYes"), getValue("WeldMethodText"), getValue("WeldMethodRemarks")
        ],
        ["Sheet metal", "Drawing Checking", "Is the sheet thickness and type of sheet mentioned?",
            getCheck("ThicknessNo"), getCheck("ThicknessYes"), getValue("ThicknessText"), getValue("ThicknessRemarks")
        ],
        ["", "", "Bending radius is more than 1.5T?",
            getCheck("UnfoldedNo"), getCheck("UnfoldedYes"), getValue("UnfoldedText"), getValue("UnfoldedRemarks")
        ],
        ["", "", "Unfolded view has over all dimensions, bending location and angle?",
            getCheck("LocationNo"), getCheck("LocationYes"), getValue("LocationText"), getValue("LocationRemarks")
        ],
        ["", "", "AutoCAD drawing created with 1:1 Unfolded view?",
            getCheck("AutoCADNo"), getCheck("AutoCADYes"), getValue("AutoCADText"), getValue("AutoCADRemarks")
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
    let fileName = `Drawings_Checklist_${currentDate}.xlsx`;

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

    setupCheckboxToggle("DimensionsNo", "DimensionsYes");
    setupCheckboxToggle("NomenclatureNo", "NomenclatureYes");
    setupCheckboxToggle("ProNumYes", "ProNumNo");
    setupCheckboxToggle("RightMatNo", "RightMatYes");
    setupCheckboxToggle("RevisionNo", "RevisionNoYes");
    setupCheckboxToggle("RevisionTableNo", "RevisionTableYes");
    setupCheckboxToggle("KGNo", "KGYes");
    setupCheckboxToggle("SurfaceNo", "SurfaceYes");
    setupCheckboxToggle("HardeningNo", "HardeningYes");
    setupCheckboxToggle("PaintingNo", "PaintingYes");
    setupCheckboxToggle("UndercutNo", "UndercutYes");
    setupCheckboxToggle("ConcentricityNo", "ConcentricityYes");
    setupCheckboxToggle("IsometricNo", "IsometricYes");
    setupCheckboxToggle("CoatingNo", "CoatingYes");
    setupCheckboxToggle("GD&TNo", "GD&TYes");
    setupCheckboxToggle("DatumNo", "DatumYes");
    setupCheckboxToggle("AreaBasedNo", "AreaBasedYes");
    setupCheckboxToggle("DowelNo", "DowelYes");
    setupCheckboxToggle("PerpendicularityNo", "PerpendicularityYes");
    setupCheckboxToggle("HolesNo", "HolesYes");
    setupCheckboxToggle("MachiningNo", "MachiningYes");
    setupCheckboxToggle("CounterboreNo", "CounterboreYes");
    setupCheckboxToggle("HiddenNo", "HiddenYes");
    setupCheckboxToggle("OrientationNo", "OrientationYes");
    setupCheckboxToggle("ChamferedNo", "ChamferedYes");
    setupCheckboxToggle("UpdatedNo", "UpdatedYes");
    setupCheckboxToggle("AddedNo", "AddedYes");
    setupCheckboxToggle("PresentNo", "PresentYes");
    setupCheckboxToggle("PresenceNo", "PresenceYes");
    setupCheckboxToggle("IndividualNo", "IndividualYes");
    setupCheckboxToggle("PowderNo", "PowderYes");
    setupCheckboxToggle("GlossyNo", "GlossyYes");
    setupCheckboxToggle("StitchNo", "StitchYes");
    setupCheckboxToggle("WeldMethodNo", "WeldMethodYes");
    setupCheckboxToggle("ThicknessNo", "ThicknessYes");
    setupCheckboxToggle("BendingNo", "BendingYes");
    setupCheckboxToggle("UnfoldedNo", "UnfoldedYes");
    setupCheckboxToggle("LocationNo", "LocationYes");
    setupCheckboxToggle("AutoCADNo", "AutoCADYes");
    setupCheckboxToggle("SheetBendingNo", "SheetBendingYes");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validatePartDrawingForm()) {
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
            { content: "PART DRAWINGS - CHECKLIST", styles: { halign: 'center', valign: 'middle', fontStyle: 'bold', fontSize: 14 } },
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
            { content: "General", rowSpan: 14 },
            { content: "Drawing Checking", rowSpan: 14 },
            "All features dimensions to be mentioned",
            getCheck("DimensionsNo"),
            getCheck("DimensionsYes"),
            getValue("DimensionsText"),
            getValue("DimensionsRemarks")
        ],
        [
            "Is drawing number present as per Nomenclature",
            getCheck("NomenclatureNo"),
            getCheck("NomenclatureYes"),
            getValue("NomenclatureText"),
            getValue("NomenclatureRemarks")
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
            getCheck("RevisionNo"),
            getCheck("RevisionNoYes"),
            getValue("RevisionNoText"),
            getValue("RevisionNoRemarks")
        ],
        [
            "Presence of revision table",
            getCheck("RevisionTableNo"),
            getCheck("RevisionTableYes"),
            getValue("RevisionTableText"),
            getValue("RevisionTableRemarks")
        ],
        [
            "Is part weight available in kg?",
            getCheck("KGNo"),
            getCheck("KGYes"),
            getValue("KGText"),
            getValue("KGRemarks")
        ],
        [
            "Is surface finish mentioned as per requirement",
            getCheck("SurfaceNo"),
            getCheck("SurfaceYes"),
            getValue("SurfaceText"),
            getValue("SurfaceRemarks")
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
            getCheck("PaintingNo"),
            getCheck("PaintingYes"),
            getValue("PaintingText"),
            getValue("PaintingRemarks")
        ],
        [
            "Stepped shaft seating place undercut should be provided",
            getCheck("UndercutNo"),
            getCheck("UndercutYes"),
            getValue("UndercutText"),
            getValue("UndercutRemarks")
        ],
        [
            "Bearing hub concentricity and perpendicularity to the budding face (Datum) need to check",
            getCheck("ConcentricityNo"),
            getCheck("ConcentricityYes"),
            getValue("ConcentricityText"),
            getValue("ConcentricityRemarks")
        ],
        [
            "Isometric view added",
            getCheck("IsometricNo"),
            getCheck("IsometricYes"),
            getValue("IsometricText"),
            getValue("IsometricRemarks")
        ],
        [
            "Painting or coating finish mentioned (Glossy, Mat, Natural)",
            getCheck("CoatingNo"),
            getCheck("CoatingYes"),
            getValue("CoatingText"),
            getValue("CoatingRemarks")
        ],
        [
            { content: "Machining", rowSpan: 11 },
            { content: "Drawing Checking", rowSpan: 11 },
            "Appropriate GD&T Provided?",
            getCheck("GD&TNo"),
            getCheck("GD&TYes"),
            getValue("GD&TText"),
            getValue("GD&TRemarks")
        ],
        [
            "Datum provided as per machining feasibility?",
            getCheck("DatumNo"),
            getCheck("DatumYes"),
            getValue("DatumText"),
            getValue("DatumRemarks")
        ],
        [
            "Surface finish provided in the area based on application?",
            getCheck("AreaBasedNo"),
            getCheck("AreaBasedYes"),
            getValue("AreaBasedText"),
            getValue("AreaBasedRemarks")
        ],
        [
            "Dowel holes position tolerance checked as per Standards? (+-0.01mm)",
            getCheck("DowelNo"),
            getCheck("DowelYes"),
            getValue("DowelText"),
            getValue("DowelRemarks")
        ],
        [
            "Perpendicularity given for functional and dowel holes?",
            getCheck("PerpendicularityNo"),
            getCheck("PerpendicularityYes"),
            getValue("PerpendicularityText"),
            getValue("PerpendicularityRemarks")
        ],
        [
            "All dimensions & Centre Line for holes mentioned",
            getCheck("HolesNo"),
            getCheck("HolesYes"),
            getValue("HolesText"),
            getValue("HolesRemarks")
        ],
        [
            "Check Machining notes Added",
            getCheck("MachiningNo"),
            getCheck("MachiningYes"),
            getValue("MachiningText"),
            getValue("MachiningRemarks")
        ],
        [
            "For all counterbore and free hole tolerance if the pitch is more than 100mm tolerance should be ± 0.1MM",
            getCheck("CounterboreNo"),
            getCheck("CounterboreYes"),
            getValue("CounterboreText"),
            getValue("CounterboreRemarks")
        ],
        [
            "Section views for hidden and other important features added?",
            getCheck("HiddenNo"),
            getCheck("HiddenYes"),
            getValue("HiddenText"),
            getValue("HiddenRemarks")
        ],
        [
            "Is counter bore properly conveyed for its orientation?",
            getCheck("OrientationNo"),
            getCheck("OrientationYes"),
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
            { content: "Weldments", rowSpan: 9 },
            { content: "Drawing Checking", rowSpan: 9 },
            "Weldment cut list should be updated and added",
            getCheck("UpdatedNo"),
            getCheck("UpdatedYes"),
            getValue("UpdatedText"),
            getValue("UpdatedRemarks")
        ],
        [
            "Weld map to be added",
            getCheck("AddedNo"),
            getCheck("AddedYes"),
            getValue("AddedText"),
            getValue("AddedRemarks")
        ],
        [
            "Weldment notes is present",
            getCheck("PresentNo"),
            getCheck("PresentYes"),
            getValue("PresentText"),
            getValue("PresentRemarks")
        ],
        [
            "Isometric view presence",
            getCheck("PresenceNo"),
            getCheck("PresenceYes"),
            getValue("PresenceText"),
            getValue("PresenceRemarks")
        ],
        [
            "Individual members/weldment dimensions to be given in separate page",
            getCheck("IndividualNo"),
            getCheck("IndividualYes"),
            getValue("IndividualText"),
            getValue("IndividualRemarks")
        ],
        [
            "Powder coating / painting to be entered with RAL code",
            getCheck("PowderNo"),
            getCheck("PowderYes"),
            getValue("PowderText"),
            getValue("PowderRemarks")
        ],
        [
            "Painting finish Glossy/Mate is mentioned",
            getCheck("GlossyNo"),
            getCheck("GlossyYes"),
            getValue("GlossyText"),
            getValue("GlossyRemarks")
        ],
        [
            "Type of weld (Stitch/TAK/Continuous ) is mentioned",
            getCheck("StitchNo"),
            getCheck("StitchYes"),
            getValue("StitchText"),
            getValue("StitchRemarks")
        ],
        [
            "Any special weld method suggestions required is mentioned",
            getCheck("WeldMethodNo"),
            getCheck("WeldMethodYes"),
            getValue("WeldMethodText"),
            getValue("WeldMethodRemarks")
        ],
        [
            { content: "Sheet metal", rowSpan: 6 },
            { content: "Drawing Checking", rowSpan: 6 },
            "Is the sheet thickness and type of sheet mentioned?",
            getCheck("ThicknessNo"),
            getCheck("ThicknessYes"),
            getValue("ThicknessText"),
            getValue("ThicknessRemarks")
        ],
        [
            "Bending radius is more than 1.5T?",
            getCheck("BendingNo"),
            getCheck("BendingYes"),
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
            "Unfolded view has over all dimensions, bending location and angle?",
            getCheck("LocationNo"),
            getCheck("LocationYes"),
            getValue("LocationText"),
            getValue("LocationRemarks")
        ],
        [
            "AutoCAD drawing created with 1:1 Unfolded view?",
            getCheck("AutoCADNo"),
            getCheck("AutoCADYes"),
            getValue("AutoCADText"),
            getValue("AutoCADRemarks")
        ],
        [
            "Have you ensured no cut-outs and holes interfere along sheet bending line?(Check in flat-pattern view)",
            getCheck("SheetBendingNo"),
            getCheck("SheetBendingYes"),
            getValue("SheetBendingText"),
            getValue("AutoCADRemarks")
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
    let fileName = `PART_DRAWING_Checklist_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}