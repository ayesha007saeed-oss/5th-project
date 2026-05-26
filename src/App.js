import { useState } from 'react';
import { Terminal, Layers, Layout, ShieldAlert, LogOut, Code, Plus, Trash2, Edit2, Sun, Moon, Check, X, LogIn, UserPlus } from 'lucide-react';

export default function App() {
  // ==========================================
  // CORE STATES & ARCHITECTURE CONFIG
  // ==========================================
  const [theme, setTheme] = useState('dark'); 
  const [currentScreen, setCurrentScreen] = useState('login'); // 'login' | 'register' | 'dashboard'
  const [activeTab, setActiveTab] = useState('Buttons');
  
  // Toast Alert System State
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Workspace Memory Database (CRUD Setup)
  const [uiComponents, setUiComponents] = useState([
    { id: '1', type: 'Buttons', label: 'Execute Core Protocol', variant: 'cyan', meta: 'Primary System Node' },
    { id: '2', type: 'Buttons', label: 'Purge Cache Memory', variant: 'rose', meta: 'Destructive Action' },
    { id: '3', type: 'Cards', title: 'Database Node Integrity', content: 'All partitions are fully encrypted. Latency stable at 12ms.', variant: 'purple' },
    { id: '4', type: 'Inputs', label: 'Neural Network Access Token', placeholder: 'Enter sha-256 secure hash...', variant: 'cyan' }
  ]);

  // Temporary Form Inputs
  const [isEditing, setIsEditing] = useState(null);
  const [newLabel, setNewLabel] = useState('');
  const [newVariant, setNewVariant] = useState('cyan');
  const [newContent, setNewContent] = useState('');

  // ==========================================
  // TOAST TRIGGER SYSTEM
  // ==========================================
  const showNotification = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3500);
  };

  // ==========================================
  // MASTER THEME COLOR ENGINE (LUXURY TOKENS)
  // ==========================================
  const isDark = theme === 'dark';
  const tokens = {
    bg: isDark ? '#030305' : '#f8fafc',
    sidebar: isDark ? '#07070a' : '#ffffff',
    card: isDark ? 'rgba(15, 15, 22, 0.65)' : '#ffffff',
    border: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.06)',
    text: isDark ? '#ffffff' : '#0f172a',
    textMuted: isDark ? '#64748b' : '#94a3b8',
    panelGlow: isDark ? '0 25px 60px rgba(0,0,0,0.8)' : '0 20px 40px rgba(0,0,0,0.05)',
  };

  const getVariantColor = (v) => {
    const tones = { cyan: '#00f0ff', purple: '#bd00ff', rose: '#ff0055', amber: '#ffaa00' };
    return tones[v] || tones.cyan;
  };

  // ==========================================
  // CRUD CONTROLLER HANDLERS
  // ==========================================
  const handleCreate = () => {
    if (!newLabel && activeTab !== 'Cards') {
      showNotification('Please fill out the required component fields!', 'error');
      return;
    }
    const targetItem = {
      id: `node-${Date.now()}`,
      type: activeTab,
      label: newLabel || 'Default Node String',
      title: activeTab === 'Cards' ? newLabel : undefined,
      content: activeTab === 'Cards' ? newContent : undefined,
      placeholder: activeTab === 'Inputs' ? newContent || 'Type context here...' : undefined,
      variant: newVariant,
      meta: 'User Dynamic Node Deployment'
    };
    setUiComponents([...uiComponents, targetItem]);
    setNewLabel('');
    setNewContent('');
    showNotification(`${activeTab} component compiled and injected into runtime workspace!`);
  };

  const handleDelete = (id) => {
    setUiComponents(uiComponents.filter(c => c.id !== id));
    showNotification('Component structure successfully deleted from layout framework.', 'warning');
  };

  const handleUpdateSave = (id) => {
    setUiComponents(uiComponents.map(c => {
      if (c.id === id) {
        return {
          ...c,
          label: c.type !== 'Cards' ? newLabel : c.label,
          title: c.type === 'Cards' ? newLabel : undefined,
          content: c.type === 'Cards' ? newContent : undefined,
          placeholder: c.type === 'Inputs' ? newContent : undefined,
          variant: newVariant
        };
      }
      return c;
    }));
    setIsEditing(null);
    setNewLabel('');
    setNewContent('');
    showNotification('Target node matrix configurations re-compiled perfectly.');
  };

  const triggerSignOut = () => {
    setCurrentScreen('login');
    showNotification('Session terminated securely. Returning to access gateway.');
  };

  return (
    <div style={{ backgroundColor: tokens.bg, minHeight: '100vh', color: tokens.text, fontFamily: 'system-ui, sans-serif', transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column' }}>
      
      {/* ==========================================
          DYNAMIC FLOATING TOAST SYSTEM
          ========================================== */}
      {toast.show && (
        <div style={{
          position: 'fixed', bottom: '30px', right: '30px', 
          backgroundColor: 'rgba(10, 10, 15, 0.95)', 
          borderLeft: `5px solid ${toast.type === 'error' ? '#ff0055' : toast.type === 'warning' ? '#ffaa00' : '#00f0ff'}`, 
          borderTop: '1px solid rgba(255,255,255,0.05)', borderRight: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)',
          padding: '18px 28px', borderRadius: '12px', color: '#ffffff', 
          boxShadow: '0 30px 60px rgba(0,0,0,0.6)', zIndex: 9999, 
          display: 'flex', alignItems: 'center', gap: '14px',
          backdropFilter: 'blur(20px)', animation: 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
          <ShieldAlert style={{ color: toast.type === 'error' ? '#ff0055' : toast.type === 'warning' ? '#ffaa00' : '#00f0ff', width: '20px', height: '20px' }} />
          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', tracking: '1px', fontWeight: 'bold', color: '#64748b' }}>System Notification</div>
            <div style={{ fontSize: '13px', fontWeight: '600', marginTop: '2px' }}>{toast.message}</div>
          </div>
        </div>
      )}

      {/* ==========================================
          1. GATEWAY SCREEN: LOGIN PORTAL
          ========================================== */}
      {currentScreen === 'login' && (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
          <div style={{ width: '100%', maxWidth: '420px', backgroundColor: tokens.card, border: `1px solid ${tokens.border}`, borderRadius: '24px', padding: '48px 40px', boxShadow: tokens.panelGlow, backdropFilter: 'blur(30px)', textAlign: 'center' }}>
            <div style={{ display: 'inline-flex', padding: '12px', background: 'linear-gradient(135deg, #00f0ff, #bd00ff)', borderRadius: '16px', marginBottom: '24px' }}>
              <Layers style={{ width: '24px', height: '24px', color: '#fff' }} />
            </div>
            <h2 style={{ fontSize: '32px', fontWeight: '900', margin: '0 0 6px 0', letterSpacing: '-0.5px' }}>Welcome Back</h2>
            <p style={{ fontSize: '11px', color: '#00f0ff', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold', marginBottom: '36px' }}>Access System Core</p>
            
            <div style={{ textAlign: 'left', marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748b', marginBottom: '8px', textTransform: 'uppercase' }}>Identity Node / Email</label>
              <input type="email" defaultValue="nexeagent@gmail.com" style={{ width: '100%', padding: '14px', boxSizing: 'border-box', backgroundColor: 'rgba(255,255,255,0.02)', border: `1px solid ${tokens.border}`, borderRadius: '12px', color: '#fff', outline: 'none' }} />
            </div>
            
            <div style={{ textAlign: 'left', marginBottom: '32px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748b', marginBottom: '8px', textTransform: 'uppercase' }}>Security Access Key</label>
              <input type="password" defaultValue="••••••••" style={{ width: '100%', padding: '14px', boxSizing: 'border-box', backgroundColor: 'rgba(255,255,255,0.02)', border: `1px solid ${tokens.border}`, borderRadius: '12px', color: '#fff', outline: 'none' }} />
            </div>

            <button onClick={() => { setCurrentScreen('dashboard'); showNotification('Welcome back! System core workspace operational.'); }} style={{ width: '100%', padding: '16px', border: 'none', borderRadius: '12px', background: 'linear-gradient(135deg, #00f0ff 0%, #2563eb 100%)', color: '#fff', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 8px 24px rgba(0,240,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <LogIn style={{ width: '16px', height: '16px' }} /> Authorize Master Session
            </button>
            <p style={{ fontSize: '12px', color: '#64748b', marginTop: '24px', marginHeight: 0 }}>New deployment? <span onClick={() => setCurrentScreen('register')} style={{ color: '#00f0ff', cursor: 'pointer', fontWeight: 'bold', textDecoration: 'underline' }}>Create Core Access</span></p>
          </div>
        </div>
      )}

      {/* ==========================================
          2. GATEWAY SCREEN: REGISTER NODE
          ========================================== */}
      {currentScreen === 'register' && (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
          <div style={{ width: '100%', maxWidth: '420px', backgroundColor: tokens.card, border: `1px solid ${tokens.border}`, borderRadius: '24px', padding: '48px 40px', boxShadow: tokens.panelGlow, backdropFilter: 'blur(30px)', textAlign: 'center' }}>
            <div style={{ display: 'inline-flex', padding: '12px', background: 'linear-gradient(135deg, #bd00ff, #ff0055)', borderRadius: '16px', marginBottom: '24px' }}>
              <UserPlus style={{ width: '24px', height: '24px', color: '#fff' }} />
            </div>
            <h2 style={{ fontSize: '32px', fontWeight: '900', margin: '0 0 6px 0', letterSpacing: '-0.5px' }}>Initialize Node</h2>
            <p style={{ fontSize: '11px', color: '#bd00ff', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold', marginBottom: '36px' }}>Register Profile Framework</p>

            <div style={{ textAlign: 'left', marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748b', marginBottom: '8px', textTransform: 'uppercase' }}>Full Identity Name</label>
              <input type="text" placeholder="Ayesha Saeed" style={{ width: '100%', padding: '14px', boxSizing: 'border-box', backgroundColor: 'rgba(255,255,255,0.02)', border: `1px solid ${tokens.border}`, borderRadius: '12px', color: '#fff', outline: 'none' }} />
            </div>

            <button onClick={() => { setCurrentScreen('dashboard'); showNotification('Account successfully provisioned onto core cluster node.'); }} style={{ width: '100%', padding: '16px', border: 'none', borderRadius: '12px', background: 'linear-gradient(135deg, #bd00ff 0%, #ff0055 100%)', color: '#fff', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 8px 24px rgba(189,0,255,0.2)' }}>
              Provision Account Engine
            </button>
            <p style={{ fontSize: '12px', color: '#64748b', marginTop: '24px' }}>Existing node authorized? <span onClick={() => setCurrentScreen('login')} style={{ color: '#bd00ff', cursor: 'pointer', fontWeight: 'bold', textDecoration: 'underline' }}>Sign In Instead</span></p>
          </div>
        </div>
      )}

      {/* ==========================================
          3. MASTER CORE WORKSPACE: CENTRAL DASHBOARD
          ========================================== */}
      {currentScreen === 'dashboard' && (
        <div style={{ display: 'flex', flex: 1, minHeight: '100vh' }}>
          
          {/* SIDEBAR NAVIGATION UNIT */}
          <div style={{ width: '290px', backgroundColor: tokens.sidebar, borderRight: `1px solid ${tokens.border}`, padding: '32px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', shrink: 0 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '48px' }}>
                <div style={{ padding: '10px', background: 'linear-gradient(135deg, #00f0ff, #bd00ff)', borderRadius: '14px', boxShadow: '0 0 20px rgba(0,240,255,0.25)' }}>
                  <Layers style={{ width: '22px', height: '22px', color: '#fff' }} />
                </div>
                <div>
                  <h1 style={{ fontSize: '20px', fontWeight: '900', margin: 0, letterSpacing: '0.5px' }}>NEXE <span style={{ color: '#00f0ff' }}>UI</span></h1>
                  <p style={{ fontSize: '10px', color: '#64748b', margin: '1px 0 0 0', fontWeight: '800', letterSpacing: '1.5px' }}>WORKSPACE PLATFORM</p>
                </div>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  { name: 'Buttons', icon: Terminal },
                  { name: 'Cards', icon: Layout },
                  { name: 'Inputs', icon: Code }
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.name;
                  return (
                    <button key={item.name} onClick={() => { setActiveTab(item.name); setIsEditing(null); }} style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 18px', borderRadius: '12px', border: 'none', fontSize: '14px', fontWeight: '600', cursor: 'pointer', textAlign: 'left',
                      backgroundColor: isActive ? 'rgba(0,240,255,0.08)' : 'transparent',
                      color: isActive ? '#00f0ff' : tokens.textMuted,
                      borderLeft: isActive ? '3px solid #00f0ff' : '3px solid transparent',
                      transition: 'all 0.2s'
                    }}>
                      <Icon style={{ width: '16px', height: '16px' }} /> {item.name}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* SIDEBAR SYSTEM ACTIONS CONTROL */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContext: 'space-between', padding: '14px', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '14px', border: `1px solid ${tokens.border}`, justifyContent: 'space-between' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: '#64748b' }}>Environment Mode</span>
                <button onClick={() => setTheme(isDark ? 'light' : 'dark')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#00f0ff', display: 'flex' }}>
                  {isDark ? <Sun style={{ width: '18px', height: '18px' }} /> : <Moon style={{ width: '18px', height: '18px', color: '#bd00ff' }} />}
                </button>
              </div>

              {/* STABLE POST-UNLOCK SIGN OUT BUTTON */}
              <button onClick={triggerSignOut} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 18px', borderRadius: '12px', border: '1px solid rgba(239,68,68,0.2)', backgroundColor: 'rgba(239,68,68,0.04)', color: '#ef4444', cursor: 'pointer', fontSize: '14px', fontWeight: '700', textAlign: 'left' }}>
                <LogOut style={{ width: '16px', height: '16px' }} /> Terminate Core Session
              </button>
            </div>
          </div>

          {/* MAIN CANVAS GRAPHICS PANEL */}
          <div style={{ flex: 1, padding: '48px 64px', overflowY: 'auto', boxSizing: 'border-box' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
              
              {/* DESCRIPTIVE PLATFORM HEADER CONTROL HUB */}
              <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${tokens.border}`, paddingBottom: '28px', marginBottom: '40px' }}>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: '800', color: '#00f0ff', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '6px' }}>Advanced Component Microarchitecture</div>
                  <h2 style={{ fontSize: '32px', fontWeight: '900', margin: 0, letterSpacing: '-0.5px' }}>Lab Rendering Canvas</h2>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ fontSize: '12px', backgroundColor: tokens.card, border: `1px solid ${tokens.border}`, padding: '10px 20px', borderRadius: '30px', fontWeight: '700' }}>
                    Status: <span style={{ color: '#22c55e' }}>● Operational Hub</span>
                  </div>
                  {/* ALTERNATIVE HEADER DISCONNECT COMPONENT */}
                  <button onClick={triggerSignOut} style={{ padding: '10px', border: 'none', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '50%', cursor: 'pointer', color: '#64748b' }} title="Secure Logout">
                    <LogOut style={{ width: '16px', height: '16px' }} />
                  </button>
                </div>
              </header>

              {/* DYNAMIC OPERATION STUDIO: ADD COMPONENT ENGINE */}
              <div style={{ backgroundColor: tokens.card, border: `1px solid ${tokens.border}`, borderRadius: '20px', padding: '28px', marginBottom: '44px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}>
                <h3 style={{ margin: '0 0 20px 0', fontSize: '16px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '10px', color: '#00f0ff' }}>
                  <Plus style={{ width: '20px', height: '20px' }} /> Inject Custom Component Token into [{activeTab}]
                </h3>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'flex-end' }}>
                  <div style={{ flex: '1', minWidth: '240px' }}>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748b', marginBottom: '8px', textTransform: 'uppercase' }}>
                      {activeTab === 'Cards' ? 'Card Master Heading' : 'Component Core Inner Value'}
                    </label>
                    <input type="text" placeholder={activeTab === 'Cards' ? 'System Analytics Frame' : 'Trigger Core Node'} value={newLabel} onChange={(e) => setNewLabel(e.target.value)} style={{ width: '100%', padding: '14px', boxSizing: 'border-box', backgroundColor: isDark ? 'rgba(0,0,0,0.3)' : '#fff', border: `1px solid ${tokens.border}`, borderRadius: '12px', color: tokens.text, outline: 'none' }} />
                  </div>

                  {activeTab !== 'Buttons' && (
                    <div style={{ flex: '1', minWidth: '240px' }}>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748b', marginBottom: '8px', textTransform: 'uppercase' }}>
                        {activeTab === 'Cards' ? 'Card Inner Paragraph Content' : 'Input Base Field Placeholder'}
                      </label>
                      <input type="text" placeholder={activeTab === 'Cards' ? 'Enter descriptive telemetry details...' : 'Search records key...'} value={newContent} onChange={(e) => setNewContent(e.target.value)} style={{ width: '100%', padding: '14px', boxSizing: 'border-box', backgroundColor: isDark ? 'rgba(0,0,0,0.3)' : '#fff', border: `1px solid ${tokens.border}`, borderRadius: '12px', color: tokens.text, outline: 'none' }} />
                    </div>
                  )}

                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748b', marginBottom: '8px', textTransform: 'uppercase' }}>Luxury Tone Accent</label>
                    <select value={newVariant} onChange={(e) => setNewVariant(e.target.value)} style={{ padding: '14px', backgroundColor: isDark ? '#0b0b0f' : '#fff', border: `1px solid ${tokens.border}`, borderRadius: '12px', color: tokens.text, outline: 'none', fontWeight: '700' }}>
                      <option value="cyan">Cyber Neon Cyan</option>
                      <option value="purple">Luxury Amethyst</option>
                      <option value="rose">Crimson Threat</option>
                      <option value="amber">Industrial Amber</option>
                    </select>
                  </div>

                  <button onClick={handleCreate} style={{ padding: '14px 28px', backgroundColor: '#00f0ff', color: '#000', border: 'none', borderRadius: '12px', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 20px rgba(0,240,255,0.3)' }}>
                    Compile Insertion
                  </button>
                </div>
              </div>

              {/* DYNAMIC WORKSPACE MATRIX RENDER CORE */}
              <h3 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '20px', letterSpacing: '-0.3px' }}>Active Workspace Stack Pipeline</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {uiComponents.filter(item => item.type === activeTab).length === 0 ? (
                  <div style={{ padding: '48px', border: `2px dashed ${tokens.border}`, borderRadius: '20px', textAlign: 'center', color: '#64748b', fontSize: '14px' }}>
                    No micro-components initialized in the active configuration grid layer. Generate one above!
                  </div>
                ) : (
                  uiComponents.filter(item => item.type === activeTab).map((item) => (
                    <div key={item.id} style={{ backgroundColor: tokens.card, border: `1px solid ${tokens.border}`, borderRadius: '20px', padding: '28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '32px', borderLeft: `6px solid ${getVariantColor(item.variant)}`, boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                      
                      <div style={{ flex: 1 }}>
                        {isEditing === item.id ? (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
                            <input type="text" value={newLabel} onChange={(e) => setNewLabel(e.target.value)} style={{ padding: '10px 14px', backgroundColor: isDark ? '#000' : '#fff', border: `1px solid ${tokens.border}`, borderRadius: '8px', color: tokens.text }} />
                            {item.type !== 'Buttons' && (
                              <input type="text" value={newContent} onChange={(e) => setNewContent(e.target.value)} style={{ padding: '10px 14px', backgroundColor: isDark ? '#000' : '#fff', border: `1px solid ${tokens.border}`, borderRadius: '8px', color: tokens.text }} />
                            )}
                            <select value={newVariant} onChange={(e) => setNewVariant(e.target.value)} style={{ padding: '10px', borderRadius: '8px', backgroundColor: isDark ? '#0b0b0f' : '#fff', color: tokens.text, fontWeight: 'bold' }}>
                              <option value="cyan">Cyan</option>
                              <option value="purple">Purple</option>
                              <option value="rose">Rose</option>
                              <option value="amber">Amber</option>
                            </select>
                            <button onClick={() => handleUpdateSave(item.id)} style={{ background: 'none', border: 'none', color: '#22c55e', cursor: 'pointer', padding: '6px' }}><Check style={{ width: '20px', height: '20px' }} /></button>
                            <button onClick={() => setIsEditing(null)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '6px' }}><X style={{ width: '20px', height: '20px' }} /></button>
                          </div>
                        ) : (
                          <div>
                            <div style={{ marginBottom: '16px' }}>
                              <span style={{ fontSize: '10px', textTransform: 'uppercase', tracking: '1px', fontWeight: '900', color: getVariantColor(item.variant), display: 'block', marginBottom: '8px' }}>Active Interface Node Preview:</span>
                              
                              {item.type === 'Buttons' && (
                                <button style={{ padding: '12px 24px', border: 'none', borderRadius: '10px', fontWeight: '800', color: '#fff', cursor: 'pointer', backgroundColor: getVariantColor(item.variant), boxShadow: `0 6px 20px ${getVariantColor(item.variant)}35` }}>
                                  {item.label}
                                </button>
                              )}

                              {item.type === 'Cards' && (
                                <div style={{ padding: '20px', borderRadius: '14px', border: `1px solid ${tokens.border}`, backgroundColor: 'rgba(255,255,255,0.01)', maxWidth: '500px' }}>
                                  <h4 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: '800', color: getVariantColor(item.variant) }}>{item.title}</h4>
                                  <p style={{ margin: 0, fontSize: '13px', color: '#64748b', lineHeight: '1.5' }}>{item.content}</p>
                                </div>
                              )}

                              {item.type === 'Inputs' && (
                                <div style={{ maxWidth: '360px' }}>
                                  <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', marginBottom: '6px', color: '#64748b' }}>{item.label}</label>
                                  <input type="text" placeholder={item.placeholder} disabled style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: `1px solid ${tokens.border}`, backgroundColor: 'rgba(0,0,0,0.2)', color: tokens.text, cursor: 'not-allowed' }} />
                                </div>
                              )}
                            </div>
                            <div style={{ fontSize: '11px', color: '#64748b', fontWeight: '600' }}>Token Descriptor Reference: <span style={{ fontFamily: 'monospace', color: getVariantColor(item.variant) }}>{item.id}</span> | State Layer Verified</div>
                          </div>
                        )}
                      </div>

                      {/* CRUD RUNTIME TRIGGERS BUTTONS */}
                      <div style={{ display: 'flex', gap: '10px', shrink: 0 }}>
                        <button onClick={() => { setIsEditing(item.id); setNewLabel(item.type === 'Cards' ? item.title : item.label); setNewContent(item.type === 'Cards' ? item.content : (item.type === 'Inputs' ? item.placeholder : '')); setNewVariant(item.variant); }} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '10px', borderRadius: '10px', backgroundColor: 'rgba(255,255,255,0.02)', color: tokens.text }} title="Edit Node Architecture">
                          <Edit2 style={{ width: '16px', height: '16px' }} />
                        </button>
                        <button onClick={() => handleDelete(item.id)} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '10px', borderRadius: '10px', backgroundColor: 'rgba(239,68,68,0.08)', color: '#ef4444' }} title="Purge Component Node">
                          <Trash2 style={{ width: '16px', height: '16px' }} />
                        </button>
                      </div>

                    </div>
                  ))
                )}
              </div>

            </div>
          </div>

        </div>
      )}
    </div>
  );
}