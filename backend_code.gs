
/**
 * GOOGLE APPS SCRIPT BACKEND FOR SARASWATI PUJA
 * 
 * SETUP INSTRUCTIONS:
 * 1. Create Google Sheet with headers: Receipt No, Name, Mobile, Amount, Screenshot Link, Date, Status
 * 2. Extensions > Apps Script > Paste this code
 * 3. Replace YOUR_FOLDER_ID_HERE with a Google Drive folder ID
 * 4. Deploy > New Deployment > Web App > Execute as: Me, Access: Anyone
 */

const SHEET_NAME = "Donations";
const FOLDER_ID = "1yaiRT8HHCFF8SS_gea8NdOgFY8h1fVDa"; 

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    
    // Auto headers if empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Receipt No", "Name", "Mobile", "Amount", "Screenshot Link", "Date", "Status"]);
    }
    
    // Receipt generation
    const lastRow = sheet.getLastRow();
    const receiptNo = "SP-" + (1000 + lastRow);
    const dateStr = new Date().toLocaleDateString('hi-IN');
    
    // File Upload handling
    let fileUrl = "";
    if (data.file && data.file.includes("base64")) {
      const folder = DriveApp.getFolderById(FOLDER_ID);
      const splitData = data.file.split(",");
      const contentType = splitData[0].match(/:(.*?);/)[1];
      const base64Data = splitData[1];
      const blob = Utilities.newBlob(Utilities.base64Decode(base64Data), contentType, receiptNo + "_payment.png");
      const file = folder.createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      fileUrl = file.getUrl();
    }
    
    const rowData = [receiptNo, data.name, data.mobile, data.amount, fileUrl, dateStr, "Pending"];
    sheet.appendRow(rowData);
    
    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      receiptNo: receiptNo,
      date: dateStr,
      fileUrl: fileUrl
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) return ContentService.createTextOutput("[]").setMimeType(ContentService.MimeType.JSON);
    
    const data = sheet.getDataRange().getValues();
    const headers = data.shift(); // Remove headers
    
    const jsonData = data.map(row => {
      let obj = {};
      headers.forEach((header, i) => {
        // Map to camelCase keys for frontend compatibility
        let key = header.toLowerCase().replace(/\s+/g, '');
        if (key === 'receiptno') key = 'receiptNo';
        if (key === 'screenshotlink') key = 'screenshotLink';
        obj[key] = row[i];
      });
      return obj;
    });
    
    // Return only Approved ones for public list
    const approved = jsonData.filter(item => item.status === "Approved");
    
    return ContentService.createTextOutput(JSON.stringify(approved))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService.createTextOutput("[]").setMimeType(ContentService.MimeType.JSON);
  }
}
