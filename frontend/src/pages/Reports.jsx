import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getReports, createReport } from '../api/client';
import styles from './Reports.module.css';

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', type: '', reportDate: '', file: null });
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      setLoading(true);
      const data = await getReports();
      setReports(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('name', formData.name);
      fd.append('type', formData.type);
      fd.append('reportDate', formData.reportDate);
      if (formData.file) fd.append('file', formData.file);
      await createReport(fd);
      setShowForm(false);
      setFormData({ name: '', type: '', reportDate: '', file: null });
      loadReports();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (d) => {
    if (!d) return '-';
    return new Date(d).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'UPLOADED': return styles.statusUploaded;
      case 'PROCESSING': return styles.statusProcessing;
      case 'COMPLETED': return styles.statusCompleted;
      default: return '';
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Medical Reports</h1>
        <button onClick={() => setShowForm(true)} className={styles.uploadBtn}>
          Upload Report
        </button>
      </div>

      {showForm && (
        <div className={styles.modal} onClick={() => setShowForm(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h2>Upload Report</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
              {error && <div className={styles.error}>{error}</div>}
              <div className={styles.field}>
                <label>Report Name</label>
                <input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Blood Report"
                  required
                />
              </div>
              <div className={styles.field}>
                <label>Report Type</label>
                <input
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  placeholder="e.g. Lab, Radiology, Pathology"
                  required
                />
              </div>
              <div className={styles.field}>
                <label>Report Date</label>
                <input
                  type="date"
                  value={formData.reportDate}
                  onChange={(e) => setFormData({ ...formData, reportDate: e.target.value })}
                  required
                />
              </div>
              <div className={styles.field}>
                <label>File (optional)</label>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => setFormData({ ...formData, file: e.target.files[0] })}
                />
              </div>
              <div className={styles.actions}>
                <button type="button" onClick={() => setShowForm(false)} className={styles.cancel}>
                  Cancel
                </button>
                <button type="submit" disabled={submitting} className={styles.submit}>
                  {submitting ? 'Uploading...' : 'Upload'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {error && !showForm && (
        <div className={styles.errorBanner}>{error}</div>
      )}

      {loading ? (
        <div className={styles.loading}>Loading reports...</div>
      ) : reports.length === 0 ? (
        <div className={styles.empty}>
          <p>No reports yet.</p>
          <button onClick={() => setShowForm(true)} className={styles.uploadBtn}>
            Upload your first report
          </button>
        </div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Date</th>
                <th>Status</th>
                <th>Created</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id}>
                  <td>{r.name}</td>
                  <td>{r.type}</td>
                  <td>{formatDate(r.reportDate)}</td>
                  <td>
                    <span className={`${styles.status} ${getStatusClass(r.status)}`}>
                      {r.status}
                    </span>
                  </td>
                  <td>{formatDate(r.createdAt)}</td>
                  <td>
                    <button
                      onClick={() => navigate(`/reports/${r.id}`)}
                      className={styles.viewBtn}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
