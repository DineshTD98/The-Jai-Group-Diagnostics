import Papa from 'papaparse';
import * as XLSX from 'xlsx';

export function exportToCSV(data, filename = 'export') {
  if (!data || data.length === 0) return;
  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportToExcel(data, filename = 'export') {
  if (!data || data.length === 0) return;
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Data');
  XLSX.writeFile(workbook, `${filename}_${new Date().toISOString().split('T')[0]}.xlsx`);
}

export function parseImportFile(file, onComplete) {
  if (!file) return;

  const fileName = file.name.toLowerCase();

  if (fileName.endsWith('.csv')) {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        onComplete(results.data);
      },
      error: (err) => {
        alert(`Error parsing CSV file: ${err.message}`);
      }
    });
  } else if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls')) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const json = XLSX.utils.sheet_to_json(worksheet, { defval: '' });
        onComplete(json);
      } catch (err) {
        alert(`Error parsing Excel file: ${err.message}`);
      }
    };
    reader.readAsArrayBuffer(file);
  } else {
    alert('Unsupported file format. Please upload a .csv, .xlsx, or .xls file.');
  }
}
