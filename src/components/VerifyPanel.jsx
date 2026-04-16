import React, { useState } from 'react';

const VerifyPanel = ({ account, contract }) => {
  const [certId, setCertId] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!certId.trim()) return;
    try {
      setLoading(true);
      setResult(null);

      const cert = await contract.methods.getCertificate(certId).call();
      
      if (!cert.issueDate || cert.issueDate === '0') {
        setResult({ valid: false, reason: 'Bu ID bo\'yicha sertifikat topilmadi.' });
        return;
      }
      if (cert.isRevoked) {
        setResult({ valid: false, reason: 'Bu sertifikat bekor qilingan!', cert });
        return;
      }

      setResult({ valid: true, cert });
    } catch (e) {
      setResult({ valid: false, reason: 'Xatolik yuz berdi: ' + e.message });
    } finally { setLoading(false); }
  };

  return (
    <div>
      <div className="card" style={{maxWidth:'700px', margin:'0 auto'}}>
        <h3 className="card-title">🔍 Diplom / Sertifikat Haqiqiyligini Tekshirish</h3>
        <p style={{color:'var(--muted)', fontSize:'0.875rem', marginBottom:'20px'}}>
          Sertifikat ID sini kiriting. Blockchain'da mavjudligini va haqiqiyligini tekshiramiz.
        </p>
        <div className="form-group">
          <label>Sertifikat ID (bytes32 hash)</label>
          <input 
            className="input" 
            placeholder="0x1a2b3c...64 belgilik kod" 
            value={certId}
            onChange={e => setCertId(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" onClick={handleVerify} disabled={loading || !certId}>
          {loading ? '🔍 Tekshirilmoqda...' : '✅ Tekshirish'}
        </button>

        {result && (
          <div className={`verify-result show ${result.valid ? 'valid' : 'invalid'}`}>
            <div className="verify-icon">{result.valid ? '✅' : '❌'}</div>
            {result.valid ? (
              <>
                <p style={{color:'var(--success)', fontWeight:'700', fontSize:'1.1rem', marginBottom:'16px'}}>
                  Sertifikat HAQIQIY va amaldagi!
                </p>
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px'}}>
                  <div>
                    <p style={{color:'var(--muted)', fontSize:'0.75rem'}}>Talaba ismi</p>
                    <p style={{fontWeight:'600'}}>{result.cert.studentName}</p>
                  </div>
                  <div>
                    <p style={{color:'var(--muted)', fontSize:'0.75rem'}}>Muassasa</p>
                    <p style={{fontWeight:'600'}}>{result.cert.institution}</p>
                  </div>
                  <div>
                    <p style={{color:'var(--muted)', fontSize:'0.75rem'}}>Kurs / Mutaxassislik</p>
                    <p style={{fontWeight:'600'}}>{result.cert.courseName}</p>
                  </div>
                  <div>
                    <p style={{color:'var(--muted)', fontSize:'0.75rem'}}>Berilgan sana</p>
                    <p style={{fontWeight:'600'}}>{new Date(Number(result.cert.issueDate)*1000).toLocaleDateString('uz-UZ')}</p>
                  </div>
                  <div>
                    <p style={{color:'var(--muted)', fontSize:'0.75rem'}}>Turi</p>
                    <p style={{fontWeight:'600'}}>{result.cert.certType}</p>
                  </div>
                </div>
              </>
            ) : (
              <p style={{color:'var(--danger)', fontWeight:'600'}}>{result.reason}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyPanel;
