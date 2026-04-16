import React, { useState } from 'react';

const IssuerPanel = ({ account, contract }) => {
  const [form, setForm] = useState({
    student: '', studentName: '', courseName: '', institution: '', certType: 'Diploma'
  });
  const [revokeId, setRevokeId] = useState('');
  const [status, setStatus] = useState({ state: '', msg: '' });
  const [issuedId, setIssuedId] = useState('');
  const [loading, setLoading] = useState(false);

  const handleIssue = async () => {
    if (!form.student || !form.studentName || !form.courseName || !form.institution) {
      setStatus({ state: 'error', msg: '❌ Barcha maydonlarni to`ldiring!' });
      return;
    }
    try {
      setLoading(true);
      setStatus({ state: 'pending', msg: '⏳ Blockchain ga yozilmoqda...' });
      const tx = await contract.methods.issueCertificate(
        form.student, form.studentName, form.courseName, form.institution, form.certType
      ).send({ from: account });

      // Event'dan certId olish
      const certId = tx.events?.CertificateIssued?.returnValues?.certId || '';
      setIssuedId(certId);
      setStatus({ state: 'success', msg: `✅ Sertifikat muvaffaqiyatli yaratildi!` });
      setForm({ student:'', studentName:'', courseName:'', institution:'', certType:'Diploma' });
    } catch (e) {
      setStatus({ state: 'error', msg: '❌ Xatolik: ' + e.message });
    } finally { setLoading(false); }
  };

  const handleRevoke = async () => {
    if (!revokeId) return;
    try {
      setLoading(true);
      setStatus({ state: 'pending', msg: '⏳ Bekor qilinmoqda...' });
      await contract.methods.revokeCertificate(revokeId).send({ from: account });
      setStatus({ state: 'success', msg: '✅ Sertifikat bekor qilindi!' });
      setRevokeId('');
    } catch (e) {
      setStatus({ state: 'error', msg: '❌ Xatolik (Faqat beruvchi bekor qila oladi)' });
    } finally { setLoading(false); }
  };

  return (
    <div className="grid-2">
      <div className="card">
        <h3 className="card-title">🏛️ Yangi Diplom / Sertifikat Berish</h3>
        
        <div className="form-group">
          <label>Talaba hamyon manzili</label>
          <input className="input" placeholder="0x..." value={form.student} onChange={e=>setForm({...form, student:e.target.value})} />
        </div>
        <div className="form-group">
          <label>Talaba to'liq ismi</label>
          <input className="input" placeholder="Masalan: Ali Valiyev" value={form.studentName} onChange={e=>setForm({...form, studentName:e.target.value})} />
        </div>
        <div className="form-group">
          <label>Kurs / Mutaxassislik nomi</label>
          <input className="input" placeholder="Masalan: Informatika" value={form.courseName} onChange={e=>setForm({...form, courseName:e.target.value})} />
        </div>
        <div className="form-group">
          <label>Muassasa nomi</label>
          <input className="input" placeholder="Masalan: TDTU" value={form.institution} onChange={e=>setForm({...form, institution:e.target.value})} />
        </div>
        <div className="form-group">
          <label>Tur</label>
          <select className="input" value={form.certType} onChange={e=>setForm({...form, certType:e.target.value})}>
            <option>Diploma</option>
            <option>Certificate</option>
            <option>Course</option>
          </select>
        </div>
        <button className="btn btn-primary" onClick={handleIssue} disabled={loading}>
          {loading ? '⏳ Kutib turing...' : '🎓 Blockchain\'da Saqlash'}
        </button>

        {issuedId && (
          <div style={{marginTop:'16px', padding:'12px', background:'rgba(16,185,129,0.1)', borderRadius:'10px', border:'1px solid var(--success)'}}>
            <p style={{color:'var(--success)', fontSize:'0.8rem', marginBottom:'6px'}}>✅ Yaratilgan Sertifikat ID:</p>
            <p style={{fontSize:'0.7rem', fontFamily:'monospace', color:'#94a3b8', wordBreak:'break-all'}}>{issuedId}</p>
          </div>
        )}
        <div className={`status ${status.state} ${status.state?'show':''}`}>{status.msg}</div>
      </div>

      <div className="card">
        <h3 className="card-title">🚫 Sertifikatni Bekor Qilish</h3>
        <p style={{color:'var(--muted)', fontSize:'0.85rem', marginBottom:'16px'}}>
          Faqatgina siz bergan sertifikatlarni bekor qila olasiz.
        </p>
        <div className="form-group">
          <label>Sertifikat ID (bytes32)</label>
          <input className="input" placeholder="0x..." value={revokeId} onChange={e=>setRevokeId(e.target.value)} />
        </div>
        <button className="btn btn-danger" onClick={handleRevoke} disabled={loading}>
          🗑️ Sertifikatni Bekor Qilish
        </button>
      </div>
    </div>
  );
};

export default IssuerPanel;
