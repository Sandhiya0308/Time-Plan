function validateEleDesignForm() {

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

    //"Are Incoming power supply requirement and Load calculation considered?"
    if (!document.getElementById("LoadCalculationNo").checked && !document.getElementById("LoadCalculationYes").checked) {
        alert("Please select the CHECK BOX for 'Are Incoming power supply requirement and Load calculation considered?'");
        document.getElementById("LoadCalculationNo").focus();
        return false;
    }

    let LoadCalculationText = document.getElementById("LoadCalculationText");
    if (LoadCalculationText.value.trim() === "") {
        LoadCalculationText.classList.add("is-invalid");
        alert("Are Incoming power supply requirement and Load calculation considered? TEXT FIELD is required");
        LoadCalculationText.focus();
        return false;
    } else {
        LoadCalculationText.classList.remove("is-invalid");
    }

    //"Is Emergency Power Supply or UPS required?"
    if (!document.getElementById("UPSNo").checked && !document.getElementById("UPSYes").checked) {
        alert("Please select the CHECK BOX for 'Is Emergency Power Supply or UPS required?'.");
        document.getElementById("UPSNo").focus();
        return false;
    }

    let UPSText = document.getElementById("UPSText");
    if (UPSText.value.trim() === "") {
        UPSText.classList.add("is-invalid");
        alert("Is Emergency Power Supply or UPS required? TEXT FIELD is required");
        UPSText.focus();
        return false;
    } else {
        UPSText.classList.remove("is-invalid");
    }

    //"Is Circuit Breaker and Fuse Sizing done properly?"
    if (!document.getElementById("FuseSizingYes").checked && !document.getElementById("FuseSizingNo").checked) {
        alert("Please select the CHECK BOX for 'Is Circuit Breaker and Fuse Sizing done properly?'");
        document.getElementById("FuseSizingYes").focus();
        return false;
    }

    let FuseSizingText = document.getElementById("FuseSizingText");
    if (FuseSizingText.value.trim() === "") {
        FuseSizingText.classList.add("is-invalid");
        alert("Is Circuit Breaker and Fuse Sizing done properly? TEXT FIELD is required");
        FuseSizingText.focus();
        return false;
    } else {
        FuseSizingText.classList.remove("is-invalid");
    }

    //"Is cable type and specification selected properly like shielded, flexible, M12, M8, D coded, X coded based on the application?"
    if (!document.getElementById("ShieldedNo").checked && !document.getElementById("ShieldedYes").checked) {
        alert("Please select the CHECK BOX for 'Is cable type and specification selected properly like shielded, flexible, M12, M8, D coded, X coded based on the application?'.");
        document.getElementById("ShieldedNo").focus();
        return false;
    }

    let ShieldedText = document.getElementById("ShieldedText");
    if (ShieldedText.value.trim() === "") {
        ShieldedText.classList.add("is-invalid");
        alert("Is cable type and specification selected properly like shielded, flexible, M12, M8, D coded, X coded based on the application? TEXT FIELD is required");
        ShieldedText.focus();
        return false;
    } else {
        ShieldedText.classList.remove("is-invalid");
    }

    //"Is cable routing and management plan completed along with mechanical design team?"
    if (!document.getElementById("MechDesignNo").checked && !document.getElementById("MechDesignYes").checked) {
        alert("Please select the CHECK BOX for 'Is cable routing and management plan completed along with mechanical design team?'");
        document.getElementById("MechDesignNo").focus();
        return false;
    }

    let MechDesignText = document.getElementById("MechDesignText");
    if (MechDesignText.value.trim() === "") {
        MechDesignText.classList.add("is-invalid");
        alert("Is cable routing and management plan completed along with mechanical design team? TEXT FIELD is required");
        MechDesignText.focus();
        return false;
    } else {
        MechDesignText.classList.remove("is-invalid");
    }

    //"Is wiring and labelling considered as per standard?"
    if (!document.getElementById("WiringNo").checked && !document.getElementById("WiringYes").checked) {
        alert("Please select the CHECK BOX for 'Is wiring and labelling considered as per standard?'");
        document.getElementById("WiringNo").focus();
        return false;
    }

    let WiringText = document.getElementById("WiringText");
    if (WiringText.value.trim() === "") {
        WiringText.classList.add("is-invalid");
        alert("Is wiring and labelling considered as per standard? TEXT FIELD is required");
        WiringText.focus();
        return false;
    } else {
        WiringText.classList.remove("is-invalid");
    }

    //"Is clearance consider between High voltage and communication cable?"
    if (!document.getElementById("ClearanceNo").checked && !document.getElementById("ClearanceYes").checked) {
        alert("Please select the CHECK BOX for 'Is clearance consider between High voltage and communication cable?'.");
        document.getElementById("ClearanceNo").focus();
        return false;
    }

    let ClearanceText = document.getElementById("ClearanceText");
    if (ClearanceText.value.trim() === "") {
        ClearanceText.classList.add("is-invalid");
        alert("Is clearance consider between High voltage and communication cable? TEXT FIELD is required");
        ClearanceText.focus();
        return false;
    } else {
        ClearanceText.classList.remove("is-invalid");
    }

    //"Is compliance with standard considered?"
    if (!document.getElementById("ComplianceNo").checked && !document.getElementById("ComplianceYes").checked) {
        alert("Please select the CHECK BOX for 'Is compliance with standard considered?'.");
        document.getElementById("ComplianceNo").focus();
        return false;
    }

    let ComplianceText = document.getElementById("ComplianceText");
    if (ComplianceText.value.trim() === "") {
        ComplianceText.classList.add("is-invalid");
        alert("Is compliance with standard considered? TEXT FIELD is required");
        ComplianceText.focus();
        return false;
    } else {
        ComplianceText.classList.remove("is-invalid");
    }

    //"Is GA and IGA drawing designed properly?"
    if (!document.getElementById("IGANo").checked && !document.getElementById("IGAYes").checked) {
        alert("Please select the CHECK BOX for 'Is GA and IGA drawing designed properly?'.");
        document.getElementById("IGANo").focus();
        return false;
    }

    let IGAText = document.getElementById("IGAText");
    if (IGAText.value.trim() === "") {
        IGAText.classList.add("is-invalid");
        alert("Is GA and IGA drawing designed properly? TEXT FIELD is required");
        IGAText.focus();
        return false;
    } else {
        IGAText.classList.remove("is-invalid");
    }

    //"Is Estop,LC, Gate switch and safety relays considered correctly?"
    if (!document.getElementById("EstopNo").checked && !document.getElementById("EstopYes").checked) {
        alert("Please select the CHECK BOX for 'Is Estop,LC, Gate switch and safety relays considered correctly?'.");
        document.getElementById("EstopNo").focus();
        return false;
    }

    let EstopText = document.getElementById("EstopText");
    if (EstopText.value.trim() === "") {
        EstopText.classList.add("is-invalid");
        alert("Is Estop,LC, Gate switch and safety relays considered correctly? TEXT FIELD is required");
        EstopText.focus();
        return false;
    } else {
        EstopText.classList.remove("is-invalid");
    }

    //"Is Circuit Isolation Points designed correctly?"
    if (!document.getElementById("IsolationNo").checked && !document.getElementById("IsolationYes").checked) {
        alert("Please select the CHECK BOX for 'Is Circuit Isolation Points designed correctly?'.");
        document.getElementById("IsolationNo").focus();
        return false;
    }

    let IsolationText = document.getElementById("IsolationText");
    if (IsolationText.value.trim() === "") {
        IsolationText.classList.add("is-invalid");
        alert("Is Circuit Isolation Points designed correctly? TEXT FIELD is required");
        IsolationText.focus();
        return false;
    } else {
        IsolationText.classList.remove("is-invalid");
    }

    //"Is overload, Leakage current detection switchgear items considered?"
    if (!document.getElementById("LeakageNo").checked && !document.getElementById("LeakageYes").checked) {
        alert("Please select the CHECK BOX for 'Is overload, Leakage current detection switchgear items considered?'.");
        document.getElementById("LeakageNo").focus();
        return false;
    }

    let LeakageText = document.getElementById("LeakageText");
    if (LeakageText.value.trim() === "") {
        LeakageText.classList.add("is-invalid");
        alert("Is overload, Leakage current detection switchgear items considered? TEXT FIELD is required");
        LeakageText.focus();
        return false;
    } else {
        LeakageText.classList.remove("is-invalid");
    }

    //"Is sil4 & Ple considered for Robotics application and Sil3 &Pld considered for other application?"
    if (!document.getElementById("RoboticsNo").checked && !document.getElementById("RoboticsYes").checked) {
        alert("Please select the CHECK BOX for 'Is sil4 & Ple considered for Robotics application and Sil3 &Pld considered for other application?'.");
        document.getElementById("RoboticsNo").focus();
        return false;
    }

    let RoboticsText = document.getElementById("RoboticsText");
    if (RoboticsText.value.trim() === "") {
        RoboticsText.classList.add("is-invalid");
        alert("Is sil4 & Ple considered for Robotics application and Sil3 &Pld considered for other application? TEXT FIELD is required");
        RoboticsText.focus();
        return false;
    } else {
        RoboticsText.classList.remove("is-invalid");
    }

    //"Are PLC Brand and Model Selection and memory capacity selected properly?"
    if (!document.getElementById("PLCNo").checked && !document.getElementById("PLCYes").checked) {
        alert("Please select the CHECK BOX for 'Are PLC Brand and Model Selection and memory capacity selected properly?'.");
        document.getElementById("PLCNo").focus();
        return false;
    }

    let PLCText = document.getElementById("PLCText");
    if (PLCText.value.trim() === "") {
        PLCText.classList.add("is-invalid");
        alert("Are PLC Brand and Model Selection and memory capacity selected properly? TEXT FIELD is required");
        PLCText.focus();
        return false;
    } else {
        PLCText.classList.remove("is-invalid");
    }

    //"Is Input & Output module qty consider as per the requirement? And considered 20% spare"
    if (!document.getElementById("IONo").checked && !document.getElementById("IOYes").checked) {
        alert("Please select the CHECK BOX for 'Is Input & Output module qty consider as per the requirement? And considered 20% spare'.");
        document.getElementById("IONo").focus();
        return false;
    }

    let IOText = document.getElementById("IOText");
    if (IOText.value.trim() === "") {
        IOText.classList.add("is-invalid");
        alert("Is Input & Output module qty consider as per the requirement? And considered 20% spare TEXT FIELD is required");
        IOText.focus();
        return false;
    } else {
        IOText.classList.remove("is-invalid");
    }

    //"Is system architecture developed as per the customer requirement and verified with standard selection tools Like Siemens TIA, Rockwell IAB, Mitsubishi selection tools and verified with software"
    if (!document.getElementById("ArchitectureYes").checked && !document.getElementById("ArchitectureNo").checked) {
        alert("Please select the CHECK BOX for 'Is system architecture developed as per the customer requirement and verified with standard selection tools Like Siemens TIA, Rockwell IAB, Mitsubishi selection tools and verified with software'.");
        document.getElementById("ArchitectureYes").focus();
        return false;
    }

    let ArchitectureText = document.getElementById("ArchitectureText");
    if (ArchitectureText.value.trim() === "") {
        ArchitectureText.classList.add("is-invalid");
        alert("Is system architecture developed as per the customer requirement and verified with standard selection tools Like Siemens TIA, Rockwell IAB, Mitsubishi selection tools and verified with software TEXT FIELD is required");
        ArchitectureText.focus();
        return false;
    } else {
        ArchitectureText.classList.remove("is-invalid");
    }

    //"Is Analogue, communication and special module considered properly as per the project requirement?"
    if (!document.getElementById("AnalogueYes").checked && !document.getElementById("AnalogueNo").checked) {
        alert("Please select the CHECK BOX for 'Is Analogue, communication and special module considered properly as per the project requirement?'.");
        document.getElementById("AnalogueYes").focus();
        return false;
    }

    let AnalogueText = document.getElementById("AnalogueText");
    if (AnalogueText.value.trim() === "") {
        AnalogueText.classList.add("is-invalid");
        alert("Is Analogue, communication and special module considered properly as per the project requirement? TEXT FIELD is required");
        AnalogueText.focus();
        return false;
    } else {
        AnalogueText.classList.remove("is-invalid");
    }

    //"Is HMI screen size and Qty selected as per the customer requirement?"
    if (!document.getElementById("HMINo").checked && !document.getElementById("HMIYes").checked) {
        alert("Please select the CHECK BOX for 'Is HMI screen size and Qty selected as per the customer requirement?'.");
        document.getElementById("HMINo").focus();
        return false;
    }

    let HMIText = document.getElementById("HMIText");
    if (HMIText.value.trim() === "") {
        HMIText.classList.add("is-invalid");
        alert("Is HMI screen size and Qty selected as per the customer requirement? TEXT FIELD is required");
        HMIText.focus();
        return false;
    } else {
        HMIText.classList.remove("is-invalid");
    }

    //"Is OPC module or other communication module considered?"
    if (!document.getElementById("OPCNo").checked && !document.getElementById("OPCYes").checked) {
        alert("Please select the CHECK BOX for 'Is OPC module or other communication module considered?'.");
        document.getElementById("OPCNo").focus();
        return false;
    }

    let OPCText = document.getElementById("OPCText");
    if (OPCText.value.trim() === "") {
        OPCText.classList.add("is-invalid");
        alert("Is OPC module or other communication module considered? TEXT FIELD is required");
        OPCText.focus();
        return false;
    } else {
        OPCText.classList.remove("is-invalid");
    }

    //"Is No of tags and Screens considered based on the requirement?"
    if (!document.getElementById("ScreensNo").checked && !document.getElementById("ScreensYes").checked) {
        alert("Please select the CHECK BOX for 'Is No of tags and Screens considered based on the requirement?'.");
        document.getElementById("ScreensNo").focus();
        return false;
    }

    let ScreensText = document.getElementById("ScreensText");
    if (ScreensText.value.trim() === "") {
        ScreensText.classList.add("is-invalid");
        alert("Is No of tags and Screens considered based on the requirement? TEXT FIELD is required");
        ScreensText.focus();
        return false;
    } else {
        ScreensText.classList.remove("is-invalid");
    }

    //"Is Communication Protocols Defined (e.g., Modbus, Profinet, OPC-UA)?"
    if (!document.getElementById("ProtocolsNo").checked && !document.getElementById("ProtocolsYes").checked) {
        alert("Please select the CHECK BOX for 'Is Communication Protocols Defined (e.g., Modbus, Profinet, OPC-UA)?'.");
        document.getElementById("ProtocolsNo").focus();
        return false;
    }

    let ProtocolsText = document.getElementById("ProtocolsText");
    if (ProtocolsText.value.trim() === "") {
        ProtocolsText.classList.add("is-invalid");
        alert("Is Communication Protocols Defined (e.g., Modbus, Profinet, OPC-UA)? TEXT FIELD is required");
        ProtocolsText.focus();
        return false;
    } else {
        ProtocolsText.classList.remove("is-invalid");
    }

    //"Is Network Topology Diagram Created? Like star, Ring"
    if (!document.getElementById("TopologyNo").checked && !document.getElementById("TopologyYes").checked) {
        alert("Please select the CHECK BOX for 'Is Network Topology Diagram Created? Like star, Ring'.");
        document.getElementById("TopologyNo").focus();
        return false;
    }

    let TopologyText = document.getElementById("TopologyText");
    if (TopologyText.value.trim() === "") {
        TopologyText.classList.add("is-invalid");
        alert("Is Network Topology Diagram Created? Like star, Ring TEXT FIELD is required");
        TopologyText.focus();
        return false;
    } else {
        TopologyText.classList.remove("is-invalid");
    }

    //"Is Ethernet Switches/Network Components Selected? Like managed and unmanged switches and No.of ports"
    if (!document.getElementById("EthernetNo").checked && !document.getElementById("EthernetYes").checked) {
        alert("Please select the CHECK BOX for 'Is Ethernet Switches/Network Components Selected? Like managed and unmanged switches and No.of ports'.");
        document.getElementById("EthernetNo").focus();
        return false;
    }

    let EthernetText = document.getElementById("EthernetText");
    if (EthernetText.value.trim() === "") {
        EthernetText.classList.add("is-invalid");
        alert("Is Ethernet Switches/Network Components Selected? Like managed and unmanged switches and No.of ports TEXT FIELD is required");
        EthernetText.focus();
        return false;
    } else {
        EthernetText.classList.remove("is-invalid");
    }

    //"Is data transfered speed & bandwidth requirement considered? Like 100Mbbs or 1Gbbs"
    if (!document.getElementById("BandwidthNo").checked && !document.getElementById("BandwidthYes").checked) {
        alert("Please select the CHECK BOX for 'Is data transfered speed & bandwidth requirement considered? Like 100Mbbs or 1Gbbs'.");
        document.getElementById("BandwidthNo").focus();
        return false;
    }

    let BandwidthText = document.getElementById("BandwidthText");
    if (BandwidthText.value.trim() === "") {
        BandwidthText.classList.add("is-invalid");
        alert("Is data transfered speed & bandwidth requirement considered? Like 100Mbbs or 1Gbbs TEXT FIELD is required");
        BandwidthText.focus();
        return false;
    } else {
        BandwidthText.classList.remove("is-invalid");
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
    titleCell.value = "ELECTRICAL DESIGN - CHECKLIST";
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
        ["Electrical Design", "Power Supply", "Are Incoming power supply requirement and Load calculation considered?",
            getCheck("LoadCalculationNo"), getCheck("LoadCalculationYes"), getValue("LoadCalculationText"), getValue("LoadCalculationRemarks")
        ],
        ["", "", "Is Emergency Power Supply or UPS required?",
            getCheck("UPSNo"), getCheck("UPSYes"), getValue("UPSText"), getValue("UPSRemarks")
        ],
        ["", "", "Is Circuit Breaker and Fuse Sizing done properly?",
            getCheck("FuseSizingYes"), getCheck("FuseSizingNo"), getValue("FuseSizingText"), getValue("FuseSizingRemarks")
        ],
        ["", "Wiring and Cables", "Is cable type and specification selected properly like shielded, flexible, M12, M8, D coded, X coded based on the application?",
            getCheck("ShieldedNo"), getCheck("ShieldedYes"), getValue("ShieldedText"), getValue("ShieldedRemarks")
        ],
        ["", "", "Is cable routing and management plan completed along with mechanical design team?",
            getCheck("MechDesignNo"), getCheck("MechDesignYes"), getValue("MechDesignText"), getValue("MechDesignRemarks")
        ],
        ["", "", "Is wiring and labelling considered as per standard?",
            getCheck("WiringNo"), getCheck("WiringYes"), getValue("WiringText"), getValue("WiringRemarks")
        ],
        ["", "", "Is clearance consider between High voltage and communication cable?",
            getCheck("ClearanceNo"), getCheck("ClearanceYes"), getValue("ClearanceText"), getValue("ClearanceRemarks")
        ],
        ["", "Panel Design", "Is compliance with standard considered?",
            getCheck("ComplianceNo"), getCheck("ComplianceYes"), getValue("ComplianceText"), getValue("ComplianceRemarks")
        ],
        ["", "", "Is GA and IGA drawing designed properly?",
            getCheck("IGANo"), getCheck("IGAYes"), getValue("IGAText"), getValue("IGARemarks")
        ],
        ["", "Safety consideration", "Is Estop,LC, Gate switch and safety relays considered correctly?",
            getCheck("EstopNo"), getCheck("EstopYes"), getValue("EstopText"), getValue("EstopRemarks")
        ],
        ["", "", "Is Circuit Isolation Points designed correctly?",
            getCheck("IsolationNo"), getCheck("IsolationYes"), getValue("IsolationText"), getValue("IsolationRemarks")
        ],
        ["", "", "Is overload, Leakage current detection switchgear items considered?",
            getCheck("LeakageNo"), getCheck("LeakageYes"), getValue("LeakageText"), getValue("LeakageRemarks")
        ],
        ["", "", "Is sil4 & Ple considered for Robotics application and Sil3 &Pld considered for other application?",
            getCheck("RoboticsNo"), getCheck("RoboticsYes"), getValue("RoboticsText"), getValue("RoboticsRemarks")
        ],
        ["PLC/HMI/IOT Design", "Hardware Selection", "Are PLC Brand and Model Selection and memory capacity selected properly?",
            getCheck("PLCNo"), getCheck("PLCYes"), getValue("PLCText"), getValue("PLCRemarks")
        ],
        ["", "", "Is Input & Output module qty consider as per the requirement? And considered 20% spare",
            getCheck("IONo"), getCheck("IOYes"), getValue("IOText"), getValue("IORemarks")
        ],
        ["", "", "Is system architecture developed as per the customer requirement and verified with standard selection tools Like Siemens TIA, Rockwell IAB, Mitsubishi selection tools and verified with software",
            getCheck("ArchitectureYes"), getCheck("ArchitectureNo"), getValue("ArchitectureText"), getValue("ArchitectureRemarks")
        ],
        ["", "", "Is Analogue, communication and special module considered properly as per the project requirement?",
            getCheck("AnalogueYes"), getCheck("AnalogueNo"), getValue("AnalogueText"), getValue("AnalogueRemarks")
        ],
        ["", "HMI & IOT integration", "Is HMI screen size and Qty selected as per the customer requirement?",
            getCheck("HMINo"), getCheck("HMIYes"), getValue("HMIText"), getValue("HMIRemarks")
        ],
        ["", "", "Is OPC module or other communication module considered?",
            getCheck("OPCNo"), getCheck("OPCYes"), getValue("OPCText"), getValue("OPCRemarks")
        ],
        ["", "", "Is No of tags and Screens considered based on the requirement?",
            getCheck("ScreensNo"), getCheck("ScreensYes"), getValue("ScreensText"), getValue("ScreensRemarks")
        ],
        ["", "HMI & IOT integration", "Is Communication Protocols Defined (e.g., Modbus, Profinet, OPC-UA)?",
            getCheck("ProtocolsNo"), getCheck("ProtocolsYes"), getValue("ProtocolsText"), getValue("ProtocolsRemarks")
        ],
        ["", "", "Is Network Topology Diagram Created? Like star, Ring",
            getCheck("TopologyNo"), getCheck("TopologyYes"), getValue("TopologyText"), getValue("TopologyRemarks")
        ],
        ["", "", "Is Ethernet Switches/Network Components Selected? Like managed and unmanged switches and No.of ports",
            getCheck("EthernetNo"), getCheck("EthernetYes"), getValue("EthernetText"), getValue("EthernetRemarks")
        ],
        ["", "", "Is data transfered speed & bandwidth requirement considered? Like 100Mbbs or 1Gbbs",
            getCheck("BandwidthNo"), getCheck("BandwidthYes"), getValue("BandwidthText"), getValue("BandwidthRemarks")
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
    let fileName = `ELECTRICAL_DESIGN_${currentDate}.xlsx`;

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
    setupCheckboxToggle("LoadCalculationNo", "LoadCalculationYes");
    setupCheckboxToggle("UPSNo", "UPSYes");
    setupCheckboxToggle("FuseSizingYes", "FuseSizingNo");
    setupCheckboxToggle("ShieldedNo", "ShieldedYes");
    setupCheckboxToggle("MechDesignNo", "MechDesignYes");
    setupCheckboxToggle("WiringNo", "WiringYes");
    setupCheckboxToggle("ClearanceNo", "ClearanceYes");
    setupCheckboxToggle("ComplianceNo", "ComplianceYes");
    setupCheckboxToggle("IGANo", "IGAYes");
    setupCheckboxToggle("EstopNo", "EstopYes");
    setupCheckboxToggle("IsolationNo", "IsolationYes");
    setupCheckboxToggle("LeakageNo", "LeakageYes");
    setupCheckboxToggle("RoboticsNo", "RoboticsYes");
    setupCheckboxToggle("PLCNo", "PLCYes");
    setupCheckboxToggle("IONo", "IOYes");
    setupCheckboxToggle("ArchitectureYes", "ArchitectureNo");
    setupCheckboxToggle("AnalogueYes", "AnalogueNo");
    setupCheckboxToggle("HMINo", "HMIYes");
    setupCheckboxToggle("OPCNo", "OPCYes");
    setupCheckboxToggle("ScreensNo", "ScreensYes");
    setupCheckboxToggle("ProtocolsNo", "ProtocolsYes");
    setupCheckboxToggle("TopologyNo", "TopologyYes");
    setupCheckboxToggle("EthernetNo", "EthernetYes");
    setupCheckboxToggle("BandwidthNo", "BandwidthYes");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validateEleDesignForm()) {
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
            { content: "ELECTRICAL DESIGN- CHECKLIST", styles: { halign: 'center', fontStyle: 'bold', fontSize: 14, valign: 'middle' } },
            { content: "Document No: DC / R / 126\nOrigin Date: 03.04.2025\nRevision No: 02\nRevision Date: 03.04.2025", styles: { halign: 'left', fontSize: 10 } }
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
            { content: "Electrical Design", rowSpan: 13 },
            { content: "Power Supply", rowSpan: 3 },
            "Are Incoming power supply requirement and Load calculation considered?",
            getCheck("LoadCalculationNo"),
            getCheck("LoadCalculationYes"),
            getValue("LoadCalculationText"),
            getValue("LoadCalculationRemarks")
        ],
        [
            "Is Emergency Power Supply or UPS required?",
            getCheck("UPSNo"),
            getCheck("UPSYes"),
            getValue("UPSText"),
            getValue("UPSRemarks")
        ],
        [
            "Is Circuit Breaker and Fuse Sizing done properly?",
            getCheck("FuseSizingYes"),
            getCheck("FuseSizingNo"),
            getValue("FuseSizingText"),
            getValue("FuseSizingRemarks")
        ],
        [
            { content: "Wiring and Cables", rowSpan: 4 },
            "Is cable type and specification selected properly like shielded, flexible, M12, M8, D coded, X coded based on the application?",
            getCheck("ShieldedNo"),
            getCheck("ShieldedYes"),
            getValue("ShieldedText"),
            getValue("ShieldedRemarks")
        ],
        [
            "Is cable routing and management plan completed along with mechanical design team?",
            getCheck("MechDesignNo"),
            getCheck("MechDesignYes"),
            getValue("MechDesignText"),
            getValue("MechDesignRemarks")
        ],
        [
            "Is wiring and labelling considered as per standard?",
            getCheck("WiringNo"),
            getCheck("WiringYes"),
            getValue("WiringText"),
            getValue("WiringRemarks")
        ],
        [
            "Is clearance consider between High voltage and communication cable?",
            getCheck("ClearanceNo"),
            getCheck("ClearanceYes"),
            getValue("ClearanceText"),
            getValue("ClearanceRemarks")
        ],
        [
            { content: "Panel Design", rowSpan: 2 },
            "Is compliance with standard considered?",
            getCheck("ComplianceNo"),
            getCheck("ComplianceYes"),
            getValue("ComplianceText"),
            getValue("ComplianceRemarks")
        ],
        [
            "Is GA and IGA drawing designed properly?",
            getCheck("IGANo"),
            getCheck("IGAYes"),
            getValue("IGAText"),
            getValue("IGARemarks")
        ],
        [
            { content: "Safety consideration", rowSpan: 4 },
            "Is Estop,LC, Gate switch and safety relays considered correctly?",
            getCheck("EstopNo"),
            getCheck("EstopYes"),
            getValue("EstopText"),
            getValue("EstopRemarks")
        ],
        [
            "Is Circuit Isolation Points designed correctly?",
            getCheck("IsolationNo"),
            getCheck("IsolationYes"),
            getValue("IsolationText"),
            getValue("IsolationRemarks")
        ],
        [
            "Is overload, Leakage current detection switchgear items considered?",
            getCheck("LeakageNo"),
            getCheck("LeakageYes"),
            getValue("LeakageText"),
            getValue("LeakageRemarks")
        ],
        [
            "Is sil4 & Ple considered for Robotics application and Sil3 &Pld considered for other application?",
            getCheck("RoboticsNo"),
            getCheck("RoboticsYes"),
            getValue("RoboticsText"),
            getValue("RoboticsRemarks")
        ],
        [
            { content: "PLC/HMI/IOT Design", rowSpan: 11 },
            { content: "Hardware Selection", rowSpan: 4 },
            "Are PLC Brand and Model Selection and memory capacity selected properly?",
            getCheck("PLCNo"),
            getCheck("PLCYes"),
            getValue("PLCText"),
            getValue("PLCRemarks")
        ],
        [
            "Is Input & Output module qty consider as per the requirement? And considered 20% spare",
            getCheck("IONo"),
            getCheck("IOYes"),
            getValue("IOText"),
            getValue("IORemarks")
        ],
        [
            "Is system architecture developed as per the customer requirement and verified with standard selection tools Like Siemens TIA, Rockwell IAB, Mitsubishi selection tools and verified with software",
            getCheck("ArchitectureYes"),
            getCheck("ArchitectureNo"),
            getValue("ArchitectureText"),
            getValue("ArchitectureRemarks")
        ],
        [
            "Is Analogue, communication and special module considered properly as per the project requirement?",
            getCheck("AnalogueYes"),
            getCheck("AnalogueNo"),
            getValue("AnalogueText"),
            getValue("AnalogueRemarks")
        ],
        [
            { content: "HMI & IOT integration", rowSpan: 3 },
            "Is HMI screen size and Qty selected as per the customer requirement?",
            getCheck("HMINo"),
            getCheck("HMIYes"),
            getValue("HMIText"),
            getValue("HMIRemarks")
        ],
        [
            "Is OPC module or other communication module considered?",
            getCheck("OPCNo"),
            getCheck("OPCYes"),
            getValue("OPCText"),
            getValue("OPCRemarks")
        ],
        [
            "Is No of tags and Screens considered based on the requirement?",
            getCheck("ScreensNo"),
            getCheck("ScreensYes"),
            getValue("ScreensText"),
            getValue("ScreensRemarks")
        ],
        [
            { content: "Network and Communication", rowSpan: 4 },
            "Is Communication Protocols Defined (e.g., Modbus, Profinet, OPC-UA)?",
            getCheck("ProtocolsNo"),
            getCheck("ProtocolsYes"),
            getValue("ProtocolsText"),
            getValue("ProtocolsRemarks")
        ],
        [
            "Is Network Topology Diagram Created? Like star, Ring",
            getCheck("TopologyNo"),
            getCheck("TopologyYes"),
            getValue("TopologyText"),
            getValue("TopologyRemarks")
        ],
        [
            "Is Ethernet Switches/Network Components Selected? Like managed and unmanged switches and No.of ports",
            getCheck("EthernetNo"),
            getCheck("EthernetYes"),
            getValue("EthernetText"),
            getValue("EthernetRemarks")
        ],
        [
            "Is data transfered speed & bandwidth requirement considered? Like 100Mbbs or 1Gbbs	",
            getCheck("BandwidthNo"),
            getCheck("BandwidthYes"),
            getValue("BandwidthText"),
            getValue("BandwidthRemarks")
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
    let fileName = `ELECTRICAL_DESIGN_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}