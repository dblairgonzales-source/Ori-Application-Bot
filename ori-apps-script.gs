const SHEET_ID = "1ojAXmrRFaWds9-v7FwUmWDyG0pTQB8b9RgniX82Pk6w";
const FOLDER_ID = "1HgMNOSpCcXbFwA2UAVKdqLuzV_7Ytldq";

const COLUMNS = [
  "Timestamp",
  "Name",
  "Twitter",
  "Telegram",
  "Email",
  "Timezone",
  "Location",
  "Languages",
  "How They Found Us",
  "Primary Role",
  "Secondary Role",
  "Availability",
  "Work Type",
  "Weekly Rate",
  "Portfolio Link",
  "CV File",
  "Extra File",
];

// handles CORS preflight OPTIONS request from browser
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();

    // create header row if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(COLUMNS);
      sheet.getRange(1, 1, 1, COLUMNS.length)
        .setFontWeight("bold")
        .setBackground("#0d0d0d")
        .setFontColor("#f9f9f9");
      sheet.setFrozenRows(1);
    }

    // handle CV file upload if present
    let cvLink = "";
    if (data.cvBase64 && data.cvFileName) {
      cvLink = uploadFile(data.cvBase64, data.cvFileName, data.cvMimeType || "application/octet-stream", data.name);
    }

    // handle extra file upload if present
    let extraLink = "";
    if (data.extraBase64 && data.extraFileName) {
      extraLink = uploadFile(data.extraBase64, data.extraFileName, data.extraMimeType || "application/octet-stream", data.name + "_extra");
    }

    // write row
    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      data.name || "",
      data.twitter || "",
      data.telegram || "",
      data.email || "",
      data.timezone || "",
      data.location || "",
      data.languages || "",
      data.source || "",
      data.primaryRole || "",
      data.secondaryRole || "",
      data.availability || "",
      data.workType || "",
      data.rate || "",
      data.portfolioLink || "",
      cvLink,
      extraLink,
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function uploadFile(base64Data, fileName, mimeType, applicantName) {
  try {
    const folder = DriveApp.getFolderById(FOLDER_ID);
    const decoded = Utilities.base64Decode(base64Data);
    // get file extension from original filename
    const ext = fileName.includes(".") ? fileName.split(".").pop() : "";
    // rename using applicant name, fallback to original if no name
    const cleanName = applicantName
      ? applicantName.replace(/[^a-zA-Z0-9_\-]/g, "_")
      : fileName.replace(/\.[^/.]+$/, "");
    const newFileName = ext ? `${cleanName}.${ext}` : cleanName;
    const blob = Utilities.newBlob(decoded, mimeType, newFileName);
    const file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return file.getUrl();
  } catch (err) {
    return "upload failed: " + err.toString();
  }
}

function testConnection() {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
  Logger.log("Connected to sheet: " + sheet.getName());
  Logger.log("Folder: " + DriveApp.getFolderById(FOLDER_ID).getName());
}
