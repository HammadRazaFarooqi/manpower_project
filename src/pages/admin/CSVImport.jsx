import { useState } from 'react';
import { UploadCloud, FileSpreadsheet, Check, AlertCircle, RefreshCw } from 'lucide-react';
import Papa from 'papaparse';
import toast from 'react-hot-toast';
import { bulkImportJobs } from '../../utils/db';
import './AdminPages.css';

export default function CSVImport() {
  const [data, setData] = useState([]);
  const [headers, setHeaders] = useState([]);
  const [errors, setErrors] = useState([]);
  const [importing, setImporting] = useState(false);
  const [isDrag, setIsDrag] = useState(false);

  const processCSV = (file) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (!results.data || results.data.length === 0) {
          toast.error('The CSV file is empty or invalid.');
          return;
        }

        const reqFields = ['title', 'category', 'country'];
        const foundHeaders = Object.keys(results.data[0]).map(h => h.trim().toLowerCase());
        const missing = reqFields.filter(f => !foundHeaders.includes(f));

        if (missing.length > 0) {
          setErrors([`Missing required columns: ${missing.join(', ')}`]);
          setData([]);
          setHeaders([]);
          return;
        }

        const formatted = results.data.map((row, idx) => {
          const cleanRow = {};
          Object.keys(row).forEach(k => { cleanRow[k.trim().toLowerCase()] = row[k].trim(); });
          
          return {
            _index: idx + 1,
            title: cleanRow.title || '',
            trade: cleanRow.category || '',
            description: cleanRow.description || '',
            age: cleanRow.age || '',
            salary: cleanRow.salary || '',
            country: cleanRow.country || '',
            city: cleanRow.city || '',
            experience: cleanRow.experience || '',
            gender: cleanRow.gender || '',
            active: true,
          };
        });

        const validationErrs = [];
        formatted.forEach(r => {
          if (!r.title) validationErrs.push(`Row ${r._index}: Missing title`);
          if (!r.country) validationErrs.push(`Row ${r._index}: Missing country`);
        });

        setHeaders(Object.keys(formatted[0]).filter(k => k !== '_index'));
        setData(formatted);
        setErrors(validationErrs);
        if (validationErrs.length === 0) toast.success(`Loaded ${formatted.length} valid jobs.`);
        else toast.error(`Loaded with ${validationErrs.length} errors.`);
      },
      error: () => toast.error('Failed to parse CSV file.'),
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDrag(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'text/csv' || file?.name.endsWith('.csv')) {
      processCSV(file);
    } else {
      toast.error('Please upload a valid CSV file.');
    }
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) processCSV(file);
  };

  const startImport = async () => {
    if (data.length === 0 || errors.length > 0) return;
    setImporting(true);
    try {
      const jobsToImport = data.map(({ _index, ...rest }) => rest);
      await bulkImportJobs(jobsToImport);
      toast.success(`Successfully imported ${jobsToImport.length} jobs!`);
      setData([]);
      setHeaders([]);
    } catch {
      toast.error('Failed to import jobs to database.');
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Bulk Import Jobs</h1>
          <p className="admin-page-sub">Upload a CSV file to add multiple jobs at once.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: 24, alignItems: 'start' }}>
        
        {/* Dropzone */}
        <div 
          className={`csv-drop-zone ${isDrag ? 'dragging' : ''}`}
          onDragOver={e => { e.preventDefault(); setIsDrag(true); }}
          onDragLeave={() => setIsDrag(false)}
          onDrop={handleDrop}
          onClick={() => document.getElementById('csv-upload').click()}
        >
          <input type="file" id="csv-upload" accept=".csv" onChange={handleFile} style={{ display: 'none' }} />
          <UploadCloud className="csv-drop-icon" />
          <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--dark)', marginBottom: 8 }}>Upload CSV File</h3>
          <p style={{ fontSize: 13, color: 'var(--mid)' }}>Drag and drop your file here, or click to browse.</p>
          <div style={{ marginTop: 24, textAlign: 'left', background: 'var(--white)', padding: 16, borderRadius: 'var(--radius-sm)', border: '1px solid #e2e8f0', fontSize: 12 }}>
            <strong>Required Columns:</strong><br/>
            <code>title</code>, <code>category</code>, <code>country</code><br/><br/>
            <strong>Optional Columns:</strong><br/>
            <code>description</code>, <code>age</code>, <code>salary</code>, <code>city</code>, <code>experience</code>, <code>gender</code>
          </div>
        </div>

        {/* Preview */}
        <div className="admin-table-card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--dark)' }}>Data Preview</h3>
              <p style={{ fontSize: 13, color: 'var(--mid)' }}>
                {data.length > 0 ? `${data.length} rows ready for import` : 'No file selected'}
              </p>
            </div>
            {data.length > 0 && errors.length === 0 && (
              <button className="btn btn-primary" onClick={startImport} disabled={importing}>
                {importing ? <><RefreshCw size={14} className="spinner"/> Importing...</> : <><Check size={14}/> Start Import</>}
              </button>
            )}
          </div>

          {errors.length > 0 && (
            <div style={{ background: '#fee2e2', color: '#dc2626', padding: '12px 16px', borderRadius: 'var(--radius-sm)', marginBottom: 20, fontSize: 13 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, marginBottom: 4 }}>
                <AlertCircle size={14}/> Validation Errors Found:
              </div>
              <ul style={{ paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 4 }}>
                {errors.slice(0, 5).map((e, i) => <li key={i}>{e}</li>)}
                {errors.length > 5 && <li>...and {errors.length - 5} more</li>}
              </ul>
              <p style={{ marginTop: 8, fontSize: 12, opacity: 0.8 }}>Please fix these errors in your CSV and upload again.</p>
            </div>
          )}

          {data.length > 0 ? (
            <div className="admin-table-wrap" style={{ maxHeight: 400, border: '1px solid #f1f5f9', borderRadius: 'var(--radius-sm)' }}>
              <table className="csv-preview-table">
                <thead>
                  <tr>
                    <th>Row</th>
                    {headers.map(h => <th key={h}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {data.slice(0, 10).map((row) => (
                    <tr key={row._index}>
                      <td style={{ color: 'var(--mid)' }}>{row._index}</td>
                      {headers.map(h => (
                        <td key={h}>{row[h] || <span style={{ color: '#cbd5e1' }}>—</span>}</td>
                      ))}
                    </tr>
                  ))}
                  {data.length > 10 && (
                    <tr>
                      <td colSpan={headers.length + 1} style={{ textAlign: 'center', color: 'var(--mid)', padding: 12 }}>
                        ... showing 10 of {data.length} rows ...
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--mid)' }}>
              <FileSpreadsheet size={48} style={{ opacity: 0.3, marginBottom: 16 }}/>
              <p>Your data preview will appear here.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
