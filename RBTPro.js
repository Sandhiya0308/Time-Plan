function validateRBTForm() {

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

    //"Verify the correct robot model and controller version"
    if (!document.getElementById("RobotModelNo").checked && !document.getElementById("RobotModelYes").checked) {
        alert("Please select the CHECK BOX for 'Verify the correct robot model and controller version'");
        document.getElementById("RobotModelNo").focus();
        return false;
    }

    let RobotModelText = document.getElementById("RobotModelText");
    if (RobotModelText.value.trim() === "") {
        RobotModelText.classList.add("is-invalid");
        alert("Verify the correct robot model and controller version TEXT FIELD is required");
        RobotModelText.focus();
        return false;
    } else {
        RobotModelText.classList.remove("is-invalid");
    }

    //"Ensure the software environment matches the real-world setup"
    if (!document.getElementById("RealWorldNo").checked && !document.getElementById("RealWorldYes").checked) {
        alert("Please select the CHECK BOX for 'Ensure the software environment matches the real-world setup'.");
        document.getElementById("RealWorldNo").focus();
        return false;
    }

    let RealWorldText = document.getElementById("RealWorldText");
    if (RealWorldText.value.trim() === "") {
        RealWorldText.classList.add("is-invalid");
        alert("Ensure the software environment matches the real-world setup TEXT FIELD is required");
        RealWorldText.focus();
        return false;
    } else {
        RealWorldText.classList.remove("is-invalid");
    }

    //"Import the correct 3D model of the workspace and fixtures"
    if (!document.getElementById("DModelYes").checked && !document.getElementById("DModelNo").checked) {
        alert("Please select the CHECK BOX for 'Import the correct 3D model of the workspace and fixtures'");
        document.getElementById("DModelYes").focus();
        return false;
    }

    let DModelText = document.getElementById("DModelText");
    if (DModelText.value.trim() === "") {
        DModelText.classList.add("is-invalid");
        alert("Import the correct 3D model of the workspace and fixtures TEXT FIELD is required");
        DModelText.focus();
        return false;
    } else {
        DModelText.classList.remove("is-invalid");
    }

    //"Check tool calibration and TCP (Tool Center Point) settings	"
    if (!document.getElementById("CalibrationNo").checked && !document.getElementById("CalibrationYes").checked) {
        alert("Please select the CHECK BOX for 'Check tool calibration and TCP (Tool Center Point) settings	'.");
        document.getElementById("CalibrationNo").focus();
        return false;
    }

    let CalibrationText = document.getElementById("CalibrationText");
    if (CalibrationText.value.trim() === "") {
        CalibrationText.classList.add("is-invalid");
        alert("Check tool calibration and TCP (Tool Center Point) settings	 TEXT FIELD is required");
        CalibrationText.focus();
        return false;
    } else {
        CalibrationText.classList.remove("is-invalid");
    }

    //"Ensure all waypoints are correctly placed and reachable"
    if (!document.getElementById("WayPointsNo").checked && !document.getElementById("WayPointsYes").checked) {
        alert("Please select the CHECK BOX for 'Ensure all waypoints are correctly placed and reachable'");
        document.getElementById("WayPointsNo").focus();
        return false;
    }

    let WayPointsText = document.getElementById("WayPointsText");
    if (WayPointsText.value.trim() === "") {
        WayPointsText.classList.add("is-invalid");
        alert("Ensure all waypoints are correctly placed and reachable TEXT FIELD is required");
        WayPointsText.focus();
        return false;
    } else {
        WayPointsText.classList.remove("is-invalid");
    }

    //"Validate motion paths to prevent collisions"
    if (!document.getElementById("MotionPathNo").checked && !document.getElementById("MotionPathYes").checked) {
        alert("Please select the CHECK BOX for 'Validate motion paths to prevent collisions'");
        document.getElementById("MotionPathNo").focus();
        return false;
    }

    let MotionPathText = document.getElementById("MotionPathText");
    if (MotionPathText.value.trim() === "") {
        MotionPathText.classList.add("is-invalid");
        alert("Validate motion paths to prevent collisions TEXT FIELD is required");
        MotionPathText.focus();
        return false;
    } else {
        MotionPathText.classList.remove("is-invalid");
    }

    //"Dress pack simulation validation"
    if (!document.getElementById("DressNo").checked && !document.getElementById("DressYes").checked) {
        alert("Please select the CHECK BOX for 'Dress pack simulation validation'");
        document.getElementById("DressNo").focus();
        return false;
    }

    let DressText = document.getElementById("DressText");
    if (DressText.value.trim() === "") {
        DressText.classList.add("is-invalid");
        alert("Dress pack simulation validation TEXT FIELD is required");
        DressText.focus();
        return false;
    } else {
        DressText.classList.remove("is-invalid");
    }

    //"Set appropriate speeds and accelerations for each movement"
    if (!document.getElementById("AccelerationNo").checked && !document.getElementById("AccelerationYes").checked) {
        alert("Please select the CHECK BOX for 'Set appropriate speeds and accelerations for each movement'.");
        document.getElementById("AccelerationNo").focus();
        return false;
    }

    let AccelerationText = document.getElementById("AccelerationText");
    if (AccelerationText.value.trim() === "") {
        AccelerationText.classList.add("is-invalid");
        alert("Set appropriate speeds and accelerations for each movement TEXT FIELD is required");
        AccelerationText.focus();
        return false;
    } else {
        AccelerationText.classList.remove("is-invalid");
    }

    //"Verify the correct motion type (linear, joint, or circular)"
    if (!document.getElementById("LinearNo").checked && !document.getElementById("LinearYes").checked) {
        alert("Please select the CHECK BOX for 'Verify the correct motion type (linear, joint, or circular)'.");
        document.getElementById("LinearNo").focus();
        return false;
    }

    let LinearText = document.getElementById("LinearText");
    if (LinearText.value.trim() === "") {
        LinearText.classList.add("is-invalid");
        alert("Verify the correct motion type (linear, joint, or circular) TEXT FIELD is required");
        LinearText.focus();
        return false;
    } else {
        LinearText.classList.remove("is-invalid");
    }

    //"Ensure smooth transitions between points"
    if (!document.getElementById("SmoothNo").checked && !document.getElementById("SmoothYes").checked) {
        alert("Please select the CHECK BOX for 'Ensure smooth transitions between points'.");
        document.getElementById("SmoothNo").focus();
        return false;
    }

    let SmoothText = document.getElementById("SmoothText");
    if (SmoothText.value.trim() === "") {
        SmoothText.classList.add("is-invalid");
        alert("Ensure smooth transitions between points TEXT FIELD is required");
        SmoothText.focus();
        return false;
    } else {
        SmoothText.classList.remove("is-invalid");
    }

    //"Perform collision detection and clearance checks"
    if (!document.getElementById("CollisionDetectNo").checked && !document.getElementById("CollisionDetectYes").checked) {
        alert("Please select the CHECK BOX for 'Perform collision detection and clearance checks'.");
        document.getElementById("CollisionDetectNo").focus();
        return false;
    }

    let CollisionDetectText = document.getElementById("CollisionDetectText");
    if (CollisionDetectText.value.trim() === "") {
        CollisionDetectText.classList.add("is-invalid");
        alert("Perform collision detection and clearance checks TEXT FIELD is required");
        CollisionDetectText.focus();
        return false;
    } else {
        CollisionDetectText.classList.remove("is-invalid");
    }

    //"Validate emergency stop functions and safety zones"
    if (!document.getElementById("SafetyZoneNo").checked && !document.getElementById("SafetyZoneYes").checked) {
        alert("Please select the CHECK BOX for 'Validate emergency stop functions and safety zones'.");
        document.getElementById("SafetyZoneNo").focus();
        return false;
    }

    let SafetyZoneText = document.getElementById("SafetyZoneText");
    if (SafetyZoneText.value.trim() === "") {
        SafetyZoneText.classList.add("is-invalid");
        alert("Validate emergency stop functions and safety zones TEXT FIELD is required");
        SafetyZoneText.focus();
        return false;
    } else {
        SafetyZoneText.classList.remove("is-invalid");
    }

    //"Check for workspace limitations and avoid singularities	"
    if (!document.getElementById("SingularitiesNo").checked && !document.getElementById("SingularitiesYes").checked) {
        alert("Please select the CHECK BOX for 'Check for workspace limitations and avoid singularities	'.");
        document.getElementById("SingularitiesNo").focus();
        return false;
    }

    let SingularitiesText = document.getElementById("SingularitiesText");
    if (SingularitiesText.value.trim() === "") {
        SingularitiesText.classList.add("is-invalid");
        alert("Check for workspace limitations and avoid singularities	 TEXT FIELD is required");
        SingularitiesText.focus();
        return false;
    } else {
        SingularitiesText.classList.remove("is-invalid");
    }

    //"Test digital and analog I/O signals"
    if (!document.getElementById("TestDigiNo").checked && !document.getElementById("TestDigiYes").checked) {
        alert("Please select the CHECK BOX for 'Test digital and analog I/O signals'.");
        document.getElementById("TestDigiNo").focus();
        return false;
    }

    let TestDigiText = document.getElementById("TestDigiText");
    if (TestDigiText.value.trim() === "") {
        TestDigiText.classList.add("is-invalid");
        alert("Test digital and analog I/O signals TEXT FIELD is required");
        TestDigiText.focus();
        return false;
    } else {
        TestDigiText.classList.remove("is-invalid");
    }

    //"Ensure proper handshaking with external devices"
    if (!document.getElementById("HandShakingNo").checked && !document.getElementById("HandShakingYes").checked) {
        alert("Please select the CHECK BOX for 'Ensure proper handshaking with external devices'.");
        document.getElementById("HandShakingNo").focus();
        return false;
    }

    let HandShakingText = document.getElementById("HandShakingText");
    if (HandShakingText.value.trim() === "") {
        HandShakingText.classList.add("is-invalid");
        alert("Ensure proper handshaking with external devices TEXT FIELD is required");
        HandShakingText.focus();
        return false;
    } else {
        HandShakingText.classList.remove("is-invalid");
    }

    //"Verify sensor integration (if applicable)"
    if (!document.getElementById("SensorIntYes").checked && !document.getElementById("SensorIntNo").checked) {
        alert("Please select the CHECK BOX for 'Verify sensor integration (if applicable)'.");
        document.getElementById("SensorIntYes").focus();
        return false;
    }

    let SensorIntText = document.getElementById("SensorIntText");
    if (SensorIntText.value.trim() === "") {
        SensorIntText.classList.add("is-invalid");
        alert("Verify sensor integration (if applicable) TEXT FIELD is required");
        SensorIntText.focus();
        return false;
    } else {
        SensorIntText.classList.remove("is-invalid");
    }

    //"Run the full program in simulation mode"
    if (!document.getElementById("FullProgNo").checked && !document.getElementById("FullProgYes").checked) {
        alert("Please select the CHECK BOX for 'Run the full program in simulation mode'.");
        document.getElementById("FullProgNo").focus();
        return false;
    }

    let FullProgText = document.getElementById("FullProgText");
    if (FullProgText.value.trim() === "") {
        FullProgText.classList.add("is-invalid");
        alert("Run the full program in simulation mode TEXT FIELD is required");
        FullProgText.focus();
        return false;
    } else {
        FullProgText.classList.remove("is-invalid");
    }

    //"Check for errors or unexpected behaviors"
    if (!document.getElementById("ErrorsNo").checked && !document.getElementById("ErrorsYes").checked) {
        alert("Please select the CHECK BOX for 'Check for errors or unexpected behaviors'.");
        document.getElementById("ErrorsNo").focus();
        return false;
    }

    let ErrorsText = document.getElementById("ErrorsText");
    if (ErrorsText.value.trim() === "") {
        ErrorsText.classList.add("is-invalid");
        alert("Check for errors or unexpected behaviors TEXT FIELD is required");
        ErrorsText.focus();
        return false;
    } else {
        ErrorsText.classList.remove("is-invalid");
    }

    //"Optimize cycle time while maintaining safety"
    if (!document.getElementById("CycleNo").checked && !document.getElementById("CycleYes").checked) {
        alert("Please select the CHECK BOX for 'Optimize cycle time while maintaining safety'");
        document.getElementById("CycleNo").focus();
        return false;
    }

    let CycleText = document.getElementById("CycleText");
    if (CycleText.value.trim() === "") {
        CycleText.classList.add("is-invalid");
        alert("Optimize cycle time while maintaining safety TEXT FIELD is required");
        CycleText.focus();
        return false;
    } else {
        CycleText.classList.remove("is-invalid");
    }

    //"Measure cycle time and identify bottlenecks"
    if (!document.getElementById("BottleNecksNo").checked && !document.getElementById("BottleNecksYes").checked) {
        alert("Please select the CHECK BOX for 'Measure cycle time and identify bottlenecks'.");
        document.getElementById("BottleNecksNo").focus();
        return false;
    }

    let BottleNecksText = document.getElementById("BottleNecksText");
    if (BottleNecksText.value.trim() === "") {
        BottleNecksText.classList.add("is-invalid");
        alert("Measure cycle time and identify bottlenecks TEXT FIELD is required");
        BottleNecksText.focus();
        return false;
    } else {
        BottleNecksText.classList.remove("is-invalid");
    }

    //"Optimize movements to reduce execution time without compromising safety"
    if (!document.getElementById("MovementsNo").checked && !document.getElementById("MovementsYes").checked) {
        alert("Please select the CHECK BOX for 'Optimize movements to reduce execution time without compromising safety'.");
        document.getElementById("MovementsNo").focus();
        return false;
    }

    let MovementsText = document.getElementById("MovementsText");
    if (MovementsText.value.trim() === "") {
        MovementsText.classList.add("is-invalid");
        alert("Optimize movements to reduce execution time without compromising safety TEXT FIELD is required");
        MovementsText.focus();
        return false;
    } else {
        MovementsText.classList.remove("is-invalid");
    }

    //"Balance loads and ensure process synchronization"
    if (!document.getElementById("BalLoadNo").checked && !document.getElementById("BalLoadYes").checked) {
        alert("Please select the CHECK BOX for 'Balance loads and ensure process synchronization'.");
        document.getElementById("BalLoadNo").focus();
        return false;
    }

    let BalLoadText = document.getElementById("BalLoadText");
    if (BalLoadText.value.trim() === "") {
        BalLoadText.classList.add("is-invalid");
        alert("Balance loads and ensure process synchronization TEXT FIELD is required");
        BalLoadText.focus();
        return false;
    } else {
        BalLoadText.classList.remove("is-invalid");
    }

    //"Document all system configurations and parameters"
    if (!document.getElementById("ParametersNo").checked && !document.getElementById("ParametersYes").checked) {
        alert("Please select the CHECK BOX for 'Document all system configurations and parameters'.");
        document.getElementById("ParametersNo").focus();
        return false;
    }

    let ParametersText = document.getElementById("ParametersText");
    if (ParametersText.value.trim() === "") {
        ParametersText.classList.add("is-invalid");
        alert("Document all system configurations and parameters TEXT FIELD is required");
        ParametersText.focus();
        return false;
    } else {
        ParametersText.classList.remove("is-invalid");
    }

    //"Train operators and maintenance personnel on safe robot operation"
    if (!document.getElementById("TrainOpeNo").checked && !document.getElementById("TrainOpeYes").checked) {
        alert("Please select the CHECK BOX for 'Train operators and maintenance personnel on safe robot operation'");
        document.getElementById("TrainOpeNo").focus();
        return false;
    }

    let TrainOpeText = document.getElementById("TrainOpeText");
    if (TrainOpeText.value.trim() === "") {
        TrainOpeText.classList.add("is-invalid");
        alert("Train operators and maintenance personnel on safe robot operation TEXT FIELD is required");
        TrainOpeText.focus();
        return false;
    } else {
        TrainOpeText.classList.remove("is-invalid");
    }

    //"Provide backup files for programs and configurations"
    if (!document.getElementById("BackUpNo").checked && !document.getElementById("BackUpYes").checked) {
        alert("Please select the CHECK BOX for 'Provide backup files for programs and configurations'.");
        document.getElementById("BackUpNo").focus();
        return false;
    }

    let BackUpText = document.getElementById("BackUpText");
    if (BackUpText.value.trim() === "") {
        BackUpText.classList.add("is-invalid");
        alert("Provide backup files for programs and configurations TEXT FIELD is required");
        BackUpText.focus();
        return false;
    } else {
        BackUpText.classList.remove("is-invalid");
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
    titleCell.value = "ROBOT PROGRAMMING OFFLINE - CHECKLIST";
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
        ["Robot programing", "Program Setup & Compatibility", "Verify the correct robot model and controller version",
            getCheck("RobotModelNo"), getCheck("RobotModelYes"), getValue("RobotModelText"), getValue("RobotModelRemarks")
        ],
        ["", "", "Ensure the software environment matches the real-world setup",
            getCheck("RealWorldNo"), getCheck("RealWorldYes"), getValue("RealWorldText"), getValue("RealWorldRemarks")
        ],
        ["", "", "Import the correct 3D model of the workspace and fixtures",
            getCheck("DModelYes"), getCheck("DModelNo"), getValue("DModelText"), getValue("DModelRemarks")
        ],
        ["", "Path Planning & Tooling", "Check tool calibration and TCP (Tool Center Point) settings",
            getCheck("CalibrationNo"), getCheck("CalibrationYes"), getValue("CalibrationText"), getValue("CalibrationRemarks")
        ],
        ["", "", "Ensure all waypoints are correctly placed and reachable",
            getCheck("WayPointsNo"), getCheck("WayPointsYes"), getValue("WayPointsText"), getValue("WayPointsRemarks")
        ],
        ["", "", "Validate motion paths to prevent collisions",
            getCheck("MotionPathNo"), getCheck("MotionPathYes"), getValue("MotionPathText"), getValue("MotionPathRemarks")
        ],
        ["", "", "Dress pack simulation validation",
            getCheck("DressNo"), getCheck("DressYes"), getValue("DressText"), getValue("DressRemarks")
        ],
        ["", "Speeds, Accelerations & Motion Types", "Set appropriate speeds and accelerations for each movement",
            getCheck("AccelerationNo"), getCheck("AccelerationYes"), getValue("AccelerationText"), getValue("AccelerationRemarks")
        ],
        ["", "", "Verify the correct motion type ",
            getCheck("LinearNo"), getCheck("LinearYes"), getValue("LinearText"), getValue("LinearRemarks")
        ],
        ["", "", "Ensure smooth transitions between points",
            getCheck("SmoothNo"), getCheck("SmoothYes"), getValue("SmoothText"), getValue("SmoothRemarks")
        ],
        ["", "Safety & Collision Avoidance", "Perform collision detection and clearance checks",
            getCheck("CollisionDetectNo"), getCheck("CollisionDetectYes"), getValue("CollisionDetectText"), getValue("CollisionDetectRemarks")
        ],
        ["", "", "Validate emergency stop functions and safety zones",
            getCheck("SafetyZoneNo"), getCheck("SafetyZoneYes"), getValue("SafetyZoneText"), getValue("SafetyZoneRemarks")
        ],
        ["", "", "Check for workspace limitations and avoid singularities",
            getCheck("SingularitiesNo"), getCheck("SingularitiesYes"), getValue("SingularitiesText"), getValue("SingularitiesRemarks")
        ],
        ["", "Input/Output (I/O) & Communication", "Test digital and analog I/O signals",
            getCheck("TestDigiNo"), getCheck("TestDigiYes"), getValue("TestDigiText"), getValue("TestDigiRemarks")
        ],
        ["", "", "Ensure proper handshaking with external devices",
            getCheck("HandShakingNo"), getCheck("HandShakingYes"), getValue("HandShakingText"), getValue("HandShakingRemarks")
        ],
        ["", "", "Verify sensor integration (if applicable)",
            getCheck("SensorIntNo"), getCheck("SensorIntYes"), getValue("SensorIntText"), getValue("SensorIntRemarks")
        ],
        ["", "Program Verification & Simulation", "Run the full program in simulation mode",
            getCheck("FullProgYes"), getCheck("FullProgNo"), getValue("FullProgText"), getValue("FullProgRemarks")
        ],
        ["", "", "Check for errors or unexpected behaviors",
            getCheck("ErrorsYes"), getCheck("ErrorsNo"), getValue("ErrorsText"), getValue("ErrorsRemarks")
        ],
        ["", "", "Optimize cycle time while maintaining safety",
            getCheck("CycleNo"), getCheck("CycleYes"), getValue("CycleText"), getValue("CycleRemarks")
        ],
        ["", "Cycle Time & Process Optimization", "Measure cycle time and identify bottlenecks",
            getCheck("BottleNecksNo"), getCheck("BottleNecksYes"), getValue("BottleNecksText"), getValue("BottleNecksRemarks")
        ],
        ["", "", "Optimize movements to reduce execution time without compromising safety",
            getCheck("MovementsNo"), getCheck("MovementsYes"), getValue("MovementsText"), getValue("MovementsRemarks")
        ],
        ["", "", "Balance loads and ensure process synchronization",
            getCheck("BalLoadNo"), getCheck("BalLoadYes"), getValue("BalLoadText"), getValue("BalLoadRemarks")
        ],
        ["", "Final Verification & Handover", "Document all system configurations and parameters",
            getCheck("ParametersNo"), getCheck("ParametersYes"), getValue("ParametersText"), getValue("ParametersRemarks")
        ],
        ["", "", "Train operators and maintenance personnel on safe robot operation",
            getCheck("TrainOpeNo"), getCheck("TrainOpeYes"), getValue("TrainOpeText"), getValue("TrainOpeRemarks")
        ],
        ["", "", "Provide backup files for programs and configurations",
            getCheck("BackUpNo"), getCheck("BackUpYes"), getValue("BackUpText"), getValue("BackUpRemarks")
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
    let fileName = `ROBOT_PROGRAM_Checklist_${currentDate}.xlsx`;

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
    setupCheckboxToggle("RobotModelNo", "RobotModelYes");
    setupCheckboxToggle("RealWorldNo", "RealWorldYes");
    setupCheckboxToggle("DModelYes", "DModelNo");
    setupCheckboxToggle("CalibrationNo", "CalibrationYes");
    setupCheckboxToggle("WayPointsNo", "WayPointsYes");
    setupCheckboxToggle("MotionPathNo", "MotionPathYes");
    setupCheckboxToggle("DressNo", "DressYes");
    setupCheckboxToggle("AccelerationNo", "AccelerationYes");
    setupCheckboxToggle("LinearNo", "LinearYes");
    setupCheckboxToggle("SmoothNo", "SmoothYes");
    setupCheckboxToggle("CollisionDetectNo", "CollisionDetectYes");
    setupCheckboxToggle("SafetyZoneNo", "SafetyZoneYes");
    setupCheckboxToggle("SingularitiesNo", "SingularitiesYes");
    setupCheckboxToggle("TestDigiNo", "TestDigiYes");
    setupCheckboxToggle("HandShakingNo", "HandShakingYes");
    setupCheckboxToggle("SensorIntYes", "SensorIntNo");
    setupCheckboxToggle("FullProgNo", "FullProgYes");
    setupCheckboxToggle("ErrorsNo", "ErrorsYes");
    setupCheckboxToggle("CycleNo", "CycleYes");
    setupCheckboxToggle("BottleNecksNo", "BottleNecksYes");
    setupCheckboxToggle("MovementsNo", "MovementsYes");
    setupCheckboxToggle("BalLoadNo", "BalLoadYes");
    setupCheckboxToggle("ParametersNo", "ParametersYes");
    setupCheckboxToggle("TrainOpeNo", "TrainOpeYes");
    setupCheckboxToggle("BackUpNo", "BackUpYes");
});

function Submit() {
    window.scrollTo(0, 0);

    setTimeout(() => {
        location.reload();
    }, 500);
}

async function saveAsPDF() {
    if (!validateRBTForm()) {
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
            { content: "ROBOT PROGRAMMING OFFLINE- CHECKLIST", styles: { halign: 'center', fontStyle: 'bold', fontSize: 14, valign: 'middle' } },
            { content: "Document No: DC / R / 127\nOrigin Date: 13.05.2025\nRevision No: 02\nRevision Date: 13.05.2025", styles: { halign: 'left', fontSize: 10 } }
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
            { content: "Robot programing", rowSpan: 10 },
            { content: "Program Setup & Compatibility", rowSpan: 3 },
            "Verify the correct robot model and controller version",
            getCheck("RobotModelNo"),
            getCheck("RobotModelYes"),
            getValue("RobotModelText"),
            getValue("RobotModelRemarks")
        ],
        [
            "Ensure the software environment matches the real-world setup",
            getCheck("RealWorldNo"),
            getCheck("RealWorldYes"),
            getValue("RealWorldText"),
            getValue("RealWorldRemarks")
        ],
        [
            "Import the correct 3D model of the workspace and fixtures",
            getCheck("DModelYes"),
            getCheck("DModelNo"),
            getValue("DModelText"),
            getValue("DModelRemarks")
        ],
        [
            { content: "Path Planning & Tooling", rowSpan: 4 },
            "Check tool calibration and TCP (Tool Center Point) settings",
            getCheck("CalibrationNo"),
            getCheck("CalibrationYes"),
            getValue("CalibrationText"),
            getValue("CalibrationRemarks")
        ],
        [
            "Ensure all waypoints are correctly placed and reachable",
            getCheck("WayPointsNo"),
            getCheck("WayPointsYes"),
            getValue("WayPointsText"),
            getValue("WayPointsRemarks")
        ],
        [
            "Validate motion paths to prevent collisions",
            getCheck("MotionPathNo"),
            getCheck("MotionPathYes"),
            getValue("MotionPathText"),
            getValue("MotionPathRemarks")
        ],
        [
            "Dress pack simulation validation",
            getCheck("DressNo"),
            getCheck("DressYes"),
            getValue("DressText"),
            getValue("DressRemarks")
        ],
        [
            { content: "Speeds, Accelerations & Motion Types", rowSpan: 3 },
            "Set appropriate speeds and accelerations for each movement",
            getCheck("AccelerationNo"),
            getCheck("AccelerationYes"),
            getValue("AccelerationText"),
            getValue("AccelerationRemarks")
        ],
        [
            "Verify the correct motion type (linear, joint, or circular)	",
            getCheck("LinearNo"),
            getCheck("LinearYes"),
            getValue("LinearText"),
            getValue("LinearRemarks")
        ],
        [
            "Ensure smooth transitions between points",
            getCheck("SmoothNo"),
            getCheck("SmoothYes"),
            getValue("SmoothText"),
            getValue("SmoothRemarks")
        ],
        [
            { content: "Robot programing", rowSpan: 15 },
            { content: "Safety & Collision Avoidance", rowSpan: 3 },
            "Perform collision detection and clearance checks",
            getCheck("CollisionDetectNo"),
            getCheck("CollisionDetectYes"),
            getValue("CollisionDetectText"),
            getValue("CollisionDetectRemarks")
        ],
        [
            "Validate emergency stop functions and safety zones	",
            getCheck("SafetyZoneNo"),
            getCheck("SafetyZoneYes"),
            getValue("SafetyZoneText"),
            getValue("SafetyZoneRemarks")
        ],
        [
            "Check for workspace limitations and avoid singularities",
            getCheck("SingularitiesNo"),
            getCheck("SingularitiesYes"),
            getValue("SingularitiesText"),
            getValue("SingularitiesRemarks")
        ],
        [
            { content: "Input/Output (I/O) & Communication", rowSpan: 3 },
            "Test digital and analog I/O signals",
            getCheck("TestDigiNo"),
            getCheck("TestDigiYes"),
            getValue("TestDigiText"),
            getValue("TestDigiRemarks")
        ],
        [
            "Ensure proper handshaking with external devices",
            getCheck("HandShakingNo"),
            getCheck("HandShakingYes"),
            getValue("HandShakingText"),
            getValue("HandShakingRemarks")
        ],
        [
            "Verify sensor integration (if applicable)",
            getCheck("SensorIntYes"),
            getCheck("SensorIntNo"),
            getValue("SensorIntText"),
            getValue("SensorIntRemarks")
        ],
        [
            { content: "Program Verification & Simulation", rowSpan: 3 },
            "Run the full program in simulation mode",
            getCheck("FullProgNo"),
            getCheck("FullProgYes"),
            getValue("FullProgText"),
            getValue("FullProgRemarks")
        ],
        [
            "Check for errors or unexpected behaviors",
            getCheck("ErrorsNo"),
            getCheck("ErrorsYes"),
            getValue("ErrorsText"),
            getValue("ErrorsRemarks")
        ],
        [
            "Optimize cycle time while maintaining safety",
            getCheck("CycleNo"),
            getCheck("CycleYes"),
            getValue("CycleText"),
            getValue("CycleRemarks")
        ],
        [
            { content: "Cycle Time & Process Optimization", rowSpan: 3 },
            "Measure cycle time and identify bottlenecks",
            getCheck("BottleNecksNo"),
            getCheck("BottleNecksYes"),
            getValue("BottleNecksText"),
            getValue("BottleNecksRemarks")
        ],
        [
            "Optimize movements to reduce execution time without compromising safety",
            getCheck("MovementsNo"),
            getCheck("MovementsYes"),
            getValue("MovementsText"),
            getValue("MovementsRemarks")
        ],
        [
            "Balance loads and ensure process synchronization",
            getCheck("BalLoadNo"),
            getCheck("BalLoadYes"),
            getValue("BalLoadText"),
            getValue("BalLoadRemarks")
        ],
        [
            { content: "Final Verification & Handover", rowSpan: 3 },
            "Document all system configurations and parameters",
            getCheck("ParametersNo"),
            getCheck("ParametersYes"),
            getValue("ParametersText"),
            getValue("ParametersRemarks")
        ],
        [
            "Train operators and maintenance personnel on safe robot operation",
            getCheck("TrainOpeNo"),
            getCheck("TrainOpeYes"),
            getValue("TrainOpeText"),
            getValue("TrainOpeRemarks")
        ],
        [
            "Provide backup files for programs and configurations",
            getCheck("BackUpNo"),
            getCheck("BackUpYes"),
            getValue("BackUpText"),
            getValue("BackUpRemarks")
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
    let fileName = `ROBOT_PROGRAM_${currentDate}.pdf`;
    doc.save(fileName);

    // Optionally show a success modal (like your Excel code)
    let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
    myModal.show();
}