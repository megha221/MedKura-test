import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getReport, updateReportStatus } from '../api/client';
import styles from './ReportDetail.module.css';

export default function ReportDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    loadReport();
  }, [id]);

  const loadReport = async () => {
    try {
      setLoading(true);
      const data = await getReport(id);
      setReport(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    setUpdating(true);
    setError('');
    try {
      const updated = await updateReportStatus(id, newStatus);
      setReport(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (d) => {
    if (!d) return '-';
    return new Date(d).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) return <div className={styles.loading}>Loading report...</div>;
  if (error && !report) return <div className={styles.error}>{error}</div>;
  if (!report) return null;

  return (
    <div className={styles.page}>
      <button onClick={() => navigate('/')} className={styles.back}>
        ← Back to Reports
      </button>

      <div className={styles.card}>
        <h1>{report.name}</h1>
        <div className={styles.meta}>
          <span><strong>Type:</strong> {report.type}</span>
          <span><strong>Report Date:</strong> {formatDate(report.reportDate)}</span>
          <span><strong>Status:</strong> {report.status}</span>
          <span><strong>Created:</strong> {formatDate(report.createdAt)}</span>
        </div>

        {error && <div className={styles.errorBanner}>{error}</div>}

        <div className={styles.statusSection}>
          <h3>Update Status</h3>
          <div className={styles.statusBtns}>
            {['UPLOADED', 'PROCESSING', 'COMPLETED'].map((s) => (
              <button
                key={s}
                onClick={() => handleStatusChange(s)}
                disabled={updating || report.status === s}
                className={report.status === s ? styles.activeBtn : styles.statusBtn}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {report.summary && (
          <div className={styles.summary}>
            <h3>Summary</h3>
            <p>{report.summary}</p>
          </div>
        )}
      </div>
    </div>
  );
}
