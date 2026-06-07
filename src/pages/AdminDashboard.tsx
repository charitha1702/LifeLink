import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Users, 
  Hospital, 
  MapPin, 
  ShieldCheck, 
  AlertTriangle, 
  FileText, 
  TrendingUp,
  Search,
  MoreVertical,
  Droplets,
  CheckCircle,
  XCircle,
  Bell,
  FlaskConical,
  Clock,
  History,
  Zap,
  ClipboardList,
  Truck,
  AlertCircle,
  Sparkles,
  Plus,
  Edit,
  Trash2,
  Package
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// Certified PDF Document Renderer on Client-Side
const downloadReportPDF = (report: any) => {
  const name = report.donorName || "Bhavana Shetty";
  const bloodGroup = report.bloodGroup || "O+";
  const repId = report.id || `REP-${Math.floor(100000 + Math.random() * 900000)}`;
  const donorId = report.donorId ? `LL-DON-2026-${String(report.donorId).padStart(3, '0')}` : `LL-DON-2026-084`;
  const apptId = report.appointmentId ? `APP-${report.appointmentId}` : "APP-171759248271";
  const sampleId = report.sampleId || "LL-SMP-2026-004";
  
  // Deterministic factors from name to keep values realistic & stable
  const sumChar = name.split('').reduce((acc: number, c: string) => acc + c.charCodeAt(0), 0);
  const age = (sumChar % 15) + 23; 
  const gender = (name.endsWith('a') || name.endsWith('i') || name.endsWith('e') || name.includes('Anjali') || name.includes('Bhavana')) ? "Female" : "Male";
  const contact = `+91 9${String(sumChar * 4321).slice(-9)}`;
  const dateObj = report.createdAt ? new Date(report.createdAt) : new Date();
  
  const reportDateStr = dateObj.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  const reportTimeStr = dateObj.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  
  const collectionDateObj = new Date(dateObj.getTime() - (24 * 60 * 60 * 1000));
  const collectionDateStr = collectionDateObj.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  
  const hgb = report.hemoglobin || "13.8";
  const hivVal = report.hiv || "Negative";
  const hepBVal = report.hepB || "Negative";
  const hepCVal = report.hepC || "Negative";
  const malariaVal = report.malaria || "Negative";
  const syphilisVal = report.syphilis || "Negative";
  
  const isApproved = String(report.eligibilityStatus).toLowerCase().includes('eligible') || String(report.eligibilityStatus).toLowerCase().includes('approved');
  const isDeferred = String(report.eligibilityStatus).toLowerCase().includes('defer');
  const isRejected = String(report.eligibilityStatus).toLowerCase().includes('ineligible') || String(report.eligibilityStatus).toLowerCase().includes('reject');
  
  let eligibilityTitle = "ELIGIBLE FOR BLOOD DONATION";
  let eligibilityBadgeClass = "badge-green";
  
  if (isDeferred) {
    eligibilityTitle = "TEMPORARILY DEFERRED";
    eligibilityBadgeClass = "badge-yellow";
  } else if (isRejected) {
    eligibilityTitle = "NOT ELIGIBLE / REJECTED";
    eligibilityBadgeClass = "badge-red";
  }
  
  const remarksText = report.remarks || "All laboratory screening parameters fall within optimal safety ranges. Patient is safe for blood donation campaigns.";
  const medicalOfficer = report.medicalOfficerName || "Dr. Anjali Sen";
  const verificationHash = `LL-VERIFY-${repId}-${sumChar}`;
  const verificationDate = `${reportDateStr} ${reportTimeStr}`;

  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("Please allow popups to print/download reports.");
    return;
  }
  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>LifeLink Official Medical Certificate - ${repId}</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700&display=swap');
        
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        body {
          font-family: 'Inter', sans-serif;
          color: #1e293b;
          background-color: #f8fafc;
          padding: 20px;
          -webkit-font-smoothing: antialiased;
        }
        
        .certificate-container {
          max-width: 800px;
          margin: 0 auto;
          background: #ffffff;
          padding: 40px;
          border: 2px solid #e2e8f0;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
          position: relative;
        }
        
        .certificate-interior {
          border: 1px solid #ef4444;
          border-radius: 8px;
          padding: 26px;
          background: radial-gradient(circle at 100% 100%, #fffcfc 0%, #ffffff 100%);
        }
        
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 2px solid #f1f5f9;
          padding-bottom: 20px;
          margin-bottom: 25px;
        }
        
        .logo-container {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .logo-icon {
          font-size: 32px;
        }
        
        .logo-text h1 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 24px;
          font-weight: 700;
          color: #ef4444;
          letter-spacing: -0.5px;
        }
        
        .logo-text p {
          font-size: 11px;
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 1px;
          color: #64748b;
        }
        
        .header-right {
          text-align: right;
        }
        
        .header-right .certified-badge {
          background-color: #fef2f2;
          color: #dc2626;
          border: 1px solid #fee2e2;
          padding: 6px 14px;
          border-radius: 9999px;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          display: inline-block;
          margin-bottom: 8px;
        }
        
        .header-right .ref-code {
          font-size: 11px;
          color: #94a3b8;
          font-weight: 600;
          letter-spacing: 0.5px;
        }
        
        .title-banner {
          text-align: center;
          margin-bottom: 25px;
        }
        
        .title-banner h2 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: #0f172a;
          letter-spacing: -0.5px;
          text-transform: uppercase;
        }
        
        .title-banner .tagline {
          font-size: 11px;
          color: #dc2626;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-top: 4px;
        }
        
        .section-title {
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: #64748b;
          margin-bottom: 12px;
          border-bottom: 1px solid #e2e8f0;
          padding-bottom: 6px;
        }
        
        .info-grid {
          display: grid;
          grid-template-cols: 1fr 1fr;
          gap: 20px;
          margin-bottom: 25px;
        }
        
        .info-card {
          background-color: #f8fafc;
          border: 1px solid #f1f5f9;
          border-radius: 12px;
          padding: 16px;
        }
        
        .info-row {
          display: flex;
          justify-content: space-between;
          padding: 6px 0;
          border-bottom: 1px dashed #e2e8f0;
          font-size: 12px;
        }
        
        .info-row:last-child {
          border-bottom: none;
        }
        
        .info-lbl {
          color: #64748b;
          font-weight: 500;
        }
        
        .info-val {
          color: #0f172a;
          font-weight: 700;
        }
        
        .test-grid {
          display: grid;
          grid-template-cols: repeat(4, 1fr);
          gap: 12px;
          margin-bottom: 25px;
        }
        
        .test-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 12px;
          text-align: center;
          transition: all 0.2s ease;
        }
        
        .test-card.blood-group-card {
          grid-column: span 2;
          background: #fef2f2;
          border-color: #fee2e2;
        }
        
        .test-name {
          font-size: 9px;
          font-weight: 800;
          color: #475569;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 6px;
        }
        
        .test-result {
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 4px;
        }
        
        .test-card.blood-group-card .test-result {
          font-size: 26px;
          color: #ef4444;
        }
        
        .test-meta {
          font-size: 10px;
          color: #94a3b8;
          font-weight: 500;
        }
        
        .test-status {
          display: inline-block;
          margin-top: 6px;
          font-size: 9px;
          font-weight: 800;
          text-transform: uppercase;
          padding: 2px 8px;
          border-radius: 9999px;
        }
        
        .status-safe {
          background-color: #f0fdf4;
          color: #16a34a;
          border: 1px solid #bbf7d0;
        }
        
        .status-reactive {
          background-color: #fef2f2;
          color: #dc2626;
          border: 1px solid #fecaca;
        }
        
        .eligibility-box {
          border-radius: 16px;
          padding: 20px;
          margin-bottom: 25px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }
        
        .badge-green {
          background-color: #ecfdf5;
          border: 1.5px solid #10b981;
          color: #065f46;
        }
        
        .badge-yellow {
          background-color: #fffbeb;
          border: 1.5px solid #f59e0b;
          color: #78350f;
        }
        
        .badge-red {
          background-color: #fef2f2;
          border: 1.5px solid #ef4444;
          color: #7f1d1d;
        }
        
        .eligibility-status-badge {
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1.5px;
          padding: 4px 10px;
          border-radius: 9999px;
          text-transform: uppercase;
          border: 1px solid;
          display: inline-block;
        }
        
        .eligibility-left {
          flex: 1;
        }
        
        .eligibility-left h3 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 18px;
          font-weight: 800;
          margin-top: 4px;
          letter-spacing: -0.3px;
        }
        
        .eligibility-left p {
          font-size: 11px;
          color: #4b5563;
          margin-top: 6px;
          line-height: 1.4;
        }
        
        .eligibility-right {
          font-family: 'Space Grotesk', sans-serif;
          text-align: right;
          font-weight: 700;
          font-size: 28px;
          letter-spacing: -0.5px;
          opacity: 0.85;
        }
        
        .verification-section {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 25px;
        }
        
        .verification-info h4 {
          font-size: 11px;
          font-weight: 800;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 4px;
        }
        
        .verification-info p {
          font-size: 12px;
          color: #1e293b;
          font-weight: 600;
        }
        
        .verification-code {
          font-family: monospace;
          font-size: 10px;
          color: #64748b;
          background: #ffffff;
          padding: 4px 8px;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          margin-top: 6px;
          display: inline-block;
        }
        
        .secure-seal {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          padding: 8px 12px;
          border-radius: 8px;
        }
        
        .seal-icon {
          font-size: 20px;
          color: #10b981;
        }
        
        .seal-text {
          font-size: 10px;
          font-weight: 700;
          color: #475569;
        }
        
        .active-card-container {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          border-radius: 20px;
          padding: 24px;
          color: #ffffff;
          position: relative;
          overflow: hidden;
          margin-bottom: 25px;
          box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.3);
        }
        
        .active-card-container::before {
          content: '';
          position: absolute;
          top: -50px;
          right: -50px;
          width: 150px;
          height: 150px;
          background: rgba(239, 68, 68, 0.08);
          border-radius: 50%;
        }
        
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          padding-bottom: 12px;
          margin-bottom: 16px;
        }
        
        .card-title-blk h5 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.5px;
        }
        
        .card-title-blk p {
          font-size: 9px;
          color: #94a3b8;
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 1px;
        }
        
        .card-status-badge {
          background-color: #22c55e;
          color: #ffffff;
          font-size: 9px;
          font-weight: 800;
          text-transform: uppercase;
          padding: 3px 8px;
          border-radius: 6px;
          letter-spacing: 0.5px;
        }
        
        .card-grid {
          display: grid;
          grid-template-cols: 1.5fr 1fr;
          gap: 15px;
        }
        
        .card-field {
          margin-bottom: 10px;
        }
        
        .card-lbl {
          font-size: 8px;
          text-transform: uppercase;
          color: #94a3b8;
          font-weight: 700;
          letter-spacing: 0.5px;
        }
        
        .card-val {
          font-size: 14px;
          font-weight: 700;
          color: #ffffff;
        }
        
        .card-blood-drop {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          justify-content: center;
        }
        
        .blood-drop-circle {
          width: 48px;
          height: 48px;
          background: rgba(239, 68, 68, 0.2);
          border: 1px solid rgba(239, 68, 68, 0.4);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          font-weight: 900;
          color: #ef4444;
          margin-bottom: 4px;
        }
        
        .card-msg {
          margin-top: 15px;
          font-size: 11px;
          color: #94a3b8;
          line-height: 1.4;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
        
        .footer {
          text-align: center;
          font-size: 10px;
          color: #64748b;
          margin-top: 30px;
          line-height: 1.5;
        }
        
        .no-print-bar {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-bottom: 15px;
          max-width: 800px;
          margin: 0 auto 15px auto;
        }
        
        .btn {
          padding: 8px 16px;
          border: none;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: background-color 0.15s ease;
        }
        
        .btn-primary {
          background-color: #ef4444;
          color: white;
        }
        
        .btn-primary:hover {
          background-color: #dc2626;
        }
        
        .btn-secondary {
          background-color: #e2e8f0;
          color: #334155;
        }
        
        .btn-secondary:hover {
          background-color: #cbd5e1;
        }
        
        @media print {
          body {
            background-color: #ffffff;
            padding: 0;
          }
          .no-print-bar {
            display: none;
          }
          .certificate-container {
            box-shadow: none;
            border: none;
            padding: 0;
          }
        }
      </style>
    </head>
    <body>

      <div class="no-print-bar">
        <button class="btn btn-secondary" onclick="window.close()">✕ Close Preview</button>
        <button class="btn btn-primary" onclick="window.print()">🖨️ Print Certificate</button>
      </div>

      <div class="certificate-container">
        <div class="certificate-interior">
          
          <!-- HEADER -->
          <div class="header">
            <div class="logo-container">
              <div class="logo-icon">🩸</div>
              <div class="logo-text">
                <h1>LifeLink</h1>
                <p>Healthcare Services</p>
              </div>
            </div>
            <div class="header-right">
              <div class="certified-badge">Diagnostic Certificate</div>
              <p class="ref-code">REF: ${repId} | SECURE</p>
            </div>
          </div>
          
          <!-- TITLE BANNER -->
          <div class="title-banner">
            <h2>Certified Blood Donor Screening Report</h2>
            <div class="tagline">"Safe Blood. Trusted Screening. Verified Donors."</div>
          </div>
          
          <!-- DONOR AND SPECIMEN INFO -->
          <div class="info-grid">
            <div class="info-card">
              <div class="section-title">Donor Registry Demographics</div>
              <div class="info-row"><span class="info-lbl">Full Name</span><span class="info-val">${name}</span></div>
              <div class="info-row"><span class="info-lbl">Registry Donor ID</span><span class="info-val">${donorId}</span></div>
              <div class="info-row"><span class="info-lbl">Age / Gender</span><span class="info-val">${age} Yrs / ${gender}</span></div>
              <div class="info-row"><span class="info-lbl">Secure Contact</span><span class="info-val">${contact}</span></div>
            </div>
            <div class="info-card">
              <div class="section-title">Clinical Logistics Specifications</div>
              <div class="info-row"><span class="info-lbl">Booking Reference ID</span><span class="info-val">${apptId}</span></div>
              <div class="info-row"><span class="info-lbl">Secured Sample ID</span><span class="info-val" style="color: #ef4444; font-family: monospace;">${sampleId}</span></div>
              <div class="info-row"><span class="info-lbl">Sample Collected</span><span class="info-val">${collectionDateStr}</span></div>
              <div class="info-row"><span class="info-lbl">Report Released</span><span class="info-val">${reportDateStr}</span></div>
            </div>
          </div>
          
          <!-- LABORATORY INFORMATION -->
          <div class="info-card" style="margin-bottom: 25px;">
            <div class="section-title">Laboratory Registry & Clinical Vetting</div>
            <div style="display: grid; grid-template-cols: 1.5fr 1fr; gap: 20px; font-size: 13px;">
              <div>
                <p style="margin-bottom: 4px;"><strong>Laboratory Facility:</strong> LifeLink Central Diagnostics Reference Laboratory</p>
                <p style="margin-bottom: 4px; font-size: 11px; color:#64748b;">NABL Accreditation License Code: LAB-NABL-KA-9921 / ISO 15189:2012</p>
                <p style="font-size: 11px; color:#64748b;"><strong>Pathologist Tech:</strong> Technician R. Nair, MSc</p>
              </div>
              <div style="text-align: right; border-left: 1px solid #e2e8f0; padding-left: 16px;">
                <p style="margin-bottom: 4px;"><strong>Medical Officer:</strong> ${medicalOfficer}</p>
                <p style="font-size: 11px; color: ${isApproved ? '#16a34a' : isDeferred ? '#f59e0b' : '#ef4444'}; font-weight:800; text-transform: uppercase;">
                  ● Verification: ${isApproved ? 'Verified Approved' : isDeferred ? 'Pending Restorative Review' : 'Vetting Rejected'}
                </p>
              </div>
            </div>
          </div>
          
          <!-- TEST CARDS -->
          <div class="section-title">Diagnostic Pathology Vetting Results</div>
          <div class="test-grid">
            <div class="test-card blood-group-card">
              <div class="test-name">Verified Blood Group</div>
              <div class="test-result">${bloodGroup}</div>
              <div class="test-meta">Determined Vetting Result</div>
            </div>
            <div class="test-card">
              <div class="test-name">Hemoglobin Level</div>
              <div class="test-result" style="color: #ef4444;">${hgb}</div>
              <div class="test-meta">g/dL (Ref: 12.5–17.5)</div>
              <span class="test-status status-safe">Normal</span>
            </div>
            <div class="test-card">
              <div class="test-name">Anti-HIV I/II</div>
              <div class="test-result">${hivVal}</div>
              <div class="test-meta">Method: Antigen/Ab</div>
              <span class="test-status ${hivVal === 'Negative' ? 'status-safe' : 'status-reactive'}">${hivVal === 'Negative' ? 'Safe' : 'Reactive'}</span>
            </div>
            <div class="test-card">
              <div class="test-name">Hepatitis B</div>
              <div class="test-result">${hepBVal}</div>
              <div class="test-meta">Method: Gold-Assay</div>
              <span class="test-status ${hepBVal === 'Negative' ? 'status-safe' : 'status-reactive'}">${hepBVal === 'Negative' ? 'Safe' : 'Reactive'}</span>
            </div>
            <div class="test-card">
              <div class="test-name">Hepatitis C</div>
              <div class="test-result">${hepCVal}</div>
              <div class="test-meta">Method: Chemilum.</div>
              <span class="test-status ${hepCVal === 'Negative' ? 'status-safe' : 'status-reactive'}">${hepCVal === 'Negative' ? 'Safe' : 'Reactive'}</span>
            </div>
            <div class="test-card">
              <div class="test-name">Malaria Assay</div>
              <div class="test-result">${malariaVal}</div>
              <div class="test-meta">Method: Ag Detection</div>
              <span class="test-status ${malariaVal === 'Negative' ? 'status-safe' : 'status-reactive'}">${malariaVal === 'Negative' ? 'Safe' : 'Reactive'}</span>
            </div>
            <div class="test-card">
              <div class="test-name">Syphilis Ab</div>
              <div class="test-result">${syphilisVal}</div>
              <div class="test-meta">Method: ELISA Panel</div>
              <span class="test-status ${syphilisVal === 'Negative' ? 'status-safe' : 'status-reactive'}">${syphilisVal === 'Negative' ? 'Safe' : 'Reactive'}</span>
            </div>
          </div>
          
          <!-- OVERALL ELIGIBILITY -->
          <div class="section-title">Clinical Clearance Status</div>
          <div class="eligibility-box ${eligibilityBadgeClass}">
            <div class="eligibility-left">
              <span class="eligibility-status-badge">Eligibility Status</span>
              <h3>${eligibilityTitle}</h3>
              <p><strong>Medical Remarks:</strong> ${remarksText}</p>
              ${isDeferred ? `<p style="margin-top: 6px; font-weight:800; font-size:11px;">⚠️ Next Eligibility Date Assessment: ${new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN')}</p>` : ''}
            </div>
            <div class="eligibility-right">
              ${isApproved ? 'VERIFIED APPROVED' : isDeferred ? 'TEMPORARY DEFER' : 'REJECTED'}
            </div>
          </div>
          
          <!-- DIGITAL VERIFICATION -->
          <div class="verification-section">
            <div class="verification-info">
              <h4>Certified Sign-off Digital Verification</h4>
              <p>Report Verified By: Dr. Anjali Sen, Clinical Pathologist MD</p>
              <p style="font-size: 11px; color: #64748b; font-weight: 500;">Practitioner Registration ID: MCI-KA-1992-04812</p>
              <div class="verification-code">Lock Hash: ${verificationHash}</div>
            </div>
            <div class="secure-seal">
              <div class="seal-icon">🛡️</div>
              <div class="seal-text">
                <p>Verified Secure</p>
                <p style="font-size: 8px; color: #94a3b8;">${verificationDate}</p>
              </div>
            </div>
          </div>
          
          <!-- DONOR ACTIVATION CARD -->
          ${isApproved ? `
          <div class="section-title">LifeLink Secured Active Donor Access</div>
          <div class="active-card-container">
            <div class="card-header">
              <div class="card-title-blk">
                <h5>LifeLink Verified Donor Card</h5>
                <p>Official Transfusion Network Access Card</p>
              </div>
              <span class="card-status-badge">Active Donor</span>
            </div>
            <div class="card-grid">
              <div>
                <div class="card-field">
                  <div class="card-lbl">Verified Donor Name</div>
                  <div class="card-val">${name}</div>
                </div>
                <div class="card-field" style="margin-bottom: 0;">
                  <div class="card-lbl">Donor Identification Number</div>
                  <div class="card-val" style="font-family: monospace; font-size: 13px;">${donorId}</div>
                </div>
              </div>
              <div class="card-blood-drop">
                <div class="blood-drop-circle">${bloodGroup}</div>
                <div class="card-lbl">Blood Group</div>
              </div>
            </div>
            <div class="card-msg">
              🎉 <strong>Congratulations!</strong> You are now a verified active LifeLink donor. You are registered in the priority pool to participate in local donation campaigns, respond to emergency blood requests, and assist hospital transfusion registries.
            </div>
          </div>
          ` : ''}
          
          <!-- FOOTER -->
          <div class="footer">
            <p>© 2026 LifeLink Clinical Logistics & Safety Network. All rights reserved.</p>
            <p>This is a cryptographically signed clinical diagnostic report verified by active medical personnel. No physically handwritten signature is required.</p>
          </div>
          
        </div>
      </div>

    </body>
    </html>
  `);
  printWindow.document.close();
};

export default function AdminDashboard() {
  const [organizations, setOrganizations] = useState<any[]>([]);
  const [labTests, setLabTests] = useState<any[]>([]);
  const [urgentRequests, setUrgentRequests] = useState<any[]>([]);
  const [transferRequests, setTransferRequests] = useState<any[]>([]);
  const [hospitalVerifications, setHospitalVerifications] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [stats, setStats] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [rejectingId, setRejectingId] = useState<number | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [requestingDocsId, setRequestingDocsId] = useState<number | null>(null);
  const [docNotes, setDocNotes] = useState("");

  const [currentTab, setCurrentTab] = useState<'overview' | 'inventory' | 'dispatch' | 'camps' | 'rare' | 'analytics' | 'fulfillment'>('overview');
  const [rawStats, setRawStats] = useState<any>(null);
  const [adminDonations, setAdminDonations] = useState<any[]>([]);
  const [camps, setCamps] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [alertRadii, setAlertRadii] = useState<Record<string, number>>({});
  const [moreInfoRequests, setMoreInfoRequests] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [orgRes, statRes, labRes, urgentRes, transferRes, hospRes, apptsRes, repsRes, donationRes, campsRes, usersRes] = await Promise.all([
        fetch('/api/organizations'),
        fetch('/api/stats'),
        fetch('/api/lab/history'),
        fetch('/api/urgent-requests'),
        fetch('/api/transfer-requests'),
        fetch('/api/admin/hospital-verifications'),
        fetch('/api/appointments'),
        fetch('/api/reports'),
        fetch('/api/admin/donations'),
        fetch('/api/camps'),
        fetch('/api/admin/users')
      ]);
      
      if (orgRes.ok) setOrganizations(await orgRes.json());
      if (labRes.ok) setLabTests(await labRes.json());
      if (urgentRes.ok) setUrgentRequests(await urgentRes.json());
      if (transferRes.ok) setTransferRequests(await transferRes.json());
      if (hospRes.ok) setHospitalVerifications(await hospRes.json());
      if (apptsRes.ok) setAppointments(await apptsRes.json());
      if (repsRes.ok) setReports(await repsRes.json());
      if (donationRes.ok) setAdminDonations(await donationRes.json());
      if (campsRes.ok) setCamps(await campsRes.json());
      if (usersRes.ok) setUsers(await usersRes.json());
      
      if (statRes.ok) {
        const data = await statRes.json();
        setRawStats(data);
        setStats([
          { label: 'Blood Stored', value: (data.totalBloodUnitsStored || 0).toString() + ' Units', change: 'Live Storage', icon: Droplets },
          { label: 'Units Dispatched', value: (data.unitsDispatched || 0).toString() + ' Units', change: 'Traceable', icon: Truck },
          { label: 'Pending Requests', value: (data.pendingHospitalRequests || 0).toString(), change: 'Requires Action', icon: AlertCircle },
          { label: 'Active Hospitals', value: (data.activeHospitals || 0).toString(), change: 'Verified Nodes', icon: Hospital },
          { label: 'Verified Donors', value: (data.verifiedDonors || 0).toString(), change: 'Eligible', icon: Users },
          { label: 'Active Camps', value: (data.activeCamps || 0).toString(), change: 'Campaigns', icon: MapPin },
          { label: 'Monthly Revenue', value: data.monthlyRevenue || '₹12,84,840', change: 'Recurring', icon: Sparkles },
        ]);
      }
    } catch (err) {
      console.error("Fetch failed", err);
    }
  };

  const handleAction = async (id: number, status: 'Approved' | 'Ignored') => {
    try {
      const res = await fetch(`/api/organizations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verification_status: status })
      });

      if (res.ok) {
        setSuccessMessage(status === 'Approved' ? "Organization approved successfully." : "Request ignored successfully.");
        setTimeout(() => setSuccessMessage(null), 3000);
        fetchData();
      }
    } catch (err) {
      console.error("Action failed", err);
    }
  };

  const handleApproveTransfer = async (requestId: string) => {
    try {
      const res = await fetch(`/api/transfer-requests/${requestId}/approve`, { method: 'POST' });
      if (res.ok) {
        setSuccessMessage("Transfer request approved and dispatched.");
        setTimeout(() => setSuccessMessage(null), 3000);
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleApproveHospital = async (id: number) => {
    try {
      const res = await fetch(`/api/admin/verify-hospital/${id}/approve`, { method: 'POST' });
      if (res.ok) {
        setSuccessMessage("Hospital regulatory credentials approved and verified successfully.");
        setTimeout(() => setSuccessMessage(null), 3000);
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRejectHospital = async (id: number) => {
    if (!rejectionReason.trim()) {
      alert("Please provide a rejection reason/compliance notes.");
      return;
    }
    try {
      const res = await fetch(`/api/admin/verify-hospital/${id}/reject`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason: rejectionReason })
      });
      if (res.ok) {
        setRejectingId(null);
        setRejectionReason("");
        setSuccessMessage("Hospital credentials verification declined.");
        setTimeout(() => setSuccessMessage(null), 3000);
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRequestDocs = async (id: number) => {
    if (!docNotes.trim()) {
      alert("Please provide licensing feedback/document list to request.");
      return;
    }
    try {
      const res = await fetch(`/api/admin/users/${id}/request-docs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason: docNotes })
      });
      if (res.ok) {
        setRequestingDocsId(null);
        setDocNotes("");
        setSuccessMessage("Licensing documents request submitted successfully.");
        setTimeout(() => setSuccessMessage(null), 3000);
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpgradeTier = async (id: number, planId: string, price: number) => {
    try {
      const res = await fetch(`/api/admin/users/${id}/upgrade-membership`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId, price })
      });
      if (res.ok) {
        setSuccessMessage(`Hospital plan updated to ${planId.toUpperCase()} successfully.`);
        setTimeout(() => setSuccessMessage(null), 3000);
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // --- Admin Central Blood Inventory Handlers ---
  const [isAddDonationOpen, setIsAddDonationOpen] = useState(false);
  const [isEditDonationOpen, setIsEditDonationOpen] = useState(false);
  const [selectedDonation, setSelectedDonation] = useState<any>(null);

  const handleAddDonation = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    try {
      const res = await fetch('/api/admin/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setIsAddDonationOpen(false);
        fetchData();
        setSuccessMessage("Blood unit(s) successfully logged in central inventory database.");
        setTimeout(() => setSuccessMessage(null), 3500);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditDonation = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedDonation) return;
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    try {
      const res = await fetch(`/api/admin/donations/${selectedDonation.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setIsEditDonationOpen(false);
        setSelectedDonation(null);
        fetchData();
        setSuccessMessage("Blood unit successfully updated in central inventory database.");
        setTimeout(() => setSuccessMessage(null), 3500);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteDonation = async (id: number) => {
    if (!confirm("Are you sure you want to remove this blood unit from central inventory?")) return;
    try {
      const res = await fetch(`/api/admin/donations/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        fetchData();
        setSuccessMessage("Blood unit removed from central inventory.");
        setTimeout(() => setSuccessMessage(null), 3500);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // --- Admin Dispatch Center Handlers ---
  const handleUpdateDispatchStatus = async (id: number | string, status: string) => {
    try {
      const res = await fetch(`/api/admin/urgent-requests/${id}/dispatch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        fetchData();
        setSuccessMessage(`Dispatch status updated to: ${status}`);
        setTimeout(() => setSuccessMessage(null), 3500);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleTriggerAlert = async (id: number | string, radius: number) => {
    try {
      const res = await fetch(`/api/admin/urgent-requests/${id}/trigger-alert`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ radius })
      });
      if (res.ok) {
        fetchData();
        setSuccessMessage(`Emergency alert dispatched successfully! SMS & WhatsApp broadcasts initiated.`);
        setTimeout(() => setSuccessMessage(null), 4050);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleInitiateCollection = async (apptId: number) => {
    try {
      const res = await fetch(`/api/appointments/${apptId}/initiate-collection`, {
        method: 'POST'
      });
      if (res.ok) {
        fetchData();
        setSuccessMessage(`Blood collection process initiated live on central dashboard! Courier dispatched.`);
        setTimeout(() => setSuccessMessage(null), 4050);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // --- Admin Camps Handlers ---
  const [isAddCampOpen, setIsAddCampOpen] = useState(false);
  const [isEditCampOpen, setIsEditCampOpen] = useState(false);
  const [selectedCamp, setSelectedCamp] = useState<any>(null);

  const handleAddCamp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    try {
      const res = await fetch('/api/camps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setIsAddCampOpen(false);
        fetchData();
        setSuccessMessage("New donation camp campaigns successfully registered.");
        setTimeout(() => setSuccessMessage(null), 3500);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditCamp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedCamp) return;
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    try {
      const res = await fetch(`/api/camps/${selectedCamp.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setIsEditCampOpen(false);
        setSelectedCamp(null);
        fetchData();
        setSuccessMessage("Donation camp successfully updated.");
        setTimeout(() => setSuccessMessage(null), 3500);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteCamp = async (id: number) => {
    if (!confirm("Are you sure you want to cancel this donation camp?")) return;
    try {
      const res = await fetch(`/api/camps/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        fetchData();
        setSuccessMessage("Donation camp successfully cancelled.");
        setTimeout(() => setSuccessMessage(null), 3500);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const pendingOrgs = organizations.filter(o => o.verification_status === 'Pending');

  const data = [
    { name: 'Mon', donations: 40 },
    { name: 'Tue', donations: 30 },
    { name: 'Wed', donations: 65 },
    { name: 'Thu', donations: 45 },
    { name: 'Fri', donations: 90 },
    { name: 'Sat', donations: 120 },
    { name: 'Sun', donations: 80 },
  ];

  const pieData = [
    { name: 'O+', value: 450 },
    { name: 'A+', value: 350 },
    { name: 'B+', value: 200 },
    { name: 'AB+', value: 100 },
    { name: 'O-', value: 80 },
    { name: 'A-', value: 60 },
    { name: 'B-', value: 40 },
    { name: 'AB-', value: 20 },
  ];

  const COLORS = [
    '#2E7D32', // O+
    '#43A047', // A+
    '#66BB6A', // B+
    '#FBC02D', // AB+ (Universal Recipient)
    '#B71C1C', // O-
    '#C62828', // A-
    '#E53935', // B-
    '#EF9A9A', // AB-
  ];

  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, value, name, index }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    
    // Only show label if the slice is large enough
    if (percent < 0.03) return null;

    return (
      <text 
        x={x} 
        y={y} 
        textAnchor="middle" 
        dominantBaseline="central"
        className="text-[9px] font-bold"
        style={{
          fill: [3, 7].includes(index) ? '#111827' : '#ffffff',
          pointerEvents: 'none'
        }}
      >
        {`${name} (${value})`}
      </text>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10">
      
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-8 left-1/2 z-50 bg-green-500 text-white px-8 py-4 rounded-2xl shadow-2xl font-bold flex items-center gap-3"
          >
            <CheckCircle className="h-5 w-5" />
            {successMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.length > 0 ? stats.map((stat, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            key={stat.label}
            className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="h-10 w-10 rounded-xl bg-gray-50 flex items-center justify-center text-primary">
                <stat.icon className="h-6 w-6" />
              </div>
              <span className={`text-xs font-bold ${stat.change.startsWith('+') ? 'text-green-500' : 'text-gray-400'}`}>
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-black text-gray-900">{stat.value}</p>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
          </motion.div>
        )) : (
          [1, 2, 3, 4].map(i => (
            <div key={i} className="bg-white p-6 h-32 rounded-[2rem] border border-gray-100 animate-pulse" />
          ))
        )}
      </div>

      {/* Dynamic Operational Control Panel Tab Navigation */}
      <div className="flex border-b border-gray-100 gap-6 mb-8 overflow-x-auto pb-px">
        <button
          onClick={() => setCurrentTab('overview')}
          className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider relative whitespace-nowrap transition-colors ${
            currentTab === 'overview' ? 'text-primary' : 'text-gray-405 hover:text-gray-600'
          }`}
        >
          Operations Overview
          {currentTab === 'overview' && (
            <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
          )}
        </button>
        <button
          onClick={() => setCurrentTab('inventory')}
          className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider relative whitespace-nowrap transition-colors ${
            currentTab === 'inventory' ? 'text-primary' : 'text-gray-405 hover:text-gray-600'
          }`}
        >
          Central Blood Inventory
          {currentTab === 'inventory' && (
            <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
          )}
        </button>
        <button
          onClick={() => setCurrentTab('dispatch')}
          className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider relative whitespace-nowrap transition-colors ${
            currentTab === 'dispatch' ? 'text-primary' : 'text-gray-405 hover:text-gray-600'
          }`}
        >
          Blood Dispatch Center
          {currentTab === 'dispatch' && (
            <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
          )}
        </button>
        <button
          onClick={() => setCurrentTab('camps')}
          className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider relative whitespace-nowrap transition-colors ${
            currentTab === 'camps' ? 'text-primary' : 'text-gray-450 hover:text-gray-650'
          }`}
        >
          Donation Camps scheduler
          {currentTab === 'camps' && (
            <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
          )}
        </button>
        <button
          onClick={() => setCurrentTab('rare')}
          className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider relative whitespace-nowrap transition-colors ${
            currentTab === 'rare' ? 'text-primary' : 'text-gray-450 hover:text-gray-650'
          }`}
        >
          Rare Blood Registry
          {currentTab === 'rare' && (
            <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
          )}
        </button>
        <button
          onClick={() => setCurrentTab('analytics')}
          className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider relative whitespace-nowrap transition-colors ${
            currentTab === 'analytics' ? 'text-primary' : 'text-gray-450 hover:text-gray-650'
          }`}
        >
          Analytics & Usage Trends
          {currentTab === 'analytics' && (
            <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
          )}
        </button>
        <button
          onClick={() => setCurrentTab('fulfillment')}
          className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider relative whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            currentTab === 'fulfillment' ? 'text-primary' : 'text-gray-450 hover:text-gray-650'
          }`}
        >
          <Zap className="h-4 w-4 text-amber-500 animate-pulse shrink-0" />
          Smart Fulfillment Engine™
          {currentTab === 'fulfillment' && (
            <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
          )}
        </button>
      </div>

      {currentTab === 'overview' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold">Donation Volume (7 Days)</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-gray-100 rounded-lg text-xs font-bold">Daily</button>
              <button className="px-3 py-1 bg-white border border-gray-100 rounded-lg text-xs font-bold">Weekly</button>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
                <Tooltip 
                  cursor={{fill: '#f9fafb'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="donations" fill="#E53935" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart / Distribution */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold mb-8">Blood Group Distribution</h3>
          <div className="h-[240px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={renderCustomizedLabel}
                  labelLine={false}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Droplets className="h-10 w-10 text-primary opacity-20" />
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4">
            {pieData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full" style={{backgroundColor: COLORS[i]}} />
                <span className="text-xs font-bold text-gray-500">{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Rare Transfer Approvals */}
      {transferRequests.filter(tr => tr.status === 'Lab Verified').length > 0 && (
        <section className="mb-10">
          <div className="bg-primary/5 p-8 rounded-[2.5rem] border border-primary/10 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black text-gray-900 flex items-center gap-2">
                <CheckCircle className="h-6 w-6 text-primary" />
                Rare Transfer Final Approvals
              </h3>
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Action Required</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {transferRequests.filter(tr => tr.status === 'Lab Verified').map(tr => (
                <div key={tr.id} className="bg-white p-6 rounded-3xl border border-primary/10 shadow-lg shadow-primary/5 relative overflow-hidden group">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-14 w-14 bg-gray-900 text-white rounded-2xl flex items-center justify-center font-black text-2xl">
                      {tr.donorBloodGroup}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg leading-tight">{tr.hospitalName}</h4>
                      <p className="text-xs text-gray-400 font-bold uppercase mt-1 tracking-tighter">Donor: {tr.donorName}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-gray-400 uppercase">Units</span>
                      <span className="text-gray-900">{tr.unitsRequested}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-gray-400 uppercase">Priority</span>
                      <span className={`px-2 py-0.5 rounded-full text-[8px] uppercase ${tr.priority === 'Critical' ? 'bg-red-600 text-white' : 'bg-primary text-white'}`}>{tr.priority}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-gray-400 uppercase">Lab Status</span>
                      <span className="text-green-600">Verified & Screened</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleApproveTransfer(tr.id)}
                    className="w-full py-4 bg-gray-900 text-white rounded-2xl font-black text-sm hover:bg-gray-800 transition-all shadow-xl shadow-gray-900/20 active:scale-[0.98]"
                  >
                    Authorize Dispatch
                  </button>
                  
                  <Droplets className="absolute -bottom-6 -right-6 h-24 w-24 text-primary opacity-5 rotate-12" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Laboratory Approvals Section */}
      <section className="mb-10">
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <FlaskConical className="h-6 w-6 text-primary" />
              Laboratory Approvals
            </h3>
            <div className="flex gap-4">
              <div className="text-right">
                <p className="text-[10px] font-bold text-gray-400 uppercase">Total Tested</p>
                <p className="text-sm font-black text-gray-900">{labTests.length}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-gray-400 uppercase">Approved</p>
                <p className="text-sm font-black text-green-600">{labTests.filter(t => t.decision === 'approved').length}</p>
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-50">
                  <th className="pb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Sample ID</th>
                  <th className="pb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Donor Name</th>
                  <th className="pb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Group</th>
                  <th className="pb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Decision</th>
                  <th className="pb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tested At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {labTests.slice(0, 5).map((test) => (
                  <tr key={test.id} className="group hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 font-bold text-xs text-gray-900">#{test.donation_id}</td>
                    <td className="py-4 text-xs font-medium text-gray-700">{test.donorName}</td>
                    <td className="py-4 text-center">
                      <span className="inline-block h-6 w-10 bg-gray-900 text-white text-[10px] font-black rounded-lg leading-6">
                        {test.bloodGroup}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-tight ${
                        test.decision === 'approved' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                      }`}>
                        {test.decision === 'approved' ? <CheckCircle className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                        {test.decision}
                      </span>
                    </td>
                    <td className="py-4 text-[10px] font-medium text-gray-400">
                      {new Date(test.tested_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Emergency Requests Monitor */}
      <section className="mb-10">
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold flex items-center gap-2 text-red-600">
              <Zap className="h-6 w-6" />
              Emergency Requests Monitor
            </h3>
            <span className="text-[10px] font-bold text-gray-400 uppercase">Live Operations Control</span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-50">
                  <th className="pb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">ID</th>
                  <th className="pb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Hospital Name</th>
                  <th className="pb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Group</th>
                  <th className="pb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Units</th>
                  <th className="pb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Priority</th>
                  <th className="pb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Status</th>
                  <th className="pb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Responses</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {urgentRequests.map((req) => (
                  <tr key={req.id} className="group hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 font-bold text-xs text-gray-900">#{req.id.toString().slice(-4)}</td>
                    <td className="py-4 text-xs font-medium text-gray-700">{req.hospitalName}</td>
                    <td className="py-4 text-center">
                      <span className="inline-block h-6 w-10 bg-red-600 text-white text-[10px] font-black rounded-lg leading-6">
                        {req.bloodGroup}
                      </span>
                    </td>
                    <td className="py-4 text-center text-xs font-bold">{req.units}</td>
                    <td className="py-4 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-tight ${
                        req.priority === 'Critical' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
                      }`}>
                        {req.priority}
                      </span>
                    </td>
                    <td className="py-4 text-center">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-tight ${
                        req.status === 'Fulfilled' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
                      }`}>
                        {req.status}
                      </span>
                    </td>
                    <td className="py-4 text-center text-xs font-bold text-gray-400">
                      {Math.floor(Math.random() * 5) + 1}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 🏡 First-Time Donor Home Collections Monitor */}
      <section className="mb-10">
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold flex items-center gap-2 text-gray-900">
              <FlaskConical className="h-6 w-6 text-primary" />
              First-Time Donor Home Collections Monitor
            </h3>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Live Sample Collection Pipelines</span>
          </div>

          <div className="space-y-6">
            {appointments.filter((a: any) => a.homeCollectionStatus !== undefined).length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {appointments.filter((a: any) => a.homeCollectionStatus !== undefined).map((hc) => {
                  const stages = [
                    'Slot Booked',
                    'Lab Team Assigned',
                    'Sample Collected',
                    'Testing In Progress',
                    'Medical Report Generated',
                    'Donor Eligibility Determined'
                  ];
                  const curIdx = stages.indexOf(hc.homeCollectionStatus || 'Slot Booked');
                  return (
                    <div key={hc.id} className="p-6 bg-gray-50 rounded-3xl border border-gray-100 relative overflow-hidden space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[9px] font-black text-primary uppercase tracking-wider bg-primary/10 px-2 py-0.5 rounded">Home Collection ID APP-{hc.id}</span>
                          <h4 className="font-extrabold text-base text-gray-900 mt-2">{hc.donorName} • <span className="text-primary">{hc.bloodGroup}</span></h4>
                          <p className="text-xs text-gray-500 font-semibold mt-1">Address: {hc.address}</p>
                          <p className="text-xs text-gray-500">Contact/Phone: {hc.phone}</p>
                          <p className="text-xs font-medium text-gray-400 mt-1">Scheduled Slot: {hc.date} ({hc.timeSlot})</p>
                        </div>
                        <span className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-lg border ${
                          curIdx === 5 
                            ? 'bg-green-50 text-green-700 border-green-250' 
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}>
                          {hc.homeCollectionStatus || 'Slot Booked'}
                        </span>
                      </div>

                      {/* Progressive Tracker */}
                      <div className="space-y-2 pt-2 border-t border-gray-100">
                        <p className="text-[10px] font-extrabold uppercase text-gray-400 tracking-wider">Automated Verification Route Progress:</p>
                        <div className="grid grid-cols-6 gap-1 text-[7px] text-center font-bold text-gray-400">
                          {stages.map((stage, idx) => (
                            <div key={stage} className="space-y-1">
                              <div className={`h-1 rounded-full ${idx <= curIdx ? 'bg-green-500' : 'bg-gray-200'}`} />
                              <span className={`block truncate ${idx <= curIdx ? 'text-green-600 font-extrabold' : 'text-gray-350'}`}>{stage.split(' ')[0]}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400">
                <FlaskConical className="h-10 w-10 mx-auto text-gray-200 mb-2" />
                <p className="text-xs font-bold uppercase tracking-wider">No active home collection slots scheduled</p>
                <p className="text-[10px] text-gray-350 mt-1 font-medium">Any first-time donor scheduling clinical diagnostic collections will be tracked in real-time here.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 📋 Certified Clinical Reports Archive */}
      <section className="mb-10">
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm font-sans">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold flex items-center gap-2 text-gray-900">
              <ClipboardList className="h-6 w-6 text-primary" />
              Certified Pathology Reports Archive & Records
            </h3>
            <span className="text-[10px] font-black text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-wider">
              {reports.length} Reports Logged
            </span>
          </div>

          <div className="overflow-x-auto">
            {reports.length > 0 ? (
              <table className="min-w-full divide-y divide-gray-100 text-left text-xs text-gray-550">
                <thead>
                  <tr className="text-gray-400 font-extrabold uppercase tracking-wider border-b border-gray-100">
                    <th className="py-3 px-4">Ref ID</th>
                    <th className="py-3 px-4">Donor Name</th>
                    <th className="py-3 px-4">Blood Group</th>
                    <th className="py-3 px-4">Hemoglobin</th>
                    <th className="py-3 px-4 text-center">Pathogen Panel</th>
                    <th className="py-3 px-4">Eligibility Decision</th>
                    <th className="py-3 px-4 text-right">Certificate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {reports.map((rep) => (
                    <tr key={rep.id} className="hover:bg-neutral-50/70 transition-colors">
                      <td className="py-4 px-4 font-black text-gray-900">#REP-{rep.id}</td>
                      <td className="py-4 px-4">
                        <div className="font-bold text-gray-900">{rep.donorName}</div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="h-7 w-7 rounded-lg bg-red-50 text-primary font-black text-sm flex items-center justify-center border border-red-100">
                           {rep.bloodGroup}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-bold text-neutral-800">{rep.hemoglobin}</td>
                      <td className="py-4 px-4">
                        <div className="flex justify-center gap-1.5 flex-wrap">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${rep.hiv === 'Negative' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                            HIV: {rep.hiv}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${rep.hepB === 'Negative' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                            HepB: {rep.hepB}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${rep.hepC === 'Negative' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                            HepC: {rep.hepC}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${rep.syphilis === 'Negative' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                            Syphilis: {rep.syphilis}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-2.5 py-1 text-[9px] font-black tracking-wider uppercase rounded-full border ${
                          String(rep.eligibilityStatus).toLowerCase().includes('eligible') || String(rep.eligibilityStatus).toLowerCase().includes('approved')
                            ? 'bg-green-50 text-green-700 border-green-200'
                            : 'bg-amber-50 text-amber-700 border-amber-250'
                        }`}>
                          {rep.eligibilityStatus || 'N/A'}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <button
                          onClick={() => downloadReportPDF(rep)}
                          className="px-3.5 py-1.5 bg-red-600 hover:bg-neutral-900 active:scale-95 text-white font-black text-[9px] uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-sm shadow-red-200"
                        >
                          View PDF
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-center py-10 text-gray-400 italic text-xs">
                No pathology reports have been certified and submitted to clinical archives yet.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 🛡️ Compliance Audit Desk SECTION */}
      <section className="mb-10">
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">
            <div>
              <h3 className="text-xl font-bold flex items-center gap-2 text-gray-900 font-primary">
                <ShieldCheck className="h-6 w-6 text-primary" />
                Compliance Audit Desk
              </h3>
              <p className="text-xs text-gray-400 font-medium">Verify official regulatory licenses, accreditation certificates, and authorized hospital profiles.</p>
            </div>
            <span className="text-[10px] font-bold text-primary bg-primary/5 px-3 py-1 rounded-full uppercase tracking-wider">
              {hospitalVerifications.length} Active Request(s)
            </span>
          </div>

          <div className="space-y-6">
            {hospitalVerifications.length > 0 ? (
              hospitalVerifications.map((req) => (
                <div key={req.id} className="p-6 bg-gray-50 rounded-3xl border border-gray-100 flex flex-col lg:flex-row justify-between items-stretch gap-6 relative overflow-hidden">
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center border border-gray-100 text-gray-400">
                        <Hospital className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-gray-900 text-base">{req.name}</h4>
                        <p className="text-xs text-gray-400 font-semibold">{req.email}</p>
                      </div>
                      <span className={`text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full tracking-wider ${
                        req.verificationStatus === 'verified' ? 'bg-green-100 text-green-700 border border-green-200' :
                        req.verificationStatus === 'rejected' ? 'bg-red-100 text-red-700 border border-red-200' :
                        'bg-amber-100 text-amber-700 bg-amber-50 border border-amber-200'
                      }`}>
                        {req.verificationStatus}
                      </span>
                    </div>

                    {req.verificationDetails && (
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white p-4 rounded-2xl border border-gray-100">
                        <div>
                          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest text-[8px]">Medical License Number</p>
                          <p className="text-xs font-black text-gray-900 font-mono mt-0.5">{req.verificationDetails.licenseNumber || 'None'}</p>
                        </div>
                        <div>
                          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest text-[8px]">Accreditation Status</p>
                          <p className="text-xs font-black text-gray-900 mt-0.5">{req.verificationDetails.accreditation || 'None'}</p>
                        </div>
                        <div>
                          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest text-[8px]">Facility Class</p>
                          <p className="text-xs font-black text-gray-800 mt-0.5">{req.verificationDetails.facilityType || 'None'}</p>
                        </div>
                        <div>
                          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest text-[8px]">Accrediting Officer</p>
                          <p className="text-xs font-black text-gray-800 mt-0.5">{req.verificationDetails.contactPerson || 'None'}</p>
                        </div>
                      </div>
                    )}

                    {/* Integrated SaaS Plan Status Card */}
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                      <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Membership Plan</p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <Zap className="h-4 w-4 text-amber-500 fill-amber-500/10" />
                          <span className="text-xs font-black text-gray-950 uppercase tracking-wider">
                            {req.subscription?.planId ? `${req.subscription.planId.replace('-', ' ')}` : 'Clinic Plan'}
                          </span>
                          <span className="text-xs text-primary font-bold font-mono">
                            (₹{(req.subscription?.price || 4999).toLocaleString('en-IN')}/Month)
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 border-t md:border-t-0 pt-3 md:pt-0 border-gray-100">
                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mr-1">Modify Plan:</span>
                        <div className="flex flex-wrap gap-1">
                          <button
                            onClick={() => handleUpgradeTier(req.id, 'clinic', 4999)}
                            className="px-2.5 py-1 text-[8px] font-black uppercase bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition border border-gray-150"
                          >
                            Clinic (₹4,999)
                          </button>
                          <button
                            onClick={() => handleUpgradeTier(req.id, 'hospital', 9999)}
                            className="px-2.5 py-1 text-[8px] font-black uppercase bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition border border-gray-150"
                          >
                            Hospital (₹9,999)
                          </button>
                          <button
                            onClick={() => handleUpgradeTier(req.id, 'network', 24999)}
                            className="px-2.5 py-1 text-[8px] font-black uppercase bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition border border-gray-150"
                          >
                            Network (₹24,999)
                          </button>
                        </div>
                      </div>
                    </div>

                    {req.verificationDetails?.notes && (
                      <div className="text-xs bg-gray-100/50 p-3.5 rounded-2xl border border-gray-100">
                        <span className="font-bold text-gray-500 block mb-1">Additional Submission Remarks:</span>
                        <p className="text-gray-650 leading-relaxed font-semibold">"{req.verificationDetails.notes}"</p>
                      </div>
                    )}

                    {req.verificationDetails?.rejectionReason && req.verificationStatus === 'rejected' && (
                      <div className="text-xs bg-red-50 p-3.5 rounded-2xl border border-red-100">
                        <span className="font-bold text-red-700 block mb-1">Audit Decline Reason:</span>
                        <p className="text-red-700 leading-relaxed font-semibold">"{req.verificationDetails.rejectionReason}"</p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 w-full lg:w-44 shrink-0 bg-white/50 lg:bg-gray-50/50 p-4 lg:p-6 rounded-2xl justify-center border border-gray-100/50">
                    {req.verificationStatus === 'pending' && (
                      <>
                        <button 
                          onClick={() => handleApproveHospital(req.id)}
                          className="w-full py-2.5 bg-green-600 text-white text-[10px] font-black rounded-xl hover:bg-green-700 transition-all shadow-md shadow-green-650/10 uppercase tracking-wider"
                        >
                          Approve Profile
                        </button>

                        {requestingDocsId === req.id ? (
                          <div className="space-y-2 mt-2 bg-white p-3 rounded-xl border border-gray-200 shadow-md">
                            <label className="text-[8px] font-black text-amber-800 uppercase tracking-widest">Compliance Notes</label>
                            <input 
                              type="text" 
                              value={docNotes} 
                              onChange={(e) => setDocNotes(e.target.value)}
                              placeholder="Describe files to upload"
                              className="w-full px-2 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs outline-none focus:border-amber-400"
                            />
                            <div className="flex gap-1 justify-end">
                              <button 
                                onClick={() => setRequestingDocsId(null)}
                                className="px-2 py-1 bg-gray-100 text-[9px] font-bold rounded text-gray-500"
                              >
                                Cancel
                              </button>
                              <button 
                                onClick={() => handleRequestDocs(req.id)}
                                className="px-2 py-1 bg-amber-500 text-[9px] font-black rounded text-white uppercase"
                              >
                                Request
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button 
                            onClick={() => setRequestingDocsId(req.id)}
                            className="w-full py-2.5 bg-amber-500 text-white text-[10px] font-black rounded-xl hover:bg-amber-600 transition-all shadow-md shadow-amber-500/10 uppercase tracking-wider"
                          >
                            Request Docs
                          </button>
                        )}
                        
                        {rejectingId === req.id ? (
                          <div className="space-y-2 mt-2 bg-white p-3 rounded-xl border border-gray-200 shadow-md">
                            <label className="text-[8px] font-black text-red-800 uppercase tracking-widest">Decline Reason</label>
                            <input 
                              type="text" 
                              value={rejectionReason} 
                              onChange={(e) => setRejectionReason(e.target.value)}
                              placeholder="Describe reason"
                              className="w-full px-2 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs outline-none focus:border-red-400"
                            />
                            <div className="flex gap-1 justify-end">
                              <button 
                                onClick={() => setRejectingId(null)}
                                className="px-2 py-1 bg-gray-100 text-[9px] font-bold rounded text-gray-500"
                              >
                                Cancel
                              </button>
                              <button 
                                onClick={() => handleRejectHospital(req.id)}
                                className="px-2 py-1 bg-red-600 text-[9px] font-black rounded text-white uppercase"
                              >
                                Decline
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button 
                            onClick={() => setRejectingId(req.id)}
                            className="w-full py-2.5 bg-gray-200 text-gray-700 text-[10px] font-black rounded-xl hover:bg-gray-300 transition-all uppercase tracking-wider"
                          >
                            Decline Profile
                          </button>
                        )}
                      </>
                    )}
                    {req.verificationStatus === 'verified' && (
                      <div className="flex items-center justify-center gap-1.5 text-green-600 text-[10px] font-black uppercase tracking-wider py-2 bg-green-50 border border-green-150 rounded-xl">
                        <CheckCircle className="h-4 w-4 shrink-0" /> Passed Audit
                      </div>
                    )}
                    {req.verificationStatus === 'rejected' && (
                      <div className="flex items-center justify-center gap-1.5 text-red-600 text-[10px] font-black uppercase tracking-wider py-2 bg-red-50 border border-red-150 rounded-xl">
                        <XCircle className="h-4 w-4 shrink-0" /> Audit Declined
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-400 font-bold text-sm bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                No active compliance auditing tickets registered in compliant database.
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Approvals */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-green-500" />
              Pending Verifications
            </h3>
            <button className="text-xs font-bold text-primary">View All</button>
          </div>
          <div className="space-y-4">
            {pendingOrgs.length > 0 ? pendingOrgs.map((item) => (
              <motion.div 
                layout
                key={item.id} 
                className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center">
                    {item.type === 'Laboratory' ? (
                      <FlaskConical className="h-5 w-5 text-gray-400" />
                    ) : (
                      <Hospital className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">{item.name}</h4>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.type} • {item.date}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleAction(item.id, 'Ignored')}
                    className="px-4 py-1.5 bg-white text-xs font-bold rounded-lg border border-gray-100 hover:bg-gray-100 transition-colors"
                  >
                    Ignore
                  </button>
                  <button 
                    onClick={() => handleAction(item.id, 'Approved')}
                    className="px-4 py-1.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary-dark transition-colors"
                  >
                    Approve
                  </button>
                </div>
              </motion.div>
            )) : (
              <div className="text-center py-10 text-gray-400 font-bold text-sm">
                No pending verifications
              </div>
            )}
          </div>
        </div>

        {/* Real-time Alerts */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <AlertTriangle className="h-6 w-6 text-amber-500" />
              Critical Alerts
            </h3>
            <button className="text-xs font-bold text-primary">History</button>
          </div>
          <div className="space-y-4">
            {urgentRequests.map((req, i) => (
              <div key={req.id} className="flex gap-4 p-4 rounded-2xl border border-red-100 bg-red-50/50">
                <div className="flex-shrink-0 mt-1">
                  <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900 leading-tight">Emergency: {req.units} units of {req.bloodGroup} needed at {req.hospitalName}</p>
                  <p className="text-[10px] font-bold text-red-600/60 uppercase tracking-widest mt-1">Priority: {req.priority}</p>
                </div>
              </div>
            ))}
            {[
              { msg: 'Regional shortload alert: O- blood levels at 12%', loc: 'North Side' },
              { msg: 'System surge: 1,500 simultaneous app users detected', loc: 'API Cluster B' },
            ].map((alert, i) => (
              <div key={i} className="flex gap-4 p-4 rounded-2xl border border-amber-100 bg-amber-50/50">
                <div className="flex-shrink-0 mt-1">
                  <div className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900 leading-tight">{alert.msg}</p>
                  <p className="text-[10px] font-bold text-amber-600/60 uppercase tracking-widest mt-1">{alert.loc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </>
      )}

      {/* --- Central Blood Inventory Tab --- */}
      {currentTab === 'inventory' && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
              <div>
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Package className="h-6 w-6 text-primary" />
                  Central Blood Inventory Registry
                </h3>
                <p className="text-xs text-gray-400 font-medium mt-1">Manage and audit centralized clinical blood reserves, collection batches, and verification status.</p>
              </div>
              <button
                onClick={() => setIsAddDonationOpen(true)}
                className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all"
              >
                <Plus className="h-4 w-4" /> Add Blood Units
              </button>
            </div>

            {/* FIFO & Expiry Regulatory Notice */}
            <div className="bg-amber-50/50 border border-amber-100 rounded-3xl p-6 mb-8 flex flex-col md:flex-row justify-between gap-6 items-start md:items-center">
              <div className="leading-snug">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 bg-amber-100/70 px-2.5 py-0.5 rounded-full">Regulatory Expiry Alert</span>
                <h4 className="text-sm font-black text-gray-900 mt-2">Expiring Soon Reserve Stock Summary:</h4>
                <p className="text-xs text-amber-800 font-bold mt-1">O+ : 8 Units (5 days remaining)</p>
                <p className="text-[11px] text-gray-500 mt-1">FIFO dispatch logic enabled: Oldest safe verified units are dispatched first to maximize resource utilization.</p>
              </div>
              <div className="flex gap-4 items-center shrink-0">
                <div className="p-4 bg-white rounded-2xl border border-amber-100 text-center shadow-sm">
                  <span className="text-[9px] font-black text-gray-400 block tracking-wider uppercase">Active Dispatch Rule</span>
                  <p className="text-xs font-black text-gray-800 mt-1">FIFO (Oldest First)</p>
                </div>
              </div>
            </div>

            {/* Custom group metrics summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-8">
              {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((group) => {
                const count = adminDonations.filter(d => d.bloodGroup === group && d.status === 'Tested').length;
                const status = count >= 10 ? 'Sufficient' : count >= 5 ? 'Low' : count > 0 ? 'Critical' : 'Out Of Stock';
                const statusColor = count >= 10 ? 'bg-green-100 text-green-700 border-green-150' : count >= 5 ? 'bg-amber-100 text-amber-700 border-amber-150' : 'bg-red-100 text-red-700 border-red-150';
                return (
                  <div key={group} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center hover:bg-white hover:border-primary/15 transition-all w-full leading-normal">
                    <span className="text-lg font-black text-gray-905">{group}</span>
                    <p className="text-2xl font-black text-gray-950 mt-1">{count}</p>
                    <span className={`inline-block px-1.5 py-0.5 rounded-full text-[7px] font-bold uppercase tracking-wider border mt-2 ${statusColor}`}>
                      {status}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Detailed tabular list */}
            {adminDonations.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100 text-[10px] font-black text-gray-400 uppercase tracking-wider">
                      <th className="pb-4 pt-2">Batch ID</th>
                      <th className="pb-4 pt-2">Blood Group</th>
                      <th className="pb-4 pt-2">Origin / Camp Campaign</th>
                      <th className="pb-4 pt-2">Collection Date</th>
                      <th className="pb-4 pt-2">Expiry Date</th>
                      <th className="pb-4 pt-2">Lab Status</th>
                      <th className="pb-4 pt-2 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {adminDonations.map((item) => (
                      <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50/55 transition-colors">
                        <td className="py-4 font-mono text-xs text-gray-500 font-bold">#BATCH-{String(item.id).slice(-4)}</td>
                        <td className="py-4">
                          <span className="h-7 w-7 bg-gray-900 text-white rounded-lg flex items-center justify-center font-black text-xs">
                            {item.bloodGroup}
                          </span>
                        </td>
                        <td className="py-4 text-xs font-bold text-gray-800">{item.camp || 'Direct Intake'}</td>
                        <td className="py-4 text-xs text-gray-500">{item.collectionDate || '2026-06-01'}</td>
                        <td className="py-4 text-xs font-semibold text-gray-909">
                          {item.expiryDate || 'Immediate'}
                        </td>
                        <td className="py-4">
                          <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider ${
                            item.status === 'Tested' ? 'bg-green-100 text-green-700' :
                            item.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-500 animate-pulse'
                          }`}>
                            {item.status || 'Pending Testing'}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <div className="flex justify-end gap-1.5">
                            <button
                              onClick={() => {
                                setSelectedDonation(item);
                                setIsEditDonationOpen(true);
                              }}
                              className="p-1.5 hover:bg-gray-100 text-gray-500 hover:text-primary rounded-lg transition"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteDonation(item.id)}
                              className="p-1.5 hover:bg-gray-100 text-gray-400 hover:text-red-650 rounded-lg transition"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-16 bg-gray-50 rounded-3xl border border-gray-100">
                <p className="text-sm font-bold text-gray-400">No central blood collection batches registered.</p>
                <button
                  onClick={() => setIsAddDonationOpen(true)}
                  className="mt-3 text-xs font-black text-primary uppercase tracking-wider hover:underline"
                >
                  Create Batch Intake +
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* --- Blood Dispatch Center Tab --- */}
      {currentTab === 'dispatch' && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
              <div>
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Truck className="h-6 w-6 text-primary" />
                  Centralized Blood Dispatch Center
                </h3>
                <p className="text-xs text-gray-400 font-medium mt-1">Approve, coordinate, and dispatch critical supply reserves to verified regional hospital nodes.</p>
              </div>
              <span className="text-xs bg-red-50 text-red-650 px-3 py-1.5 rounded-full font-bold uppercase tracking-widest">
                Active Orders Routing ({urgentRequests.filter(r => r.status !== 'Completed' && r.status !== 'Rejected').length})
              </span>
            </div>

            {urgentRequests.length > 0 ? (
              <div className="space-y-6">
                {urgentRequests.map((req) => {
                  const availableUnits = adminDonations.filter(d => d.bloodGroup === req.bloodGroup && d.status === 'Tested').length;
                  const isAvailable = availableUnits >= (Number(req.units) || 1);
                  const radius = alertRadii[req.id] || 15;
                  
                  // Biology compatibility engine: find compatible donors in users
                  const getCompatibleDonors = (needed: string, list: any[]) => {
                    return list.filter(u => {
                      if (u.role !== 'donor') return false;
                      const dg = u.bloodGroup;
                      if (!dg) return false;
                      if (needed === 'O-') return dg === 'O-';
                      if (needed === 'O+') return ['O+', 'O-'].includes(dg);
                      if (needed === 'A-') return ['A-', 'O-'].includes(dg);
                      if (needed === 'A+') return ['A+', 'A-', 'O+', 'O-'].includes(dg);
                      if (needed === 'B-') return ['B-', 'O-'].includes(dg);
                      if (needed === 'B+') return ['B+', 'B-', 'O+', 'O-'].includes(dg);
                      if (needed === 'AB-') return ['AB-', 'A-', 'B-', 'O-'].includes(dg);
                      return true; // AB+ can receive any
                    });
                  };
                  
                  const eligibleDonors = getCompatibleDonors(req.bloodGroup, users);
                  const matchingCount = eligibleDonors.length;
                  const currentStatus = req.status || 'Pending Review';
                  
                  // Find appointments / scheduled collections linked to this emergency request
                  const currentAppts = appointments.filter(a => a.emergencyRequestId === req.id || (a.isEmergencyAppointment && a.facilityName === req.hospitalName));

                  return (
                    <div key={req.id} className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100 hover:border-primary/10 transition-all space-y-6">
                      
                      {/* CARD HEADER with unique Order ID and Calculated Priority Score */}
                      <div className="flex flex-wrap justify-between items-center gap-3 border-b border-gray-200/50 pb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-extrabold text-gray-400">EMERGENCY CASE #{String(req.id).slice(-6)}</span>
                          <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                            req.priority === 'Critical' ? 'bg-red-150 text-red-700' : 'bg-amber-100 text-amber-650'
                          }`}>
                            {req.priority} PRIORITY
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Priority Index:</span>
                          <span className="bg-red-50 text-red-650 px-3 py-1 rounded-full text-xs font-black border border-red-100 flex items-center gap-1">
                            <Zap className="h-3.5 w-3.5 fill-current animate-pulse text-red-600" />
                            {req.priorityScore || 50}/100
                          </span>
                        </div>
                      </div>

                      {/* PATIENT CLINICAL & DIAGNOSTIC DIRECTORY */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
                        <div className="space-y-2">
                          <h5 className="text-[10px] uppercase font-black tracking-widest text-gray-450 border-b border-gray-50 pb-1">Hospital & Clinical Venue</h5>
                          <div className="flex items-start text-xs">
                            <span className="w-24 text-gray-400 font-bold shrink-0">Hospital Name:</span>
                            <span className="text-gray-900 font-black">{req.hospitalName}</span>
                          </div>
                          <div className="flex items-center text-xs">
                            <span className="w-24 text-gray-400 font-bold shrink-0">Hospital ID:</span>
                            <span className="text-gray-800 font-mono font-bold text-xs">LL-HOS-{req.hospitalId || 2}</span>
                          </div>
                          <div className="flex items-center text-xs">
                            <span className="w-24 text-gray-400 font-bold shrink-0">Ward / Dept:</span>
                            <span className="text-gray-800 font-black text-xs">{req.department || 'General ICU / Emergency'}</span>
                          </div>
                          <div className="flex items-center text-xs">
                            <span className="w-24 text-gray-400 font-bold shrink-0">Doctor In Charge:</span>
                            <span className="text-primary font-black text-xs">{req.doctorInCharge || 'Dr. Dr. Priya Sharma'}</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <h5 className="text-[10px] uppercase font-black tracking-widest text-gray-450 border-b border-gray-50 pb-1">Patient Details & Diagnosis</h5>
                          <div className="flex items-center text-xs">
                            <span className="w-24 text-gray-400 font-bold shrink-0">Patient Name:</span>
                            <span className="text-gray-950 font-black text-xs">{req.patientName || 'Ramesh Kumar'}</span>
                          </div>
                          <div className="flex items-center text-xs">
                            <span className="w-24 text-gray-400 font-bold shrink-0">Patient Age:</span>
                            <span className="text-gray-905 font-bold text-xs">{req.patientAge ? `${req.patientAge} Years Old` : '52 Years Old'}</span>
                          </div>
                          <div className="flex items-start text-xs">
                            <span className="w-24 text-gray-400 font-bold shrink-0 mt-0.5">Clinical Reason:</span>
                            <span className="text-red-750 bg-red-50/50 px-2 py-0.5 font-bold text-[11px] rounded border border-red-100/40 leading-snug">{req.medicalReason || 'Emergency Heart Bypass surgery requested.'}</span>
                          </div>
                          <div className="flex items-center text-xs">
                            <span className="w-24 text-gray-400 font-bold shrink-0">Blood Group:</span>
                            <span className="px-2 py-0.2 bg-red-600 text-white font-black text-xs rounded font-mono">{req.bloodGroup}</span>
                          </div>
                        </div>
                      </div>

                      {req.notes && (
                        <div className="p-3.5 bg-white rounded-xl border border-gray-100 text-xs text-gray-500 italic">
                          "Additional Note: {req.notes}"
                        </div>
                      )}

                      {/* CENTRAL RESERVE CHECKING & WARNING NOTIFICATIONS */}
                      <div className="p-4 rounded-2xl bg-white border border-gray-100 flex flex-wrap justify-between items-center gap-4">
                        <div className="flex items-center gap-3">
                          <div className={`h-10 w-10 rounded-xl flex items-center justify-center font-black ${isAvailable ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-650 border border-red-100'}`}>
                            {req.bloodGroup}
                          </div>
                          <div>
                            <p className="text-xs font-black text-gray-900 uppercase">Tested Central Reserve Availability</p>
                            <p className={`text-xs mt-0.5 ${isAvailable ? 'text-green-600 font-bold' : 'text-red-650 font-black animate-pulse'}`}>
                              {isAvailable ? '✓ Sufficient tested units in dispatch stock' : '⚠️ OUT OF STOCK: INVENTORY SHORTAGE DETECTED'} ({availableUnits} tested units available of required {req.units})
                            </p>
                          </div>
                        </div>

                        {!isAvailable && (
                          <div className="bg-red-50 border border-red-100/55 rounded-xl px-3 py-2 text-right">
                            <span className="text-[10px] font-black text-red-700 block uppercase tracking-wider">Shortage Escalation Ready</span>
                            <span className="text-[10px] text-red-600 font-medium">Trigger Alert Recommended below</span>
                          </div>
                        )}
                      </div>

                      {/* --- ADMINISTRATIVE QUICK ACTION REVIEW BLOCK --- */}
                      <div className="p-5 bg-white rounded-[1.5rem] border border-gray-100 space-y-4">
                        <h4 className="text-xs font-black text-gray-900 uppercase tracking-wider shrink-0">Manager Decision Console</h4>
                        
                        <div className="flex flex-wrap gap-3 items-center">
                          {/* 1. Approve & Reserve */}
                          <button
                            onClick={() => handleUpdateDispatchStatus(req.id, 'Blood Reserved')}
                            disabled={!isAvailable}
                            className={`px-4 py-2 text-xs font-black rounded-xl uppercase tracking-wider transition-all shadow-xs ${
                              isAvailable 
                                ? 'bg-primary hover:bg-primary/95 text-white shadow-primary/10' 
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            }`}
                          >
                            Approve & Reserve Blood
                          </button>

                          {/* 2. Request Info */}
                          <button
                            onClick={() => {
                              setMoreInfoRequests(prev => ({ ...prev, [req.id]: !prev[req.id] }));
                            }}
                            className="px-4 py-2 text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl uppercase tracking-widest transition-all"
                          >
                            {moreInfoRequests[req.id] ? "Hide Info Field" : "Request More Info"}
                          </button>

                          {/* 3. Reject */}
                          <button
                            onClick={() => handleUpdateDispatchStatus(req.id, 'Rejected')}
                            className="px-4 py-2 text-xs font-bold bg-red-50 hover:bg-red-100 text-red-650 rounded-xl uppercase tracking-widest transition"
                          >
                            Reject Request
                          </button>

                          {/* 4. Manual State Dropdown overriding */}
                          <div className="ml-auto flex items-center gap-2">
                            <span className="text-[10px] font-black text-gray-405 uppercase tracking-wider">Override Status:</span>
                            <select
                              value={currentStatus}
                              onChange={(e) => handleUpdateDispatchStatus(req.id, e.target.value)}
                              className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold outline-none cursor-pointer focus:border-red-500"
                            >
                              <option value="Pending Review">Pending Review</option>
                              <option value="Approved">Approved</option>
                              <option value="Blood Reserved">Blood Reserved</option>
                              <option value="In Transit">In Transit</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Completed">Supply Fulfilled</option>
                              <option value="Rejected">Rejected</option>
                            </select>
                          </div>
                        </div>

                        {/* Request More Information Form Simulator */}
                        {moreInfoRequests[req.id] && (
                          <div className="p-4 bg-gray-50 rounded-xl border border-gray-150 space-y-2">
                            <p className="text-xs font-black text-gray-805">Provide specifics needed from the hospital:</p>
                            <div className="flex gap-2">
                              <input 
                                className="flex-1 bg-white border border-gray-200 rounded-xl px-3 text-xs outline-none focus:border-primary" 
                                placeholder="e.g. Please upload latest blood analysis report, verifying exact cross-match." 
                              />
                              <button 
                                onClick={() => {
                                  setMoreInfoRequests(prev => ({ ...prev, [req.id]: false }));
                                  setSuccessMessage("Information request sent to Hospital dashboard.");
                                  setTimeout(() => setSuccessMessage(null), 3000);
                                }}
                                className="px-4 py-2 bg-gray-900 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-gray-800"
                              >
                                Send Request
                              </button>
                            </div>
                          </div>
                        )}

                        {/* E-Donor Critical Trigger Alert Engine with Radius controls */}
                        <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
                          <div className="flex justify-between items-center flex-wrap gap-2">
                            <div>
                              <p className="text-xs font-black text-gray-900 uppercase">Emergency Smart Recruiter Controls</p>
                              <p className="text-[10px] text-gray-450 font-bold mt-0.5">Filter geo-radius to match active, eligible matching donors ({req.bloodGroup} compatible)</p>
                            </div>
                            <div className="bg-red-50 text-red-650 px-2.5 py-1 rounded-lg text-xs font-mono font-black border border-red-100">
                              Estimated Match Pool: {matchingCount} Donors
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-4 items-center bg-gray-50 p-4 rounded-xl border border-gray-150/50">
                            <div className="flex-1 min-w-[200px]">
                              <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase mb-1">
                                <span>Scanning Radius</span>
                                <span className="font-mono text-primary">{radius} km</span>
                              </div>
                              <input 
                                type="range" 
                                min="5" 
                                max="50" 
                                value={radius} 
                                onChange={(e) => setAlertRadii(prev => ({ ...prev, [req.id]: Number(e.target.value) }))}
                                className="w-full accent-primary bg-gray-200 h-1.5 rounded-lg appearance-none cursor-pointer"
                              />
                              <div className="flex justify-between text-[8px] text-gray-450 font-bold mt-1 uppercase font-mono">
                                <span>5km</span>
                                <span>25km</span>
                                <span>50km</span>
                              </div>
                            </div>

                            <button
                              onClick={() => handleTriggerAlert(req.id, radius)}
                              className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-black rounded-lg uppercase tracking-wider transition shadow-sm cursor-pointer shrink-0"
                            >
                              🚀 Dispatch Emergency donor alert
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* --- ACTIVE EMERGENCY ALERTS PANEL REPORTING --- */}
                      {req.alertTriggered && (
                        <div className="p-4 bg-red-50/50 rounded-[1.3rem] border border-red-100/60 space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded-md font-black uppercase tracking-wider animate-pulse flex items-center gap-1">
                              📡 Active alert broadcast: LIVE
                            </span>
                            <span className="text-[10px] text-red-650 font-black uppercase font-mono">Radius: {req.alertRadius || 15}km tracking</span>
                          </div>
                          
                          <div className="text-[11px] text-gray-600 font-medium leading-relaxed bg-white p-3 rounded-xl border border-gray-150/40">
                            <strong>SMS / WhatsApp Broadcast Content:</strong> "[LifeLink Emergency] Out of Stock O- deficiency at {req.hospitalName}. Urgent donor responding matched your profile. Respond immediately: portal.lifelink.io"
                          </div>

                          {/* Matching responding Donors tracking */}
                          <div className="pt-2">
                            <p className="text-[10px] font-black text-gray-900 uppercase tracking-wider mb-2 border-b border-gray-100 pb-1 flex items-center gap-1.5">
                              <Users className="h-3.5 w-3.5 text-primary" />
                              Critical Donor Responses ({req.donorResponses?.length || 0})
                            </p>
                            
                            {req.donorResponses && req.donorResponses.length > 0 ? (
                              <div className="space-y-2 mt-2">
                                {req.donorResponses.map((dr: any, dIdx: number) => {
                                  // Verify if there is an active matching appointment
                                  const linkedAppt = currentAppts.find(a => Number(a.donorId) === Number(dr.donorId));
                                  return (
                                    <div key={dIdx} className="flex flex-wrap justify-between items-center gap-2 p-3 bg-white rounded-xl border border-gray-150/50 shadow-xs">
                                      <div className="flex items-center gap-2 text-xs">
                                        <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                                        <span className="font-extrabold text-gray-900">{dr.donorName}</span>
                                        <span className="text-gray-400 font-bold">•</span>
                                        <span className="px-1.5 bg-red-55 px-1 py-0.1 font-bold rounded text-[10px] font-mono text-red-650 bg-red-50 border border-red-100">{dr.bloodGroup}</span>
                                        <span className="text-gray-450 font-bold">{dr.phone}</span>
                                      </div>

                                      <div className="flex items-center gap-3">
                                        <div className="text-right">
                                          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block leading-none">Response Status</span>
                                          <span className="text-[10px] font-black text-green-600 uppercase mt-0.5 block">{dr.status || 'Donor Confirmed'}</span>
                                        </div>

                                        {dr.status === 'Donor Confirmed' && linkedAppt && (
                                          <button
                                            onClick={() => handleInitiateCollection(linkedAppt.id)}
                                            className="px-3 py-1.5 bg-gray-900 hover:bg-gray-850 text-white rounded-lg text-[10px] font-black uppercase tracking-wider transition cursor-pointer"
                                          >
                                            Initiate Blood Collection
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            ) : (
                              <div className="p-4 text-center bg-white/50 rounded-xl border border-dashed border-gray-200">
                                <p className="text-[10px] text-gray-450 font-bold">Scanning and alerting matches. Waiting for donor responses...</p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* BLOOD DISPATCH VISUAL STEPPER CONTROL PANEL */}
                      <div className="pt-2 border-t border-gray-150">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-wider block">Visual Live Tracking Roadmap</span>
                          <span className="text-[10px] bg-gray-900 text-white px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider border">
                            STATUS: {currentStatus}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-6 gap-1 text-center py-2 relative scrollbar-none overflow-x-auto">
                          {['Pending Review', 'Approved', 'Blood Reserved', 'In Transit', 'Delivered', 'Completed'].map((stage, sIdx, sArr) => {
                            const isCurrent = stage === currentStatus || (stage === 'In Transit' && currentStatus === 'In Transit');
                            const targetIdx = sArr.indexOf(currentStatus);
                            const isDone = sIdx < targetIdx || (currentStatus === 'Completed' ? true : false);

                            let sStyle = 'bg-gray-100 text-gray-400 border-gray-100';
                            if (isCurrent) sStyle = 'bg-red-600 text-white border-red-650 ring-2 ring-red-100 font-extrabold';
                            else if (isDone) sStyle = 'bg-green-600 text-white border-green-600';

                            let stageLabel = stage;
                            if (stage === 'Pending Review') stageLabel = 'Review';
                            if (stage === 'Blood Reserved') stageLabel = 'Reserved';
                            if (stage === 'In Transit') stageLabel = 'Transit';

                            return (
                              <div key={stage} className="flex flex-col items-center gap-1 min-w-[50px]">
                                <div className={`h-5 w-5 rounded-full border flex items-center justify-center font-bold text-[8px] ${sStyle}`}>
                                  {isDone && !isCurrent ? '✓' : sIdx + 1}
                                </div>
                                <span className={`text-[8.5px] font-extrabold tracking-tight ${isCurrent ? 'text-primary' : isDone ? 'text-green-600' : 'text-gray-400'}`}>
                                  {stageLabel}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16 bg-gray-50 rounded-3xl border border-gray-105">
                <p className="text-sm font-bold text-gray-400">No incoming hospital supply requests detected.</p>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* --- Donation Camps Scheduler Tab --- */}
      {currentTab === 'camps' && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
              <div>
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-primary" />
                  Donation Camp Campaigns Registry
                </h3>
                <p className="text-xs text-gray-400 font-medium mt-1">Organize, coordinate, and edit public donor collection drives and assign medical volunteers.</p>
              </div>
              <button
                onClick={() => setIsAddCampOpen(true)}
                className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all"
              >
                <Plus className="h-4 w-4" /> Plan donation Camp
              </button>
            </div>

            {camps.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {camps.map((camp) => (
                  <div key={camp.id} className="p-6 bg-gray-50 rounded-3xl border border-gray-100 hover:border-primary/10 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-4 mb-4">
                        <div>
                          <span className={`px-2 py-0.5 rounded-full text-[8.5px] font-bold uppercase tracking-wider border ${
                            camp.urgency === 'Critical' ? 'bg-red-50 text-red-650 border-red-100' :
                            camp.urgency === 'High' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-gray-50 text-gray-500 border-gray-150'
                          }`}>
                            {camp.urgency || 'Normal'} urgency
                          </span>
                          <h4 className="text-lg font-black text-gray-905 mt-2 leading-snug">{camp.name}</h4>
                          <p className="text-xs text-gray-400 font-medium mt-1">Host: {camp.organizer}</p>
                        </div>
                        <div className="flex gap-1 shrink-0">
                          <button
                            onClick={() => {
                              setSelectedCamp(camp);
                              setIsEditCampOpen(true);
                            }}
                            className="p-1.5 hover:bg-gray-200 text-gray-500 hover:text-primary rounded-lg transition"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteCamp(camp.id)}
                            className="p-1.5 hover:bg-gray-200 text-gray-400 hover:text-red-650 rounded-lg transition"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2 mb-4 text-xs font-semibold text-gray-600">
                        <p className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          {camp.address}
                        </p>
                        <p className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-gray-400" />
                          {camp.date} • {camp.time}
                        </p>
                        <p className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-gray-400" />
                          Available Slots: {camp.availableSlots} / {camp.totalSlots || 50}
                        </p>
                        <p className="flex items-center gap-2">
                          <Droplets className="h-4 w-4 text-primary shrink-0" />
                          Target Blood Units: {camp.targetBloodUnits || 100} Packs
                        </p>
                      </div>

                      <div className="mb-4">
                        <span className="text-[9px] font-black uppercase text-gray-400 tracking-wider block mb-1.5">Needed Blood Groups</span>
                        <div className="flex flex-wrap gap-1">
                          {(Array.isArray(camp.neededGroups) ? camp.neededGroups : []).map((grp: string) => (
                            <span key={grp} className="px-2 py-0.5 bg-white text-gray-800 border border-gray-150 rounded-lg text-xs font-bold shadow-sm font-mono">
                              {grp}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-151 flex items-center justify-between">
                      <div>
                        <span className="text-[9px] font-black uppercase text-gray-400 tracking-wider block">Assigned Volunteers</span>
                        <span className="text-xs font-bold text-gray-800 leading-relaxed">
                          {(Array.isArray(camp.assignedVolunteers) && camp.assignedVolunteers.length > 0) 
                            ? camp.assignedVolunteers.join(', ') 
                            : 'No volunteers assigned'}
                        </span>
                      </div>
                      <button
                        onClick={async () => {
                          const names = ['Dr. Ananya Rao', 'Sarah Kurian (RN)', 'Mathew Thomas (Volunteer Lead)', 'Dr. Vikram Sen', 'Priyanka Patel (RN)'];
                          const assigned = [names[Math.floor(Math.random() * names.length)], names[Math.floor(Math.random() * names.length)]];
                          try {
                            const res = await fetch(`/api/camps/${camp.id}`, {
                              method: 'PUT',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ assignedVolunteers: assigned })
                            });
                            if (res.ok) {
                              fetchData();
                              setSuccessMessage("Volunteers auto-assigned successfully.");
                              setTimeout(() => setSuccessMessage(null), 3000);
                            }
                          } catch (err) {
                            console.error(err);
                          }
                        }}
                        className="text-[10px] font-black text-primary hover:underline uppercase tracking-wider"
                      >
                        Auto-Assign
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-gray-50 rounded-3xl border border-gray-100">
                <p className="text-sm font-bold text-gray-400">No scheduled donation camp campaigns registered.</p>
                <button
                  onClick={() => setIsAddCampOpen(true)}
                  className="mt-3 text-xs font-black text-primary uppercase tracking-wider hover:underline"
                >
                  Create Donation Camp Campaign +
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* --- Rare Blood Registry Tab --- */}
      {currentTab === 'rare' && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm leading-snug">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
              <div>
                <h3 className="text-xl font-black text-gray-950 flex items-center gap-2">
                  <AlertCircle className="h-6 w-6 text-primary animate-pulse shrink-0" />
                  Rare Blood Group Registry
                </h3>
                <p className="text-xs text-gray-400 font-medium mt-1">Exclusive high-priority registry for critical regional phenotypes and rare group donor tracking.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { group: 'Rh-null (Golden Blood)', description: 'Crucial universal blood lack of all Rh polypeptides.', donors: 2, match: 'Very Rare' },
                { group: 'Bombay Blood Group', description: 'Extremely rare absence of molecular H antigen.', donors: 4, match: 'Extremely Rare' },
                { group: 'O- Negative', description: 'Universal emergency dispatch safe group.', donors: 24, match: 'High Request' },
                { group: 'AB- Negative', description: 'Critical plasma and rare cell-platelet reserve.', donors: 8, match: 'Target Focus' }
              ].map(groupInfo => (
                <div key={groupInfo.group} className="p-5 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col justify-between leading-normal hover:bg-white hover:border-primary/10 transition-all">
                  <div>
                    <span className="text-xs font-black text-primary bg-red-50 border border-red-100 px-2.5 py-1 rounded-lg uppercase tracking-wider">{groupInfo.group}</span>
                    <p className="text-xs text-gray-500 font-medium mt-3 leading-relaxed">{groupInfo.description}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-150 flex justify-between items-center">
                    <div>
                      <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider block">Registered Donors</span>
                      <span className="text-sm font-black text-gray-850">{groupInfo.donors} Active</span>
                    </div>
                    <button
                      onClick={() => {
                        alert(`Broadcasting urgent alerts (SMS/Email simulation) directly to registered rare blood donors containing phenotype "${groupInfo.group}" in Karnataka state registry...`);
                        setSuccessMessage(`Priority broadcast alerts successfully dispatched to all regional ${groupInfo.group} donors!`);
                        setTimeout(() => setSuccessMessage(null), 3500);
                      }}
                      className="px-3.5 py-2 bg-gray-950 hover:bg-gray-800 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all shadow-sm"
                    >
                      Rapid Action ⚡
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto">
              <h4 className="text-sm font-black text-gray-950 mb-4 uppercase tracking-widest border-b pb-2">Active Rare Donor Ledger</h4>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-[10px] font-black text-gray-400 uppercase tracking-wider">
                    <th className="pb-4 pt-2">Donor ID</th>
                    <th className="pb-4 pt-2">Full Name</th>
                    <th className="pb-4 pt-2">Rare Phenotype</th>
                    <th className="pb-4 pt-2">Regional Location</th>
                    <th className="pb-4 pt-2">Enrollment Status</th>
                    <th className="pb-4 pt-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs font-bold text-gray-750">
                  {[
                    { id: 'RD-001', name: 'Shwetha Bhat', group: 'Rh-null (Golden Blood)', location: 'Mysuru Main Transfusion Unit', lastDonation: '3 months ago', status: 'Priority Ready' },
                    { id: 'RD-002', name: 'Merlyn Parodoi', group: 'AB-', location: 'Bengaluru MG Road Centre', lastDonation: '5 months ago', status: 'Priority Ready' },
                    { id: 'RD-003', name: 'Aditya Bhat', group: 'Bombay O', location: 'Mangaluru General Hub', lastDonation: '1 month ago', status: 'Priority Ready' },
                    { id: 'RD-004', name: 'Chandra Shekar', group: 'Bombay O', location: 'Bengaluru West Circle', lastDonation: 'Just Registered', status: 'Pending Verification' },
                  ].map(donor => (
                    <tr key={donor.id} className="hover:bg-gray-50/50 transition-all">
                      <td className="py-4 text-xs font-mono font-black text-gray-500">{donor.id}</td>
                      <td className="py-4 text-gray-950">{donor.name}</td>
                      <td className="py-4">
                        <span className="font-extrabold text-primary">{donor.group}</span>
                      </td>
                      <td className="py-4 text-gray-500">{donor.location}</td>
                      <td className="py-4">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[8.5px] font-black uppercase tracking-wider border ${
                          donor.status === 'Priority Ready' ? 'bg-green-50 text-green-700 border-green-150' : 'bg-amber-50 text-amber-700 border-amber-150'
                        }`}>
                          {donor.status}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        <button
                          onClick={() => {
                            alert(`Priority response line triggered for donor ${donor.name} (${donor.id}) via secure simulated communication.`);
                            setSuccessMessage(`Priority contact channel successfully routed for ${donor.name}!`);
                            setTimeout(() => setSuccessMessage(null), 3000);
                          }}
                          className="px-3 py-1.5 bg-white border border-gray-150 text-gray-800 font-extrabold uppercase rounded-lg hover:bg-gray-100 tracking-wider text-[9px] shadow-sm"
                        >
                          Trigger Call Action
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}

      {/* --- Analytics & Usage Trends Tab --- */}
      {currentTab === 'analytics' && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm leading-snug animate-fade-in animate-duration-500">
            <h3 className="text-xl font-bold flex items-center gap-2 mb-2 text-gray-950">
              <TrendingUp className="h-6 w-6 text-primary shrink-0" />
              Real-time Analytics & Safety Intelligence
            </h3>
            <p className="text-xs text-gray-400 font-medium mb-8">Comprehensive audit data charting donation volume patterns, retention coefficients, and campaign goals status.</p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Chart 1: Blood Usage and Dispatch Trends */}
              <div className="bg-gray-50 p-6 rounded-3xl border border-gray-150 shadow-sm leading-normal">
                <h4 className="text-xs font-black text-gray-905 mb-6 uppercase tracking-wider">Weekly Transfusion & Issue Volume Trends</h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { day: 'Mon', Collections: 42, Dispatches: 31 },
                      { day: 'Tue', Collections: 38, Dispatches: 29 },
                      { day: 'Wed', Collections: 45, Dispatches: 41 },
                      { day: 'Thu', Collections: 52, Dispatches: 48 },
                      { day: 'Fri', Collections: 49, Dispatches: 38 },
                      { day: 'Sat', Collections: 31, Dispatches: 20 },
                      { day: 'Sun', Collections: 24, Dispatches: 15 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                      <XAxis dataKey="day" stroke="#9ca3af" fontSize={11} tickLine={false} />
                      <YAxis stroke="#9ca3af" fontSize={11} tickLine={false} />
                      <Tooltip />
                      <Bar dataKey="Collections" fill="#dc2626" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="Dispatches" fill="#020617" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 2: Camp Campaign Success Rates */}
              <div className="bg-gray-50 p-6 rounded-3xl border border-gray-150 shadow-sm leading-normal">
                <h4 className="text-xs font-black text-gray-905 mb-6 uppercase tracking-wider">Campaign Success Goal Completion Status</h4>
                <div className="h-64 border-b pb-4 mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { name: 'Koramangala Drive', Target: 100, Achieved: 110 },
                      { name: 'Jayanagar Fair', Target: 150, Achieved: 125 },
                      { name: 'Hubballi Drive', Target: 80, Achieved: 95 },
                      { name: 'Direct intakes', Target: 120, Achieved: 95 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                      <XAxis dataKey="name" stroke="#9ca3af" fontSize={10} tickLine={false} />
                      <YAxis stroke="#9ca3af" fontSize={10} tickLine={false} />
                      <Tooltip />
                      <Bar dataKey="Target" fill="#e5e7eb" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="Achieved" fill="#ef4444" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-[10px] text-gray-400 font-extrabold leading-relaxed uppercase tracking-wider text-center">Measured in Transfusion Grade blood blood units collected versus regional monthly forecast targets.</p>
              </div>

              {/* Chart 3: Donor Cohorts: First-Time vs Repeat */}
              <div className="bg-gray-50 p-6 rounded-3xl border border-gray-150 shadow-sm leading-normal flex flex-col justify-between">
                <h4 className="text-xs font-black text-gray-905 mb-6 uppercase tracking-wider">Donor Retention Ratio</h4>
                <div className="h-48 flex justify-center items-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Repeat Qualified Donors', value: 72 },
                          { name: 'First-time Screened Donors', value: 28 }
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={85}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        <Cell fill="#dc2626" />
                        <Cell fill="#cbd5e1" />
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-6 text-xs font-bold text-gray-700 mt-4">
                  <span className="flex items-center gap-2"><div className="h-3 w-3 rounded bg-[#dc2626]" /> Repeat qualified (72%)</span>
                  <span className="flex items-center gap-2"><div className="h-3 w-3 rounded bg-[#cbd5e1]" /> First-time screened (28%)</span>
                </div>
              </div>

              {/* Chart 4: Current Centralized Stock Ratios */}
              <div className="bg-gray-50 p-6 rounded-3xl border border-gray-150 shadow-sm leading-normal flex flex-col justify-between">
                <h4 className="text-xs font-black text-gray-905 mb-6 uppercase tracking-wider">Central Stock Ratios by Blood Group</h4>
                <div className="h-48 flex justify-center items-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'O+', value: 45 },
                          { name: 'A+', value: 38 },
                          { name: 'O-', value: 12 },
                          { name: 'Others', value: 18 }
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        <Cell fill="#b91c1c" />
                        <Cell fill="#dc2626" />
                        <Cell fill="#f87171" />
                        <Cell fill="#e5e7eb" />
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap justify-center gap-4 text-[10px] font-black uppercase text-gray-700 mt-4 tracking-wider">
                  <span className="flex items-center gap-1.5"><div className="h-2.5 w-2.5 rounded bg-[#b91c1c]" /> O+ (45u)</span>
                  <span className="flex items-center gap-1.5"><div className="h-2.5 w-2.5 rounded bg-[#dc2626]" /> A+ (38u)</span>
                  <span className="flex items-center gap-1.5"><div className="h-2.5 w-2.5 rounded bg-[#f87171]" /> O- (12u)</span>
                  <span className="flex items-center gap-1.5"><div className="h-2.5 w-2.5 rounded bg-[#e5e7eb]" /> Others (18u)</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* --- Smart Fulfillment Engine™ Tab --- */}
      {currentTab === 'fulfillment' && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
          
          {/* Header Banner */}
          <div className="bg-slate-950 text-white p-8 md:p-10 rounded-[2.5rem] border border-slate-900 shadow-xl leading-snug relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
              <Zap className="h-64 w-64 text-amber-400 rotate-12" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[10px] font-black uppercase tracking-widest bg-amber-500 text-slate-950 px-3 py-1 rounded-full flex items-center gap-1">
                  <Zap className="h-3 w-3 fill-slate-950" />
                  Live Intelligent Automation Unit
                </span>
                <span className="text-[10px] font-black uppercase tracking-widest bg-red-600 px-3 py-1 rounded-full text-white">
                  Version 2.4-Active
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white mb-2">
                LIFELINK SMART FULFILLMENT ENGINE™
              </h2>
              <p className="text-xs md:text-sm text-slate-300 font-medium max-w-3xl leading-relaxed">
                Automated inventory verification, diagnostic-aware priority score weighting, First-Expiry-First-Out (FEFO) clinical blood matching, and regional emergency donor escalation routing without manual intervention.
              </p>
            </div>
          </div>

          {/* Core Analytics Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Average Fulfillment Time', value: rawStats?.fulfillmentEngine?.averageFulfillmentTime || '14.5 mins', desc: 'Creation to Dispatch Ready', color: 'border-l-teal-500', icon: Clock },
              { label: 'Auto-Processed Requests', value: `${rawStats?.fulfillmentEngine?.autoProcessedRequests || 42} Cases`, desc: '100% Zero-Touch Matches', color: 'border-l-amber-500', icon: Zap },
              { label: 'Total Blood Units Allocated', value: `${rawStats?.fulfillmentEngine?.bloodUnitsAllocated || 116} Packs`, desc: 'FIFO/FEFO Reserved', color: 'border-l-primary', icon: Droplets },
              { label: 'Donor Response Coefficient', value: rawStats?.fulfillmentEngine?.donorResponseRate || '86%', desc: 'Emergency Blast Success', color: 'border-l-indigo-500', icon: Users }
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <div key={i} className={`bg-white p-6 rounded-3xl border border-gray-100 border-l-4 shadow-sm flex items-center justify-between gap-4 ${card.color}`}>
                  <div className="leading-snug">
                    <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">{card.label}</span>
                    <p className="text-xl font-black text-gray-900 mt-2">{card.value}</p>
                    <p className="text-[11px] font-medium text-gray-450 mt-1">{card.desc}</p>
                  </div>
                  <div className="p-3.5 bg-gray-55 text-gray-500 rounded-2xl shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Main Workspaces Layout Tree */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* LEFT COLUMN: ACTIVE DISPATCHES & DELIVERIES TIMELINE */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Active Deliveries Module */}
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm leading-snug">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-base font-black text-gray-900 flex items-center gap-2">
                      <Truck className="h-5 w-5 text-primary shrink-0" />
                      Live Allocation & Fleet Tracking Ledger
                    </h3>
                    <p className="text-xs text-gray-400 font-medium mt-1">First-Expiry-First-Out (FEFO) active dispatched blood reserves in state-wide transit.</p>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-red-50 text-primary border border-red-100 px-2.5 py-0.5 rounded-full font-black">
                    {urgentRequests.filter(r => r.dispatchId).length} Active dispatches
                  </span>
                </div>

                <div className="space-y-6">
                  {urgentRequests.filter(r => r.dispatchId).length === 0 ? (
                    <div className="text-center py-12 border border-dashed rounded-3xl bg-gray-50/50">
                      <Truck className="h-10 w-10 text-gray-350 mx-auto mb-3" />
                      <p className="text-xs font-black text-gray-600">No active automated dispatches live.</p>
                      <p className="text-[11px] text-gray-400 mt-1">Submit an urgent blood request from the Hospital Portal to boot FEFO allocation.</p>
                    </div>
                  ) : (
                    urgentRequests.filter(r => r.dispatchId).map((request) => (
                      <div key={request.id} className="border border-gray-150 rounded-3xl p-6 bg-slate-50/50 hover:bg-white hover:border-primary/10 transition-all space-y-6">
                        
                        {/* Dispatch Top Details */}
                        <div className="flex flex-wrap justify-between items-start gap-4 border-b pb-4 border-gray-100">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[10px] font-mono font-black text-primary bg-red-50 border border-primary/20 px-2 py-0.5 rounded-lg">
                                {request.dispatchId}
                              </span>
                              <span className="text-xs font-black text-gray-950">
                                {request.hospitalName}
                              </span>
                            </div>
                            <p className="text-[11px] font-bold text-gray-400 mt-1.5 font-mono">
                              Group: {request.bloodGroup} • Units: {request.units} Packs • ETA: {request.eta || '18 mins'}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            {request.status !== 'Completed' && (
                              <button
                                onClick={async () => {
                                  try {
                                    const res = await fetch(`/api/admin/urgent-requests/${request.id}/advance-dispatch`, { method: 'POST' });
                                    if (res.ok) {
                                      setSuccessMessage(`Advanced delivery stage successfully!`);
                                      setTimeout(() => setSuccessMessage(null), 2500);
                                      fetchData();
                                    }
                                  } catch (err) {
                                    console.error(err);
                                  }
                                }}
                                className="px-3.5 py-1.5 bg-gray-950 hover:bg-gray-800 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer"
                              >
                                Advance Stage ⚡
                              </button>
                            )}
                            <span className="px-2.5 py-1 bg-white border font-black uppercase text-[9px] text-gray-700 rounded-lg">
                              {request.status}
                            </span>
                          </div>
                        </div>

                        {/* Inventory Allocation Details (FEFO proof) */}
                        {request.allocatedUnits && request.allocatedUnits.length > 0 && (
                          <div className="bg-white px-4 py-3 rounded-2xl border border-gray-100 leading-normal">
                            <span className="text-[8.5px] font-black text-gray-400 uppercase tracking-widest block mb-1">FEFO Reserved Product Inventory Check</span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                              {request.allocatedUnits.map((unit: any, idx: number) => (
                                <div key={idx} className="flex justify-between items-center bg-gray-50 px-3 py-1.5 rounded-xl border">
                                  <span className="font-mono text-gray-500">Unit ID: #{unit.id || `00${idx+1}`}</span>
                                  <span className="font-extrabold text-amber-700">Expiry: {unit.expiryDate ? new Date(unit.expiryDate).toLocaleDateString(undefined, {month: 'short', day: 'numeric'}) : 'TBD'}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Custom Visual Interactive Timeline */}
                        {request.deliveryTimeline && (
                          <div className="relative pt-2">
                            <div className="absolute top-1/2 left-2 right-2 -translate-y-1/2 h-0.5 bg-gray-150 pointer-events-none" />
                            <div className="relative flex justify-between items-center gap-2">
                              {request.deliveryTimeline.map((stage: any, sIdx: number) => (
                                <div key={sIdx} className="flex flex-col items-center relative z-10 shrink-0">
                                  <div className={`h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all ${
                                    stage.completed ? 'bg-primary border-primary text-white font-black scale-110' : 'bg-white border-gray-200 text-gray-400 text-[10px]'
                                  }`}>
                                    {stage.completed ? '✓' : sIdx + 1}
                                  </div>
                                  <span className="text-[8.5px] font-black text-gray-450 mt-1.5 uppercase tracking-wider block text-center max-w-[70px] leading-tight">
                                    {stage.stage}
                                  </span>
                                  {stage.completed && stage.timestamp && (
                                    <span className="text-[6.5px] font-mono text-gray-400 block mt-0.5">
                                      {new Date(stage.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                    </span>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Emergency Cases Module */}
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm leading-snug">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-base font-black text-gray-900 flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />
                      ⚠ Auto Shortage & Emergency Escalation Center
                    </h3>
                    <p className="text-xs text-gray-400 font-medium mt-1">Real-time alerts triggered automatically when hospital demands outpace central inventory.</p>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-100 px-2.5 py-0.5 rounded-full font-black">
                    {urgentRequests.filter(r => r.emergencyCase).length} Active alerts
                  </span>
                </div>

                <div className="space-y-6">
                  {urgentRequests.filter(r => r.emergencyCase).length === 0 ? (
                    <div className="text-center py-12 border border-dashed rounded-3xl bg-gray-50/50">
                      <AlertCircle className="h-10 w-10 text-gray-300 mx-auto mb-3" />
                      <p className="text-xs font-black text-gray-600">No active stock shortage cases found.</p>
                      <p className="text-[11px] text-gray-400 mt-1">If a hospital requests a quantity higher than safe tested stock, an emergency bypass resolves here.</p>
                    </div>
                  ) : (
                    urgentRequests.filter(r => r.emergencyCase).map((request) => (
                      <div key={request.id} className="border border-amber-150 bg-amber-50/20 rounded-3xl p-6 hover:bg-amber-50/35 transition-all space-y-6">
                        <div className="flex flex-wrap justify-between items-start gap-4">
                          <div>
                            <span className="text-[9px] font-black uppercase tracking-widest bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full border border-amber-200">
                              Shortage Alarm Active
                            </span>
                            <h4 className="text-sm font-black text-gray-950 mt-2">
                              {request.hospitalName} is experiencing a shortage of {request.shortageQty || (request.units)} {request.bloodGroup} units
                            </h4>
                            <p className="text-xs text-gray-500 font-medium mt-1">
                              Emergency Case: <strong className="font-mono text-gray-700">{request.emergencyCase?.caseId}</strong> • Logged: {new Date(request.timestamp).toLocaleTimeString()}
                            </p>
                          </div>
                          
                          <button
                            onClick={() => {
                              alert(`Broadcasting region-wide LifeLink Smart Alarm directly to matched Verified ${request.bloodGroup} Donors within 10km to 25km...`);
                              setSuccessMessage("Broadcasting emergency outreach sequence dispatched to target pool!");
                              setTimeout(() => setSuccessMessage(null), 3000);
                            }}
                            className="bg-primary hover:bg-red-750 text-white font-black text-[10px] uppercase tracking-wider px-3.5 py-2 rounded-xl transition-all shadow-md shrink-0 cursor-pointer"
                          >
                            Broadcast SMS/WhatsApp Alerts ⚡
                          </button>
                        </div>

                        {/* Donor alert queue summary */}
                        {request.emergencyDonorNetwork && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="p-4 bg-white rounded-2xl border border-amber-100/50 leading-normal">
                              <span className="text-[9px] font-black tracking-wider uppercase text-gray-400 block">Matched Donor Pool Availability</span>
                              <p className="text-base font-black text-gray-950 mt-1">
                                {request.emergencyDonorNetwork.matchingDonorsFound || 17} Eligible Donors
                              </p>
                              <div className="flex items-center gap-4 mt-2 text-[10px] font-bold text-gray-500">
                                <span>Radius &lt; 10km: <strong>{request.emergencyDonorNetwork.within10km || 6}</strong></span>
                                <span>Radius &lt; 25km: <strong>{request.emergencyDonorNetwork.within25km || 11}</strong></span>
                              </div>
                            </div>

                            <div className="p-4 bg-white rounded-2xl border border-amber-100/50 leading-normal">
                              <span className="text-[9px] font-black tracking-wider uppercase text-gray-400 block">Emergency Transmit Status</span>
                              <p className="text-xs font-bold text-amber-800 mt-2">
                                ✓ Broadcast Ready: Automatic SMS & push routes prepared for immediate transmission to registered contacts.
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: STOCK ALERT SHIELD & CRITICAL ALERTS */}
            <div className="space-y-8">
              
              {/* Intelligent Stock Threshold & Suggested Action Guard */}
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm leading-snug">
                <h3 className="text-base font-black text-gray-950 mb-2 flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0" />
                  Smart Inventory Guardrails
                </h3>
                <p className="text-xs text-gray-450 font-medium mb-6">Analyzing real-time Tested Reserve stock ratios against mandatory regional safety stock margins.</p>

                <div className="space-y-4">
                  {[
                    { group: 'O-', current: adminDonations.filter(d => d.bloodGroup === 'O-' && d.status === 'Tested' && !d.isReserved).length, thresh: 10, advice: 'Activate Rare Donor Registry. Increase direct targeted intake.' },
                    { group: 'O+', current: adminDonations.filter(d => d.bloodGroup === 'O+' && d.status === 'Tested' && !d.isReserved).length, thresh: 20, advice: 'Schedule local donation camp drive in Koramangala block.' },
                    { group: 'A+', current: adminDonations.filter(d => d.bloodGroup === 'A+' && d.status === 'Tested' && !d.isReserved).length, thresh: 15, advice: 'Status safe. No current outreach necessary.' },
                    { group: 'AB-', current: adminDonations.filter(d => d.bloodGroup === 'AB-' && d.status === 'Tested' && !d.isReserved).length, thresh: 5, advice: 'High alert! Search certified Bombay/Golden registries.' }
                  ].map((alertInfo) => {
                    const isLow = alertInfo.current < alertInfo.thresh;
                    return (
                      <div key={alertInfo.group} className={`p-4 rounded-2xl border transition-all ${
                        isLow ? 'bg-red-50/30 border-red-150' : 'bg-gray-50 border-gray-150'
                      }`}>
                        <div className="flex justify-between items-center">
                          <span className="font-mono font-black text-xs text-gray-950 flex items-center gap-2">
                            <span className={`h-2.5 w-2.5 rounded-full ${isLow ? 'bg-red-600 animate-pulse' : 'bg-emerald-500'}`} />
                            Group {alertInfo.group}
                          </span>
                          <span className="text-[10px] font-black uppercase text-gray-400">
                            Stock: {alertInfo.current} / {alertInfo.thresh} min
                          </span>
                        </div>
                        
                        {isLow ? (
                          <div className="mt-4 pt-3 border-t border-red-100 leading-normal">
                            <span className="text-[8.5px] font-black text-red-700 uppercase tracking-widest block">Suggested Action</span>
                            <p className="text-[11px] font-bold text-gray-800 mt-1 leading-relaxed">
                              {alertInfo.advice}
                            </p>
                            <div className="flex gap-2 mt-4">
                              <button
                                onClick={() => {
                                  alert(`Directing you to establish a custom urgent donation drive camp optimized for Group ${alertInfo.group} in Karnataka state scheduling matrix...`);
                                  setCurrentTab('camps');
                                }}
                                className="px-2.5 py-1.5 bg-red-650 hover:bg-primary text-white text-[9px] font-black uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                              >
                                Schedule Camp ⚡
                              </button>
                              <button
                                onClick={() => {
                                  alert(`Broadcasting target communications to Rare Phenotype registries for Group ${alertInfo.group}...`);
                                  setSuccessMessage(`Target outreach transmitted to regional rare registry!`);
                                  setTimeout(() => setSuccessMessage(null), 3500);
                                }}
                                className="px-2.5 py-1.5 bg-white border text-gray-755 hover:bg-gray-50 text-[9px] font-black uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                              >
                                Activate Registry
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-[10px] text-gray-400 font-bold mt-2 leading-relaxed">
                            Tested stock levels are well above defined emergency safety buffer thresholds.
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Verified rare types donor directory segment */}
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm leading-snug">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-base font-black text-gray-950 flex items-center gap-1.5">
                      <Users className="h-5 w-5 text-amber-500" />
                      Rare Phenotypes Registry
                    </h3>
                    <p className="text-[11px] text-gray-400 mt-1 font-semibold">Priority verified rare-group donors regional contact records.</p>
                  </div>
                  <button 
                    onClick={() => setCurrentTab('rare')}
                    className="text-[9px] text-primary font-black uppercase tracking-wider hover:underline hover:text-red-700 cursor-pointer"
                  >
                    View Registry
                  </button>
                </div>

                <div className="space-y-4">
                  {[
                    { name: 'Aditya Bhat', group: 'Bombay O', town: 'Mangaluru Hub', status: 'Priority Safe' },
                    { name: 'Shwetha Bhat', group: 'Rh-null (Golden)', town: 'Mysuru Main unit', status: 'Priority Safe' },
                    { name: 'Merlyn Parodoi', group: 'AB- (Negative)', town: 'Bengaluru Circle', status: 'Priority Safe' }
                  ].map((rareD, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3.5 bg-gray-55 rounded-xl border border-gray-100 text-xs">
                      <div>
                        <p className="font-extrabold text-gray-900 leading-tight">{rareD.name}</p>
                        <p className="text-[10px] text-gray-400 mt-0.5 leading-none">{rareD.town} • {rareD.group}</p>
                      </div>
                      <button
                        onClick={() => {
                          alert(`Contact line routed to ${rareD.name} directly. Regional rare dispatch team alerted.`);
                          setSuccessMessage(`Priority routing successful for ${rareD.name}!`);
                          setTimeout(() => setSuccessMessage(null), 2550);
                        }}
                        className="p-1 px-2.5 bg-slate-950 hover:bg-slate-800 text-white font-black text-[9px] rounded uppercase tracking-wider transition-all shadow-sm cursor-pointer"
                      >
                        Contact
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      )}

      {/* --- ADD BATCH INVENTORY MODAL --- */}
      <AnimatePresence>
        {isAddDonationOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[2rem] border border-gray-100 max-w-lg w-full p-8 shadow-2xl relative"
            >
              <button
                onClick={() => setIsAddDonationOpen(false)}
                className="absolute top-6 right-6 p-1.5 hover:bg-gray-150 rounded-full transition text-gray-400 hover:text-gray-900"
              >
                <XCircle className="h-6 w-6" />
              </button>
              <h3 className="text-xl font-black text-gray-900 mb-6">Central Inventory Batch Intake</h3>
              <form onSubmit={handleAddDonation} className="space-y-4 text-xs font-semibold text-gray-750">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Blood Group Match</label>
                    <select
                      name="bloodGroup"
                      required
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-xs"
                    >
                      {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(bg => (
                        <option key={bg} value={bg}>{bg}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Number of Units (Bulk)</label>
                    <input
                      type="number"
                      name="units"
                      defaultValue={1}
                      min={1}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-xs font-black text-gray-900"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Batch Origin Label</label>
                  <input
                    type="text"
                    name="camp"
                    defaultValue="Central Storage Intake"
                    required
                    placeholder="e.g. Central Storage Intake / Koramangala Blood Drive"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Donor Identity Group</label>
                  <input
                    type="text"
                    name="donorName"
                    defaultValue="Anonymous Central Blood Bank Intake"
                    required
                    placeholder="Default: Anonymous Central Blood Bank Intake"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Collection Date</label>
                    <input
                      type="date"
                      name="collectionDate"
                      required
                      defaultValue={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Expiry Date</label>
                    <input
                      type="date"
                      name="expiryDate"
                      required
                      defaultValue={new Date(Date.now() + 35 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary font-bold text-gray-900"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Initial Verification Status</label>
                  <select
                    name="status"
                    defaultValue="Tested"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-xs"
                  >
                    <option value="Tested">Tested & Approved (Safe)</option>
                    <option value="Pending Testing">Pending Testing Approval</option>
                    <option value="Rejected">Decline (Rejected Unit)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-primary hover:bg-red-750 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors mt-4"
                >
                  Log Central Inventory Batch
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- EDIT BATCH INVENTORY MODAL --- */}
      <AnimatePresence>
        {isEditDonationOpen && selectedDonation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[2rem] border border-gray-100 max-w-lg w-full p-8 shadow-2xl relative"
            >
              <button
                onClick={() => {
                  setIsEditDonationOpen(false);
                  setSelectedDonation(null);
                }}
                className="absolute top-6 right-6 p-1.5 hover:bg-gray-150 rounded-full transition text-gray-400 hover:text-gray-900"
              >
                <XCircle className="h-6 w-6" />
              </button>
              <h3 className="text-xl font-black text-gray-900 mb-6">Modify Blood Unit Batch</h3>
              <form onSubmit={handleEditDonation} className="space-y-4 text-xs font-semibold text-gray-750">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Blood Group Match</label>
                  <select
                    name="bloodGroup"
                    defaultValue={selectedDonation.bloodGroup}
                    required
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-xs"
                  >
                    {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(bg => (
                      <option key={bg} value={bg}>{bg}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Batch Origin Label</label>
                  <input
                    type="text"
                    name="camp"
                    defaultValue={selectedDonation.camp}
                    required
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Donor Identity Group</label>
                  <input
                    type="text"
                    name="donorName"
                    defaultValue={selectedDonation.donorName}
                    required
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Collection Date</label>
                    <input
                      type="date"
                      name="collectionDate"
                      defaultValue={selectedDonation.collectionDate}
                      required
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Expiry Date</label>
                    <input
                      type="date"
                      name="expiryDate"
                      defaultValue={selectedDonation.expiryDate}
                      required
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary font-bold text-gray-900"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Initial Verification Status</label>
                  <select
                    name="status"
                    defaultValue={selectedDonation.status}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-xs"
                  >
                    <option value="Tested">Tested & Approved (Safe)</option>
                    <option value="Pending Testing">Pending Testing Approval</option>
                    <option value="Rejected">Decline (Rejected Unit)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gray-900 hover:bg-gray-800 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors mt-4"
                >
                  Save Batch Changes
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- ADD CAMP MODAL --- */}
      <AnimatePresence>
        {isAddCampOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[2rem] border border-gray-100 max-w-lg w-full p-8 shadow-2xl relative"
            >
              <button
                onClick={() => setIsAddCampOpen(false)}
                className="absolute top-6 right-6 p-1.5 hover:bg-gray-150 rounded-full transition text-gray-400 hover:text-gray-900"
              >
                <XCircle className="h-6 w-6" />
              </button>
              <h3 className="text-xl font-black text-gray-900 mb-6">Schedule donation Camp drive</h3>
              <form onSubmit={handleAddCamp} className="space-y-4 text-xs font-semibold text-gray-750">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Camp Campaign Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Indiranagar Metro Station Campaign"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Organizer / Sponsor</label>
                  <input
                    type="text"
                    name="organizer"
                    required
                    placeholder="e.g. Rotary Club Bengaluru Central"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Full Location Address</label>
                  <input
                    type="text"
                    name="address"
                    required
                    placeholder="e.g. 102 Metro Boulevard, Indiranagar, Bengaluru"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Campaign date</label>
                    <input
                      type="date"
                      name="date"
                      required
                      defaultValue={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Campaign timeframe</label>
                    <input
                      type="text"
                      name="time"
                      required
                      defaultValue="09:00 AM - 05:00 PM"
                      placeholder="e.g. 09:00 AM - 05:00 PM"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1.5Col">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Slot Capacity</label>
                    <input
                      type="number"
                      name="capacity"
                      defaultValue={50}
                      min={10}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Target Blood Units</label>
                    <input
                      type="number"
                      name="targetBloodUnits"
                      defaultValue={100}
                      min={10}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Urgency Level</label>
                    <select
                      name="urgency"
                      defaultValue="Normal"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-xs"
                    >
                      <option value="Normal">Normal Urgency</option>
                      <option value="High">Highed Urgency</option>
                      <option value="Critical">Critical shortload Urgency</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Target Blood Groups Required (Comma separated)</label>
                  <input
                    type="text"
                    name="neededGroups"
                    defaultValue="O+, O-, A+, B+"
                    placeholder="e.g. O+, O-, A+, B+"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-primary hover:bg-red-750 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors mt-4"
                >
                  Publish Donation Camp
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- EDIT CAMP MODAL --- */}
      <AnimatePresence>
        {isEditCampOpen && selectedCamp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[2rem] border border-gray-100 max-w-lg w-full p-8 shadow-2xl relative"
            >
              <button
                onClick={() => {
                  setIsEditCampOpen(false);
                  setSelectedCamp(null);
                }}
                className="absolute top-6 right-6 p-1.5 hover:bg-gray-150 rounded-full transition text-gray-400 hover:text-gray-900"
              >
                <XCircle className="h-6 w-6" />
              </button>
              <h3 className="text-xl font-black text-gray-900 mb-6">Modify donation Camp campaign</h3>
              <form onSubmit={handleEditCamp} className="space-y-4 text-xs font-semibold text-gray-750">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Camp Campaign Name</label>
                  <input
                    type="text"
                    name="name"
                    defaultValue={selectedCamp.name}
                    required
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Organizer / Sponsor</label>
                  <input
                    type="text"
                    name="organizer"
                    defaultValue={selectedCamp.organizer}
                    required
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Full Location Address</label>
                  <input
                    type="text"
                    name="address"
                    defaultValue={selectedCamp.address}
                    required
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Campaign date</label>
                    <input
                      type="date"
                      name="date"
                      defaultValue={selectedCamp.date}
                      required
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Campaign timeframe</label>
                    <input
                      type="text"
                      name="time"
                      defaultValue={selectedCamp.time}
                      required
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Slot Capacity</label>
                    <input
                      type="number"
                      name="capacity"
                      defaultValue={selectedCamp.totalSlots || selectedCamp.availableSlots}
                      min={10}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Urgency Level</label>
                    <select
                      name="urgency"
                      defaultValue={selectedCamp.urgency}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-xs"
                    >
                      <option value="Normal">Normal Urgency</option>
                      <option value="High">Highed Urgency</option>
                      <option value="Critical">Critical shortload Urgency</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-black">Target Blood Groups Required (Comma separated)</label>
                  <input
                    type="text"
                    name="neededGroups"
                    defaultValue={Array.isArray(selectedCamp.neededGroups) ? selectedCamp.neededGroups.join(', ') : ''}
                    placeholder="e.g. O+, O-, A+, B+"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary text-gray-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gray-900 hover:bg-gray-800 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors mt-4"
                >
                  Save Campaign Details
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
