import React, { useState } from 'react';
import { connectWallet } from './utils/web3Provider.js';
import StudentPanel from './components/StudentPanel.jsx';
import IssuerPanel from './components/IssuerPanel.jsx';
import VerifyPanel from './components/VerifyPanel.jsx';

function App() {
  const [account, setAccount] = useState('');
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState('student');
  const [error, setError] = useState('');

  const handleConnect = async () => {
    try {
      setLoading(true); setError('');
      const data = await connectWallet();
      setAccount(data.account);
      setContract(data.contract);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="app">
      <div className="header">
        <h1>🎓 EduCertify</h1>
        <p>Blockchain asosidagi Diplom va Sertifikat Tekshiruv Tizimi</p>
      </div>

      {!account ? (
        <div className="wallet-section">
          <p style={{color:'#64748b', marginBottom:'30px', fontSize:'1.1rem'}}>
            Tizimga kirish uchun MetaMask hamyoningizni ulang
          </p>
          <button className="btn btn-primary" style={{maxWidth:'280px', margin:'0 auto', display:'block'}} onClick={handleConnect} disabled={loading}>
            {loading ? '⏳ Ulanmoqda...' : '🦊 MetaMask Ulash'}
          </button>
          {error && <p style={{color:'var(--danger)', marginTop:'16px', textAlign:'center'}}>{error}</p>}
        </div>
      ) : (
        <>
          <div className="wallet-badge" style={{display:'flex', justifyContent:'center', marginBottom:'28px'}}>
            <span style={{background:'rgba(59,130,246,0.15)', border:'1px solid #3b82f6', borderRadius:'50px', padding:'8px 20px', color:'#60a5fa', fontSize:'0.85rem'}}>
              ✅ Ulangan: {account.substring(0,6)}...{account.substring(38)}
            </span>
          </div>

          <div className="tabs">
            <button className={`tab-btn ${tab==='student' ? 'active':''}`} onClick={()=>setTab('student')}>👤 Talaba</button>
            <button className={`tab-btn ${tab==='issuer' ? 'active':''}`} onClick={()=>setTab('issuer')}>🏛️ Muassasa</button>
            <button className={`tab-btn ${tab==='verify' ? 'active':''}`} onClick={()=>setTab('verify')}>🔍 Tekshirish</button>
          </div>

          {tab === 'student' && <StudentPanel account={account} contract={contract} />}
          {tab === 'issuer'  && <IssuerPanel  account={account} contract={contract} />}
          {tab === 'verify'  && <VerifyPanel  account={account} contract={contract} />}
        </>
      )}
    </div>
  );
}

export default App;
