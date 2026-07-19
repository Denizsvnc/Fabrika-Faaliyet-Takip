import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';

export const exportToExcel = async (rows) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Tablo 3');

  // Add the title row
  worksheet.mergeCells('A1:F1');
  const titleCell = worksheet.getCell('A1');
  titleCell.value = 'Üretim Operasyon Bildirimleri';
  titleCell.font = { bold: true };
  titleCell.alignment = { horizontal: 'center', vertical: 'middle' };
  titleCell.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFEAECF0' } // Light gray-blue
  };
  titleCell.border = {
    top: { style: 'thin' },
    left: { style: 'thin' },
    bottom: { style: 'thin' },
    right: { style: 'thin' }
  };

  // Add Headers
  const headers = ['Kayıt No', 'Başlangıç', 'Bitiş', 'Toplam Süre (Saat)', 'Statü', 'Duruş Nedeni'];
  const headerRow = worksheet.addRow(headers);

  headerRow.eachCell((cell) => {
    cell.font = { bold: true };
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFE2E2E2' } // Light gray
    };
    cell.border = {
      top: { style: 'thin' },
      left: { style: 'thin' },
      bottom: { style: 'thin' },
      right: { style: 'thin' }
    };
  });

  // Add Data
  rows.forEach(row => {
    const baslangic = row.baslangic ? new Date(row.baslangic) : '';
    const bitis = row.bitis ? new Date(row.bitis) : '';

    // Format dates manually for Excel or pass Date objects
    // The screenshot has "5/23/20 7:30" format. ExcelJS can format dates.

    const dataRow = worksheet.addRow([
      row.kayitNo,
      baslangic,
      bitis,
      row.toplamSure || '-',
      row.statu,
      row.durusNedeni || ''
    ]);

    dataRow.eachCell((cell, colNumber) => {
      // Light blue background for data rows
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFDAE3F3' }
      };
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' }
      };

      // Date formatting for columns B and C
      if ((colNumber === 2 || colNumber === 3) && cell.value) {
        cell.numFmt = 'm/d/yy h:mm';
      }
    });
  });

  // Adjust column widths
  worksheet.getColumn(1).width = 10; // Kayıt No
  worksheet.getColumn(2).width = 18; // Başlangıç
  worksheet.getColumn(3).width = 18; // Bitiş
  worksheet.getColumn(4).width = 20; // Toplam Süre
  worksheet.getColumn(5).width = 15; // Statü
  worksheet.getColumn(6).width = 25; // Duruş Nedeni

  // Generate Buffer and Save
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  saveAs(blob, 'uretim_operasyon_bildirimleri.xlsx');
};
