function validateEleDrawingForm() {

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

    //"Is Conformance with Applicable Standards (e.g., IEC, IEEE, NEC, ISO, BS, DIN, etc.)?"
    if (!document.getElementById("ConformanceNo").checked && !document.getElementById("ConformanceYes").checked) {
        alert("Please select the CHECK BOX for 'Is Conformance with Applicable Standards (e.g., IEC, IEEE, NEC, ISO, BS, DIN, etc.)?'");
        document.getElementById("ConformanceNo").focus();
        return false;
    }

    let ConformanceText = document.getElementById("ConformanceText");
    if (ConformanceText.value.trim() === "") {
        ConformanceText.classList.add("is-invalid");
        alert("Is Conformance with Applicable Standards (e.g., IEC, IEEE, NEC, ISO, BS, DIN, etc.)? TEXT FIELD is required");
        ConformanceText.focus();
        return false;
    } else {
        ConformanceText.classList.remove("is-invalid");
    }

    //"Is units clearly specified?"
    if (!document.getElementById("UnitsNo").checked && !document.getElementById("UnitsYes").checked) {
        alert("Please select the CHECK BOX for 'Is units clearly specified?'.");
        document.getElementById("UnitsNo").focus();
        return false;
    }

    let UnitsText = document.getElementById("UnitsText");
    if (UnitsText.value.trim() === "") {
        UnitsText.classList.add("is-invalid");
        alert("Is units clearly specified? TEXT FIELD is required");
        UnitsText.focus();
        return false;
    } else {
        UnitsText.classList.remove("is-invalid");
    }

    //"Is Scale Indicated and Accurate?"
    if (!document.getElementById("ScaleYes").checked && !document.getElementById("ScaleNo").checked) {
        alert("Please select the CHECK BOX for 'Is Scale Indicated and Accurate?'");
        document.getElementById("ScaleYes").focus();
        return false;
    }

    let ScaleText = document.getElementById("ScaleText");
    if (ScaleText.value.trim() === "") {
        ScaleText.classList.add("is-invalid");
        alert("Is Scale Indicated and Accurate? TEXT FIELD is required");
        ScaleText.focus();
        return false;
    } else {
        ScaleText.classList.remove("is-invalid");
    }

    //"Is Title Block Complete with Relevant Information (Project Name, Client, Revision, etc.)?"
    if (!document.getElementById("InformationNo").checked && !document.getElementById("InformationYes").checked) {
        alert("Please select the CHECK BOX for 'Is Title Block Complete with Relevant Information (Project Name, Client, Revision, etc.)?'.");
        document.getElementById("InformationNo").focus();
        return false;
    }

    let InformationText = document.getElementById("InformationText");
    if (InformationText.value.trim() === "") {
        InformationText.classList.add("is-invalid");
        alert("Is Title Block Complete with Relevant Information (Project Name, Client, Revision, etc.)? TEXT FIELD is required");
        InformationText.focus();
        return false;
    } else {
        InformationText.classList.remove("is-invalid");
    }

    //"Is Drawing Index or Table of Contents amiable (for multi-page drawings)?"
    if (!document.getElementById("AmiableNo").checked && !document.getElementById("AmiableYes").checked) {
        alert("Please select the CHECK BOX for 'Is Drawing Index or Table of Contents amiable (for multi-page drawings)?'");
        document.getElementById("AmiableNo").focus();
        return false;
    }

    let AmiableText = document.getElementById("AmiableText");
    if (AmiableText.value.trim() === "") {
        AmiableText.classList.add("is-invalid");
        alert("Is Drawing Index or Table of Contents amiable (for multi-page drawings)? TEXT FIELD is required");
        AmiableText.focus();
        return false;
    } else {
        AmiableText.classList.remove("is-invalid");
    }

    //"Is Revision History Clearly Documented ?"
    if (!document.getElementById("RevHistoryNo").checked && !document.getElementById("RevHistoryYes").checked) {
        alert("Please select the CHECK BOX for 'Is Revision History Clearly Documented ?'");
        document.getElementById("RevHistoryNo").focus();
        return false;
    }

    let RevHistoryText = document.getElementById("RevHistoryText");
    if (RevHistoryText.value.trim() === "") {
        RevHistoryText.classList.add("is-invalid");
        alert("Is Revision History Clearly Documented ? TEXT FIELD is required");
        RevHistoryText.focus();
        return false;
    } else {
        RevHistoryText.classList.remove("is-invalid");
    }

    //"Is Notes and special instruction clearly mentioned?"
    if (!document.getElementById("SplInstructionNo").checked && !document.getElementById("SplInstructionYes").checked) {
        alert("Please select the CHECK BOX for 'Is Notes and special instruction clearly mentioned?'.");
        document.getElementById("SplInstructionNo").focus();
        return false;
    }

    let SplInstructionText = document.getElementById("SplInstructionText");
    if (SplInstructionText.value.trim() === "") {
        SplInstructionText.classList.add("is-invalid");
        alert("Is Notes and special instruction clearly mentioned? TEXT FIELD is required");
        SplInstructionText.focus();
        return false;
    } else {
        SplInstructionText.classList.remove("is-invalid");
    }

    //"Is Accurate Representation of Power Distribution System considered?"
    if (!document.getElementById("AccurateRepNo").checked && !document.getElementById("AccurateRepYes").checked) {
        alert("Please select the CHECK BOX for 'Is Accurate Representation of Power Distribution System considered?'.");
        document.getElementById("AccurateRepNo").focus();
        return false;
    }

    let AccurateRepText = document.getElementById("AccurateRepText");
    if (AccurateRepText.value.trim() === "") {
        AccurateRepText.classList.add("is-invalid");
        alert("Is Accurate Representation of Power Distribution System considered? TEXT FIELD is required");
        AccurateRepText.focus();
        return false;
    } else {
        AccurateRepText.classList.remove("is-invalid");
    }

    //"Is Transformer Details considered properly (Rating, Voltage, Phases, etc.)?"
    if (!document.getElementById("TransformerNo").checked && !document.getElementById("TransformerYes").checked) {
        alert("Please select the CHECK BOX for 'Is Transformer Details considered properly (Rating, Voltage, Phases, etc.)?'.");
        document.getElementById("TransformerNo").focus();
        return false;
    }

    let TransformerText = document.getElementById("TransformerText");
    if (TransformerText.value.trim() === "") {
        TransformerText.classList.add("is-invalid");
        alert("Is Transformer Details considered properly (Rating, Voltage, Phases, etc.)? TEXT FIELD is required");
        TransformerText.focus();
        return false;
    } else {
        TransformerText.classList.remove("is-invalid");
    }

    //"Is cable sizing and types indicated properly?"
    if (!document.getElementById("CableSizeNo").checked && !document.getElementById("CableSizeYes").checked) {
        alert("Please select the CHECK BOX for 'Is cable sizing and types indicated properly?'.");
        document.getElementById("CableSizeNo").focus();
        return false;
    }

    let CableSizeText = document.getElementById("CableSizeText");
    if (CableSizeText.value.trim() === "") {
        CableSizeText.classList.add("is-invalid");
        alert("Is cable sizing and types indicated properly? TEXT FIELD is required");
        CableSizeText.focus();
        return false;
    } else {
        CableSizeText.classList.remove("is-invalid");
    }

    //"Is Load List Included (Motors, Lights, Outlets, etc.)?"
    if (!document.getElementById("LoadListNo").checked && !document.getElementById("LoadListYes").checked) {
        alert("Please select the CHECK BOX for 'Is Load List Included (Motors, Lights, Outlets, etc.)?'.");
        document.getElementById("LoadListNo").focus();
        return false;
    }

    let LoadListText = document.getElementById("LoadListText");
    if (LoadListText.value.trim() === "") {
        LoadListText.classList.add("is-invalid");
        alert("Is Load List Included (Motors, Lights, Outlets, etc.)? TEXT FIELD is required");
        LoadListText.focus();
        return false;
    } else {
        LoadListText.classList.remove("is-invalid");
    }

    //"Is Power Source (Main Supply, Generators, UPS, etc.) Clearly Marked?"
    if (!document.getElementById("PowerSrcNo").checked && !document.getElementById("PowerSrcYes").checked) {
        alert("Please select the CHECK BOX for 'Is Power Source (Main Supply, Generators, UPS, etc.) Clearly Marked?'.");
        document.getElementById("PowerSrcNo").focus();
        return false;
    }

    let PowerSrcText = document.getElementById("PowerSrcText");
    if (PowerSrcText.value.trim() === "") {
        PowerSrcText.classList.add("is-invalid");
        alert("Is Power Source (Main Supply, Generators, UPS, etc.) Clearly Marked? TEXT FIELD is required");
        PowerSrcText.focus();
        return false;
    } else {
        PowerSrcText.classList.remove("is-invalid");
    }

    //"Is Circuit Breaker and Fuse selected and mentioned properly?"
    if (!document.getElementById("BreakerNo").checked && !document.getElementById("BreakerYes").checked) {
        alert("Please select the CHECK BOX for 'Is Circuit Breaker and Fuse selected and mentioned properly?'.");
        document.getElementById("BreakerNo").focus();
        return false;
    }

    let BreakerText = document.getElementById("BreakerText");
    if (BreakerText.value.trim() === "") {
        BreakerText.classList.add("is-invalid");
        alert("Is Circuit Breaker and Fuse selected and mentioned properly? TEXT FIELD is required");
        BreakerText.focus();
        return false;
    } else {
        BreakerText.classList.remove("is-invalid");
    }

    //"Is Logical Flow of Circuits and Connections available?"
    if (!document.getElementById("LogicalFlowNo").checked && !document.getElementById("LogicalFlowYes").checked) {
        alert("Please select the CHECK BOX for 'Is Logical Flow of Circuits and Connections available?'.");
        document.getElementById("LogicalFlowNo").focus();
        return false;
    }

    let LogicalFlowText = document.getElementById("LogicalFlowText");
    if (LogicalFlowText.value.trim() === "") {
        LogicalFlowText.classList.add("is-invalid");
        alert("Is Logical Flow of Circuits and Connections available? TEXT FIELD is required");
        LogicalFlowText.focus();
        return false;
    } else {
        LogicalFlowText.classList.remove("is-invalid");
    }

    //"Is Correct Symbol Used for Components (Switches, Relays, Contactors, etc.)?"
    if (!document.getElementById("SymbolNo").checked && !document.getElementById("SymbolYes").checked) {
        alert("Please select the CHECK BOX for 'Is Correct Symbol Used for Components (Switches, Relays, Contactors, etc.)?'.");
        document.getElementById("SymbolNo").focus();
        return false;
    }

    let SymbolText = document.getElementById("SymbolText");
    if (SymbolText.value.trim() === "") {
        SymbolText.classList.add("is-invalid");
        alert("Is Correct Symbol Used for Components (Switches, Relays, Contactors, etc.)? TEXT FIELD is required");
        SymbolText.focus();
        return false;
    } else {
        SymbolText.classList.remove("is-invalid");
    }

    //"Is Control Circuit and Power Circuit Clearly Differentiated?"
    if (!document.getElementById("DifferentiatedNo").checked && !document.getElementById("DifferentiatedYes").checked) {
        alert("Please select the CHECK BOX for 'Is Control Circuit and Power Circuit Clearly Differentiated?'.");
        document.getElementById("DifferentiatedNo").focus();
        return false;
    }

    let DifferentiatedText = document.getElementById("DifferentiatedText");
    if (DifferentiatedText.value.trim() === "") {
        DifferentiatedText.classList.add("is-invalid");
        alert("Is Control Circuit and Power Circuit Clearly Differentiated? TEXT FIELD is required");
        DifferentiatedText.focus();
        return false;
    } else {
        DifferentiatedText.classList.remove("is-invalid");
    }

    //"Is Voltage and Current Ratings of Devices Indicated?"
    if (!document.getElementById("VoltageNo").checked && !document.getElementById("VoltageYes").checked) {
        alert("Please select the CHECK BOX for 'Is Voltage and Current Ratings of Devices Indicated?'.");
        document.getElementById("VoltageNo").focus();
        return false;
    }

    let VoltageText = document.getElementById("VoltageText");
    if (VoltageText.value.trim() === "") {
        VoltageText.classList.add("is-invalid");
        alert("Is Voltage and Current Ratings of Devices Indicated? TEXT FIELD is required");
        VoltageText.focus();
        return false;
    } else {
        VoltageText.classList.remove("is-invalid");
    }

    //"Is Numbering of Wires, Components, and Terminals Clearly Shown?"
    if (!document.getElementById("ComponentsNo").checked && !document.getElementById("ComponentsYes").checked) {
        alert("Please select the CHECK BOX for 'Is Numbering of Wires, Components, and Terminals Clearly Shown?'");
        document.getElementById("ComponentsNo").focus();
        return false;
    }

    let ComponentsText = document.getElementById("ComponentsText");
    if (ComponentsText.value.trim() === "") {
        ComponentsText.classList.add("is-invalid");
        alert("Is Numbering of Wires, Components, and Terminals Clearly Shown? TEXT FIELD is required");
        ComponentsText.focus();
        return false;
    } else {
        ComponentsText.classList.remove("is-invalid");
    }

    //"Is Accurate Layout of Wiring Routes and Connection Points mentioned properly?"
    if (!document.getElementById("RoutesNo").checked && !document.getElementById("RoutesYes").checked) {
        alert("Please select the CHECK BOX for 'Is Accurate Layout of Wiring Routes and Connection Points mentioned properly?'.");
        document.getElementById("RoutesNo").focus();
        return false;
    }

    let RoutesText = document.getElementById("RoutesText");
    if (RoutesText.value.trim() === "") {
        RoutesText.classList.add("is-invalid");
        alert("Is Accurate Layout of Wiring Routes and Connection Points mentioned properly? TEXT FIELD is required");
        RoutesText.focus();
        return false;
    } else {
        RoutesText.classList.remove("is-invalid");
    }

    //"Is Proper Tagging and Labelling of Cables and Wires considered?"
    if (!document.getElementById("TaggingNo").checked && !document.getElementById("TaggingYes").checked) {
        alert("Please select the CHECK BOX for 'Is Proper Tagging and Labelling of Cables and Wires considered?'.");
        document.getElementById("TaggingNo").focus();
        return false;
    }

    let TaggingText = document.getElementById("TaggingText");
    if (TaggingText.value.trim() === "") {
        TaggingText.classList.add("is-invalid");
        alert("Is Proper Tagging and Labelling of Cables and Wires considered? TEXT FIELD is required");
        TaggingText.focus();
        return false;
    } else {
        TaggingText.classList.remove("is-invalid");
    }

    //"Is Terminal Blocks Properly Numbered and Cross-Referenced?"
    if (!document.getElementById("TerminalBlkYes").checked && !document.getElementById("TerminalBlkNo").checked) {
        alert("Please select the CHECK BOX for 'Is Terminal Blocks Properly Numbered and Cross-Referenced?'.");
        document.getElementById("TerminalBlkYes").focus();
        return false;
    }

    let TerminalBlkText = document.getElementById("TerminalBlkText");
    if (TerminalBlkText.value.trim() === "") {
        TerminalBlkText.classList.add("is-invalid");
        alert("Is Terminal Blocks Properly Numbered and Cross-Referenced? TEXT FIELD is required");
        TerminalBlkText.focus();
        return false;
    } else {
        TerminalBlkText.classList.remove("is-invalid");
    }

    //"Is Separation of Low-Voltage and High-Voltage Circuits considered?"
    if (!document.getElementById("LowHighYes").checked && !document.getElementById("LowHighNo").checked) {
        alert("Please select the CHECK BOX for 'Is Separation of Low-Voltage and High-Voltage Circuits considered?'.");
        document.getElementById("LowHighYes").focus();
        return false;
    }

    let LowHighText = document.getElementById("LowHighText");
    if (LowHighText.value.trim() === "") {
        LowHighText.classList.add("is-invalid");
        alert("Is Separation of Low-Voltage and High-Voltage Circuits considered? TEXT FIELD is required");
        LowHighText.focus();
        return false;
    } else {
        LowHighText.classList.remove("is-invalid");
    }

    //"Is Cable Tray or Conduit Routing Clearly Shown?"
    if (!document.getElementById("ConduitYes").checked && !document.getElementById("ConduitNo").checked) {
        alert("Please select the CHECK BOX for 'Is Cable Tray or Conduit Routing Clearly Shown?'");
        document.getElementById("ConduitYes").focus();
        return false;
    }

    let ConduitText = document.getElementById("ConduitText");
    if (ConduitText.value.trim() === "") {
        ConduitText.classList.add("is-invalid");
        alert("Is Cable Tray or Conduit Routing Clearly Shown? TEXT FIELD is required");
        ConduitText.focus();
        return false;
    } else {
        ConduitText.classList.remove("is-invalid");
    }

    //"Is Accurate Layout of Components Inside Panels considered (Breakers, Relays, PLCs, etc.)?"
    if (!document.getElementById("InsidePanelNo").checked && !document.getElementById("InsidePanelYes").checked) {
        alert("Please select the CHECK BOX for 'Is Accurate Layout of Components Inside Panels considered (Breakers, Relays, PLCs, etc.)?'.");
        document.getElementById("InsidePanelNo").focus();
        return false;
    }

    let InsidePanelText = document.getElementById("InsidePanelText");
    if (InsidePanelText.value.trim() === "") {
        InsidePanelText.classList.add("is-invalid");
        alert("Is Accurate Layout of Components Inside Panels considered (Breakers, Relays, PLCs, etc.)? TEXT FIELD is required");
        InsidePanelText.focus();
        return false;
    } else {
        InsidePanelText.classList.remove("is-invalid");
    }

    //"Is Dimensions and Clearances Shown correctly?"
    if (!document.getElementById("DimensionsNo").checked && !document.getElementById("DimensionsYes").checked) {
        alert("Please select the CHECK BOX for 'Is Dimensions and Clearances Shown correctly?'.");
        document.getElementById("DimensionsNo").focus();
        return false;
    }

    let DimensionsText = document.getElementById("DimensionsText");
    if (DimensionsText.value.trim() === "") {
        DimensionsText.classList.add("is-invalid");
        alert("Is Dimensions and Clearances Shown correctly? TEXT FIELD is required");
        DimensionsText.focus();
        return false;
    } else {
        DimensionsText.classList.remove("is-invalid");
    }

    //"Is Labels for Components Matching Schematic Diagram?"
    if (!document.getElementById("SchematicDiagNo").checked && !document.getElementById("SchematicDiagYes").checked) {
        alert("Please select the CHECK BOX for 'Is Labels for Components Matching Schematic Diagram?'.");
        document.getElementById("SchematicDiagNo").focus();
        return false;
    }

    let SchematicDiagText = document.getElementById("SchematicDiagText");
    if (SchematicDiagText.value.trim() === "") {
        SchematicDiagText.classList.add("is-invalid");
        alert("Is Labels for Components Matching Schematic Diagram? TEXT FIELD is required");
        SchematicDiagText.focus();
        return false;
    } else {
        SchematicDiagText.classList.remove("is-invalid");
    }

    //"Is Accessible for all the equipments inside the panel?"
    if (!document.getElementById("AccessibleNo").checked && !document.getElementById("AccessibleYes").checked) {
        alert("Please select the CHECK BOX for 'Is Accessible for all the equipments inside the panel?'.");
        document.getElementById("AccessibleNo").focus();
        return false;
    }

    let AccessibleText = document.getElementById("AccessibleText");
    if (AccessibleText.value.trim() === "") {
        AccessibleText.classList.add("is-invalid");
        alert("Is Accessible for all the equipments inside the panel? TEXT FIELD is required");
        AccessibleText.focus();
        return false;
    } else {
        AccessibleText.classList.remove("is-invalid");
    }

    //"Is Provision for Future Expansion Indicated?"
    if (!document.getElementById("ExpansionNo").checked && !document.getElementById("ExpansionYes").checked) {
        alert("Please select the CHECK BOX for 'Is Provision for Future Expansion Indicated?'.");
        document.getElementById("ExpansionNo").focus();
        return false;
    }

    let ExpansionText = document.getElementById("ExpansionText");
    if (ExpansionText.value.trim() === "") {
        ExpansionText.classList.add("is-invalid");
        alert("Is Provision for Future Expansion Indicated? TEXT FIELD is required");
        ExpansionText.focus();
        return false;
    } else {
        ExpansionText.classList.remove("is-invalid");
    }

    //"Is Heat Dissipation or Ventilation Considered?"
    if (!document.getElementById("HeatNo").checked && !document.getElementById("HeatYes").checked) {
        alert("Please select the CHECK BOX for 'Is Heat Dissipation or Ventilation Considered?'.");
        document.getElementById("HeatNo").focus();
        return false;
    }

    let HeatText = document.getElementById("HeatText");
    if (HeatText.value.trim() === "") {
        HeatText.classList.add("is-invalid");
        alert("Is Heat Dissipation or Ventilation Considered? TEXT FIELD is required");
        HeatText.focus();
        return false;
    } else {
        HeatText.classList.remove("is-invalid");
    }

    //"Is Earthing Points and Ground Busbars Indicated? And required earthing value mentioned?"
    if (!document.getElementById("BusbarsNo").checked && !document.getElementById("BusbarsYes").checked) {
        alert("Please select the CHECK BOX for 'Is Earthing Points and Ground Busbars Indicated? And required earthing value mentioned?'.");
        document.getElementById("BusbarsNo").focus();
        return false;
    }

    let BusbarsText = document.getElementById("BusbarsText");
    if (BusbarsText.value.trim() === "") {
        BusbarsText.classList.add("is-invalid");
        alert("Is Earthing Points and Ground Busbars Indicated? And required earthing value mentioned? TEXT FIELD is required");
        BusbarsText.focus();
        return false;
    } else {
        BusbarsText.classList.remove("is-invalid");
    }

    //"Is Grounding Symbols Clearly Shown. Panel and equipment earth is separated?"
    if (!document.getElementById("SeparatedNo").checked && !document.getElementById("SeparatedYes").checked) {
        alert("Please select the CHECK BOX for 'Is Grounding Symbols Clearly Shown. Panel and equipment earth is separated?'.");
        document.getElementById("SeparatedNo").focus();
        return false;
    }

    let SeparatedText = document.getElementById("SeparatedText");
    if (SeparatedText.value.trim() === "") {
        SeparatedText.classList.add("is-invalid");
        alert("Is Grounding Symbols Clearly Shown. Panel and equipment earth is separated? TEXT FIELD is required");
        SeparatedText.focus();
        return false;
    } else {
        SeparatedText.classList.remove("is-invalid");
    }

    //"Is Cable Types, Sizes, and Ratings Specified ?"
    if (!document.getElementById("RatingsSpecifyNo").checked && !document.getElementById("RatingsSpecifyYes").checked) {
        alert("Please select the CHECK BOX for 'Is Cable Types, Sizes, and Ratings Specified ?'.");
        document.getElementById("RatingsSpecifyNo").focus();
        return false;
    }

    let RatingsSpecifyText = document.getElementById("RatingsSpecifyText");
    if (RatingsSpecifyText.value.trim() === "") {
        RatingsSpecifyText.classList.add("is-invalid");
        alert("Is Cable Types, Sizes, and Ratings Specified ? TEXT FIELD is required");
        RatingsSpecifyText.focus();
        return false;
    } else {
        RatingsSpecifyText.classList.remove("is-invalid");
    }

    //"Is Cable Routing and Lengths Indicated?"
    if (!document.getElementById("LengthsIndicateNo").checked && !document.getElementById("LengthsIndicateYes").checked) {
        alert("Please select the CHECK BOX for 'Is Cable Routing and Lengths Indicated?'.");
        document.getElementById("LengthsIndicateNo").focus();
        return false;
    }

    let LengthsIndicateText = document.getElementById("LengthsIndicateText");
    if (LengthsIndicateText.value.trim() === "") {
        LengthsIndicateText.classList.add("is-invalid");
        alert("Is Cable Routing and Lengths Indicated? TEXT FIELD is required");
        LengthsIndicateText.focus();
        return false;
    } else {
        LengthsIndicateText.classList.remove("is-invalid");
    }

    //"Is Conduit and Gland Types and Sizes Specified?	"
    if (!document.getElementById("GlandNo").checked && !document.getElementById("GlandYes").checked) {
        alert("Please select the CHECK BOX for 'Is Conduit and Gland Types and Sizes Specified?	'.");
        document.getElementById("GlandNo").focus();
        return false;
    }

    let GlandText = document.getElementById("GlandText");
    if (GlandText.value.trim() === "") {
        GlandText.classList.add("is-invalid");
        alert("Is Conduit and Gland Types and Sizes Specified?	 TEXT FIELD is required");
        GlandText.focus();
        return false;
    } else {
        GlandText.classList.remove("is-invalid");
    }

    //"Is Cable Schedule Included?"
    if (!document.getElementById("CableScheduleNo").checked && !document.getElementById("CableScheduleYes").checked) {
        alert("Please select the CHECK BOX for 'Is Cable Schedule Included?'.");
        document.getElementById("CableScheduleNo").focus();
        return false;
    }

    let CableScheduleText = document.getElementById("CableScheduleText");
    if (CableScheduleText.value.trim() === "") {
        CableScheduleText.classList.add("is-invalid");
        alert("Is Cable Schedule Included? TEXT FIELD is required");
        CableScheduleText.focus();
        return false;
    } else {
        CableScheduleText.classList.remove("is-invalid");
    }

    //"Is Circuit Breaker and Fuse Ratings Indicated?"
    if (!document.getElementById("CircuitBreakNo").checked && !document.getElementById("CircuitBreakYes").checked) {
        alert("Please select the CHECK BOX for 'Is Circuit Breaker and Fuse Ratings Indicated?'.");
        document.getElementById("CircuitBreakNo").focus();
        return false;
    }

    let CircuitBreakText = document.getElementById("CircuitBreakText");
    if (CircuitBreakText.value.trim() === "") {
        CircuitBreakText.classList.add("is-invalid");
        alert("Is Circuit Breaker and Fuse Ratings Indicated? TEXT FIELD is required");
        CircuitBreakText.focus();
        return false;
    } else {
        CircuitBreakText.classList.remove("is-invalid");
    }

    //"Is Overload and Short-Circuit Protection Shown?"
    if (!document.getElementById("ProtectionNo").checked && !document.getElementById("ProtectionYes").checked) {
        alert("Please select the CHECK BOX for 'Is Overload and Short-Circuit Protection Shown?'.");
        document.getElementById("ProtectionNo").focus();
        return false;
    }

    let ProtectionText = document.getElementById("ProtectionText");
    if (ProtectionText.value.trim() === "") {
        ProtectionText.classList.add("is-invalid");
        alert("Is Overload and Short-Circuit Protection Shown? TEXT FIELD is required");
        ProtectionText.focus();
        return false;
    } else {
        ProtectionText.classList.remove("is-invalid");
    }

    //"Is Proper Placement of E-Stops or Emergency Cut-Offs? Like Gate switch, Light curtain, etc"
    if (!document.getElementById("EStopsNo").checked && !document.getElementById("EStopsYes").checked) {
        alert("Please select the CHECK BOX for 'Is Proper Placement of E-Stops or Emergency Cut-Offs? Like Gate switch, Light curtain, etc'.");
        document.getElementById("EStopsNo").focus();
        return false;
    }

    let EStopsText = document.getElementById("EStopsText");
    if (EStopsText.value.trim() === "") {
        EStopsText.classList.add("is-invalid");
        alert("Is Proper Placement of E-Stops or Emergency Cut-Offs? Like Gate switch, Light curtain, etc TEXT FIELD is required");
        EStopsText.focus();
        return false;
    } else {
        EStopsText.classList.remove("is-invalid");
    }

    //"Is safety wiring followed sil4 & Ple or Sil3 &Pld considered based on the application?"
    if (!document.getElementById("SafetyWiringNo").checked && !document.getElementById("SafetyWiringYes").checked) {
        alert("Please select the CHECK BOX for 'Is safety wiring followed sil4 & Ple or Sil3 &Pld considered based on the application?'.");
        document.getElementById("SafetyWiringNo").focus();
        return false;
    }

    let SafetyWiringText = document.getElementById("SafetyWiringText");
    if (SafetyWiringText.value.trim() === "") {
        SafetyWiringText.classList.add("is-invalid");
        alert("Is safety wiring followed sil4 & Ple or Sil3 &Pld considered based on the application? TEXT FIELD is required");
        SafetyWiringText.focus();
        return false;
    } else {
        SafetyWiringText.classList.remove("is-invalid");
    }

    //"Is Surge Protection Devices Indicated?"
    if (!document.getElementById("SurgeNo").checked && !document.getElementById("SurgeYes").checked) {
        alert("Please select the CHECK BOX for 'Is Surge Protection Devices Indicated?'.");
        document.getElementById("SurgeNo").focus();
        return false;
    }

    let SurgeText = document.getElementById("SurgeText");
    if (SurgeText.value.trim() === "") {
        SurgeText.classList.add("is-invalid");
        alert("Is Surge Protection Devices Indicated? TEXT FIELD is required");
        SurgeText.focus();
        return false;
    } else {
        SurgeText.classList.remove("is-invalid");
    }

    //"Is Network Cable Routes (Ethernet, Fiber Optic, etc.) Shown?"
    if (!document.getElementById("NetCableNo").checked && !document.getElementById("NetCableYes").checked) {
        alert("Please select the CHECK BOX for 'Is Network Cable Routes (Ethernet, Fiber Optic, etc.) Shown?'.");
        document.getElementById("NetCableNo").focus();
        return false;
    }

    let NetCableText = document.getElementById("NetCableText");
    if (NetCableText.value.trim() === "") {
        NetCableText.classList.add("is-invalid");
        alert("Is Network Cable Routes (Ethernet, Fiber Optic, etc.) Shown? TEXT FIELD is required");
        NetCableText.focus();
        return false;
    } else {
        NetCableText.classList.remove("is-invalid");
    }

    //"Is Connection Points for PLCs, HMIs, and SCADA Systems Indicated?"
    if (!document.getElementById("SCADANo").checked && !document.getElementById("SCADAYes").checked) {
        alert("Please select the CHECK BOX for 'Is Connection Points for PLCs, HMIs, and SCADA Systems Indicated?'.");
        document.getElementById("SCADANo").focus();
        return false;
    }

    let SCADAText = document.getElementById("SCADAText");
    if (SCADAText.value.trim() === "") {
        SCADAText.classList.add("is-invalid");
        alert("Is Connection Points for PLCs, HMIs, and SCADA Systems Indicated? TEXT FIELD is required");
        SCADAText.focus();
        return false;
    } else {
        SCADAText.classList.remove("is-invalid");
    }

    //"Is Communication Protocols (e.g., Modbus, Profinet) Noted?"
    if (!document.getElementById("ModbusNo").checked && !document.getElementById("ModbusYes").checked) {
        alert("Please select the CHECK BOX for 'Is Communication Protocols (e.g., Modbus, Profinet) Noted?'.");
        document.getElementById("ModbusNo").focus();
        return false;
    }

    let ModbusText = document.getElementById("ModbusText");
    if (ModbusText.value.trim() === "") {
        ModbusText.classList.add("is-invalid");
        alert("Is Communication Protocols (e.g., Modbus, Profinet) Noted? TEXT FIELD is required");
        ModbusText.focus();
        return false;
    } else {
        ModbusText.classList.remove("is-invalid");
    }

    //"Is drawing updated as per field?"
    if (!document.getElementById("UpdatedNo").checked && !document.getElementById("UpdatedYes").checked) {
        alert("Please select the CHECK BOX for 'Is drawing updated as per field?'.");
        document.getElementById("UpdatedNo").focus();
        return false;
    }

    let UpdatedText = document.getElementById("UpdatedText");
    if (UpdatedText.value.trim() === "") {
        UpdatedText.classList.add("is-invalid");
        alert("Is drawing updated as per field? TEXT FIELD is required");
        UpdatedText.focus();
        return false;
    } else {
        UpdatedText.classList.remove("is-invalid");
    }

    //"Is latest backup stored in server?"
    if (!document.getElementById("BackupNo").checked && !document.getElementById("BackupYes").checked) {
        alert("Please select the CHECK BOX for 'Is latest backup stored in server?'.");
        document.getElementById("BackupNo").focus();
        return false;
    }

    let BackupText = document.getElementById("BackupText");
    if (BackupText.value.trim() === "") {
        BackupText.classList.add("is-invalid");
        alert("Is latest backup stored in server? TEXT FIELD is required");
        BackupText.focus();
        return false;
    } else {
        BackupText.classList.remove("is-invalid");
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
    if (!validateEleDesignForm()) {
        return;
    }

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('Major BOM Checklist', {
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
    titleCell.value = "ELECTRICAL DRAWING - CHECKLIST";
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };

    worksheet.mergeCells('C5:F5');

    let AuthorCell = worksheet.getCell("D5");
    AuthorCell.value = "Author:";
    AuthorCell.font = { size: 13, bold: true };
    AuthorCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Insert Document Details in Column G
    worksheet.getCell("G2").value = "Document no : DC / R / 126";
    worksheet.getCell("G3").value = "Origin date : 03.04.2025";
    worksheet.getCell("G4").value = "Revision no : 01";
    worksheet.getCell("G5").value = "Revision date : 03.04.2025";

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
        ["Electrical Design", "Drawing Standards and Compliance", "Is Conformance with Applicable Standards",
            getCheck("ConformanceNo"), getCheck("ConformanceYes"), getValue("ConformanceText"), getValue("ConformanceRemarks")
        ],
        ["", "", "Is units clearly specified?",
            getCheck("UnitsNo"), getCheck("UnitsYes"), getValue("UnitsText"), getValue("UnitsRemarks")
        ],
        ["", "", "Is Scale Indicated and Accurate?",
            getCheck("ScaleYes"), getCheck("ScaleNo"), getValue("ScaleText"), getValue("ScaleRemarks")
        ],
        ["", "Title Block and Documentations", "Is Title Block Complete with Relevant Information",
            getCheck("InformationNo"), getCheck("InformationYes"), getValue("InformationText"), getValue("InformationRemarks")
        ],
        ["", "", "Is Drawing Index or Table of Contents amiable",
            getCheck("AmiableNo"), getCheck("AmiableYes"), getValue("AmiableText"), getValue("AmiableRemarks")
        ],
        ["", "", "Is Revision History Clearly Documented ?",
            getCheck("RevHistoryNo"), getCheck("RevHistoryYes"), getValue("RevHistoryText"), getValue("RevHistoryRemarks")
        ],
        ["", "", "Is Notes and special instruction clearly mentioned?",
            getCheck("SplInstructionNo"), getCheck("SplInstructionYes"), getValue("SplInstructionText"), getValue("SplInstructionRemarks")
        ],
        ["", "Single Line diagram", "Is Accurate Representation of Power Distribution System considered?",
            getCheck("AccurateRepNo"), getCheck("AccurateRepYes"), getValue("AccurateRepText"), getValue("AccurateRepRemarks")
        ],
        ["", "", "Is Transformer Details considered properly",
            getCheck("TransformerNo"), getCheck("TransformerYes"), getValue("TransformerText"), getValue("TransformerRemarks")
        ],
        ["", "", "Is cable sizing and types indicated properly?",
            getCheck("CableSizeNo"), getCheck("CableSizeYes"), getValue("CableSizeText"), getValue("CableSizeRemarks")
        ],
        ["", "", "Is Load List Included (Motors, Lights, Outlets, etc.)?",
            getCheck("LoadListNo"), getCheck("LoadListYes"), getValue("LoadListText"), getValue("LoadListRemarks")
        ],
        ["", "", "Is Power Source (Main Supply, Generators, UPS, etc.) Clearly Marked?",
            getCheck("PowerSrcNo"), getCheck("PowerSrcYes"), getValue("PowerSrcText"), getValue("PowerSrcRemarks")
        ],
        ["", "", "Is Circuit Breaker and Fuse selected and mentioned properly?",
            getCheck("BreakerNo"), getCheck("BreakerYes"), getValue("BreakerText"), getValue("BreakerRemarks")
        ],
        ["", "Schematic Diagrams", "Is Logical Flow of Circuits and Connections available?",
            getCheck("LogicalFlowNo"), getCheck("LogicalFlowYes"), getValue("LogicalFlowText"), getValue("LogicalFlowRemarks")
        ],
        ["", "", "Is Correct Symbol Used for Components",
            getCheck("SymbolNo"), getCheck("SymbolYes"), getValue("SymbolText"), getValue("SymbolRemarks")
        ],
        ["", "", "Is Control Circuit and Power Circuit Clearly Differentiated?",
            getCheck("DifferentiatedNo"), getCheck("DifferentiatedYes"), getValue("DifferentiatedText"), getValue("DifferentiatedRemarks")
        ],
        ["", "", "Is Voltage and Current Ratings of Devices Indicated?",
            getCheck("VoltageNo"), getCheck("VoltageYes"), getValue("VoltageText"), getValue("VoltageRemarks")
        ],
        ["", "", "Is Numbering of Wires, Components, and Terminals Clearly Shown?",
            getCheck("ComponentsNo"), getCheck("ComponentsYes"), getValue("ComponentsText"), getValue("ComponentsRemarks")
        ],
        ["", "Wiring Diagrams", "Is Accurate Layout of Wiring Routes and Connection Points mentioned properly?",
            getCheck("RoutesNo"), getCheck("RoutesYes"), getValue("RoutesText"), getValue("RoutesRemarks")
        ],
        ["", "", "Is Proper Tagging and Labelling of Cables and Wires considered?",
            getCheck("TaggingNo"), getCheck("TaggingYes"), getValue("TaggingText"), getValue("TaggingRemarks")
        ],
        ["", "", "Is Terminal Blocks Properly Numbered and Cross-Referenced?",
            getCheck("TerminalBlkYes"), getCheck("TerminalBlkNo"), getValue("TerminalBlkText"), getValue("TerminalBlkRemarks")
        ],
        ["", "", "Is Separation of Low-Voltage and High-Voltage Circuits considered?",
            getCheck("LowHighYes"), getCheck("LowHighNo"), getValue("LowHighText"), getValue("LowHighRemarks")
        ],
        ["", "", "Is Cable Tray or Conduit Routing Clearly Shown?",
            getCheck("ConduitYes"), getCheck("ConduitNo"), getValue("ConduitText"), getValue("ConduitRemarks")
        ],
        ["", "Panel Layout Drawings", "Is Accurate Layout of Components Inside Panels considered",
            getCheck("InsidePanelNo"), getCheck("InsidePanelYes"), getValue("InsidePanelText"), getValue("InsidePanelRemarks")
        ],
        ["", "", "Is Dimensions and Clearances Shown correctly?",
            getCheck("DimensionsNo"), getCheck("DimensionsYes"), getValue("DimensionsText"), getValue("DimensionsRemarks")
        ],
        ["", "", "Is Labels for Components Matching Schematic Diagram?",
            getCheck("SchematicDiagNo"), getCheck("SchematicDiagYes"), getValue("SchematicDiagText"), getValue("SchematicDiagRemarks")
        ],
        ["", "", "Is Accessible for all the equipments inside the panel?",
            getCheck("AccessibleNo"), getCheck("AccessibleYes"), getValue("AccessibleText"), getValue("AccessibleRemarks")
        ],
        ["", "", "Is Provision for Future Expansion Indicated?",
            getCheck("ExpansionNo"), getCheck("ExpansionYes"), getValue("ExpansionText"), getValue("ExpansionRemarks")
        ],
        ["", "", "Is Heat Dissipation or Ventilation Considered?",
            getCheck("HeatNo"), getCheck("HeatYes"), getValue("HeatText"), getValue("HeatRemarks")
        ],
        ["", "Grounding and Earthing", "Is Earthing Points and Ground Busbars Indicated? And required earthing value mentioned?",
            getCheck("BusbarsNo"), getCheck("BusbarsYes"), getValue("BusbarsText"), getValue("BusbarsRemarks")
        ],
        ["", "", "Is Grounding Symbols Clearly Shown. Panel and equipment earth is separated?",
            getCheck("SeparatedNo"), getCheck("SeparatedYes"), getValue("SeparatedText"), getValue("SeparatedRemarks")
        ],
        ["", "Cable and Conduit Details", "Is Cable Types, Sizes, and Ratings Specified ?",
            getCheck("RatingsSpecifyNo"), getCheck("RatingsSpecifyYes"), getValue("RatingsSpecifyText"), getValue("RatingsSpecifyRemarks")
        ],
        ["", "", "Is Cable Routing and Lengths Indicated?",
            getCheck("LengthsIndicateYes"), getCheck("LengthsIndicateNo"), getValue("LengthsIndicateText"), getValue("LengthsIndicateRemarks")
        ],
        ["", "", "Is Conduit and Gland Types and Sizes Specified?",
            getCheck("GlandYes"), getCheck("GlandNo"), getValue("GlandText"), getValue("GlandRemarks")
        ],
        ["", "", "Is Cable Schedule Included?",
            getCheck("CableScheduleYes"), getCheck("CableScheduleNo"), getValue("CableScheduleText"), getValue("CableScheduleRemarks")
        ],
        ["", "Protection Devices", "Is Circuit Breaker and Fuse Ratings Indicated?",
            getCheck("CircuitBreakNo"), getCheck("CircuitBreakYes"), getValue("CircuitBreakText"), getValue("CircuitBreakRemarks")
        ],
        ["", "", "Is Overload and Short-Circuit Protection Shown?",
            getCheck("ProtectionNo"), getCheck("ProtectionYes"), getValue("ProtectionText"), getValue("ProtectionRemarks")
        ],
        ["", "", "Is Proper Placement of E-Stops or Emergency Cut-Offs? Like Gate switch, Light curtain, etc",
            getCheck("EStopsNo"), getCheck("EStopsYes"), getValue("EStopsText"), getValue("EStopsRemarks")
        ],
        ["", "", "Is safety wiring followed sil4 & Ple or Sil3 &Pld considered based on the application?",
            getCheck("SafetyWiringNo"), getCheck("SafetyWiringYes"), getValue("SafetyWiringText"), getValue("SafetyWiringRemarks")
        ],
        ["", "", "Is Surge Protection Devices Indicated?",
            getCheck("SurgeNo"), getCheck("SurgeYes"), getValue("SurgeText"), getValue("SurgeRemarks")
        ],
        ["", "Communication Systems", "Is Network Cable Routes (Ethernet, Fiber Optic, etc.) Shown?",
            getCheck("NetCableNo"), getCheck("NetCableYes"), getValue("NetCableText"), getValue("NetCableRemarks")
        ],
        ["", "", "Is Connection Points for PLCs, HMIs, and SCADA Systems Indicated?",
            getCheck("SCADANo"), getCheck("SCADAYes"), getValue("SCADAText"), getValue("SCADARemarks")
        ],
        ["", "", "Is Communication Protocols (e.g., Modbus, Profinet) Noted?",
            getCheck("ModbusNo"), getCheck("ModbusYes"), getValue("ModbusText"), getValue("ModbusRemarks")
        ],
        ["", "As Build Drawing", "Is drawing updated as per field?",
            getCheck("UpdatedNo"), getCheck("UpdatedYes"), getValue("UpdatedText"), getValue("UpdatedRemarks")
        ],
        ["", "", "Is latest backup stored in server?",
            getCheck("BackupNo"), getCheck("BackupYes"), getValue("BackupText"), getValue("BackupRemarks")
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
    let fileName = `ELECTRICAL_DRAWING_${currentDate}.xlsx`;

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
    setupCheckboxToggle("ConformanceNo", "ConformanceYes");
    setupCheckboxToggle("UnitsNo", "UnitsYes");
    setupCheckboxToggle("ScaleYes", "ScaleNo");
    setupCheckboxToggle("InformationNo", "InformationYes");
    setupCheckboxToggle("AmiableNo", "AmiableYes");
    setupCheckboxToggle("RevHistoryNo", "RevHistoryYes");
    setupCheckboxToggle("SplInstructionNo", "SplInstructionYes");
    setupCheckboxToggle("AccurateRepNo", "AccurateRepYes");
    setupCheckboxToggle("TransformerNo", "TransformerYes");
    setupCheckboxToggle("CableSizeNo", "CableSizeYes");
    setupCheckboxToggle("LoadListNo", "LoadListYes");
    setupCheckboxToggle("PowerSrcNo", "PowerSrcYes");
    setupCheckboxToggle("BreakerNo", "BreakerYes");
    setupCheckboxToggle("LogicalFlowNo", "LogicalFlowYes");
    setupCheckboxToggle("SymbolNo", "SymbolYes");
    setupCheckboxToggle("DifferentiatedNo", "DifferentiatedYes");
    setupCheckboxToggle("VoltageNo", "VoltageYes");
    setupCheckboxToggle("ComponentsNo", "ComponentsYes");
    setupCheckboxToggle("RoutesNo", "RoutesYes");
    setupCheckboxToggle("TaggingNo", "TaggingYes");
    setupCheckboxToggle("TerminalBlkYes", "TerminalBlkNo");
    setupCheckboxToggle("LowHighYes", "LowHighNo");
    setupCheckboxToggle("ConduitYes", "ConduitNo");
    setupCheckboxToggle("InsidePanelNo", "InsidePanelYes");
    setupCheckboxToggle("DimensionsNo", "DimensionsYes");
    setupCheckboxToggle("SchematicDiagNo", "SchematicDiagYes");
    setupCheckboxToggle("AccessibleNo", "AccessibleYes");
    setupCheckboxToggle("ExpansionNo", "ExpansionYes");
    setupCheckboxToggle("HeatNo", "HeatYes");
    setupCheckboxToggle("BusbarsNo", "BusbarsYes");
    setupCheckboxToggle("SeparatedNo", "SeparatedYes");
    setupCheckboxToggle("RatingsSpecifyNo", "RatingsSpecifyYes");
    setupCheckboxToggle("LengthsIndicateNo", "LengthsIndicateYes");
    setupCheckboxToggle("GlandNo", "GlandYes");
    setupCheckboxToggle("CableScheduleNo", "CableScheduleYes");
    setupCheckboxToggle("CircuitBreakNo", "CircuitBreakYes");
    setupCheckboxToggle("ProtectionNo", "ProtectionYes");
    setupCheckboxToggle("EStopsNo", "EStopsYes");
    setupCheckboxToggle("SafetyWiringNo", "SafetyWiringYes");
    setupCheckboxToggle("SurgeNo", "SurgeYes");
    setupCheckboxToggle("NetCableNo", "NetCableYes");
    setupCheckboxToggle("SCADANo", "SCADAYes");
    setupCheckboxToggle("ModbusNo", "ModbusYes");
    setupCheckboxToggle("UpdatedNo", "UpdatedYes");
    setupCheckboxToggle("BackupNo", "BackupYes");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validateEleDrawingForm()) {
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
            { content: "ELECTRICAL DRAWINGS- CHECKLIST", styles: { halign: 'center', fontStyle: 'bold', fontSize: 14, valign: 'middle' } },
            { content: "Document No: DC / R / 127\nOrigin Date: 03.04.2025\nRevision No: 02\nRevision Date: 03.04.2025", styles: { halign: 'left', fontSize: 10 } }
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
            { content: "Electrical Drawing", rowSpan: 13 },
            { content: "Drawing Standards and Compliance", rowSpan: 3 },
            "Is Conformance with Applicable Standards (e.g., IEC, IEEE, NEC, ISO, BS, DIN, etc.)?",
            getCheck("ConformanceNo"),
            getCheck("ConformanceYes"),
            getValue("ConformanceText"),
            getValue("ConformanceRemarks")
        ],
        [
            "Is units clearly specified?",
            getCheck("UnitsNo"),
            getCheck("UnitsYes"),
            getValue("UnitsText"),
            getValue("UnitsRemarks")
        ],
        [
            "Is Scale Indicated and Accurate?",
            getCheck("ScaleYes"),
            getCheck("ScaleNo"),
            getValue("ScaleText"),
            getValue("ScaleRemarks")
        ],
        [
            { content: "Title Block and Documentation", rowSpan: 4 },
            "Is Title Block Complete with Relevant Information (Project Name, Client, Revision, etc.)?",
            getCheck("InformationNo"),
            getCheck("InformationYes"),
            getValue("InformationText"),
            getValue("InformationRemarks")
        ],
        [
            "Is Drawing Index or Table of Contents amiable (for multi-page drawings)?",
            getCheck("AmiableNo"),
            getCheck("AmiableYes"),
            getValue("AmiableText"),
            getValue("AmiableRemarks")
        ],
        [
            "Is Revision History Clearly Documented ?",
            getCheck("RevHistoryNo"),
            getCheck("RevHistoryYes"),
            getValue("RevHistoryText"),
            getValue("RevHistoryRemarks")
        ],
        [
            "Is Notes and special instruction clearly mentioned?",
            getCheck("SplInstructionNo"),
            getCheck("SplInstructionYes"),
            getValue("SplInstructionText"),
            getValue("SplInstructionRemarks")
        ],
        [
            { content: "Single Line diagram", rowSpan: 6 },
            "Is Accurate Representation of Power Distribution System considered?",
            getCheck("AccurateRepNo"),
            getCheck("AccurateRepYes"),
            getValue("AccurateRepText"),
            getValue("AccurateRepRemarks")
        ],
        [
            "Is Transformer Details considered properly (Rating, Voltage, Phases, etc.)?",
            getCheck("TransformerNo"),
            getCheck("TransformerYes"),
            getValue("TransformerText"),
            getValue("TransformerRemarks")
        ],
        [
            "Is cable sizing and types indicated properly?",
            getCheck("CableSizeNo"),
            getCheck("CableSizeYes"),
            getValue("CableSizeText"),
            getValue("CableSizeRemarks")
        ],
        [
            "Is Load List Included (Motors, Lights, Outlets, etc.)?",
            getCheck("LoadListNo"),
            getCheck("LoadListYes"),
            getValue("LoadListText"),
            getValue("LoadListRemarks")
        ],
        [
            "Is Power Source (Main Supply, Generators, UPS, etc.) Clearly Marked?",
            getCheck("PowerSrcNo"),
            getCheck("PowerSrcYes"),
            getValue("PowerSrcText"),
            getValue("PowerSrcRemarks")
        ],
        [
            "Is Circuit Breaker and Fuse selected and mentioned properly?",
            getCheck("BreakerNo"),
            getCheck("BreakerYes"),
            getValue("BreakerText"),
            getValue("BreakerRemarks")
        ],
        [
            { content: " Electrical Drawing", rowSpan: 16 },
            { content: "Schematic Diagrams", rowSpan: 5 },
            "Is Logical Flow of Circuits and Connections available?",
            getCheck("LogicalFlowNo"),
            getCheck("LogicalFlowYes"),
            getValue("LogicalFlowText"),
            getValue("LogicalFlowRemarks")
        ],
        [
            "Is Correct Symbol Used for Components (Switches, Relays, Contactors, etc.)?",
            getCheck("SymbolNo"),
            getCheck("SymbolYes"),
            getValue("SymbolText"),
            getValue("SymbolRemarks")
        ],
        [
            "Is Control Circuit and Power Circuit Clearly Differentiated?",
            getCheck("DifferentiatedNo"),
            getCheck("DifferentiatedYes"),
            getValue("DifferentiatedText"),
            getValue("DifferentiatedRemarks")
        ],
        [
            "Is Voltage and Current Ratings of Devices Indicated?",
            getCheck("VoltageNo"),
            getCheck("VoltageYes"),
            getValue("VoltageText"),
            getValue("VoltageRemarks")
        ],
        [
            "Is Numbering of Wires, Components, and Terminals Clearly Shown?",
            getCheck("ComponentsNo"),
            getCheck("ComponentsYes"),
            getValue("ComponentsText"),
            getValue("ComponentsRemarks")
        ],
        [
            { content: "Wiring Diagrams", rowSpan: 5 },
            "Is Accurate Layout of Wiring Routes and Connection Points mentioned properly?",
            getCheck("RoutesNo"),
            getCheck("RoutesYes"),
            getValue("RoutesText"),
            getValue("RoutesRemarks")
        ],
        [
            "Is Proper Tagging and Labelling of Cables and Wires considered?",
            getCheck("TaggingNo"),
            getCheck("TaggingYes"),
            getValue("TaggingText"),
            getValue("TaggingRemarks")
        ],
        [
            "Is Terminal Blocks Properly Numbered and Cross-Referenced?",
            getCheck("TerminalBlkYes"),
            getCheck("TerminalBlkNo"),
            getValue("TerminalBlkText"),
            getValue("TerminalBlkRemarks")
        ],
        [
            "Is Separation of Low-Voltage and High-Voltage Circuits considered?",
            getCheck("LowHighYes"),
            getCheck("LowHighNo"),
            getValue("LowHighText"),
            getValue("LowHighRemarks")
        ],
        [
            "Is Cable Tray or Conduit Routing Clearly Shown?",
            getCheck("ConduitYes"),
            getCheck("ConduitNo"),
            getValue("ConduitText"),
            getValue("ConduitRemarks")
        ],
        [
            { content: "Panel Layout Drawings", rowSpan: 6 },
            "Is Accurate Layout of Components Inside Panels considered (Breakers, Relays, PLCs, etc.)?",
            getCheck("InsidePanelNo"),
            getCheck("InsidePanelYes"),
            getValue("InsidePanelText"),
            getValue("InsidePanelRemarks")
        ],
        [
            "Is Dimensions and Clearances Shown correctly?",
            getCheck("DimensionsNo"),
            getCheck("DimensionsYes"),
            getValue("DimensionsText"),
            getValue("DimensionsRemarks")
        ],
        [
            "Is Labels for Components Matching Schematic Diagram?",
            getCheck("SchematicDiagNo"),
            getCheck("SchematicDiagYes"),
            getValue("SchematicDiagText"),
            getValue("SchematicDiagRemarks")
        ],
        [
            "Is Accessible for all the equipments inside the panel?",
            getCheck("AccessibleNo"),
            getCheck("AccessibleYes"),
            getValue("AccessibleText"),
            getValue("AccessibleRemarks")
        ],
        [
            "Is Provision for Future Expansion Indicated?",
            getCheck("ExpansionNo"),
            getCheck("ExpansionYes"),
            getValue("ExpansionText"),
            getValue("ExpansionRemarks")
        ],
        [
            "Is Heat Dissipation or Ventilation Considered?",
            getCheck("HeatNo"),
            getCheck("HeatYes"),
            getValue("HeatText"),
            getValue("HeatRemarks")
        ],
        [
            { content: " Electrical Drawing", rowSpan: 16 },
            { content: "Grounding and Earthing", rowSpan: 2 },
            "Is Earthing Points and Ground Busbars Indicated? And required earthing value mentioned?",
            getCheck("BusbarsNo"),
            getCheck("BusbarsYes"),
            getValue("BusbarsText"),
            getValue("BusbarsRemarks")
        ],
        [
            "Is Grounding Symbols Clearly Shown. Panel and equipment earth is separated?",
            getCheck("SeparatedNo"),
            getCheck("SeparatedYes"),
            getValue("SeparatedText"),
            getValue("SeparatedRemarks")
        ],
        [
            { content: "Cable and Conduit Details", rowSpan: 4 },
            "Is Cable Types, Sizes, and Ratings Specified ?",
            getCheck("RatingsSpecifyNo"),
            getCheck("RatingsSpecifyYes"),
            getValue("RatingsSpecifyText"),
            getValue("RatingsSpecifyRemarks")
        ],
        [
            "Is Cable Routing and Lengths Indicated?",
            getCheck("LengthsIndicateNo"),
            getCheck("LengthsIndicateYes"),
            getValue("LengthsIndicateText"),
            getValue("LengthsIndicateRemarks")
        ],
        [
            "Is Conduit and Gland Types and Sizes Specified?",
            getCheck("GlandNo"),
            getCheck("GlandYes"),
            getValue("GlandText"),
            getValue("GlandRemarks")
        ],
        [
            "Is Cable Schedule Included?",
            getCheck("CableScheduleNo"),
            getCheck("CableScheduleYes"),
            getValue("CableScheduleText"),
            getValue("CableScheduleRemarks")
        ],
        [
            { content: "Protection Devices", rowSpan: 5 },
            "Is Circuit Breaker and Fuse Ratings Indicated?",
            getCheck("CircuitBreakNo"),
            getCheck("CircuitBreakYes"),
            getValue("CircuitBreakText"),
            getValue("CircuitBreakRemarks")
        ],
        [
            "Is Overload and Short-Circuit Protection Shown?",
            getCheck("ProtectionNo"),
            getCheck("ProtectionYes"),
            getValue("ProtectionText"),
            getValue("ProtectionRemarks")
        ],
        [
            "Is Proper Placement of E-Stops or Emergency Cut-Offs? Like Gate switch, Light curtain, etc",
            getCheck("EStopsNo"),
            getCheck("EStopsYes"),
            getValue("EStopsText"),
            getValue("EStopsRemarks")
        ],
        [
            "Is safety wiring followed sil4 & Ple or Sil3 &Pld considered based on the application?",
            getCheck("SafetyWiringNo"),
            getCheck("SafetyWiringYes"),
            getValue("SafetyWiringText"),
            getValue("SafetyWiringRemarks")
        ],
        [
            "Is Surge Protection Devices Indicated?",
            getCheck("SurgeNo"),
            getCheck("SurgeYes"),
            getValue("SurgeText"),
            getValue("SurgeRemarks")
        ],
        [
            { content: "Communication Systems", rowSpan: 3 },
            "Is Network Cable Routes (Ethernet, Fiber Optic, etc.) Shown?",
            getCheck("NetCableNo"),
            getCheck("NetCableYes"),
            getValue("NetCableText"),
            getValue("NetCableRemarks")
        ],
        [
            "Is Connection Points for PLCs, HMIs, and SCADA Systems Indicated?",
            getCheck("SCADANo"),
            getCheck("SCADAYes"),
            getValue("SCADAText"),
            getValue("SCADARemarks")
        ],
        [
            "Is Communication Protocols (e.g., Modbus, Profinet) Noted?		",
            getCheck("ModbusNo"),
            getCheck("ModbusYes"),
            getValue("ModbusText"),
            getValue("ModbusRemarks")
        ],
        [
            { content: "As Build Drawing", rowSpan: 2 },
            "Is drawing updated as per field?",
            getCheck("UpdatedNo"),
            getCheck("UpdatedYes"),
            getValue("UpdatedText"),
            getValue("UpdatedRemarks")
        ],
        [
            "Is latest backup stored in server?",
            getCheck("BackupNo"),
            getCheck("BackupYes"),
            getValue("BackupText"),
            getValue("BackupRemarks")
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

    finalY = doc.lastAutoTable.finalY + 50;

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
    let fileName = `ELECTRICAL_DRAWING_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}