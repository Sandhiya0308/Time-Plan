function validatePLHMIForm() {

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

    //"Is Specifications/Sequence of Operations (SOO) studied?"
    if (!document.getElementById("SpecificationsNo").checked && !document.getElementById("SpecificationsYes").checked) {
        alert("Please select the CHECK BOX for 'Is Specifications/Sequence of Operations (SOO) studied?'");
        document.getElementById("SpecificationsNo").focus();
        return false;
    }

    let SpecificationsText = document.getElementById("SpecificationsText");
    if (SpecificationsText.value.trim() === "") {
        SpecificationsText.classList.add("is-invalid");
        alert("Is Specifications/Sequence of Operations (SOO) studied? TEXT FIELD is required");
        SpecificationsText.focus();
        return false;
    } else {
        SpecificationsText.classList.remove("is-invalid");
    }

    //"Is I/O List and Mapping (Digital, Analog, Specialty I/Os) verified?"
    if (!document.getElementById("MappingNo").checked && !document.getElementById("MappingYes").checked) {
        alert("Please select the CHECK BOX for 'Is I/O List and Mapping (Digital, Analog, Specialty I/Os) verified?'.");
        document.getElementById("MappingNo").focus();
        return false;
    }

    let MappingText = document.getElementById("MappingText");
    if (MappingText.value.trim() === "") {
        MappingText.classList.add("is-invalid");
        alert("Is I/O List and Mapping (Digital, Analog, Specialty I/Os) verified? TEXT FIELD is required");
        MappingText.focus();
        return false;
    } else {
        MappingText.classList.remove("is-invalid");
    }

    //"Is Communication Protocols (e.g., Modbus, Profinet, Ethernet/IP) Defined?"
    if (!document.getElementById("ProtocolsYes").checked && !document.getElementById("ProtocolsNo").checked) {
        alert("Please select the CHECK BOX for 'Is Communication Protocols (e.g., Modbus, Profinet, Ethernet/IP) Defined?'");
        document.getElementById("ProtocolsYes").focus();
        return false;
    }

    let Protocols = document.getElementById("Protocols");
    if (Protocols.value.trim() === "") {
        Protocols.classList.add("is-invalid");
        alert("Is Communication Protocols (e.g., Modbus, Profinet, Ethernet/IP) Defined? TEXT FIELD is required");
        Protocols.focus();
        return false;
    } else {
        Protocols.classList.remove("is-invalid");
    }

    //"Is customer requested Programming Software Installed and Updated?"
    if (!document.getElementById("SoftwareNo").checked && !document.getElementById("SoftwareYes").checked) {
        alert("Please select the CHECK BOX for 'Is customer requested Programming Software Installed and Updated?'.");
        document.getElementById("SoftwareNo").focus();
        return false;
    }

    let SoftwareText = document.getElementById("SoftwareText");
    if (SoftwareText.value.trim() === "") {
        SoftwareText.classList.add("is-invalid");
        alert("Is customer requested Programming Software Installed and Updated? TEXT FIELD is required");
        SoftwareText.focus();
        return false;
    } else {
        SoftwareText.classList.remove("is-invalid");
    }

    //"Is Appropriate IP Address or Node ID Assigned?"
    if (!document.getElementById("IPAddressNo").checked && !document.getElementById("IPAddressYes").checked) {
        alert("Please select the CHECK BOX for 'Is Appropriate IP Address or Node ID Assigned?'");
        document.getElementById("IPAddressNo").focus();
        return false;
    }

    let IPAddressText = document.getElementById("IPAddressText");
    if (IPAddressText.value.trim() === "") {
        IPAddressText.classList.add("is-invalid");
        alert("Is Appropriate IP Address or Node ID Assigned? TEXT FIELD is required");
        IPAddressText.focus();
        return false;
    } else {
        IPAddressText.classList.remove("is-invalid");
    }

    //"Is Project Backup and Revision Tracking System Created?"
    if (!document.getElementById("TrackingSysNo").checked && !document.getElementById("TrackingSysYes").checked) {
        alert("Please select the CHECK BOX for 'Is Project Backup and Revision Tracking System Created?'");
        document.getElementById("TrackingSysNo").focus();
        return false;
    }

    let TrackingSysText = document.getElementById("TrackingSysText");
    if (TrackingSysText.value.trim() === "") {
        TrackingSysText.classList.add("is-invalid");
        alert("Is Project Backup and Revision Tracking System Created? TEXT FIELD is required");
        TrackingSysText.focus();
        return false;
    } else {
        TrackingSysText.classList.remove("is-invalid");
    }

    //"Is Correct PLC Model and Configuration in the Software Seted?"
    if (!document.getElementById("PLCNo").checked && !document.getElementById("PLCYes").checked) {
        alert("Please select the CHECK BOX for 'Is Correct PLC Model and Configuration in the Software Seted?'.");
        document.getElementById("PLCNo").focus();
        return false;
    }

    let PLC = document.getElementById("PLC");
    if (PLC.value.trim() === "") {
        PLC.classList.add("is-invalid");
        alert("Is Correct PLC Model and Configuration in the Software Seted? TEXT FIELD is required");
        PLC.focus();
        return false;
    } else {
        PLC.classList.remove("is-invalid");
    }

    //"Is CPU, I/O Module, and Expansion Configured correctly?"
    if (!document.getElementById("CPUNo").checked && !document.getElementById("CPUYes").checked) {
        alert("Please select the CHECK BOX for 'Is CPU, I/O Module, and Expansion Configured correctly?'.");
        document.getElementById("CPUNo").focus();
        return false;
    }

    let CPUText = document.getElementById("CPUText");
    if (CPUText.value.trim() === "") {
        CPUText.classList.add("is-invalid");
        alert("Is CPU, I/O Module, and Expansion Configured correctly? TEXT FIELD is required");
        CPUText.focus();
        return false;
    } else {
        CPUText.classList.remove("is-invalid");
    }

    //"Is I/O Addresses and Tags Defined?"
    if (!document.getElementById("TagsNo").checked && !document.getElementById("TagsYes").checked) {
        alert("Please select the CHECK BOX for 'Is I/O Addresses and Tags Defined?'.");
        document.getElementById("TagsNo").focus();
        return false;
    }

    let TagsText = document.getElementById("TagsText");
    if (TagsText.value.trim() === "") {
        TagsText.classList.add("is-invalid");
        alert("Is I/O Addresses and Tags Defined? TEXT FIELD is required");
        TagsText.focus();
        return false;
    } else {
        TagsText.classList.remove("is-invalid");
    }

    //"Is Ladder Logic/Function Blocks/Structured Text Based selected as per the customer requirement?"
    if (!document.getElementById("LadderNo").checked && !document.getElementById("LadderYes").checked) {
        alert("Please select the CHECK BOX for 'Is Ladder Logic/Function Blocks/Structured Text Based selected as per the customer requirement?'.");
        document.getElementById("LadderNo").focus();
        return false;
    }

    let LadderText = document.getElementById("LadderText");
    if (LadderText.value.trim() === "") {
        LadderText.classList.add("is-invalid");
        alert("Is Ladder Logic/Function Blocks/Structured Text Based selected as per the customer requirement? TEXT FIELD is required");
        LadderText.focus();
        return false;
    } else {
        LadderText.classList.remove("is-invalid");
    }

    //"Is separate routine considered and logic developed for Interlocks and safety interlock?	"
    if (!document.getElementById("InterlocksNo").checked && !document.getElementById("InterlocksYes").checked) {
        alert("Please select the CHECK BOX for 'Is separate routine considered and logic developed for Interlocks and safety interlock?	'.");
        document.getElementById("InterlocksNo").focus();
        return false;
    }

    let InterlocksText = document.getElementById("InterlocksText");
    if (InterlocksText.value.trim() === "") {
        InterlocksText.classList.add("is-invalid");
        alert("Is separate routine considered and logic developed for Interlocks and safety interlock?	 TEXT FIELD is required");
        InterlocksText.focus();
        return false;
    } else {
        InterlocksText.classList.remove("is-invalid");
    }

    //"Is scaling done properly for Analog Inputs and Outputs (e.g., 0-10V, 4-20mA)?"
    if (!document.getElementById("AnalogInputsNo").checked && !document.getElementById("AnalogInputsYes").checked) {
        alert("Please select the CHECK BOX for 'Is scaling done properly for Analog Inputs and Outputs (e.g., 0-10V, 4-20mA)?'.");
        document.getElementById("AnalogInputsNo").focus();
        return false;
    }

    let AnalogInputsText = document.getElementById("AnalogInputsText");
    if (AnalogInputsText.value.trim() === "") {
        AnalogInputsText.classList.add("is-invalid");
        alert("Is scaling done properly for Analog Inputs and Outputs (e.g., 0-10V, 4-20mA)? TEXT FIELD is required");
        AnalogInputsText.focus();
        return false;
    } else {
        AnalogInputsText.classList.remove("is-invalid");
    }

    //"Is PID Control Loops Implement properly(if required)?"
    if (!document.getElementById("PIDNo").checked && !document.getElementById("PIDYes").checked) {
        alert("Please select the CHECK BOX for 'Is PID Control Loops Implement properly(if required)?'.");
        document.getElementById("PIDNo").focus();
        return false;
    }

    let PIDText = document.getElementById("PIDText");
    if (PIDText.value.trim() === "") {
        PIDText.classList.add("is-invalid");
        alert("Is PID Control Loops Implement properly(if required)? TEXT FIELD is required");
        PIDText.focus();
        return false;
    } else {
        PIDText.classList.remove("is-invalid");
    }

    //"Is Data Tags for HMI/SCADA Configured?"
    if (!document.getElementById("HMINo").checked && !document.getElementById("HMIYes").checked) {
        alert("Please select the CHECK BOX for 'Is Data Tags for HMI/SCADA Configured?'.");
        document.getElementById("HMINo").focus();
        return false;
    }

    let HMI = document.getElementById("HMI");
    if (HMI.value.trim() === "") {
        HMI.classList.add("is-invalid");
        alert("Is Data Tags for HMI/SCADA Configured? TEXT FIELD is required");
        HMI.focus();
        return false;
    } else {
        HMI.classList.remove("is-invalid");
    }

    //"Is Alarm and Event Data Mapped?"
    if (!document.getElementById("AlarmNo").checked && !document.getElementById("AlarmYes").checked) {
        alert("Please select the CHECK BOX for 'Is Alarm and Event Data Mapped?'.");
        document.getElementById("AlarmNo").focus();
        return false;
    }

    let AlarmText = document.getElementById("AlarmText");
    if (AlarmText.value.trim() === "") {
        AlarmText.classList.add("is-invalid");
        alert("Is Alarm and Event Data Mapped? TEXT FIELD is required");
        AlarmText.focus();
        return false;
    } else {
        AlarmText.classList.remove("is-invalid");
    }

    //"Is Test HMI/SCADA Connectivity with PLC?"
    if (!document.getElementById("TestHMIYes").checked && !document.getElementById("TestHMINo").checked) {
        alert("Please select the CHECK BOX for 'Is Test HMI/SCADA Connectivity with PLC?'.");
        document.getElementById("TestHMIYes").focus();
        return false;
    }

    let TestHMIText = document.getElementById("TestHMIText");
    if (TestHMIText.value.trim() === "") {
        TestHMIText.classList.add("is-invalid");
        alert("Is Test HMI/SCADA Connectivity with PLC? TEXT FIELD is required");
        TestHMIText.focus();
        return false;
    } else {
        TestHMIText.classList.remove("is-invalid");
    }

    //"Is User-Friendly HMI Screens (Start/Stop, Alarms, Trends) programmed?"
    if (!document.getElementById("UserFriendlyYes").checked && !document.getElementById("UserFriendlyNo").checked) {
        alert("Please select the CHECK BOX for 'Is User-Friendly HMI Screens (Start/Stop, Alarms, Trends) programmed?'.");
        document.getElementById("UserFriendlyYes").focus();
        return false;
    }

    let UserFriendlyText = document.getElementById("UserFriendlyText");
    if (UserFriendlyText.value.trim() === "") {
        UserFriendlyText.classList.add("is-invalid");
        alert("Is User-Friendly HMI Screens (Start/Stop, Alarms, Trends) programmed? TEXT FIELD is required");
        UserFriendlyText.focus();
        return false;
    } else {
        UserFriendlyText.classList.remove("is-invalid");
    }

    //"Is Real-Time Clock (RTC)-Based Operations Tested?"
    if (!document.getElementById("RealTymNo").checked && !document.getElementById("RealTymYes").checked) {
        alert("Please select the CHECK BOX for 'Is Real-Time Clock (RTC)-Based Operations Tested?'.");
        document.getElementById("RealTymNo").focus();
        return false;
    }

    let RealTymText = document.getElementById("RealTymText");
    if (RealTymText.value.trim() === "") {
        RealTymText.classList.add("is-invalid");
        alert("Is Real-Time Clock (RTC)-Based Operations Tested? TEXT FIELD is required");
        RealTymText.focus();
        return false;
    } else {
        RealTymText.classList.remove("is-invalid");
    }

    //"Is Offline Simulation of PLC Code Tested?"
    if (!document.getElementById("OfflineNo").checked && !document.getElementById("OfflineYes").checked) {
        alert("Please select the CHECK BOX for 'Is Offline Simulation of PLC Code Tested?'.");
        document.getElementById("OfflineNo").focus();
        return false;
    }

    let OfflineText = document.getElementById("OfflineText");
    if (OfflineText.value.trim() === "") {
        OfflineText.classList.add("is-invalid");
        alert("Is Offline Simulation of PLC Code Tested? TEXT FIELD is required");
        OfflineText.focus();
        return false;
    } else {
        OfflineText.classList.remove("is-invalid");
    }

    //"Is Logical Flow for Control Sequences verified?"
    if (!document.getElementById("LogicalFlowNo").checked && !document.getElementById("LogicalFlowYes").checked) {
        alert("Please select the CHECK BOX for 'Is Logical Flow for Control Sequences verified?'.");
        document.getElementById("LogicalFlowNo").focus();
        return false;
    }

    let LogicalFlowText = document.getElementById("LogicalFlowText");
    if (LogicalFlowText.value.trim() === "") {
        LogicalFlowText.classList.add("is-invalid");
        alert("Is Logical Flow for Control Sequences verified? TEXT FIELD is required");
        LogicalFlowText.focus();
        return false;
    } else {
        LogicalFlowText.classList.remove("is-invalid");
    }

    //"Is Debug and Resolve Errors or Warnings in Code verified?"
    if (!document.getElementById("DebugNo").checked && !document.getElementById("DebugYes").checked) {
        alert("Please select the CHECK BOX for 'Is Debug and Resolve Errors or Warnings in Code verified?'.");
        document.getElementById("DebugNo").focus();
        return false;
    }

    let DebugText = document.getElementById("DebugText");
    if (DebugText.value.trim() === "") {
        DebugText.classList.add("is-invalid");
        alert("Is Debug and Resolve Errors or Warnings in Code verified? TEXT FIELD is required");
        DebugText.focus();
        return false;
    } else {
        DebugText.classList.remove("is-invalid");
    }

    //"Is I/O Testing to Confirm Tag Mapping Performed?"
    if (!document.getElementById("IOTestingNo").checked && !document.getElementById("IOTestingYes").checked) {
        alert("Please select the CHECK BOX for 'Is I/O Testing to Confirm Tag Mapping Performed?'.");
        document.getElementById("IOTestingNo").focus();
        return false;
    }

    let IOTestingText = document.getElementById("IOTestingText");
    if (IOTestingText.value.trim() === "") {
        IOTestingText.classList.add("is-invalid");
        alert("Is I/O Testing to Confirm Tag Mapping Performed? TEXT FIELD is required");
        IOTestingText.focus();
        return false;
    } else {
        IOTestingText.classList.remove("is-invalid");
    }

    //"Is Interlocks, Alarms, and Emergency Stops tested?"
    if (!document.getElementById("EmergencyNo").checked && !document.getElementById("EmergencyYes").checked) {
        alert("Please select the CHECK BOX for 'Is Interlocks, Alarms, and Emergency Stops tested?'.");
        document.getElementById("EmergencyNo").focus();
        return false;
    }

    let EmergencyText = document.getElementById("EmergencyText");
    if (EmergencyText.value.trim() === "") {
        EmergencyText.classList.add("is-invalid");
        alert("Is Interlocks, Alarms, and Emergency Stops tested? TEXT FIELD is required");
        EmergencyText.focus();
        return false;
    } else {
        EmergencyText.classList.remove("is-invalid");
    }

    //"Is Proper Tagging and Labelling of Cables and Wires considered?"
    if (!document.getElementById("WiresConsiNo").checked && !document.getElementById("WiresConsiYes").checked) {
        alert("Please select the CHECK BOX for 'Is Proper Tagging and Labelling of Cables and Wires considered?'.");
        document.getElementById("WiresConsiNo").focus();
        return false;
    }

    let WiresConsiText = document.getElementById("WiresConsiText");
    if (WiresConsiText.value.trim() === "") {
        WiresConsiText.classList.add("is-invalid");
        alert("Is Proper Tagging and Labelling of Cables and Wires considered? TEXT FIELD is required");
        WiresConsiText.focus();
        return false;
    } else {
        WiresConsiText.classList.remove("is-invalid");
    }

    //"Is All safety signals and safety stop verified?"
    if (!document.getElementById("SafetySignalsNo").checked && !document.getElementById("SafetySignalsYes").checked) {
        alert("Please select the CHECK BOX for 'Is All safety signals and safety stop verified?'.");
        document.getElementById("SafetySignalsNo").focus();
        return false;
    }

    let SafetySignalsText = document.getElementById("SafetySignalsText");
    if (SafetySignalsText.value.trim() === "") {
        SafetySignalsText.classList.add("is-invalid");
        alert("Is All safety signals and safety stop verified? TEXT FIELD is required");
        SafetySignalsText.focus();
        return false;
    } else {
        SafetySignalsText.classList.remove("is-invalid");
    }

    //"Is Communication with HMI/SCADA Systems verified?"
    if (!document.getElementById("HMISCADAYes").checked && !document.getElementById("HMISCADANo").checked) {
        alert("Please select the CHECK BOX for 'Is Communication with HMI/SCADA Systems verified?'.");
        document.getElementById("HMISCADAYes").focus();
        return false;
    }

    let HMISCADAText = document.getElementById("HMISCADAText");
    if (HMISCADAText.value.trim() === "") {
        HMISCADAText.classList.add("is-invalid");
        alert("Is Communication with HMI/SCADA Systems verified? TEXT FIELD is required");
        HMISCADAText.focus();
        return false;
    } else {
        HMISCADAText.classList.remove("is-invalid");
    }

    //"Is Performed Functional Testing for All Operations?"
    if (!document.getElementById("FuncTestingNo").checked && !document.getElementById("FuncTestingYes").checked) {
        alert("Please select the CHECK BOX for 'Is Performed Functional Testing for All Operations?'.");
        document.getElementById("FuncTestingNo").focus();
        return false;
    }

    let FuncTestingText = document.getElementById("FuncTestingText");
    if (FuncTestingText.value.trim() === "") {
        FuncTestingText.classList.add("is-invalid");
        alert("Is Performed Functional Testing for All Operations? TEXT FIELD is required");
        FuncTestingText.focus();
        return false;
    } else {
        FuncTestingText.classList.remove("is-invalid");
    }

    //"Is PLC program with Comments updated?"
    if (!document.getElementById("CommentsNo").checked && !document.getElementById("CommentsYes").checked) {
        alert("Please select the CHECK BOX for 'Is PLC program with Comments updated?'.");
        document.getElementById("CommentsNo").focus();
        return false;
    }

    let CommentsText = document.getElementById("CommentsText");
    if (CommentsText.value.trim() === "") {
        CommentsText.classList.add("is-invalid");
        alert("Is PLC program with Comments updated? TEXT FIELD is required");
        CommentsText.focus();
        return false;
    } else {
        CommentsText.classList.remove("is-invalid");
    }

    //"Is I/O Mapping Table and Addressing Documented?"
    if (!document.getElementById("AddressingDocNo").checked && !document.getElementById("AddressingDocYes").checked) {
        alert("Please select the CHECK BOX for 'Is I/O Mapping Table and Addressing Documented?'.");
        document.getElementById("AddressingDocNo").focus();
        return false;
    }

    let AddressingDocText = document.getElementById("AddressingDocText");
    if (AddressingDocText.value.trim() === "") {
        AddressingDocText.classList.add("is-invalid");
        alert("Is I/O Mapping Table and Addressing Documented? TEXT FIELD is required");
        AddressingDocText.focus();
        return false;
    } else {
        AddressingDocText.classList.remove("is-invalid");
    }

    //"Is Sequence of Operations (SOO) Documented?"
    if (!document.getElementById("SOONo").checked && !document.getElementById("SOOYes").checked) {
        alert("Please select the CHECK BOX for 'Is Sequence of Operations (SOO) Documented?'.");
        document.getElementById("SOONo").focus();
        return false;
    }

    let SOOText = document.getElementById("SOOText");
    if (SOOText.value.trim() === "") {
        SOOText.classList.add("is-invalid");
        alert("Is Sequence of Operations (SOO) Documented? TEXT FIELD is required");
        SOOText.focus();
        return false;
    } else {
        SOOText.classList.remove("is-invalid");
    }

    //"Is Alarm and Fault Handling Summary Documented?"
    if (!document.getElementById("FaultHandlingNo").checked && !document.getElementById("FaultHandlingYes").checked) {
        alert("Please select the CHECK BOX for 'Is Alarm and Fault Handling Summary Documented?'.");
        document.getElementById("FaultHandlingNo").focus();
        return false;
    }

    let FaultHandlingText = document.getElementById("FaultHandlingText");
    if (FaultHandlingText.value.trim() === "") {
        FaultHandlingText.classList.add("is-invalid");
        alert("Is Alarm and Fault Handling Summary Documented? TEXT FIELD is required");
        FaultHandlingText.focus();
        return false;
    } else {
        FaultHandlingText.classList.remove("is-invalid");
    }

    //"Is Operating manual prepared?"
    if (!document.getElementById("OprManualNo").checked && !document.getElementById("OprManualYes").checked) {
        alert("Please select the CHECK BOX for 'Is Operating manual prepared?'.");
        document.getElementById("OprManualNo").focus();
        return false;
    }

    let OprManualText = document.getElementById("OprManualText");
    if (OprManualText.value.trim() === "") {
        OprManualText.classList.add("is-invalid");
        alert("Is Operating manual prepared? TEXT FIELD is required");
        OprManualText.focus();
        return false;
    } else {
        OprManualText.classList.remove("is-invalid");
    }

    //"Is Backuped of Final Code and HMI Project Files?"
    if (!document.getElementById("FinalCodeNo").checked && !document.getElementById("FinalCodeYes").checked) {
        alert("Please select the CHECK BOX for 'Is Backuped of Final Code and HMI Project Files?'.");
        document.getElementById("FinalCodeNo").focus();
        return false;
    }

    let FinalCodeText = document.getElementById("FinalCodeText");
    if (FinalCodeText.value.trim() === "") {
        FinalCodeText.classList.add("is-invalid");
        alert("Is Backuped of Final Code and HMI Project Files? TEXT FIELD is required");
        FinalCodeText.focus();
        return false;
    } else {
        FinalCodeText.classList.remove("is-invalid");
    }

    //"Is Operator Training on System Functions conducted? Note: training sheet must be signed by customer"
    if (!document.getElementById("TrainingSheetNo").checked && !document.getElementById("TrainingSheetYes").checked) {
        alert("Please select the CHECK BOX for 'Is Operator Training on System Functions conducted? Note: training sheet must be signed by customer'.");
        document.getElementById("TrainingSheetNo").focus();
        return false;
    }

    let TrainingSheetText = document.getElementById("TrainingSheetText");
    if (TrainingSheetText.value.trim() === "") {
        TrainingSheetText.classList.add("is-invalid");
        alert("Is Operator Training on System Functions conducted? Note: training sheet must be signed by customer TEXT FIELD is required");
        TrainingSheetText.focus();
        return false;
    } else {
        TrainingSheetText.classList.remove("is-invalid");
    }

    //"Is Trouble shooting and operating manual handed over?"
    if (!document.getElementById("ShootingNo").checked && !document.getElementById("ShootingYes").checked) {
        alert("Please select the CHECK BOX for 'Is Trouble shooting and operating manual handed over?'.");
        document.getElementById("ShootingNo").focus();
        return false;
    }

    let ShootingText = document.getElementById("ShootingText");
    if (ShootingText.value.trim() === "") {
        ShootingText.classList.add("is-invalid");
        alert("Is Trouble shooting and operating manual handed over? TEXT FIELD is required");
        ShootingText.focus();
        return false;
    } else {
        ShootingText.classList.remove("is-invalid");
    }

    //"Is Preventive maintenance plan handed over?"
    if (!document.getElementById("PreventiveNo").checked && !document.getElementById("PreventiveYes").checked) {
        alert("Please select the CHECK BOX for 'Is Preventive maintenance plan handed over?'.");
        document.getElementById("PreventiveNo").focus();
        return false;
    }

    let PreventiveText = document.getElementById("PreventiveText");
    if (PreventiveText.value.trim() === "") {
        PreventiveText.classList.add("is-invalid");
        alert("Is Preventive maintenance plan handed over? TEXT FIELD is required");
        PreventiveText.focus();
        return false;
    } else {
        PreventiveText.classList.remove("is-invalid");
    }

    //"Is information collected I/O List and Tag Mapping from PLC Program?"
    if (!document.getElementById("InfoCollectedNo").checked && !document.getElementById("InfoCollectedYes").checked) {
        alert("Please select the CHECK BOX for 'Is information collected I/O List and Tag Mapping from PLC Program?'.");
        document.getElementById("InfoCollectedNo").focus();
        return false;
    }

    let InfoCollectedText = document.getElementById("InfoCollectedText");
    if (InfoCollectedText.value.trim() === "") {
        InfoCollectedText.classList.add("is-invalid");
        alert("Is information collected I/O List and Tag Mapping from PLC Program? TEXT FIELD is required");
        InfoCollectedText.focus();
        return false;
    } else {
        InfoCollectedText.classList.remove("is-invalid");
    }

    //"Is planned the number of screens required ?"
    if (!document.getElementById("PlannedNumNo").checked && !document.getElementById("PlannedNumYes").checked) {
        alert("Please select the CHECK BOX for 'Is planned the number of screens required ?'.");
        document.getElementById("PlannedNumNo").focus();
        return false;
    }

    let PlannedNumText = document.getElementById("PlannedNumText");
    if (PlannedNumText.value.trim() === "") {
        PlannedNumText.classList.add("is-invalid");
        alert("Is planned the number of screens required ? TEXT FIELD is required");
        PlannedNumText.focus();
        return false;
    } else {
        PlannedNumText.classList.remove("is-invalid");
    }

    //"Is Validated colour schemes and design standards with the client as well as resolution and aspect ratio for the HMI screen?"
    if (!document.getElementById("ColorSchemeYes").checked && !document.getElementById("ColorSchemeNo").checked) {
        alert("Please select the CHECK BOX for 'Is Validated colour schemes and design standards with the client as well as resolution and aspect ratio for the HMI screen?'.");
        document.getElementById("ColorSchemeYes").focus();
        return false;
    }

    let ColorSchemeText = document.getElementById("ColorSchemeText");
    if (ColorSchemeText.value.trim() === "") {
        ColorSchemeText.classList.add("is-invalid");
        alert("Is Validated colour schemes and design standards with the client as well as resolution and aspect ratio for the HMI screen? TEXT FIELD is required");
        ColorSchemeText.focus();
        return false;
    } else {
        ColorSchemeText.classList.remove("is-invalid");
    }

    //"Is a clear and user-friendly navigation structure created?(e.g., menu buttons)"
    if (!document.getElementById("NavigationYes").checked && !document.getElementById("NavigationNo").checked) {
        alert("Please select the CHECK BOX for 'Is a clear and user-friendly navigation structure created?(e.g., menu buttons)'.");
        document.getElementById("NavigationYes").focus();
        return false;
    }

    let NavigationText = document.getElementById("NavigationText");
    if (NavigationText.value.trim() === "") {
        NavigationText.classList.add("is-invalid");
        alert("Is a clear and user-friendly navigation structure created?(e.g., menu buttons) TEXT FIELD is required");
        NavigationText.focus();
        return false;
    } else {
        NavigationText.classList.remove("is-invalid");
    }

    //"Is consistent layouts and colour schemes across all screens Used?"
    if (!document.getElementById("LayoutsAcrossNo").checked && !document.getElementById("LayoutsAcrossYes").checked) {
        alert("Please select the CHECK BOX for 'Is consistent layouts and colour schemes across all screens Used?'.");
        document.getElementById("LayoutsAcrossNo").focus();
        return false;
    }

    let LayoutsAcrossText = document.getElementById("LayoutsAcrossText");
    if (LayoutsAcrossText.value.trim() === "") {
        LayoutsAcrossText.classList.add("is-invalid");
        alert("Is consistent layouts and colour schemes across all screens Used? TEXT FIELD is required");
        LayoutsAcrossText.focus();
        return false;
    } else {
        LayoutsAcrossText.classList.remove("is-invalid");
    }

    //"Avoid clutter and ensure optimal spacing of elements"
    if (!document.getElementById("ClutterNo").checked && !document.getElementById("ClutterYes").checked) {
        alert("Please select the CHECK BOX for 'Avoid clutter and ensure optimal spacing of elements'.");
        document.getElementById("ClutterNo").focus();
        return false;
    }

    let ClutterText = document.getElementById("ClutterText");
    if (ClutterText.value.trim() === "") {
        ClutterText.classList.add("is-invalid");
        alert("Avoid clutter and ensure optimal spacing of elements TEXT FIELD is required");
        ClutterText.focus();
        return false;
    } else {
        ClutterText.classList.remove("is-invalid");
    }

    //"Ensure important data and controls are prominently displayed"
    if (!document.getElementById("ImportantNo").checked && !document.getElementById("ImportantYes").checked) {
        alert("Please select the CHECK BOX for 'Ensure important data and controls are prominently displayed'.");
        document.getElementById("ImportantNo").focus();
        return false;
    }

    let ImportantText = document.getElementById("ImportantText");
    if (ImportantText.value.trim() === "") {
        ImportantText.classList.add("is-invalid");
        alert("Ensure important data and controls are prominently displayed TEXT FIELD is required");
        ImportantText.focus();
        return false;
    } else {
        ImportantText.classList.remove("is-invalid");
    }

    //"Home Screen: Summary of key system data and navigation links are available?"
    if (!document.getElementById("HomeScreenNo").checked && !document.getElementById("HomeScreenYes").checked) {
        alert("Please select the CHECK BOX for 'Home Screen: Summary of key system data and navigation links are available?'.");
        document.getElementById("HomeScreenNo").focus();
        return false;
    }

    let HomeScreenText = document.getElementById("HomeScreenText");
    if (HomeScreenText.value.trim() === "") {
        HomeScreenText.classList.add("is-invalid");
        alert("Home Screen: Summary of key system data and navigation links are available? TEXT FIELD is required");
        HomeScreenText.focus();
        return false;
    } else {
        HomeScreenText.classList.remove("is-invalid");
    }

    //"Process Overview Screen: Visual representation of the system or process is available?"
    if (!document.getElementById("OverViewNo").checked && !document.getElementById("OverViewYes").checked) {
        alert("Please select the CHECK BOX for 'Process Overview Screen: Visual representation of the system or process is available?'.");
        document.getElementById("OverViewNo").focus();
        return false;
    }

    let OverViewText = document.getElementById("OverViewText");
    if (OverViewText.value.trim() === "") {
        OverViewText.classList.add("is-invalid");
        alert("Process Overview Screen: Visual representation of the system or process is available? TEXT FIELD is required");
        OverViewText.focus();
        return false;
    } else {
        OverViewText.classList.remove("is-invalid");
    }

    //"Control Screens: For starting/stopping equipment and setting parameters are available?"
    if (!document.getElementById("CtrlScreenNo").checked && !document.getElementById("CtrlScreenYes").checked) {
        alert("Please select the CHECK BOX for 'Control Screens: For starting/stopping equipment and setting parameters are available?'.");
        document.getElementById("CtrlScreenNo").focus();
        return false;
    }

    let CtrlScreenText = document.getElementById("CtrlScreenText");
    if (CtrlScreenText.value.trim() === "") {
        CtrlScreenText.classList.add("is-invalid");
        alert("Control Screens: For starting/stopping equipment and setting parameters are available? TEXT FIELD is required");
        CtrlScreenText.focus();
        return false;
    } else {
        CtrlScreenText.classList.remove("is-invalid");
    }

    //"Alarm Screen: Display current and historical alarms with timestamps and statuses are available?"
    if (!document.getElementById("AlarmScreenNo").checked && !document.getElementById("AlarmScreenYes").checked) {
        alert("Please select the CHECK BOX for 'Alarm Screen: Display current and historical alarms with timestamps and statuses are available?'.");
        document.getElementById("AlarmScreenNo").focus();
        return false;
    }

    let AlarmScreenText = document.getElementById("AlarmScreenText");
    if (AlarmScreenText.value.trim() === "") {
        AlarmScreenText.classList.add("is-invalid");
        alert("Alarm Screen: Display current and historical alarms with timestamps and statuses are available? TEXT FIELD is required");
        AlarmScreenText.focus();
        return false;
    } else {
        AlarmScreenText.classList.remove("is-invalid");
    }

    //"Trend/Graph Screens: Show real-time and historical data trends for critical parameters are available?"
    if (!document.getElementById("GraphScreenNo").checked && !document.getElementById("GraphScreenYes").checked) {
        alert("Please select the CHECK BOX for 'Trend/Graph Screens: Show real-time and historical data trends for critical parameters are available?'.");
        document.getElementById("GraphScreenNo").focus();
        return false;
    }

    let GraphScreenText = document.getElementById("GraphScreenText");
    if (GraphScreenText.value.trim() === "") {
        GraphScreenText.classList.add("is-invalid");
        alert("Trend/Graph Screens: Show real-time and historical data trends for critical parameters are available? TEXT FIELD is required");
        GraphScreenText.focus();
        return false;
    } else {
        GraphScreenText.classList.remove("is-invalid");
    }

    //"Settings Screen: Parameter adjustments and system configurations (with password protection) are available?"
    if (!document.getElementById("SetScreenNo").checked && !document.getElementById("SetScreenYes").checked) {
        alert("Please select the CHECK BOX for 'Settings Screen: Parameter adjustments and system configurations (with password protection) are available?'.");
        document.getElementById("SetScreenNo").focus();
        return false;
    }

    let SetScreenText = document.getElementById("SetScreenText");
    if (SetScreenText.value.trim() === "") {
        SetScreenText.classList.add("is-invalid");
        alert("Settings Screen: Parameter adjustments and system configurations (with password protection) are available? TEXT FIELD is required");
        SetScreenText.focus();
        return false;
    } else {
        SetScreenText.classList.remove("is-invalid");
    }

    //"Diagnostics Screen: PLC communication status, hardware errors, and system health are available?"
    if (!document.getElementById("DiagScreenNo").checked && !document.getElementById("DiagScreenYes").checked) {
        alert("Please select the CHECK BOX for 'Diagnostics Screen: PLC communication status, hardware errors, and system health are available?'.");
        document.getElementById("DiagScreenNo").focus();
        return false;
    }

    let DiagScreenText = document.getElementById("DiagScreenText");
    if (DiagScreenText.value.trim() === "") {
        DiagScreenText.classList.add("is-invalid");
        alert("Diagnostics Screen: PLC communication status, hardware errors, and system health are available? TEXT FIELD is required");
        DiagScreenText.focus();
        return false;
    } else {
        DiagScreenText.classList.remove("is-invalid");
    }

    //"Tag Configuration: Verify all tags are correctly mapped between the PLC and HMI"
    if (!document.getElementById("TapConfigNo").checked && !document.getElementById("TapConfigYes").checked) {
        alert("Please select the CHECK BOX for 'Tag Configuration: Verify all tags are correctly mapped between the PLC and HMI'.");
        document.getElementById("TapConfigNo").focus();
        return false;
    }

    let TapConfigText = document.getElementById("TapConfigText");
    if (TapConfigText.value.trim() === "") {
        TapConfigText.classList.add("is-invalid");
        alert("Tag Configuration: Verify all tags are correctly mapped between the PLC and HMI TEXT FIELD is required");
        TapConfigText.focus();
        return false;
    } else {
        TapConfigText.classList.remove("is-invalid");
    }

    //"Buttons and Controls: Test all buttons for proper functionality, Verify multi-state objects for all conditions, Ensure interlocks are in place to prevent unsafe operations"
    if (!document.getElementById("BtnCtrlsnNo").checked && !document.getElementById("BtnCtrlsnYes").checked) {
        alert("Please select the CHECK BOX for 'Buttons and Controls: Test all buttons for proper functionality, Verify multi-state objects for all conditions, Ensure interlocks are in place to prevent unsafe operations'.");
        document.getElementById("BtnCtrlsnNo").focus();
        return false;
    }

    let BtnCtrlsnText = document.getElementById("BtnCtrlsnText");
    if (BtnCtrlsnText.value.trim() === "") {
        BtnCtrlsnText.classList.add("is-invalid");
        alert("Buttons and Controls: Test all buttons for proper functionality, Verify multi-state objects for all conditions, Ensure interlocks are in place to prevent unsafe operations TEXT FIELD is required");
        BtnCtrlsnText.focus();
        return false;
    } else {
        BtnCtrlsnText.classList.remove("is-invalid");
    }

    //"Alarms: Enable acknowledgment and logging for alarms. Display clear and descriptive alarm messages"
    if (!document.getElementById("AlarmMsgNo").checked && !document.getElementById("AlarmMsgYes").checked) {
        alert("Please select the CHECK BOX for 'Alarms: Enable acknowledgment and logging for alarms. Display clear and descriptive alarm messages'.");
        document.getElementById("AlarmMsgNo").focus();
        return false;
    }

    let AlarmMsgText = document.getElementById("AlarmMsgText");
    if (AlarmMsgText.value.trim() === "") {
        AlarmMsgText.classList.add("is-invalid");
        alert("Alarms: Enable acknowledgment and logging for alarms. Display clear and descriptive alarm messages TEXT FIELD is required");
        AlarmMsgText.focus();
        return false;
    } else {
        AlarmMsgText.classList.remove("is-invalid");
    }

    //"Pop-Ups: Create pop-up screens for critical operations (e.g., confirmation dialogs, warnings). Test all pop-ups for proper appearance and functionality"
    if (!document.getElementById("POpUpNo").checked && !document.getElementById("POpUpYes").checked) {
        alert("Please select the CHECK BOX for 'Pop-Ups: Create pop-up screens for critical operations (e.g., confirmation dialogs, warnings). Test all pop-ups for proper appearance and functionality'.");
        document.getElementById("POpUpNo").focus();
        return false;
    }

    let POpUpText = document.getElementById("POpUpText");
    if (POpUpText.value.trim() === "") {
        POpUpText.classList.add("is-invalid");
        alert("Pop-Ups: Create pop-up screens for critical operations (e.g., confirmation dialogs, warnings). Test all pop-ups for proper appearance and functionality TEXT FIELD is required");
        POpUpText.focus();
        return false;
    } else {
        POpUpText.classList.remove("is-invalid");
    }

    //"Implement user login functionality with role-based access levels (e.g., Operator, Admin)"
    if (!document.getElementById("UserLoginNo").checked && !document.getElementById("UserLoginYes").checked) {
        alert("Please select the CHECK BOX for 'Implement user login functionality with role-based access levels (e.g., Operator, Admin)'.");
        document.getElementById("UserLoginNo").focus();
        return false;
    }

    let UserLoginText = document.getElementById("UserLoginText");
    if (UserLoginText.value.trim() === "") {
        UserLoginText.classList.add("is-invalid");
        alert("Implement user login functionality with role-based access levels (e.g., Operator, Admin) TEXT FIELD is required");
        UserLoginText.focus();
        return false;
    } else {
        UserLoginText.classList.remove("is-invalid");
    }

    //"Password-protect critical settings or operations"
    if (!document.getElementById("PassProtectNo").checked && !document.getElementById("PassProtectYes").checked) {
        alert("Please select the CHECK BOX for 'Password-protect critical settings or operations'.");
        document.getElementById("PassProtectNo").focus();
        return false;
    }

    let PassProtectText = document.getElementById("PassProtectText");
    if (PassProtectText.value.trim() === "") {
        PassProtectText.classList.add("is-invalid");
        alert("Password-protect critical settings or operations TEXT FIELD is required");
        PassProtectText.focus();
        return false;
    } else {
        PassProtectText.classList.remove("is-invalid");
    }

    //"Verify proper access restrictions for each user level"
    if (!document.getElementById("RestrictionsNo").checked && !document.getElementById("RestrictionsYes").checked) {
        alert("Please select the CHECK BOX for 'Verify proper access restrictions for each user level'.");
        document.getElementById("RestrictionsNo").focus();
        return false;
    }

    let RestrictionsText = document.getElementById("RestrictionsText");
    if (RestrictionsText.value.trim() === "") {
        RestrictionsText.classList.add("is-invalid");
        alert("Verify proper access restrictions for each user level TEXT FIELD is required");
        RestrictionsText.focus();
        return false;
    } else {
        RestrictionsText.classList.remove("is-invalid");
    }

    //"Verify communication between HMI and PLC (e.g., Profinet, Modbus TCP)"
    if (!document.getElementById("VerifyNo").checked && !document.getElementById("VerifyYes").checked) {
        alert("Please select the CHECK BOX for 'Verify communication between HMI and PLC (e.g., Profinet, Modbus TCP)'.");
        document.getElementById("VerifyNo").focus();
        return false;
    }

    let VerifyText = document.getElementById("VerifyText");
    if (VerifyText.value.trim() === "") {
        VerifyText.classList.add("is-invalid");
        alert("Verify communication between HMI and PLC (e.g., Profinet, Modbus TCP) TEXT FIELD is required");
        VerifyText.focus();
        return false;
    } else {
        VerifyText.classList.remove("is-invalid");
    }

    //"Test data exchange for all critical variables"
    if (!document.getElementById("TestDataNo").checked && !document.getElementById("TestDataYes").checked) {
        alert("Please select the CHECK BOX for 'Test data exchange for all critical variables'.");
        document.getElementById("TestDataNo").focus();
        return false;
    }

    let TestDataText = document.getElementById("TestDataText");
    if (TestDataText.value.trim() === "") {
        TestDataText.classList.add("is-invalid");
        alert("Test data exchange for all critical variables TEXT FIELD is required");
        TestDataText.focus();
        return false;
    } else {
        TestDataText.classList.remove("is-invalid");
    }

    //"Check response times for HMI actions (e.g., button presses)"
    if (!document.getElementById("HMIActionsNo").checked && !document.getElementById("HMIActionsYes").checked) {
        alert("Please select the CHECK BOX for 'Check response times for HMI actions (e.g., button presses)'.");
        document.getElementById("HMIActionsNo").focus();
        return false;
    }

    let HMIActionsText = document.getElementById("HMIActionsText");
    if (HMIActionsText.value.trim() === "") {
        HMIActionsText.classList.add("is-invalid");
        alert("Check response times for HMI actions (e.g., button presses) TEXT FIELD is required");
        HMIActionsText.focus();
        return false;
    } else {
        HMIActionsText.classList.remove("is-invalid");
    }

    //"Validate communication with third-party devices (e.g., SCADA, databases)"
    if (!document.getElementById("ThirdPartyNo").checked && !document.getElementById("ThirdPartyYes").checked) {
        alert("Please select the CHECK BOX for 'Validate communication with third-party devices (e.g., SCADA, databases)'.");
        document.getElementById("ThirdPartyNo").focus();
        return false;
    }

    let ThirdPartyText = document.getElementById("ThirdPartyText");
    if (ThirdPartyText.value.trim() === "") {
        ThirdPartyText.classList.add("is-invalid");
        alert("Validate communication with third-party devices (e.g., SCADA, databases) TEXT FIELD is required");
        ThirdPartyText.focus();
        return false;
    } else {
        ThirdPartyText.classList.remove("is-invalid");
    }

    //"Functional Testing: Simulate the HMI program with the PLC (e.g., TIA Portal simulation).Test all control and navigation buttons. Verify accuracy of displayed data (tags, trends, alarms)"
    if (!document.getElementById("SimulateHMINo").checked && !document.getElementById("SimulateHMIYes").checked) {
        alert("Please select the CHECK BOX for 'Functional Testing: Simulate the HMI program with the PLC (e.g., TIA Portal simulation).Test all control and navigation buttons. Verify accuracy of displayed data (tags, trends, alarms)'.");
        document.getElementById("SimulateHMINo").focus();
        return false;
    }

    let SimulateHMIText = document.getElementById("SimulateHMIText");
    if (SimulateHMIText.value.trim() === "") {
        SimulateHMIText.classList.add("is-invalid");
        alert("Functional Testing: Simulate the HMI program with the PLC (e.g., TIA Portal simulation).Test all control and navigation buttons. Verify accuracy of displayed data (tags, trends, alarms) TEXT FIELD is required");
        SimulateHMIText.focus();
        return false;
    } else {
        SimulateHMIText.classList.remove("is-invalid");
    }

    //"Usability Testing: Ensure the interface is easy to understand and operate. Validate font sizes and element visibility for all users. Verify touchscreen responsiveness and alignment"
    if (!document.getElementById("UsabilityTestingNo").checked && !document.getElementById("UsabilityTestingYes").checked) {
        alert("Please select the CHECK BOX for 'Usability Testing: Ensure the interface is easy to understand and operate. Validate font sizes and element visibility for all users. Verify touchscreen responsiveness and alignment'.");
        document.getElementById("UsabilityTestingNo").focus();
        return false;
    }

    let UsabilityTestingText = document.getElementById("UsabilityTestingText");
    if (UsabilityTestingText.value.trim() === "") {
        UsabilityTestingText.classList.add("is-invalid");
        alert("Usability Testing: Ensure the interface is easy to understand and operate. Validate font sizes and element visibility for all users. Verify touchscreen responsiveness and alignment TEXT FIELD is required");
        UsabilityTestingText.focus();
        return false;
    } else {
        UsabilityTestingText.classList.remove("is-invalid");
    }

    //"Performance Testing:Check the loading time for all screens,Test how the HMI handles simultaneous commands or alarms,Verify smooth operation under normal and peak load conditions"
    if (!document.getElementById("PerformTestingNo").checked && !document.getElementById("PerformTestingYes").checked) {
        alert("Please select the CHECK BOX for 'Performance Testing:Check the loading time for all screens,Test how the HMI handles simultaneous commands or alarms,Verify smooth operation under normal and peak load conditions'.");
        document.getElementById("PerformTestingNo").focus();
        return false;
    }

    let PerformTestingText = document.getElementById("PerformTestingText");
    if (PerformTestingText.value.trim() === "") {
        PerformTestingText.classList.add("is-invalid");
        alert("Performance Testing:Check the loading time for all screens,Test how the HMI handles simultaneous commands or alarms,Verify smooth operation under normal and peak load conditions TEXT FIELD is required");
        PerformTestingText.focus();
        return false;
    } else {
        PerformTestingText.classList.remove("is-invalid");
    }

    //"Create an HMI navigation map or flowchart"
    if (!document.getElementById("FlowchartNo").checked && !document.getElementById("FlowchartYes").checked) {
        alert("Please select the CHECK BOX for 'Create an HMI navigation map or flowchart'.");
        document.getElementById("FlowchartNo").focus();
        return false;
    }

    let FlowchartText = document.getElementById("FlowchartText");
    if (FlowchartText.value.trim() === "") {
        FlowchartText.classList.add("is-invalid");
        alert("Create an HMI navigation map or flowchart TEXT FIELD is required");
        FlowchartText.focus();
        return false;
    } else {
        FlowchartText.classList.remove("is-invalid");
    }

    //"Document all tag mappings and screen descriptions"
    if (!document.getElementById("TagMappingNo").checked && !document.getElementById("TagMappingYes").checked) {
        alert("Please select the CHECK BOX for 'Document all tag mappings and screen descriptions'.");
        document.getElementById("TagMappingNo").focus();
        return false;
    }

    let TagMappingText = document.getElementById("TagMappingText");
    if (TagMappingText.value.trim() === "") {
        TagMappingText.classList.add("is-invalid");
        alert("Document all tag mappings and screen descriptions TEXT FIELD is required");
        TagMappingText.focus();
        return false;
    } else {
        TagMappingText.classList.remove("is-invalid");
    }

    //"Provide detailed instructions for operators and maintenance staff"
    if (!document.getElementById("OperatorsNo").checked && !document.getElementById("OperatorsYes").checked) {
        alert("Please select the CHECK BOX for 'Provide detailed instructions for operators and maintenance staff'.");
        document.getElementById("OperatorsNo").focus();
        return false;
    }

    let OperatorsText = document.getElementById("OperatorsText");
    if (OperatorsText.value.trim() === "") {
        OperatorsText.classList.add("is-invalid");
        alert("Provide detailed instructions for operators and maintenance staff TEXT FIELD is required");
        OperatorsText.focus();
        return false;
    } else {
        OperatorsText.classList.remove("is-invalid");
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
    if (!validatePLHMIForm()) {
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
    titleCell.value = "PL&HMI PROGRAMM OFFICIAL - CHECKLIST";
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
        ["PLC programing", "Pre-Programming Preparation", "Is Specifications/Sequence of Operations (SOO) studied?",
            getCheck("SpecificationsNo"), getCheck("SpecificationsYes"), getValue("SpecificationsText"), getValue("SpecificationsRemarks")
        ],
        ["", "", "Is I/O List and Mapping (Digital, Analog, Specialty I/Os) verified?",
            getCheck("MappingNo"), getCheck("MappingYes"), getValue("MappingText"), getValue("MappingRemarks")
        ],
        ["", "", "Is Communication Protocols (e.g., Modbus, Profinet, Ethernet/IP) Defined?",
            getCheck("ProtocolsYes"), getCheck("ProtocolsNo"), getValue("ProtocolsText"), getValue("ProtocolsRemarks")
        ],
        ["", "Software Environment Setup", "Is customer requested Programming Software Installed and Updated?",
            getCheck("SoftwareNo"), getCheck("SoftwareYes"), getValue("SoftwareText"), getValue("SoftwareRemarks")
        ],
        ["", "", "Is Appropriate IP Address or Node ID Assigned?",
            getCheck("IPAddressNo"), getCheck("IPAddressYes"), getValue("IPAddressText"), getValue("IPAddressRemarks")
        ],
        ["", "", "Is Project Backup and Revision Tracking System Created?",
            getCheck("TrackingSysNo"), getCheck("TrackingSysYes"), getValue("TrackingSysText"), getValue("TrackingSysRemarks")
        ],
        ["", "", "Is Correct PLC Model and Configuration in the Software Seted?",
            getCheck("PLCNo"), getCheck("PLCYes"), getValue("PLCText"), getValue("PLCRemarks")
        ],
        ["", "PLC Programming Basic Configuration", "Is CPU, I/O Module, and Expansion Configured correctly?",
            getCheck("CPUNo"), getCheck("CPUYes"), getValue("CPUText"), getValue("CPURemarks")
        ],
        ["", "", "Is I/O Addresses and Tags Defined?",
            getCheck("TagsNo"), getCheck("TagsYes"), getValue("TagsText"), getValue("TagsRemarks")
        ],
        ["", "", "Is Ladder Logic/Function Blocks/Structured Text Based selected as per the customer requirement?",
            getCheck("LadderNo"), getCheck("LadderYes"), getValue("LadderText"), getValue("LadderRemarks")
        ],
        ["", "", "Is separate routine considered and logic developed for Interlocks and safety interlock?	",
            getCheck("InterlocksNo"), getCheck("InterlocksYes"), getValue("InterlocksText"), getValue("InterlocksRemarks")
        ],
        ["", "", "Is scaling done properly for Analog Inputs and Outputs (e.g., 0-10V, 4-20mA)?",
            getCheck("AnalogInputsNo"), getCheck("AnalogInputsYes"), getValue("AnalogInputsText"), getValue("AnalogInputsRemarks")
        ],
        ["", "", "Is PID Control Loops Implement properly(if required)?",
            getCheck("PIDNo"), getCheck("PIDYes"), getValue("PIDText"), getValue("PIDRemarks")
        ],
        ["", "", "Is Data Tags for HMI/SCADA Configured?",
            getCheck("HMINo"), getCheck("HMIYes"), getValue("HMI"), getValue("HMIRemarks")
        ],
        ["", "", "Is Alarm and Event Data Mapped?",
            getCheck("AlarmNo"), getCheck("AlarmYes"), getValue("AlarmText"), getValue("AlarmRemarks")
        ],
        ["", "", "Is Test HMI/SCADA Connectivity with PLC?",
            getCheck("TestHMIYes"), getCheck("TestHMINo"), getValue("TestHMIText"), getValue("TestHMIRemarks")
        ],
        ["", "", "Is User-Friendly HMI Screens (Start/Stop, Alarms, Trends) programmed?",
            getCheck("UserFriendlyYes"), getCheck("UserFriendlyNo"), getValue("UserFriendlyText"), getValue("UserFriendlyRemarks")
        ],
        ["", "Testing and Debugging", "Is Real-Time Clock (RTC)-Based Operations Tested?",
            getCheck("RealTymNo"), getCheck("RealTymYes"), getValue("RealTym"), getValue("RealTymRemarks")
        ],
        ["", "", "Is Offline Simulation of PLC Code Tested?",
            getCheck("OfflineNo"), getCheck("OfflineYes"), getValue("OfflineText"), getValue("OfflineRemarks")
        ],
        ["", "", "Is Logical Flow for Control Sequences verified?",
            getCheck("LogicalFlowNo"), getCheck("LogicalFlowYes"), getValue("LogicalFlowText"), getValue("LogicalFlowRemarks")
        ],
        ["", "", "Is Debug and Resolve Errors or Warnings in Code verified?",
            getCheck("DebugNo"), getCheck("DebugYes"), getValue("Debug"), getValue("DebugRemarks")
        ],
        ["", "", "Is I/O Testing to Confirm Tag Mapping Performed?",
            getCheck("IOTestingNo"), getCheck("IOTestingYes"), getValue("IOTestingText"), getValue("IOTestingRemarks")
        ],
        ["", "", "Is Interlocks, Alarms, and Emergency Stops tested?",
            getCheck("EmergencyNo"), getCheck("EmergencyYes"), getValue("EmergencyText"), getValue("EmergencyRemarks")
        ],
        ["", "", "Is Proper Tagging and Labelling of Cables and Wires considered?",
            getCheck("WiresConsiNo"), getCheck("WiresConsiYes"), getValue("WiresConsiText"), getValue("WiresConsiRemarks")
        ],
        ["", "", "Is All safety signals and safety stop verified?",
            getCheck("SafetySignalsNo"), getCheck("SafetySignalsYes"), getValue("SafetySignals"), getValue("SafetySignalsRemarks")
        ],
        ["", "", "Is Communication with HMI/SCADA Systems verified?",
            getCheck("HMISCADANo"), getCheck("HMISCADAYes"), getValue("HMISCADAText"), getValue("HMISCADARemarks")
        ],
        ["", "", "Is Performed Functional Testing for All Operations?",
            getCheck("FuncTestingYes"), getCheck("FuncTestingNo"), getValue("FuncTestingText"), getValue("FuncTestingRemarks")
        ],
        ["", "Documentation", "Is PLC program with Comments updated?",
            getCheck("CommentsYes"), getCheck("CommentsNo"), getValue("CommentsText"), getValue("CommentsRemarks")
        ],
        ["", "", "Is I/O Mapping Table and Addressing Documented?",
            getCheck("AddressingDocNo"), getCheck("AddressingDocYes"), getValue("AddressingDoc"), getValue("AddressingDocRemarks")
        ],
        ["", "", "Is Sequence of Operations (SOO) Documented?",
            getCheck("SOONo"), getCheck("SOOYes"), getValue("SOOText"), getValue("SOORemarks")
        ],
        ["", "", "Is Alarm and Fault Handling Summary Documented?",
            getCheck("FaultHandlingNo"), getCheck("FaultHandlingYes"), getValue("FaultHandlingText"), getValue("FaultHandlingRemarks")
        ],
        ["", "", "Is Operating manual prepared?",
            getCheck("OprManualNo"), getCheck("OprManualYes"), getValue("OprManual"), getValue("OprManualRemarks")
        ],
        ["", "", "Is Backuped of Final Code and HMI Project Files?",
            getCheck("FinalCodeNo"), getCheck("FinalCodeYes"), getValue("FinalCodeText"), getValue("FinalCodeRemarks")
        ],
        ["", "Handover and Buyoff", "Is Operator Training on System Functions conducted? Note: training sheet must be signed by customer",
            getCheck("TrainingSheetNo"), getCheck("TrainingSheetYes"), getValue("TrainingSheetText"), getValue("TrainingSheetRemarks")
        ],
        ["", "", "Is Trouble shooting and operating manual handed over?",
            getCheck("ShootingNo"), getCheck("ShootingYes"), getValue("ShootingText"), getValue("ShootingRemarks")
        ],
        ["", "", "Is Preventive maintenance plan handed over?",
            getCheck("PreventiveNo"), getCheck("PreventiveYes"), getValue("PreventiveText"), getValue("PreventiveRemarks")
        ],
        ["", "Pre-Development", "Is information collected I/O List and Tag Mapping from PLC Program?",
            getCheck("InfoCollectedNo"), getCheck("InfoCollectedYes"), getValue("InfoCollectedText"), getValue("InfoCollectedRemarks")
        ],
        ["", "", "Is planned the number of screens required ?",
            getCheck("PlannedNumYes"), getCheck("PlannedNumNo"), getValue("PlannedNumText"), getValue("PlannedNumRemarks")
        ],
        ["", "", "Is Validated colour schemes and design standards with the client as well as resolution and aspect ratio for the HMI screen?",
            getCheck("ColorSchemeNo"), getCheck("ColorSchemeYes"), getValue("ColorSchemeText"), getValue("ColorSchemeRemarks")
        ],
        ["", "Screen Design", "Is a clear and user-friendly navigation structure created?(e.g., menu buttons)",
            getCheck("NavigationNo"), getCheck("NavigationYes"), getValue("NavigationText"), getValue("NavigationRemarks")
        ],
        ["", "", "Is consistent layouts and colour schemes across all screens Used?",
            getCheck("LayoutsAcrossNo"), getCheck("LayoutsAcrossYes"), getValue("LayoutsAcrossText"), getValue("LayoutsAcrossRemarks")
        ],
        ["", "", "Avoid clutter and ensure optimal spacing of elements",
            getCheck("ClutterNo"), getCheck("ClutterYes"), getValue("ClutterText"), getValue("ClutterRemarks")
        ],
        ["", "", "Ensure important data and controls are prominently displayed",
            getCheck("ImportantNo"), getCheck("ImportantYes"), getValue("ImportantText"), getValue("ImportantRemarks")
        ],
        ["", "", "Home Screen: Summary of key system data and navigation links are available?",
            getCheck("HomeScreenNo"), getCheck("HomeScreenYes"), getValue("HomeScreenText"), getValue("HomeScreenRemarks")
        ],
        ["", "Communication Systems", "Process Overview Screen: Visual representation of the system or process is available?",
            getCheck("OverViewNo"), getCheck("OverViewYes"), getValue("OverViewText"), getValue("OverViewRemarks")
        ],
        ["", "", "Control Screens: For starting/stopping equipment and setting parameters are available?",
            getCheck("CtrlScreenNo"), getCheck("CtrlScreenYes"), getValue("CtrlScreenText"), getValue("CtrlScreenRemarks")
        ],
        ["", "", "Alarm Screen: Display current and historical alarms with timestamps and statuses are available?",
            getCheck("AlarmScreenNo"), getCheck("AlarmScreenYes"), getValue("AlarmScreenText"), getValue("AlarmScreenRemarks")
        ],
        ["", "", "Trend/Graph Screens: Show real-time and historical data trends for critical parameters are available?",
            getCheck("GraphScreenNo"), getCheck("GraphScreenYes"), getValue("GraphScreenText"), getValue("GraphScreenRemarks")
        ],
        ["", "", "Settings Screen: Parameter adjustments and system configurations (with password protection) are available?",
            getCheck("SetScreenNo"), getCheck("SetScreenYes"), getValue("SetScreen"), getValue("SetScreenRemarks")
        ],
        ["", "", "Diagnostics Screen: PLC communication status, hardware errors, and system health are available?",
            getCheck("DiagScreenNo"), getCheck("DiagScreenYes"), getValue("DiagScreenText"), getValue("DiagScreenRemarks")
        ],
        ["", "HMI Functionality", "Tag Configuration: Verify all tags are correctly mapped between the PLC and HMI",
            getCheck("TapConfigYes"), getCheck("TapConfigNo"), getValue("TapConfigText"), getValue("TapConfigRemarks")
        ],
        ["", "", "Buttons and Controls: Test all buttons for proper functionality (e.g., start, stop, reset), Verify multi-state objects (e.g., lamps, indicators) for all conditions, Ensure interlocks are in place to prevent unsafe operations",
            getCheck("BtnCtrlsnYes"), getCheck("BtnCtrlsnNo"), getValue("BtnCtrlsnText"), getValue("BtnCtrlsnRemarks")
        ],
        ["", "", "Alarms: Enable acknowledgment and logging for alarms. Display clear and descriptive alarm messages",
            getCheck("AlarmMsgNo"), getCheck("AlarmMsgYes"), getValue("AlarmMsgText"), getValue("AlarmMsgRemarks")
        ],
        ["", "", "Pop-Ups: Create pop-up screens for critical operations (e.g., confirmation dialogs, warnings). Test all pop-ups for proper appearance and functionality",
            getCheck("POpUpNo"), getCheck("POpUpYes"), getValue("POpUpText"), getValue("POpUpRemarks")
        ],
        ["", "Security", "Implement user login functionality with role-based access levels",
            getCheck("UserLoginNo"), getCheck("UserLoginYes"), getValue("UserLoginText"), getValue("UserLoginRemarks")
        ],
        ["", "", "Password-protect critical settings or operations",
            getCheck("PassProtectNo"), getCheck("PassProtectYes"), getValue("PassProtect"), getValue("PassProtectRemarks")
        ],
        ["", "", "Verify proper access restrictions for each user level",
            getCheck("RestrictionsNo"), getCheck("RestrictionsYes"), getValue("RestrictionsText"), getValue("RestrictionsRemarks")
        ],
        ["", "Communication and Integration", "Verify communication between HMI and PLC",
            getCheck("VerifyNo"), getCheck("VerifyYes"), getValue("VerifyText"), getValue("VerifyRemarks")
        ],
        ["", "", "Test data exchange for all critical variables",
            getCheck("TestDataNo"), getCheck("TestDataYes"), getValue("TestDataText"), getValue("TestDataRemarks")
        ],
        ["", "", "Check response times for HMI actions",
            getCheck("HMIActionsNo"), getCheck("HMIActionsYes"), getValue("HMIActions"), getValue("HMIActionsRemarks")
        ],
        ["", "", "Validate communication with third-party devices ",
            getCheck("ThirdPartyNo"), getCheck("ThirdPartyYes"), getValue("ThirdPartyText"), getValue("ThirdPartyRemarks")
        ],
        ["", "Testing", "Functional Testing: Simulate the HMI program with the PLC.Test all control and navigation buttons. Verify accuracy of displayed data.",
            getCheck("SimulateHMIYes"), getCheck("SimulateHMINo"), getValue("SimulateHMIText"), getValue("SimulateHMIRemarks")
        ],
        ["", "", "Usability Testing: Ensure the interface is easy to understand and operate. Validate font sizes and element visibility for all users. Verify touchscreen responsiveness and alignment",
            getCheck("UsabilityTestingYes"), getCheck("UsabilityTestingNo"), getValue("UsabilityTestingText"), getValue("UsabilityTestingRemarks")
        ],
        ["", "", "Performance Testing:Check the loading time for all screens,Test how the HMI handles simultaneous commands or alarms,Verify smooth operation under normal and peak load conditions",
            getCheck("PerformTestingNo"), getCheck("PerformTestingYes"), getValue("PerformTesting"), getValue("PerformTestingRemarks")
        ],
        ["", "Documentation", "Create an HMI navigation map or flowchart",
            getCheck("FlowchartNo"), getCheck("FlowchartYes"), getValue("FlowchartText"), getValue("FlowchartRemarks")
        ],
        ["", "", "Document all tag mappings and screen descriptions",
            getCheck("TagMappingNo"), getCheck("TagMappingYes"), getValue("TagMappingText"), getValue("TagMappingRemarks")
        ],
        ["", "", "Provide detailed instructions for operators and maintenance staff",
            getCheck("OperatorsNo"), getCheck("OperatorsYes"), getValue("Operators"), getValue("OperatorsRemarks")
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
    let fileName = `PL_HMI_PROGRAM_${currentDate}.xlsx`;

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
    setupCheckboxToggle("SpecificationsNo", "SpecificationsYes");
    setupCheckboxToggle("MappingNo", "MappingYes");
    setupCheckboxToggle("ProtocolsYes", "ProtocolsNo");
    setupCheckboxToggle("SoftwareNo", "SoftwareYes");
    setupCheckboxToggle("IPAddressNo", "IPAddressYes");
    setupCheckboxToggle("TrackingSysNo", "TrackingSysYes");
    setupCheckboxToggle("PLCNo", "PLCYes");
    setupCheckboxToggle("CPUNo", "CPUYes");
    setupCheckboxToggle("TagsNo", "TagsYes");
    setupCheckboxToggle("LadderNo", "LadderYes");
    setupCheckboxToggle("InterlocksNo", "InterlocksYes");
    setupCheckboxToggle("AnalogInputsNo", "AnalogInputsYes");
    setupCheckboxToggle("PIDNo", "PIDYes");
    setupCheckboxToggle("HMINo", "HMIYes");
    setupCheckboxToggle("AlarmNo", "AlarmYes");
    setupCheckboxToggle("TestHMIYes", "TestHMINo");
    setupCheckboxToggle("UserFriendlyYes", "UserFriendlyNo");
    setupCheckboxToggle("RealTymNo", "RealTymYes");
    setupCheckboxToggle("OfflineNo", "OfflineYes");
    setupCheckboxToggle("LogicalFlowNo", "LogicalFlowYes");
    setupCheckboxToggle("DebugNo", "DebugYes");
    setupCheckboxToggle("IOTestingNo", "IOTestingYes");
    setupCheckboxToggle("EmergencyNo", "EmergencyYes");
    setupCheckboxToggle("WiresConsiNo", "WiresConsiYes");
    setupCheckboxToggle("SafetySignalsNo", "SafetySignalsYes");
    setupCheckboxToggle("HMISCADAYes", "HMISCADANo");
    setupCheckboxToggle("FuncTestingNo", "FuncTestingYes");
    setupCheckboxToggle("CommentsNo", "CommentsYes");
    setupCheckboxToggle("AddressingDocNo", "AddressingDocYes");
    setupCheckboxToggle("SOONo", "SOOYes");
    setupCheckboxToggle("FaultHandlingNo", "FaultHandlingYes");
    setupCheckboxToggle("OprManualNo", "OprManualYes");
    setupCheckboxToggle("FinalCodeNo", "FinalCodeYes");
    setupCheckboxToggle("TrainingSheetNo", "TrainingSheetYes");
    setupCheckboxToggle("ShootingNo", "ShootingYes");
    setupCheckboxToggle("PreventiveNo", "PreventiveYes");
    setupCheckboxToggle("InfoCollectedNo", "InfoCollectedYes");
    setupCheckboxToggle("PlannedNumNo", "PlannedNumYes");
    setupCheckboxToggle("ColorSchemeYes", "ColorSchemeNo");
    setupCheckboxToggle("NavigationYes", "NavigationNo");
    setupCheckboxToggle("LayoutsAcrossNo", "LayoutsAcrossYes");
    setupCheckboxToggle("ClutterNo", "ClutterYes");
    setupCheckboxToggle("ImportantNo", "ImportantYes");
    setupCheckboxToggle("HomeScreenNo", "HomeScreenYes");
    setupCheckboxToggle("OverViewNo", "OverViewYes");
    setupCheckboxToggle("CtrlScreenNo", "CtrlScreenYes");
    setupCheckboxToggle("AlarmScreenNo", "AlarmScreenYes");
    setupCheckboxToggle("GraphScreenNo", "GraphScreenYes");
    setupCheckboxToggle("SetScreenNo", "SetScreenYes");
    setupCheckboxToggle("DiagScreenNo", "DiagScreenYes");
    setupCheckboxToggle("TapConfigNo", "TapConfigYes");
    setupCheckboxToggle("BtnCtrlsnNo", "BtnCtrlsnYes");
    setupCheckboxToggle("AlarmMsgNo", "AlarmMsgYes");
    setupCheckboxToggle("POpUpNo", "POpUpYes");
    setupCheckboxToggle("UserLoginNo", "UserLoginYes");
    setupCheckboxToggle("PassProtectNo", "PassProtectYes");
    setupCheckboxToggle("RestrictionsNo", "RestrictionsYes");
    setupCheckboxToggle("VerifyNo", "VerifyYes");
    setupCheckboxToggle("TestDataNo", "TestDataYes");
    setupCheckboxToggle("HMIActionsNo", "HMIActionsYes");
    setupCheckboxToggle("ThirdPartyNo", "ThirdPartyYes");
    setupCheckboxToggle("SimulateHMINo", "SimulateHMIYes");
    setupCheckboxToggle("UsabilityTestingNo", "UsabilityTestingYes");
    setupCheckboxToggle("PerformTestingNo", "PerformTestingYes");
    setupCheckboxToggle("FlowchartNo", "FlowchartYes");
    setupCheckboxToggle("TagMappingNo", "TagMappingYes");
    setupCheckboxToggle("OperatorsNo", "OperatorsYes");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validatePLHMIForm()) {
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
            { content: "PL&HMI PROGRAMM OFFICIAL- CHECKLIST", styles: { halign: 'center', fontStyle: 'bold', fontSize: 14, valign: 'middle' } },
            { content: "Document No: DC / R / 128\nOrigin Date: 03.04.2025\nRevision No: 02\nRevision Date: 03.04.2025", styles: { halign: 'left', fontSize: 10 } }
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
            1: { cellWidth: 150 },
            2: { cellWidth: 80 },
            3: { cellWidth: 150 }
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
            { content: "PLC programing", rowSpan: 7 },
            { content: "Pre-Programming Preparation", rowSpan: 3 },
            "Is Specifications/Sequence of Operations (SOO) studied?",
            getCheck("SpecificationsNo"),
            getCheck("SpecificationsYes"),
            getValue("SpecificationsText"),
            getValue("SpecificationsRemarks")
        ],
        [
            "Is I/O List and Mapping (Digital, Analog, Specialty I/Os) verified?",
            getCheck("MappingNo"),
            getCheck("MappingYes"),
            getValue("MappingText"),
            getValue("MappingRemarks")
        ],
        [
            "Is Communication Protocols (e.g., Modbus, Profinet, Ethernet/IP) Defined?",
            getCheck("ProtocolsYes"),
            getCheck("ProtocolsNo"),
            getValue("Protocols"),
            getValue("ProtocolsRemarks")
        ],
        [
            { content: "Software Environment Setup", rowSpan: 4 },
            "Is customer requested Programming Software Installed and Updated?",
            getCheck("SoftwareNo"),
            getCheck("SoftwareYes"),
            getValue("SoftwareText"),
            getValue("SoftwareRemarks")
        ],
        [
            "Is Appropriate IP Address or Node ID Assigned?",
            getCheck("IPAddressNo"),
            getCheck("IPAddressYes"),
            getValue("IPAddressText"),
            getValue("IPAddressRemarks")
        ],
        [
            "Is Project Backup and Revision Tracking System Created?",
            getCheck("TrackingSysNo"),
            getCheck("TrackingSysYes"),
            getValue("TrackingSysText"),
            getValue("TrackingSysRemarks")
        ],
        [
            "Is Correct PLC Model and Configuration in the Software Seted?",
            getCheck("PLCNo"),
            getCheck("PLCYes"),
            getValue("PLC"),
            getValue("PLCRemarks")
        ],
        [
            { content: "PLC programing", rowSpan: 10 },
            { content: "PLC Programming Basic Configuration", rowSpan: 10 },
            "Is CPU, I/O Module, and Expansion Configured correctly?",
            getCheck("CPUNo"),
            getCheck("CPUYes"),
            getValue("CPUText"),
            getValue("CPURemarks")
        ],
        [
            "Is I/O Addresses and Tags Defined?",
            getCheck("TagsNo"),
            getCheck("TagsYes"),
            getValue("TagsText"),
            getValue("TagsRemarks")
        ],
        [
            "Is Ladder Logic/Function Blocks/Structured Text Based selected as per the customer requirement?",
            getCheck("LadderNo"),
            getCheck("LadderYes"),
            getValue("LadderText"),
            getValue("LadderRemarks")
        ],
        [
            "Is separate routine considered and logic developed for Interlocks and safety interlock?	",
            getCheck("InterlocksNo"),
            getCheck("InterlocksYes"),
            getValue("InterlocksText"),
            getValue("InterlocksRemarks")
        ],
        [
            "Is scaling done properly for Analog Inputs and Outputs (e.g., 0-10V, 4-20mA)?",
            getCheck("AnalogInputsNo"),
            getCheck("AnalogInputsYes"),
            getValue("AnalogInputsText"),
            getValue("AnalogInputsRemarks")
        ],
        [
            "Is PID Control Loops Implement properly(if required)?",
            getCheck("PIDNo"),
            getCheck("PIDYes"),
            getValue("PIDText"),
            getValue("PIDRemarks")
        ],
        [
            "Is Data Tags for HMI/SCADA Configured?",
            getCheck("HMINo"),
            getCheck("HMIYes"),
            getValue("HMI"),
            getValue("HMIRemarks")
        ],
        [
            "Is Alarm and Event Data Mapped?",
            getCheck("AlarmNo"),
            getCheck("AlarmYes"),
            getValue("AlarmText"),
            getValue("AlarmRemarks")
        ],
        [
            "Is Test HMI/SCADA Connectivity with PLC?",
            getCheck("TestHMIYes"),
            getCheck("TestHMINo"),
            getValue("TestHMIText"),
            getValue("TestHMIRemarks")
        ],
        [
            "Is User-Friendly HMI Screens (Start/Stop, Alarms, Trends) programmed?",
            getCheck("UserFriendlyYes"),
            getCheck("UserFriendlyNo"),
            getValue("UserFriendlyText"),
            getValue("UserFriendlyRemarks")
        ],
        [
            { content: "PLC programing", rowSpan: 10 },
            { content: "Testing and Debugging", rowSpan: 10 },
            "Is Real-Time Clock (RTC)-Based Operations Tested?",
            getCheck("RealTymNo"),
            getCheck("RealTymYes"),
            getValue("RealTymText"),
            getValue("RealTymRemarks")
        ],
        [
            "Is Offline Simulation of PLC Code Tested?",
            getCheck("OfflineNo"),
            getCheck("OfflineYes"),
            getValue("OfflineText"),
            getValue("OfflineRemarks")
        ],
        [
            "Is Logical Flow for Control Sequences verified?",
            getCheck("LogicalFlowNo"),
            getCheck("LogicalFlowYes"),
            getValue("LogicalFlowText"),
            getValue("LogicalFlowRemarks")
        ],
        [
            "Is Debug and Resolve Errors or Warnings in Code verified?",
            getCheck("DebugNo"),
            getCheck("DebugYes"),
            getValue("DebugText"),
            getValue("DebugRemarks")
        ],
        [
            "Is I/O Testing to Confirm Tag Mapping Performed?",
            getCheck("IOTestingNo"),
            getCheck("IOTestingYes"),
            getValue("IOTestingText"),
            getValue("IOTestingRemarks")
        ],
        [
            "Is Interlocks, Alarms, and Emergency Stops tested?",
            getCheck("EmergencyNo"),
            getCheck("EmergencyYes"),
            getValue("EmergencyText"),
            getValue("EmergencyRemarks")
        ],
        [
            "Is Proper Tagging and Labelling of Cables and Wires considered?",
            getCheck("WiresConsiNo"),
            getCheck("WiresConsiYes"),
            getValue("WiresConsiText"),
            getValue("WiresConsiRemarks")
        ],
        [
            "Is All safety signals and safety stop verified?",
            getCheck("SafetySignalsNo"),
            getCheck("SafetySignalsYes"),
            getValue("SafetySignalsText"),
            getValue("SafetySignalsRemarks")
        ],
        [
            "Is Communication with HMI/SCADA Systems verified?",
            getCheck("HMISCADAYes"),
            getCheck("HMISCADANo"),
            getValue("HMISCADAText"),
            getValue("HMISCADARemarks")
        ],
        [
            "Is Performed Functional Testing for All Operations?",
            getCheck("FuncTestingNo"),
            getCheck("FuncTestingYes"),
            getValue("FuncTestingText"),
            getValue("FuncTestingRemarks")
        ],
        [
            { content: "PLC programing", rowSpan: 6 },
            { content: "Documentation", rowSpan: 6 },
            "Is PLC program with Comments updated?",
            getCheck("CommentsNo"),
            getCheck("CommentsYes"),
            getValue("CommentsText"),
            getValue("CommentsRemarks")
        ],
        [
            "Is I/O Mapping Table and Addressing Documented?",
            getCheck("AddressingDocNo"),
            getCheck("AddressingDocYes"),
            getValue("AddressingDocText"),
            getValue("AddressingDocRemarks")
        ],
        [
            "Is Sequence of Operations (SOO) Documented?",
            getCheck("SOONo"),
            getCheck("SOOYes"),
            getValue("SOOText"),
            getValue("SOORemarks")
        ],
        [
            "Is Alarm and Fault Handling Summary Documented?",
            getCheck("FaultHandlingNo"),
            getCheck("FaultHandlingYes"),
            getValue("FaultHandlingText"),
            getValue("FaultHandlingRemarks")
        ],
        [
            "Is Operating manual prepared?",
            getCheck("OprManualNo"),
            getCheck("OprManualYes"),
            getValue("OprManualText"),
            getValue("OprManualRemarks")
        ],
        [
            "Is Backuped of Final Code and HMI Project Files?",
            getCheck("FinalCodeNo"),
            getCheck("FinalCodeYes"),
            getValue("FinalCodeText"),
            getValue("FinalCodeRemarks")
        ],
        [
            { content: "PLC programing", rowSpan: 3 },
            { content: "Handover and Buyoff", rowSpan: 3 },
            "Is Operator Training on System Functions conducted? Note: training sheet must be signed by customer",
            getCheck("TrainingSheetNo"),
            getCheck("TrainingSheetYes"),
            getValue("TrainingSheetText"),
            getValue("TrainingSheetRemarks")
        ],
        [
            "Is Trouble shooting and operating manual handed over?",
            getCheck("ShootingNo"),
            getCheck("ShootingYes"),
            getValue("ShootingText"),
            getValue("ShootingRemarks")
        ],
        [
            "Is Preventive maintenance plan handed over?",
            getCheck("PreventiveNo"),
            getCheck("PreventiveYes"),
            getValue("PreventiveText"),
            getValue("PreventiveRemarks")
        ],
        [
            { content: "PLC programing", rowSpan: 3 },
            { content: "Pre-Development", rowSpan: 3 },
            "Is information collected I/O List and Tag Mapping from PLC Program?",
            getCheck("InfoCollectedNo"),
            getCheck("InfoCollectedYes"),
            getValue("InfoCollectedText"),
            getValue("InfoCollectedRemarks")
        ],
        [
            "Is planned the number of screens required ?",
            getCheck("PlannedNumNo"),
            getCheck("PlannedNumYes"),
            getValue("PlannedNumText"),
            getValue("PlannedNumRemarks")
        ],
        [
            "Is Validated colour schemes and design standards with the client as well as resolution and aspect ratio for the HMI screen?",
            getCheck("ColorSchemeYes"),
            getCheck("ColorSchemeNo"),
            getValue("ColorSchemeText"),
            getValue("ColorSchemeRemarks")
        ],
        [
            { content: "PLC programing", rowSpan: 5 },
            { content: "Screen Design", rowSpan: 5 },
            "Is a clear and user-friendly navigation structure created?(e.g., menu buttons)",
            getCheck("NavigationYes"),
            getCheck("NavigationNo"),
            getValue("NavigationText"),
            getValue("NavigationRemarks")
        ],
        [
            "Is consistent layouts and colour schemes across all screens Used?",
            getCheck("LayoutsAcrossNo"),
            getCheck("LayoutsAcrossYes"),
            getValue("LayoutsAcrossText"),
            getValue("LayoutsAcrossRemarks")
        ],
        [
            "Avoid clutter and ensure optimal spacing of elements",
            getCheck("ClutterNo"),
            getCheck("ClutterYes"),
            getValue("ClutterText"),
            getValue("ClutterRemarks")
        ],
        [
            "Ensure important data and controls are prominently displayed",
            getCheck("ImportantNo"),
            getCheck("ImportantYes"),
            getValue("ImportantText"),
            getValue("ImportantRemarks")
        ],
        [
            "Home Screen: Summary of key system data and navigation links are available?",
            getCheck("HomeScreenNo"),
            getCheck("HomeScreenYes"),
            getValue("HomeScreenText"),
            getValue("HomeScreenRemarks")
        ],
        [
            { content: "PLC programing", rowSpan: 6 },
            { content: "Communication Systems", rowSpan: 6 },
            "Process Overview Screen: Visual representation of the system or process is available?",
            getCheck("OverViewNo"),
            getCheck("OverViewYes"),
            getValue("OverViewText"),
            getValue("OverViewRemarks")
        ],
        [
            "Control Screens: For starting/stopping equipment and setting parameters are available?",
            getCheck("CtrlScreenNo"),
            getCheck("CtrlScreenYes"),
            getValue("CtrlScreenText"),
            getValue("CtrlScreenRemarks")
        ],
        [
            "Alarm Screen: Display current and historical alarms with timestamps and statuses are available?",
            getCheck("AlarmScreenNo"),
            getCheck("AlarmScreenYes"),
            getValue("AlarmScreenText"),
            getValue("AlarmScreenRemarks")
        ],
        [
            "Trend/Graph Screens: Show real-time and historical data trends for critical parameters are available?",
            getCheck("GraphScreenNo"),
            getCheck("GraphScreenYes"),
            getValue("GraphScreenText"),
            getValue("GraphScreenRemarks")
        ],
        [
            "Settings Screen: Parameter adjustments and system configurations (with password protection) are available?",
            getCheck("SetScreenNo"),
            getCheck("SetScreenYes"),
            getValue("SetScreenText"),
            getValue("SetScreenRemarks")
        ],
        [
            "Diagnostics Screen: PLC communication status, hardware errors, and system health are available?",
            getCheck("DiagScreenNo"),
            getCheck("DiagScreenYes"),
            getValue("DiagScreenText"),
            getValue("DiagScreenRemarks")
        ],
        [
            { content: "PLC programing", rowSpan: 4 },
            { content: "HMI Functionality", rowSpan: 4 },
            "Tag Configuration: Verify all tags are correctly mapped between the PLC and HMI",
            getCheck("TapConfigNo"),
            getCheck("TapConfigYes"),
            getValue("TapConfigText"),
            getValue("TapConfigRemarks")
        ],
        [
            "Buttons and Controls: Test all buttons for proper functionality, Verify multi-state objects for all conditions, Ensure interlocks are in place to prevent unsafe operations",
            getCheck("BtnCtrlsnNo"),
            getCheck("BtnCtrlsnYes"),
            getValue("BtnCtrlsnText"),
            getValue("BtnCtrlsnRemarks")
        ],
        [
            "Alarms: Enable acknowledgment and logging for alarms. Display clear and descriptive alarm messages",
            getCheck("AlarmMsgNo"),
            getCheck("AlarmMsgYes"),
            getValue("AlarmMsgText"),
            getValue("AlarmMsgRemarks")
        ],
        [
            "Pop-Ups: Create pop-up screens for critical operations. Test all pop-ups for proper appearance and functionality",
            getCheck("POpUpNo"),
            getCheck("POpUpYes"),
            getValue("POpUpText"),
            getValue("POpUpRemarks")
        ],
        [
            { content: "PLC programing", rowSpan: 3 },
            { content: "Security", rowSpan: 3 },
            "Implement user login functionality with role-based access levels",
            getCheck("UserLoginNo"),
            getCheck("UserLoginYes"),
            getValue("UserLoginText"),
            getValue("UserLoginRemarks")
        ],
        [
            "Password-protect critical settings or operations",
            getCheck("PassProtectNo"),
            getCheck("PassProtectYes"),
            getValue("PassProtectText"),
            getValue("PassProtectRemarks")
        ],
        [
            "Verify proper access restrictions for each user level",
            getCheck("RestrictionsNo"),
            getCheck("RestrictionsYes"),
            getValue("RestrictionsText"),
            getValue("RestrictionsRemarks")
        ],
        [
            { content: "PLC programing", rowSpan: 4 },
            { content: "Communication and Integration", rowSpan: 4 },
            "Verify communication between HMI and PLC (e.g., Profinet, Modbus TCP)",
            getCheck("VerifyNo"),
            getCheck("VerifyYes"),
            getValue("VerifyText"),
            getValue("VerifyRemarks")
        ],
        [
            "Test data exchange for all critical variables",
            getCheck("TestDataNo"),
            getCheck("TestDataYes"),
            getValue("TestDataText"),
            getValue("TestDataRemarks")
        ],
        [
            "Check response times for HMI actions",
            getCheck("HMIActionsNo"),
            getCheck("HMIActionsYes"),
            getValue("HMIActionsText"),
            getValue("HMIActionsRemarks")
        ],
        [
            "Validate communication with third-party devices",
            getCheck("ThirdPartyNo"),
            getCheck("ThirdPartyYes"),
            getValue("ThirdPartyText"),
            getValue("ThirdPartyRemarks")
        ],
        [
            { content: "PLC programing", rowSpan: 3 },
            { content: "Testing", rowSpan: 3 },
            "Functional Testing: Simulate the HMI program with the PLC.Test all control and navigation buttons. Verify accuracy of displayed data",
            getCheck("SimulateHMINo"),
            getCheck("SimulateHMIYes"),
            getValue("SimulateHMIText"),
            getValue("SimulateHMIRemarks")
        ],
        [
            "Usability Testing: Ensure the interface is easy to understand and operate. Validate font sizes and element visibility for all users. Verify touchscreen responsiveness and alignment",
            getCheck("UsabilityTestingNo"),
            getCheck("UsabilityTestingYes"),
            getValue("UsabilityTestingText"),
            getValue("UsabilityTestingRemarks")
        ],
        [
            "Performance Testing:Check the loading time for all screens,Test how the HMI handles simultaneous commands or alarms,Verify smooth operation under normal and peak load conditions",
            getCheck("PerformTestingNo"),
            getCheck("PerformTestingYes"),
            getValue("PerformTestingText"),
            getValue("PerformTestingRemarks")
        ],
        [
            { content: "PLC programing", rowSpan: 3 },
            { content: "Documentation", rowSpan: 3 },
            "Create an HMI navigation map or flowchart",
            getCheck("FlowchartNo"),
            getCheck("FlowchartYes"),
            getValue("FlowchartText"),
            getValue("FlowchartRemarks")
        ],
        [
            "Document all tag mappings and screen descriptions",
            getCheck("TagMappingNo"),
            getCheck("TagMappingYes"),
            getValue("TagMappingText"),
            getValue("TagMappingRemarks")
        ],
        [
            "Provide detailed instructions for operators and maintenance staff",
            getCheck("OperatorsNo"),
            getCheck("OperatorsYes"),
            getValue("OperatorsText"),
            getValue("OperatorsRemarks")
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
    let fileName = `PLHMI_PROGRAMMING_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}