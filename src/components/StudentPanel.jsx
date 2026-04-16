import React, { useState, useEffect } from 'react';

const StudentPanel = ({ account, contract }) => {
  const [certIds, setCertIds] = useState([]);
  const [certs, setCerts] = useState([]);
  const [viewerAddr, setViewerAddr] = useState('');
  const [status, setStatus] = useState({ state: '', msg: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchMyCerts(); }, [account, contract]);

  const fetchMyCerts = async () => {
    if (!contract) return;
    try {
      const ids = await contract.methods.getMyCertificates().call({ from: account });
      setCertIds(ids);
      const details = await Promise.all(
        ids.map(id => contract.methods.getCertificate(id).call())
      );
      setCerts(details.map((d, i) => ({ ...d, id: ids[i] })));
    } catch (e) { console.error(e); }
  };

  const handleGrant = async () => {
    if (!viewerAddr) return;
    try {
      setLoading(true);
      setStatus({ state: 'pending', msg: 'Ruxsat berilmoqda...' });
      await contract.methods.grantAccess(viewerAddr).send({ from: account });
      setStatus({ state: 'success', msg: `✅ Ruxsat berildi: ${viewerAddr.substring(0,10)}...` });
      setViewerAddr('');
    } catch (e) {
      setStatus({ state: 'error', msg: '❌ Xatolik: ' + e.message });
    } finally { setLoading(false); }
  };

  const handleRevoke = async () => {
    if (!viewerAddr) return;
    try {
      setLoading(true);
      setStatus({ state: 'pending', msg: 'Ruxsat bekor qilinmoqda...' });
      await contract.methods.revokeAccess(viewerAddr).send({ from: account });
      setStatus({ state: 'success', msg: '✅ Ruxsat bekor qilindi!' });
      setViewerAddr('');
    } catch (e) {
      setStatus({ state: 'error', msg: '❌ Xatolik: ' + e.message });
    } finally { setLoading(false); }
  };

  const getBadgeClass = (type, revoked) => {
    if (revoked) return 'revoked';
    switch(type?.toLowerCase()) {
      case 'diploma': return 'diploma';
      case 'certificate': return 'certificate';
      default: return 'course';
    }
  };

  return (
    <div className="grid-2">
      <div>
        <div className="card">
          <h3 className="card-title">🎓 Mening Sertifikatlarim</h3>
          {certs.length === 0 ? (
            <p style={{color:'var(--muted)', textAlign:'center', padding:'20px'}}>Hozircha sertifikat yo'q</p>
          ) : (
            certs.map((cert, i) => (
              <div key={i} className="cert-card">
                <span className={`cert-badge ${getBadgeClass(cert.certType, cert.isRevoked)}`}>
                  {cert.isRevoked ? '❌ Bekor qilingan' : cert.certType}
                </span>
                <div className="cert-name">{cert.courseName}</div>
                <div className="cert-meta">👤 {cert.studentName} | 🏛️ {cert.institution}</div>
                <div className="cert-meta">📅 {new Date(Number(cert.issueDate) * 1000).toLocaleDateString('uz-UZ')}</div>
                <div className="cert-id">ID: {cert.id}</div>
              </div>
            ))
          )}
          <button className="btn btn-outline" onClick={fetchMyCerts} style={{marginTop:'10px'}}>🔄 Yangilash</button>
        </div>
      </div>

      <div>
        <div className="card">
          <h3 className="card-title">🔐 Ruxsat Boshqaruvi</h3>
          <p style={{color:'var(--muted)', fontSize:'0.85rem', marginBottom:'16px'}}>
            Universitet yoki ish beruvchiga o'z sertifikatlaringizni ko'rish ruxsatini bering yoki oling.
          </p>
          <div className="form-group">
            <label>Tashkilot yoki ish beruvchi manzili</label>
            <input className="input" placeholder="0x..." value={viewerAddr} onChange={e => setViewerAddr(e.target.value)} />
          </div>
          <div style={{display:'flex', gap:'10px'}}>
            <button className="btn btn-success" onClick={handleGrant} disabled={loading}>✅ Ruxsat Berish</button>
            <button className="btn btn-danger" onClick={handleRevoke} disabled={loading}>🚫 Bekor Qilish</button>
          </div>
          <div className={`status ${status.state} ${status.state?'show':''}`}>{status.msg}</div>
        </div>
      </div>
    </div>
  );
};

export default StudentPanel;
