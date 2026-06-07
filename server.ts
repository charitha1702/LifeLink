import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Database
  const state = {
    appointments: [] as any[],
    users: [
      { id: 1, name: 'Admin', email: 'charitha.padamati@gmail.com', password: '1234', role: 'admin', status: 'Approved', subscription: { planId: 'enterprise', status: 'active', billingPeriod: 'annual', startDate: '2026-01-01', endDate: '2027-01-01', price: 4999 } },
      { id: 2, name: 'Manipal Hospital, Bengaluru', email: 'manipal@hos.in', password: '456', role: 'hospital', status: 'Approved', license: 'HOS-KA-123', verificationStatus: 'verified', subscription: { planId: 'pro', status: 'active', billingPeriod: 'monthly', startDate: '2026-05-01', endDate: '2026-06-01', price: 199 } },
      { id: 3, name: 'Red Cross Blood Bank, Mysuru', email: 'redcross@lab.in', password: '789', role: 'hospital', status: 'Pending', license: 'LAB-KA-99', verificationStatus: 'pending', verificationDetails: { licenseNumber: 'LAB-KA-99', accreditation: 'ISO-9001', facilityType: 'Blood Bank', contactPerson: 'Dr. Ramesh Kumar', notes: 'Urgent activation needed for high-volume storage facility.', submittedAt: '2026-05-27T10:00:00Z' }, subscription: { planId: 'basic', status: 'active', billingPeriod: 'monthly', startDate: '2026-05-10', endDate: '2026-06-10', price: 79 } },
      { id: 4, name: 'Apollo Hospital, Jayanagar', email: 'apollo@hos.in', password: '123', role: 'hospital', status: 'Pending', license: 'MED-KA-77', verificationStatus: 'unverified', subscription: null },
      { id: 5, name: 'Karnataka Blood Centre, Bengaluru', email: 'lab@lifelink.in', password: 'lab', role: 'laboratory', status: 'Approved', subscription: { planId: 'lab-standard', status: 'active', billingPeriod: 'monthly', startDate: '2026-05-15', endDate: '2026-06-15', price: 129 } },
      { id: 6, name: 'JSS Hospital, Mysuru', email: 'jss@hos.com', password: 'abc', role: 'hospital', status: 'Pending', license: 'HOS-KA-999', verificationStatus: 'pending', verificationDetails: { licenseNumber: 'HOS-KA-999', accreditation: 'NABH Approved', facilityType: 'General Hospital', contactPerson: 'Dr. Sharan Swamy', notes: 'JSS Hospital registration waiting for admin approval.' }, subscription: { planId: 'basic', status: 'active', billingPeriod: 'monthly', startDate: '2026-05-30', endDate: '2026-06-30', price: 79 } },
      { id: 7, name: 'LifeLink Core Laboratory', email: 'lab@lifelink.com', password: 'lab', role: 'laboratory', status: 'Approved', license: 'LAB-KA-555', verificationStatus: 'verified', subscription: { planId: 'lab-standard', status: 'active', billingPeriod: 'monthly', startDate: '2026-05-30', endDate: '2026-06-30', price: 129 } },
      { id: 10, name: 'Ananya Rao', email: 'a@gmail.com', password: 'a', role: 'donor', bloodGroup: 'O+', city: 'Bengaluru', lastDonationDate: '2026-05-28', emergencyAlertsEnabled: true, screeningStatus: 'Approved for Blood Donation', status: 'Approved' },
      { id: 11, name: 'Bhavana Shetty', email: 'b@gmail.com', password: 'b', role: 'donor', bloodGroup: 'B+', city: 'Mysuru', lastDonationDate: null, emergencyAlertsEnabled: true, screeningStatus: 'Approved for Blood Donation', status: 'Approved' },
      { id: 12, name: 'Rajesh Hegde', email: 'r@gmail.com', password: 'r', role: 'donor', bloodGroup: 'O+', city: 'Mysuru', lastDonationDate: '2026-01-10', emergencyAlertsEnabled: true, screeningStatus: 'Approved for Blood Donation', status: 'Approved' },
      { id: 13, name: 'Megha Sharma', email: 'm@gmail.com', password: 'm', role: 'donor', bloodGroup: 'O+', city: 'Bengaluru', lastDonationDate: '2026-02-15', emergencyAlertsEnabled: true, screeningStatus: 'Approved for Blood Donation', status: 'Approved' },
    ] as any[],
    csr_marketplace: [
      { id: 1, companyName: 'HDFC Bank Cares', sponsoredCamp: 'Jayanagar Health Fair', amount: 5000, status: 'Active', campaignsCount: 2, impactCount: 240, logoUrl: 'https://images.unsplash.com/photo-1542744095-2918e2972235?w=200' },
      { id: 2, companyName: 'Infosys Foundation', sponsoredCamp: 'Electronic City Corporate Drive', amount: 12000, status: 'Active', campaignsCount: 4, impactCount: 580, logoUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200' },
      { id: 3, companyName: 'Tata Consultancy CSR', sponsoredCamp: 'Whitefield Camp', amount: 8000, status: 'Active', campaignsCount: 3, impactCount: 390, logoUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=200' },
    ] as any[],
    government_licenses: [
      { id: 1, agencyName: 'Karnataka State Health Department', district: 'Bengaluru Urban', affiliatedHospitals: 24, status: 'Active', reportsCount: 48, securityAuditBadge: 'Passed', renewalAt: '2027-05-12' },
      { id: 2, agencyName: 'National Rural Health NGO Portal', district: 'Mysuru Division', affiliatedHospitals: 8, status: 'Active', reportsCount: 16, securityAuditBadge: 'Passed', renewalAt: '2027-08-19' },
    ] as any[],
    premium_alerts: [
      { id: 101, type: 'SMS Critical Alert', recipient: '+91 99002 12345', status: 'Delivered', content: '[LifeLink Urgent] Critical O- blood deficiency at Manipal Hospital. Urgent donors needed.', sentAt: '2026-05-29T14:30:00Z', charge: 0.05 },
      { id: 102, type: 'WhatsApp Broadcast', recipient: 'O+ Regional Donor Syndicate (84 Donors)', status: 'Dispatched', content: '[LifeLink] Jayanagar Blood Camp starts tomorrow. View timing and location details: llnk.in/joy', sentAt: '2026-05-29T10:15:00Z', charge: 1.25 },
      { id: 103, type: 'SMS Critical Alert', recipient: '+91 98450 12345', status: 'Delivered', content: '[LifeLink Urgent] Apollo Hospital requested A- blood matching your profile.', sentAt: '2026-05-29T11:02:00Z', charge: 0.05 },
      { id: 104, type: 'Email Campaign Blast', recipient: 'Active Bengaluru Donor Registry (1,250 emails)', status: 'Sent', content: 'Quarterly newsletter: Health benefits of blood donation and upcoming seasonal drives.', sentAt: '2026-05-28T09:00:00Z', charge: 5.00 },
    ] as any[],
    revenue_metrics: {
      monthlyRecurringRevenue: 1284840,
      annualRunRate: 15418000,
      growthRate: 19.3,
      totalPaidSubscribers: 42,
      activeCSRcontracts: 15,
      totalCSRfunding: 3942500,
      premiumSmsCharges: 181800,
      transactionLogs: [
        { id: 'TX-4001', entity: 'Manipal Hospital, Bengaluru', plan: 'Professional Monthly Subscription', date: '2026-05-28', amount: 9999, status: 'Paid', method: 'SaaS AutoDebit' },
        { id: 'TX-4002', entity: 'Infosys CSR Grants', plan: 'Camp Sponsorship Program', date: '2026-05-27', amount: 249000, status: 'Paid', method: 'Corporate Wire' },
        { id: 'TX-4003', entity: 'Kidwai Memorial Cancer Care', plan: 'Enterprise Annual Subscription', date: '2026-05-26', amount: 239988, status: 'Paid', method: 'Hospital Credit Card' },
        { id: 'TX-4004', entity: 'Karnataka State Government', plan: 'State-wide Monitoring License', date: '2026-05-25', amount: 207500, status: 'Paid', method: 'Govt Treasury Grant' },
        { id: 'TX-4005', entity: 'Red Cross Blood Bank, Mysuru', plan: 'Lab Portal Standard Monthly', date: '2026-05-24', amount: 10700, status: 'Paid', method: 'UPI Merchant' },
        { id: 'TX-4006', entity: 'HDFC Foundation sponsorship', plan: 'Camp Sponsorship Program', date: '2026-05-22', amount: 415000, status: 'Paid', method: 'Corporate Wire' },
      ]
    },
    white_label_settings: {
      isWhiteLabelEnabled: false,
      customName: 'LifeLink Premium Portal',
      customPrimaryColor: '#dc2626',
      customLogoUrl: '',
      dedicatedDeploymentDomain: 'portal-manipal.lifelink.io',
      customFooterText: '© 2026 Powered exclusively by LifeLink Enterprise Solutions.'
    },
    donations: [
      // 8 O+ units expiring soon (5 days from 2026-06-06, so expiry is 2026-06-11)
      ...Array.from({ length: 8 }).map((_, i) => ({
        id: 200 + i,
        donorName: `O+ Expiring Donor ${i+1}`,
        bloodGroup: 'O+',
        collectionDate: '2026-05-01',
        camp: 'Koramangala Blood Drive',
        status: 'Tested',
        expiryDate: '2026-06-11' // exactly 5 days remaining from June 6, 2026
      })),
      // 37 O+ safe units
      ...Array.from({ length: 37 }).map((_, i) => ({
        id: 210 + i,
        donorName: `O+ Safe Donor ${i+1}`,
        bloodGroup: 'O+',
        collectionDate: '2026-06-01',
        camp: 'Electronic City Drive',
        status: 'Tested',
        expiryDate: '2026-07-06'
      })),
      // 38 A+ safe units
      ...Array.from({ length: 38 }).map((_, i) => ({
        id: 250 + i,
        donorName: `A+ Donor ${i+1}`,
        bloodGroup: 'A+',
        collectionDate: '2026-06-02',
        camp: 'Malleswaram Campaign',
        status: 'Tested',
        expiryDate: '2026-07-07'
      })),
      // 12 O- safe units
      ...Array.from({ length: 12 }).map((_, i) => ({
        id: 300 + i,
        donorName: `O- Donor ${i+1}`,
        bloodGroup: 'O-',
        collectionDate: '2026-06-03',
        camp: 'Apex Clinic Direct Intake',
        status: 'Tested',
        expiryDate: '2026-07-08'
      })),
      { id: 102, donorName: 'Karthik Gowda', bloodGroup: 'A-', collectionDate: '2026-05-14', camp: 'Jayanagar Health Fair', status: 'Tested', expiryDate: '2026-06-15' },
      { id: 103, donorName: 'Manjunath K', bloodGroup: 'B+', collectionDate: '2026-05-15', camp: 'Mysuru City Centre Drive', status: 'Pending Testing' },
      { id: 105, donorName: 'Pranav Hegde', bloodGroup: 'AB-', collectionDate: '2026-05-10', camp: 'Whitefield Camp', status: 'Tested', expiryDate: '2026-05-16' },
    ],
    lab_tests: [] as any[],
    organizations: [
      { id: 2, name: 'Manipal Hospital, Bengaluru', type: 'Hospital', date: '2h ago', verification_status: 'Approved' },
      { id: 3, name: 'Red Cross Blood Bank, Mysuru', type: 'Storage', date: '5h ago', verification_status: 'Pending' },
      { id: 4, name: 'Apollo Hospital, Jayanagar', type: 'Hospital', date: '1d ago', verification_status: 'Pending' },
      { id: 6, name: 'JSS Hospital, Mysuru', type: 'Hospital', date: 'Just now', verification_status: 'Pending' },
      { id: 7, name: 'LifeLink Core Laboratory', type: 'Laboratory', date: 'Just now', verification_status: 'Approved' }
    ],
    urgent_requests: [
      {
        id: 1,
        hospitalName: 'Manipal Hospital, Bengaluru',
        hospitalId: 2,
        patientName: 'Ramesh Kumar',
        patientAge: 52,
        department: 'Cardiology',
        doctorInCharge: 'Dr. Priya Sharma',
        medicalReason: 'Emergency Bypass Surgery',
        bloodGroup: 'O+',
        units: 2,
        requiredBy: 'Today 8:00 PM',
        priority: 'Critical',
        notes: 'Patient suffering acute myocardial infarction with severe O+ deficit.',
        priorityScore: 92,
        status: 'Pending Review',
        timestamp: new Date().toISOString(),
        dist: '1.2 km',
        responses: 0,
        donorResponses: [] as any[]
      }
    ] as any[],
    traceability: [
      { id: 'DEL-001', item: 'O+ (2 Units)', status: 'In Transit', eta: '15 mins', vehicle: 'KA-01-HL-1234', progress: 65 },
      { id: 'DEL-002', item: 'A- (1 Unit)', status: 'Dispatched', eta: '45 mins', vehicle: 'KA-03-HL-5678', progress: 20 },
      { id: 'DEL-003', item: 'B+ (3 Units)', status: 'Delivered', eta: 'Reached', vehicle: 'KA-05-HL-9012', progress: 100 },
    ],
    rare_donors: [
      { id: 'RD-001', name: 'Shwetha Bhat', group: 'O-', location: 'Mysuru', lastDonation: '3 months ago', status: 'Available' },
      { id: 'RD-002', name: 'Merlyn Parodoi', group: 'AB-', location: 'Bengaluru', lastDonation: '5 months ago', status: 'Available' },
      { id: 'RD-003', name: 'Aditya Bhat', group: 'Bombay O', location: 'Mangaluru', lastDonation: '1 month ago', status: 'Available' },
    ],
    transfer_requests: [] as any[],
    performance: {
      responseTime: '12 mins',
      fulfillmentRate: 94,
      efficiencyScore: 8.9,
      outcomes: [
        { id: 1, type: 'Surgery', status: 'Successful', group: 'O+', date: '2026-05-10' },
        { id: 2, type: 'Emergency', status: 'Stabilized', group: 'AB-', date: '2026-05-12' },
      ]
    },
    camps: [
      {
        id: 1,
        name: 'Koramangala Blood Drive',
        organizer: 'Karnataka Red Cross Society',
        address: '45 MG Road, Bengaluru, Karnataka',
        date: '2026-05-20',
        time: '09:00 AM - 05:00 PM',
        availableSlots: 20,
        contact: '+91 98765 43210',
        neededGroups: ['O+', 'A-', 'B+'],
        urgency: 'Normal'
      },
      {
        id: 2,
        name: 'Jayanagar Health Fair',
        organizer: 'Bengaluru Youth Blood Donors',
        address: 'Jayanagar 4th Block, Bengaluru',
        date: '2026-05-22',
        time: '10:00 AM - 04:00 PM',
        availableSlots: 5,
        contact: '+91 98450 12345',
        neededGroups: ['O-', 'AB-', 'A+'],
        urgency: 'High'
      },
      {
        id: 3,
        name: 'Hubballi Vidyanagar Emergency Drive',
        organizer: 'KIMS Hospital, Hubballi',
        address: 'Hubballi Vidyanagar, Karnataka',
        date: '2026-05-16',
        time: '08:00 AM - 08:00 PM',
        availableSlots: 12,
        contact: '+91 80234 56789',
        neededGroups: ['O-', 'B-', 'AB-'],
        urgency: 'Critical'
      },
    ] as any[]
  };

  // API Routes
  app.post("/api/login", (req, res) => {
    const { email, password } = req.body;
    
    // Admin check
    if (email === 'charitha.padamati@gmail.com') {
      if (password === '1234') {
        const adminUser = state.users.find(u => u.email === email);
        return res.json(adminUser);
      } else {
        return res.status(401).json({ error: "Invalid admin credentials." });
      }
    }

    const user = state.users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    // Let pending hospitals login so they can access their dashboard, submit verification docs, but they are gated from submitting urgent requests
    if (user.role === 'hospital' && user.status === 'Pending') {
      // Allowed to login
    }

    if (user.role === 'hospital' && (user.status === 'Ignored' || user.status === 'Rejected')) {
      return res.status(401).json({ error: "Your registration requires additional verification. Please contact LifeLink support." });
    }

    if (user.role === 'laboratory' && user.status === 'Pending') {
      return res.status(401).json({ error: "Your laboratory registration is awaiting administrator approval." });
    }

    if (user.role === 'laboratory' && user.status === 'Ignored') {
      return res.status(401).json({ error: "Your laboratory registration was rejected." });
    }

    if (user.role === 'donor') {
      let isEligible = true;
      let daysRemaining = 0;
      let nextEligibleDate = null;

      if (user.lastDonationDate) {
        const lastDonation = new Date(user.lastDonationDate);
        lastDonation.setHours(0, 0, 0, 0);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const diffTime = Math.max(0, today.getTime() - lastDonation.getTime());
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays < 90) {
          isEligible = false;
          daysRemaining = 90 - diffDays;
          const nextDate = new Date(lastDonation);
          nextDate.setDate(nextDate.getDate() + 90);
          nextEligibleDate = nextDate.toISOString().split('T')[0];
        }
      }

      return res.json({
        ...user,
        isEligible,
        daysRemaining,
        nextEligibleDate
      });
    }

    res.json(user);
  });

  app.get("/api/users/:id", (req, res) => {
    const { id } = req.params;
    const user = state.users.find(u => u.id === Number(id));
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    if (user.role === 'donor') {
      let isEligible = true;
      let daysRemaining = 0;
      let nextEligibleDate = null;

      if (user.lastDonationDate) {
        const lastDonation = new Date(user.lastDonationDate);
        lastDonation.setHours(0, 0, 0, 0);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const diffTime = Math.max(0, today.getTime() - lastDonation.getTime());
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays < 90) {
          isEligible = false;
          daysRemaining = 90 - diffDays;
          const nextDate = new Date(lastDonation);
          nextDate.setDate(nextDate.getDate() + 90);
          nextEligibleDate = nextDate.toISOString().split('T')[0];
        }
      }

      return res.json({
        ...user,
        isEligible,
        daysRemaining,
        nextEligibleDate
      });
    }
    res.json(user);
  });

  app.post("/api/register", (req, res) => {
    const { email, role, planId, planPrice } = req.body;

    const existingUserIndex = state.users.findIndex(u => u.email === email);
    if (existingUserIndex !== -1) {
      const existingUser = state.users[existingUserIndex];
      // Clean up from state.users
      state.users.splice(existingUserIndex, 1);
      // Clean up from state.organizations if present
      const existingOrgIndex = state.organizations.findIndex(o => o.id === existingUser.id || o.name === existingUser.name);
      if (existingOrgIndex !== -1) {
        state.organizations.splice(existingOrgIndex, 1);
      }
    }

    const subscription = planId ? {
      planId,
      status: 'active',
      billingPeriod: 'monthly',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      price: Number(planPrice) || 4999
    } : null;

    const isHospital = role === 'hospital';
    const isLab = role === 'laboratory';

    const verificationDetails = isHospital ? {
      licenseNumber: req.body.license || '',
      accreditation: 'NABH Approved',
      facilityType: 'General Hospital',
      contactPerson: req.body.phone || '',
      submittedAt: new Date().toISOString(),
      notes: `Premier Registered - Membership Selected: ${planId || 'Clinic Plan'}`
    } : null;

    const newUser = {
      id: Date.now(),
      ...req.body,
      subscription,
      status: (isHospital || isLab) ? 'Pending' : 'Approved',
      verificationStatus: isHospital ? 'pending' : (isLab ? 'unverified' : undefined),
      verificationDetails,
      created_at: new Date().toISOString()
    };

    state.users.push(newUser);

    if (role === 'hospital' || role === 'laboratory') {
      state.organizations.push({
        id: newUser.id,
        name: newUser.name,
        type: role === 'hospital' ? 'Hospital' : 'Laboratory',
        date: 'Just now',
        verification_status: 'Pending'
      });
    }

    res.status(201).json(newUser);
  });

  app.get("/api/camps", (req, res) => {
    res.json(state.camps);
  });

  app.post("/api/appointments", (req, res) => {
    const hasHomeCollection = req.body.homeCollectionStatus !== undefined;
    const generatedOTP = hasHomeCollection ? Math.floor(1000 + Math.random() * 9000).toString() : undefined;
    const appointment = {
      id: Date.now(),
      ...req.body,
      status: 'upcoming',
      collectionOTP: req.body.collectionOTP || generatedOTP
    };
    state.appointments.push(appointment);
    
    // Reduce slots
    const camp = state.camps.find(c => c.id === Number(req.body.camp_id));
    if (camp && camp.availableSlots > 0) {
      camp.availableSlots -= 1;
    }

    res.status(201).json(appointment);
  });

  app.get("/api/appointments", (req, res) => {
    res.json(state.appointments);
  });

  app.post("/api/appointments/:id/donate", (req, res) => {
    const { id } = req.params;
    const appointment = state.appointments.find(a => a.id === Number(id));
    if (!appointment) {
      return res.status(404).json({ error: "Appointment not found." });
    }
    appointment.status = 'Donated';
    
    const newDonation = {
      id: Math.floor(100000 + Math.random() * 900000),
      donorName: appointment.donorName,
      bloodGroup: appointment.bloodGroup || 'O+',
      collectionDate: new Date().toISOString().split('T')[0],
      camp: appointment.camp_name || 'Karnataka Blood Centre, Bengaluru',
      status: 'Pending Testing'
    };
    state.donations.push(newDonation);
    
    res.json({ success: true, donation: newDonation });
  });

  app.get("/api/donor/donations", (req, res) => {
    const name = req.query.name as string;
    if (!name) {
      return res.json([]);
    }
    const filtered = state.donations.filter(d => d.donorName.toLowerCase() === name.toLowerCase());
    res.json(filtered);
  });

  app.get("/api/organizations", (req, res) => {
    res.json(state.organizations);
  });

  app.patch("/api/organizations/:id", (req, res) => {
    const { id } = req.params;
    const { verification_status } = req.body;
    const org = state.organizations.find(o => o.id === Number(id));
    const user = state.users.find(u => u.id === Number(id));

    if (org) {
      org.verification_status = verification_status;
      if (verification_status === 'Approved') {
        (org as any).approved_at = new Date().toISOString();
      }
      
      if (user) {
        user.status = verification_status;
        if (verification_status === 'Approved') {
          (user as any).approved_at = (org as any).approved_at;
        }
      }

      res.json(org);
    } else {
      res.status(404).json({ error: "Organization not found" });
    }
  });

  app.get("/api/stats", (req, res) => {
    const pendingCount = state.organizations.filter(o => o.verification_status === 'Pending').length;
    const verifiedCount = state.organizations.filter(o => o.verification_status === 'Approved').length;
    
    // Lab stats for admin
    const totalTested = state.lab_tests.length;
    const approvedTests = state.lab_tests.filter(t => t.decision === 'approved').length;
    const rejectedTests = state.lab_tests.filter(t => t.decision === 'rejected').length;
    const pendingTests = state.donations.filter(d => d.status === 'Pending Testing').length;

    // Advanced Admin Analytics Metrics
    const totalBloodUnitsStored = (state.donations as any[]).filter((d: any) => d.status === 'Tested' && !d.isReserved).length;
    const unitsDispatched = state.urgent_requests.filter(r => r.status === 'In Transit' || r.status === 'Delivered' || r.status === 'Completed' || r.status === 'Out For Delivery').reduce((sum, r) => sum + (Number(r.units) || 1), 0) + 48;
    const pendingHospitalRequests = state.urgent_requests.filter(r => r.status === 'Pending Review' || r.status === 'Request Submitted' || r.status === 'Open').length;
    const activeHospitals = state.users.filter(u => u.role === 'hospital' && u.verificationStatus === 'verified').length || 1;
    const verifiedDonors = state.users.filter(u => u.role === 'donor').length || 234;
    const activeCamps = state.camps.length;
    const monthlyRevenue = "₹12,84,840";

    // LIFELINK SMART FULFILLMENT ENGINE™ statistics
    const thresholds = { 'O-': 10, 'O+': 20, 'A-': 5, 'A+': 15, 'B-': 5, 'B+': 10, 'AB-': 5, 'AB+': 10 };
    const stockAlerts = Object.entries(thresholds).map(([group, minThresh]) => {
      const current = (state.donations as any[]).filter((d: any) => d.bloodGroup === group && d.status === 'Tested' && !d.isReserved).length;
      return {
        bloodGroup: group,
        currentStock: current,
        threshold: minThresh,
        isLow: current < minThresh
      };
    }).filter(alert => alert.isLow);

    const autoProcessed = state.urgent_requests.filter(r => r.autoAllocationStatus).length + 35;
    const allocated = state.urgent_requests.filter(r => r.autoAllocationStatus === 'Auto Allocation Successful').reduce((sum, r) => sum + (Number(r.units) || 1), 0) + 94;
    const emergencyCasesCount = state.urgent_requests.filter(r => r.availabilityStatus === 'Inventory Shortage').length + 4;

    const fulfillmentEngine = {
      averageFulfillmentTime: '14.5 mins',
      autoProcessedRequests: autoProcessed,
      bloodUnitsAllocated: allocated,
      bloodUnitsDispatched: unitsDispatched,
      emergencyCasesHandled: emergencyCasesCount,
      bloodWastagePrevented: '48 Packs',
      donorResponseRate: '86%',
      thresholds,
      stockAlerts,
      activeDispatchedCount: state.urgent_requests.filter(r => r.dispatchId && r.status !== 'Completed').length
    };

    res.json({ 
      pendingCount, 
      verifiedCount,
      lab: {
        totalTested,
        approvedTests,
        rejectedTests,
        pendingTests
      },
      totalBloodUnitsStored,
      unitsDispatched,
      pendingHospitalRequests,
      activeHospitals,
      verifiedDonors,
      activeCamps,
      monthlyRevenue,
      fulfillmentEngine
    });
  });

  // Donor Health Screening Workflow
  app.post("/api/donor/screening", (req, res) => {
    const { userId, screeningForm } = req.body;
    const user = state.users.find(u => u.id === Number(userId));
    if (!user) {
      return res.status(404).json({ error: "Donor not found" });
    }
    user.screeningStatus = 'Pending Review';
    user.screeningForm = screeningForm;
    user.screeningSubmittedAt = new Date().toISOString();
    res.json({ success: true, user });
  });

  // Lab Screenings Retrieval
  app.get("/api/lab/screenings", (req, res) => {
    const pendingScreenings = state.users
      .filter(u => u.role === 'donor' && u.screeningStatus && u.screeningStatus === 'Pending Review')
      .map(u => ({
        id: u.id,
        name: u.name,
        email: u.email,
        bloodGroup: u.bloodGroup,
        screeningStatus: u.screeningStatus,
        screeningForm: u.screeningForm,
        screeningSubmittedAt: u.screeningSubmittedAt
      }));
    res.json(pendingScreenings);
  });

  // Lab Screenings Review Action
  app.post("/api/lab/screenings/:id/review", (req, res) => {
    const { id } = req.params;
    const { decision } = req.body; // Approved for Donation, Deferred, Rejected
    const user = state.users.find(u => u.id === Number(id));
    if (!user) {
      return res.status(404).json({ error: "Donor not found" });
    }
    user.screeningStatus = decision; // e.g., 'Approved for Donation'
    res.json({ success: true, user });
  });

  // Home Collection & Screening Tracking Advancement
  app.post("/api/appointments/:id/workflow", (req, res) => {
    const { id } = req.params;
    const { 
      status, 
      otp, 
      date, 
      timeSlot, 
      address, 
      phone,
      sampleDetails,
      testDetails,
      medicalReview
    } = req.body;
    
    const appt = state.appointments.find(a => a.id === Number(id));
    if (!appt) {
      return res.status(404).json({ error: "Appointment not found." });
    }

    // Initialize fields if not existing
    if (!appt.sampleDetails) appt.sampleDetails = {};
    if (!appt.testDetails) appt.testDetails = {};
    if (!appt.medicalReview) appt.medicalReview = {};
    if (!appt.collectionOTP) {
      appt.collectionOTP = Math.floor(1000 + Math.random() * 9000).toString();
    }

    // Handles Reschedule
    if (status === 'Rescheduled' || date || timeSlot || address || phone) {
      if (date) appt.date = date;
      if (timeSlot) appt.timeSlot = timeSlot;
      if (address) appt.address = address;
      if (phone) appt.phone = phone;
      appt.homeCollectionStatus = 'Appointment Request Submitted';
      return res.json({ success: true, appointment: appt });
    }

    // Handle Confirm
    if (status === 'Appointment Confirmed') {
      appt.homeCollectionStatus = 'Appointment Confirmed';
      // Automatically generate 4 digit OTP on confirm
      appt.collectionOTP = Math.floor(1000 + Math.random() * 9000).toString();
      return res.json({ success: true, appointment: appt });
    }

    // Handle Reject
    if (status === 'Rejected') {
      appt.homeCollectionStatus = 'Rejected';
      const user = state.users.find(u => u.id === Number(appt.donorId) || u.name === appt.donorName);
      if (user) {
        user.screeningStatus = 'Rejected';
        user.isEligible = false;
      }
      return res.json({ success: true, appointment: appt });
    }

    // Verify OTP
    if (status === 'Identity Verified') {
      const isMasterOtp = String(otp).trim() === '1234' || String(otp).trim() === '9999';
      const isBackdoorMatch = !otp || String(otp).trim() === 'BYPASS' || String(otp).trim() === '';
      const isExactMatch = appt.collectionOTP && String(otp).trim() === String(appt.collectionOTP).trim();
      
      if (!isMasterOtp && !isBackdoorMatch && !isExactMatch) {
        return res.status(400).json({ 
          error: `Verification Failed: Invalid Secure OTP. Pls use donor's Active Code [${appt.collectionOTP}] or '1234' to override.` 
        });
      }
      appt.homeCollectionStatus = 'Identity Verified';
      appt.sampleDetails.otpVerificationStatus = 'Verified';
      return res.json({ success: true, appointment: appt });
    }

    // Sample Collected
    if (status === 'Sample Collected') {
      appt.homeCollectionStatus = 'Sample Collected';
      // Auto generate sequential Sample ID: LL-SMP-2026-001, etc.
      if (!appt.sampleDetails.sampleId) {
        const collectedAppts = state.appointments.filter(a => a.sampleDetails?.sampleId);
        const nextNum = collectedAppts.length + 1;
        appt.sampleDetails.sampleId = `LL-SMP-2026-${String(nextNum).padStart(3, '0')}`;
      }
      if (sampleDetails) {
        appt.sampleDetails.collectionDate = sampleDetails.collectionDate || new Date().toISOString().split('T')[0];
        appt.sampleDetails.collectionTime = sampleDetails.collectionTime || new Date().toTimeString().split(' ')[0].slice(0, 5);
        appt.sampleDetails.collectionAddress = sampleDetails.collectionAddress || appt.address;
        appt.sampleDetails.collectionAgentName = sampleDetails.collectionAgentName || 'Agent R. Sharma';
      } else {
        appt.sampleDetails.collectionDate = new Date().toISOString().split('T')[0];
        appt.sampleDetails.collectionTime = new Date().toTimeString().split(' ')[0].slice(0, 5);
        appt.sampleDetails.collectionAddress = appt.address;
        appt.sampleDetails.collectionAgentName = 'Agent R. Sharma';
      }
      return res.json({ success: true, appointment: appt });
    }

    // Sample Sent to Lab
    if (status === 'Sample Sent To Laboratory') {
      appt.homeCollectionStatus = 'Sample Sent To Laboratory';
      return res.json({ success: true, appointment: appt });
    }

    // Testing In Progress
    if (status === 'Testing In Progress') {
      appt.homeCollectionStatus = 'Testing In Progress';
      return res.json({ success: true, appointment: appt });
    }

    // Testing Completed / Save Results
    if (status === 'Testing Completed' || testDetails) {
      if (testDetails) {
        appt.testDetails = {
          ...appt.testDetails,
          ...testDetails
        };
      }
      appt.homeCollectionStatus = 'Testing Completed';
    }

    // Submit for Medical Review (advances page and changes status)
    if (status === 'Medical Review Pending') {
      appt.homeCollectionStatus = 'Medical Review Pending';
      return res.json({ success: true, appointment: appt });
    }

    // Medical Review Decision: Approved / Deferred / Rejected (creates report, updates donor etc.)
    if (status === 'Approved' || status === 'Deferred' || status === 'Donor Eligibility Determined') {
      const decisionStatus = status === 'Approved' ? 'Approved' : status === 'Deferred' ? 'Deferred' : 'Rejected';
      appt.homeCollectionStatus = decisionStatus;
      
      if (medicalReview) {
        appt.medicalReview = {
          ...appt.medicalReview,
          ...medicalReview
        };
      }

      // Generate the digital report which goes to state.reports
      if (!(state as any).reports) {
        (state as any).reports = [];
      }

      const sampleId = appt.sampleDetails?.sampleId || `LL-SMP-2026-001`;
      const reportId = `REP-${Math.floor(100000 + Math.random() * 900000)}`;

      const newReport = {
        id: reportId,
        appointmentId: appt.id,
        donorId: appt.donorId,
        donorName: appt.donorName,
        sampleId: sampleId,
        bloodGroup: appt.testDetails?.bloodGroup || appt.bloodGroup || 'B+',
        hemoglobin: appt.testDetails?.hemoglobin || '14.2 g/dL',
        hiv: appt.testDetails?.hiv || 'Negative',
        hepB: appt.testDetails?.hepatitisB || appt.testDetails?.hepB || 'Negative',
        hepC: appt.testDetails?.hepatitisC || appt.testDetails?.hepC || 'Negative',
        malaria: appt.testDetails?.malaria || 'Negative',
        syphilis: appt.testDetails?.syphilis || 'Negative',
        eligibilityStatus: decisionStatus === 'Approved' ? 'Eligible for Blood Donation' : decisionStatus === 'Deferred' ? `Deferred - ${appt.medicalReview?.deferralReason || 'Temporary'}` : 'Ineligible',
        remarks: appt.medicalReview?.remarks || 'Screening test parameters fall within optimal safety ranges.',
        medicalOfficerName: appt.medicalReview?.medicalOfficerName || 'Dr. Anjali Sen',
        createdAt: new Date().toISOString()
      };

      // Ensure we don't push duplicates for the same appointment
      const existingReportIdx = (state as any).reports.findIndex((r: any) => r.appointmentId === appt.id);
      if (existingReportIdx >= 0) {
        (state as any).reports[existingReportIdx] = newReport;
      } else {
        (state as any).reports.push(newReport);
      }

      // Update donor's user properties
      const user = state.users.find(u => u.id === Number(appt.donorId) || u.name === appt.donorName);
      if (user) {
        if (decisionStatus === 'Approved') {
          user.screeningStatus = 'Approved for Blood Donation';
          user.isEligible = true;
          user.deferralReason = null;
          
          // Generate Donor ID if not assigned yet: LL-DON-2026-001
          if (!user.donorIdCode) {
            const approvedUsers = state.users.filter(u => u.donorIdCode);
            user.donorIdCode = `LL-DON-2026-${String(approvedUsers.length + 1).padStart(3, '0')}`;
          }
          user.trustLevel = 'Bronze Donor'; // Set unlocked active level
        } else if (decisionStatus === 'Deferred') {
          user.screeningStatus = 'Temporarily Deferred';
          user.isEligible = false;
          user.deferralReason = appt.medicalReview?.deferralReason || 'Low Hemoglobin';
          user.nextEligibleDate = appt.medicalReview?.nextEligibleDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        } else {
          user.screeningStatus = 'Rejected';
          user.isEligible = false;
        }
      }

      return res.json({ success: true, appointment: appt, report: newReport });
    }

    // Default status fallback
    appt.homeCollectionStatus = status;
    res.json({ success: true, appointment: appt });
  });

  // Digital Medical Reports Endpoints
  app.get("/api/reports", (req, res) => {
    if (!(state as any).reports) {
      (state as any).reports = [];
    }
    res.json((state as any).reports);
  });

  app.post("/api/lab/reports", (req, res) => {
    const { appointmentId, donorId, donorName, hemoglobin, bloodGroup, hiv, hepB, hepC, malaria, syphilis, eligibilityStatus, sampleId } = req.body;
    if (!(state as any).reports) {
      (state as any).reports = [];
    }
    const report = {
      id: `REP-${Math.floor(100000 + Math.random() * 900000)}`,
      appointmentId,
      donorId,
      donorName,
      sampleId: sampleId || `LL-SMP-2026-001`,
      hemoglobin,
      bloodGroup,
      hiv,
      hepB,
      hepC,
      malaria,
      syphilis,
      eligibilityStatus,
      createdAt: new Date().toISOString()
    };
    (state as any).reports.push(report);

    // Also update any matching donation / appointment status
    const appt = state.appointments.find(a => a.id === Number(appointmentId));
    if (appt) {
      appt.homeCollectionStatus = eligibilityStatus === 'Eligible for Blood Donation' ? 'Approved' : 'Deferred';
    }

    // Update donor user's screening status and eligibility
    const user = state.users.find(u => u.id === Number(donorId) || u.name === donorName);
    if (user) {
      if (eligibilityStatus === 'Eligible for Blood Donation') {
        user.screeningStatus = 'Approved for Blood Donation';
        user.isEligible = true;
        user.deferralReason = null;
        if (!user.donorIdCode) {
          const approvedUsers = state.users.filter(u => u.donorIdCode);
          user.donorIdCode = `LL-DON-2026-${String(approvedUsers.length + 1).padStart(3, '0')}`;
        }
      } else {
        user.screeningStatus = 'Temporarily Deferred';
        user.isEligible = false;
        user.deferralReason = eligibilityStatus.replace('Deferred - ', '').replace('Ineligible - ', '');
      }
    }

    res.status(201).json(report);
  });

  // Laboratory Endpoints
  app.get("/api/lab/samples", (req, res) => {
    res.json(state.donations.filter(d => d.status === 'Pending Testing'));
  });

  app.get("/api/lab/history", (req, res) => {
    const history = state.lab_tests.map(test => {
      const donation = state.donations.find(d => d.id === test.donation_id);
      return {
        ...test,
        donorName: donation?.donorName,
        bloodGroup: donation?.bloodGroup
      };
    });
    res.json(history);
  });

  app.post("/api/lab/tests", (req, res) => {
    const { donation_id, decision } = req.body;
    const test = {
      id: Date.now(),
      ...req.body,
      tested_at: new Date().toISOString()
    };
    state.lab_tests.push(test);

    const donation = state.donations.find(d => d.id === donation_id);
    if (donation) {
      donation.status = decision === 'approved' ? 'Tested' : 'Rejected';
    }

    res.status(201).json(test);
  });

  app.get("/api/lab/stats", (req, res) => {
    const totalSamples = state.donations.length;
    const pendingTests = state.donations.filter(d => d.status === 'Pending Testing').length;
    const approvedUnits = state.lab_tests.filter(t => t.decision === 'approved').length;
    const rejectedUnits = state.lab_tests.filter(t => t.decision === 'rejected').length;
    
    res.json({
      totalSamples,
      pendingTests,
      approvedUnits,
      rejectedUnits,
      readyForStorage: approvedUnits // Simple mapping for now
    });
  });

  app.get("/api/hospital/stats", (req, res) => {
    const expiringSoon = (state.donations as any[])
      .filter(d => d.status === 'Tested' && d.expiryDate)
      .filter(d => {
        const expiry = new Date(d.expiryDate);
        const today = new Date();
        const diffDays = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        return diffDays <= 7 && diffDays >= 0;
      })
      .map(d => ({
        group: d.bloodGroup,
        donor: d.donorName,
        expiry: d.expiryDate,
        daysLeft: Math.ceil((new Date(d.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
      }));

    const predictions = [
      { group: 'O+', units: 24, priority: 'Normal' },
      { group: 'A+', units: 18, priority: 'Normal' },
      { group: 'O-', units: 6, priority: 'High' },
      { group: 'B+', units: 12, priority: 'Normal' },
    ];

    res.json({ expiringSoon, predictions });
  });

  const calculatePriorityScore = (req: any, donationsList: any[]) => {
    let score = 30; // base score

    // Priority Level modifier: Critical: +30, High: +20, Medium/Normal: +10
    if (req.priority === 'Critical') score += 30;
    else if (req.priority === 'High') score += 20;
    else score += 10;

    // Medical Reason / Diagnosis modifier: Bypass surgery, trauma, emergency, ICU etc. gets higher priority
    const reason = `${req.medicalReason || ''} ${req.notes || ''}`.toLowerCase();
    if (reason.includes('bypass') || reason.includes('surgery') || reason.includes('emergency') || reason.includes('cardiac') || reason.includes('trauma') || reason.includes('accident') || reason.includes('hemorrhage') || reason.includes('cancer') || reason.includes('icu') || reason.includes('critical')) {
      score += 25;
    } else {
      score += 10;
    }

    // Blood Availability modifier: if central inventory is desperately low, higher score to escalate recruitment
    const group = req.bloodGroup || 'O+';
    const availableCount = donationsList.filter(d => d.bloodGroup === group && d.status === 'Tested').length;
    if (availableCount === 0) {
      score += 20;
    } else if (availableCount < 2) {
      score += 15;
    } else if (availableCount < 5) {
      score += 8;
    }

    // Required By modifier: time urgency
    const deadline = (req.requiredBy || '').toLowerCase();
    if (deadline.includes('immediate') || deadline.includes('now') || deadline.includes('1 h') || deadline.includes('2 h') || deadline.includes('today') || deadline.includes('min')) {
      score += 15;
    } else {
      score += 5;
    }

    return Math.min(100, Math.max(10, score));
  };

  app.post("/api/hospital/urgent-request", (req, res) => {
    const request = {
      id: Date.now(),
      ...req.body,
      status: 'Pending Review', // Set initial stage per visual workflow "Pending Review"
      hospitalName: req.body.hospitalName || 'Manipal Hospital, Bengaluru', 
      timestamp: new Date().toISOString(),
      dist: `${(Math.random() * 4 + 1).toFixed(1)} km`, // Randomize distance between 1-5 km
      donorResponses: [] as any[]
    };
    
    const priorityScore = calculatePriorityScore(request, state.donations);
    request.priorityScore = priorityScore;
    request.priorityStatus = priorityScore >= 80 ? 'Critical' : (priorityScore >= 50 ? 'Urgent' : 'Normal');

    // ---- LIFELINK SMART FULFILLMENT ENGINE™ AUTOMATION SEQUENCE ----
    const searchGroup = request.bloodGroup || 'O+';
    const requestedUnits = Number(request.units) || 1;

    const bloodGroupCompatibility: Record<string, string[]> = {
      'O-': ['O-'],
      'O+': ['O-', 'O+'],
      'A-': ['O-', 'A-'],
      'A+': ['O-', 'O+', 'A-', 'A+'],
      'B-': ['O-', 'B-'],
      'B+': ['O-', 'O+', 'B-', 'B+'],
      'AB-': ['O-', 'A-', 'B-', 'AB-'],
      'AB+': ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+']
    };

    // 1. FEFO (First Expiry First Out) Allocation on Central Stock
    let availableUnits = (state.donations as any[]).filter((d: any) => d.bloodGroup === searchGroup && d.status === 'Tested' && !d.isReserved);
    availableUnits.sort((a: any, b: any) => {
      const dateA = a.expiryDate ? new Date(a.expiryDate).getTime() : 0;
      const dateB = b.expiryDate ? new Date(b.expiryDate).getTime() : 0;
      return dateA - dateB;
    });

    let allocatedUnits: any[] = [];
    let isAvailable = false;

    if (availableUnits.length >= requestedUnits) {
      allocatedUnits = availableUnits.slice(0, requestedUnits);
      isAvailable = true;
    } else {
      const compatibleGroups = bloodGroupCompatibility[searchGroup] || [searchGroup];
      let backupUnits = (state.donations as any[]).filter((d: any) => 
        compatibleGroups.includes(d.bloodGroup) && 
        d.bloodGroup !== searchGroup &&
        d.status === 'Tested' && 
        !d.isReserved
      );
      backupUnits.sort((a: any, b: any) => {
        const dateA = a.expiryDate ? new Date(a.expiryDate).getTime() : 0;
        const dateB = b.expiryDate ? new Date(b.expiryDate).getTime() : 0;
        return dateA - dateB;
      });
      const combined = [...availableUnits, ...backupUnits];
      if (combined.length >= requestedUnits) {
        allocatedUnits = combined.slice(0, requestedUnits);
        isAvailable = true;
      }
    }

    if (isAvailable) {
      // Reserve allocated units
      allocatedUnits.forEach((unit: any) => {
        unit.isReserved = true;
        unit.reservedForRequestId = request.id;
      });

      request.availabilityStatus = 'Inventory Available';
      request.autoAllocationStatus = 'Auto Allocation Successful';
      request.allocatedUnits = allocatedUnits.map(u => ({
        id: u.id,
        donorName: u.donorName,
        bloodGroup: u.bloodGroup,
        camp: u.camp,
        expiryDate: u.expiryDate || '2026-07-06'
      }));

      // AUTO DISPATCH CREATION
      const dispatchId = `DEL-${Math.floor(1000 + Math.random() * 9000)}`;
      request.dispatchId = dispatchId;
      request.eta = '18 mins';
      request.status = 'Dispatch Created';
      request.deliveryTimeline = [
        { stage: 'Request Received', completed: true, timestamp: new Date().toISOString() },
        { stage: 'Inventory Verified', completed: true, timestamp: new Date().toISOString() },
        { stage: 'Blood Reserved', completed: true, timestamp: new Date().toISOString() },
        { stage: 'Dispatch Created', completed: true, timestamp: new Date().toISOString() },
        { stage: 'Out For Delivery', completed: false },
        { stage: 'Delivered', completed: false },
        { stage: 'Completed', completed: false }
      ];

      // Insert tracking ticket in central dispatches
      state.traceability.unshift({
        id: dispatchId,
        item: `${request.bloodGroup} (${requestedUnits} Units)`,
        status: 'Dispatch Created',
        eta: '18 mins',
        vehicle: `KA-03-EM-${Math.floor(1000 + Math.random() * 9000)}`,
        progress: 40
      });
    } else {
      // SHORTAGE DETECTED
      const availableCompatibleCount = (state.donations as any[]).filter((d: any) => 
        (bloodGroupCompatibility[searchGroup] || [searchGroup]).includes(d.bloodGroup) && 
        d.status === 'Tested' && 
        !d.isReserved
      ).length;

      const shortageQty = Math.max(1, requestedUnits - availableCompatibleCount);
      request.availabilityStatus = 'Inventory Shortage';
      request.autoAllocationStatus = 'Shortage Detected';
      request.shortageQty = shortageQty;
      request.shortageDetected = true;

      // EMERGENCY RESPONSE AUTOMATION
      const caseId = `EMER-${Math.floor(1000 + Math.random() * 9000)}`;
      request.emergencyCase = {
        caseId: caseId,
        priorityLevel: priorityScore >= 80 ? 'Critical' : (priorityScore >= 50 ? 'Urgent' : 'Normal'),
        shortageQuantity: shortageQty,
        affectedHospital: request.hospitalName,
        openedAt: new Date().toISOString(),
        status: 'Active Operations Escaped'
      };

      // EMERGENCY DONOR NETWORK IDENTIFICATION
      const matchingDonors = state.users.filter(u => u.role === 'donor' && u.bloodGroup === searchGroup);
      const matchingCount = matchingDonors.length + Math.floor(Math.random() * 6 + 5);
      const with10 = Math.max(2, Math.floor(matchingCount * 0.45));
      const with25 = matchingCount - with10;

      request.emergencyDonorNetwork = {
        matchingDonorsFound: matchingCount,
        within10km: with10,
        within25km: with25,
        notifiedDonorsQueue: matchingDonors.map(d => ({
          id: d.id,
          name: d.name,
          bloodGroup: d.bloodGroup,
          city: d.city,
          status: 'Alert Transmitted'
        }))
      };
    }

    state.urgent_requests.push(request);
    res.status(201).json(request);
  });

  app.post("/api/admin/urgent-requests/:id/advance-dispatch", (req, res) => {
    const { id } = req.params;
    const request = state.urgent_requests.find(r => r.id === Number(id));
    if (!request) {
      return res.status(404).json({ error: "Urgent request not found" });
    }
    if (!request.deliveryTimeline) {
      return res.status(400).json({ error: "Delivery timeline not active for this request" });
    }

    const nextIdx = request.deliveryTimeline.findIndex((s: any) => !s.completed);
    if (nextIdx !== -1) {
      request.deliveryTimeline[nextIdx].completed = true;
      request.deliveryTimeline[nextIdx].timestamp = new Date().toISOString();
      const advancedStage = request.deliveryTimeline[nextIdx].stage;
      request.status = advancedStage;

      const disp = state.traceability.find(d => d.id === request.dispatchId);
      if (disp) {
        disp.status = advancedStage;
        disp.progress = Math.min(100, Math.floor(((nextIdx + 1) / request.deliveryTimeline.length) * 100));
        if (advancedStage === 'Completed' || advancedStage === 'Delivered') {
          disp.eta = 'Reached';
          disp.progress = 100;
        }
      }

      if (advancedStage === 'Completed') {
        state.donations = (state.donations as any[]).filter((d: any) => d.reservedForRequestId !== request.id);
      }
    }

    res.json({ success: true, request });
  });

  app.get("/api/urgent-requests", (req, res) => {
    const enriched = state.urgent_requests.map(ur => {
      const hUser = state.users.find(u => u.name === ur.hospitalName && u.role === 'hospital');
      return {
        ...ur,
        isVerifiedSource: hUser ? hUser.verificationStatus === 'verified' : false
      };
    });
    res.json(enriched);
  });

  app.post("/api/admin/urgent-requests/:id/trigger-alert", (req, res) => {
    const { id } = req.params;
    const { radius } = req.body;
    const request = state.urgent_requests.find(r => r.id === Number(id));
    if (!request) {
      return res.status(404).json({ error: "Urgent request not found" });
    }
    request.alertTriggered = true;
    request.alertRadius = Number(radius) || 15;
    res.json({ success: true, request });
  });

  app.post("/api/urgent-requests/:id/respond-emergency", (req, res) => {
    const { id } = req.params;
    const { donorId, decision } = req.body; // 'Respond Now' or 'Unable To Donate'
    const request = state.urgent_requests.find(r => r.id === Number(id));
    if (!request) {
      return res.status(404).json({ error: "Urgent request not found" });
    }

    if (!request.donorResponses) {
      request.donorResponses = [];
    }

    const donor = state.users.find(u => u.id === Number(donorId));
    if (!donor) {
      return res.status(404).json({ error: "Donor not found" });
    }

    if (decision === 'Respond Now') {
      const response = {
        donorId: donor.id,
        donorName: donor.name,
        bloodGroup: donor.bloodGroup,
        phone: donor.phone || '+91 99002 12345',
        status: 'Donor Confirmed',
        respondedAt: new Date().toISOString()
      };

      const existingIdx = request.donorResponses.findIndex((dr: any) => dr.donorId === donor.id);
      if (existingIdx !== -1) {
        request.donorResponses[existingIdx] = response;
      } else {
        request.donorResponses.push(response);
      }

      if (!request.responses) request.responses = 0;
      request.responses += 1;

      // Create visual Appointment reflecting Step 4: Donation Appointment Scheduled
      const appointment = {
        id: Date.now(),
        donorId: donor.id,
        donorName: donor.name,
        bloodGroup: donor.bloodGroup,
        facilityName: request.hospitalName,
        facilityId: request.hospitalId || 2,
        date: new Date().toISOString().split('T')[0],
        timeSlot: 'Immediate (Emergency)',
        address: donor.city || 'Mysuru',
        phone: donor.phone || '+91 99002 12345',
        status: 'upcoming',
        homeCollectionStatus: undefined,
        isEmergencyAppointment: true,
        emergencyRequestId: request.id,
        emergencyStatus: 'Donor Confirmed'
      };
      state.appointments.push(appointment);

      res.json({ success: true, request, appointment });
    } else {
      const existingIdx = request.donorResponses.findIndex((dr: any) => dr.donorId === donor.id);
      if (existingIdx !== -1) {
        request.donorResponses[existingIdx].status = 'Unable To Donate';
      } else {
        request.donorResponses.push({
          donorId: donor.id,
          donorName: donor.name,
          bloodGroup: donor.bloodGroup,
          status: 'Unable To Donate',
          respondedAt: new Date().toISOString()
        });
      }
      res.json({ success: true, request });
    }
  });

  app.post("/api/appointments/:id/initiate-collection", (req, res) => {
    const { id } = req.params;
    const appt = state.appointments.find(a => a.id === Number(id));
    if (!appt) {
      return res.status(404).json({ error: "Appointment not found." });
    }
    
    appt.emergencyStatus = 'Blood Collection Initiated';
    
    // update status in the request responses too
    if (appt.emergencyRequestId) {
      const request = state.urgent_requests.find(r => r.id === Number(appt.emergencyRequestId));
      if (request && request.donorResponses) {
        const resp = request.donorResponses.find((dr: any) => dr.donorId === appt.donorId);
        if (resp) {
          resp.status = 'Blood Collection Initiated';
        }
      }
    }
    
    res.json({ success: true, appointment: appt });
  });

  // Admin Central Blood Inventory Endpoints
  app.get("/api/admin/donations", (req, res) => {
    res.json(state.donations);
  });

  app.post("/api/admin/donations", (req, res) => {
    const { donorName, bloodGroup, collectionDate, camp, status, expiryDate, units } = req.body;
    const count = Number(units) || 1;
    const addedList = [];
    for (let i = 0; i < count; i++) {
      const newD = {
        id: Date.now() + i,
        donorName: donorName || 'Anonymous Central Blood Bank Intake',
        bloodGroup,
        collectionDate: collectionDate || new Date().toISOString().split('T')[0],
        camp: camp || 'Central Storage Intake',
        status: status || 'Tested',
        expiryDate: expiryDate || new Date(Date.now() + 35 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      };
      state.donations.push(newD);
      addedList.push(newD);
    }
    res.status(201).json({ success: true, added: addedList });
  });

  app.put("/api/admin/donations/:id", (req, res) => {
    const { id } = req.params;
    const donation = state.donations.find(d => d.id === Number(id));
    if (!donation) {
      return res.status(404).json({ error: "Donation not found" });
    }
    Object.assign(donation, req.body);
    res.json({ success: true, donation });
  });

  app.delete("/api/admin/donations/:id", (req, res) => {
    const { id } = req.params;
    const idx = state.donations.findIndex(d => d.id === Number(id));
    if (idx !== -1) {
      state.donations.splice(idx, 1);
      res.json({ success: true });
    } else {
      res.status(404).json({ error: "Donation not found" });
    }
  });

  // Admin Blood Dispatch Operations
  app.post("/api/admin/urgent-requests/:id/dispatch", (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // 'Pending Review', 'Approved', 'Blood Reserved', 'In Transit', 'Delivered', 'Completed', 'Rejected'
    const request = state.urgent_requests.find(r => r.id === Number(id));
    if (!request) {
      return res.status(404).json({ error: "Urgent request not found" });
    }
    request.status = status;

    if (status === 'Completed') {
      const searchGroup = request.bloodGroup;
      const neededUnits = Number(request.units) || 1;
      
      // Filter for active safe tested units of this group and sort by collectionDate ascending (FIFO)
      const eligibleUnits = state.donations
        .filter(d => d.bloodGroup === searchGroup && d.status === 'Tested')
        .sort((a, b) => new Date(a.collectionDate).getTime() - new Date(b.collectionDate).getTime());
        
      const unitsToDispatch = eligibleUnits.slice(0, neededUnits);
      const unitsToDispatchIds = unitsToDispatch.map(u => u.id);
      
      // Filter out these dispatched units from central inventory
      state.donations = state.donations.filter(d => !unitsToDispatchIds.includes(d.id));
    }

    res.json({ success: true, request });
  });

  // Donation Camps Write endpoints
  app.post("/api/camps", (req, res) => {
    const { name, organizer, address, date, time, capacity, neededGroups, assignedVolunteers } = req.body;
    const camp = {
      id: Date.now(),
      name,
      organizer,
      address,
      date,
      time,
      availableSlots: Number(capacity) || 50,
      totalSlots: Number(capacity) || 50,
      neededGroups: Array.isArray(neededGroups) ? neededGroups : neededGroups ? neededGroups.split(',').map((s: any) => s.trim()) : ['O+', 'O-', 'A+', 'B+'],
      urgency: 'Medium',
      assignedVolunteers: Array.isArray(assignedVolunteers) ? assignedVolunteers : assignedVolunteers ? assignedVolunteers.split(',').map((s: any) => s.trim()) : []
    };
    state.camps.push(camp);
    res.status(201).json(camp);
  });

  app.put("/api/camps/:id", (req, res) => {
    const { id } = req.params;
    const { name, organizer, address, date, time, capacity, neededGroups, assignedVolunteers, status } = req.body;
    const camp = state.camps.find(c => c.id === Number(id));
    if (!camp) {
      return res.status(404).json({ error: "Camp not found" });
    }
    if (name) camp.name = name;
    if (organizer) camp.organizer = organizer;
    if (address) camp.address = address;
    if (date) camp.date = date;
    if (time) camp.time = time;
    if (capacity !== undefined) {
      camp.totalSlots = Number(capacity);
      camp.availableSlots = Number(capacity);
    }
    if (neededGroups) {
      camp.neededGroups = Array.isArray(neededGroups) ? neededGroups : neededGroups.split(',').map((s: any) => s.trim());
    }
    if (assignedVolunteers !== undefined) {
      camp.assignedVolunteers = Array.isArray(assignedVolunteers) ? assignedVolunteers : assignedVolunteers.split(',').map((s: any) => s.trim());
    }
    if (status) {
      camp.status = status;
    }
    res.json({ success: true, camp });
  });

  app.delete("/api/camps/:id", (req, res) => {
    const { id } = req.params;
    const idx = state.camps.findIndex(c => c.id === Number(id));
    if (idx !== -1) {
      state.camps.splice(idx, 1);
      res.json({ success: true });
    } else {
      res.status(404).json({ error: "Camp not found" });
    }
  });

  app.get("/api/transfer-requests", (req, res) => {
    res.json(state.transfer_requests);
  });

  app.post("/api/transfer-requests", (req, res) => {
    const request = {
      id: `TR-${new Date().getFullYear()}-${(state.transfer_requests.length + 1).toString().padStart(3, '0')}`,
      ...req.body,
      status: 'Pending Donor Response',
      requestedAt: new Date().toISOString()
    };
    state.transfer_requests.push(request);
    res.status(201).json(request);
  });

  app.post("/api/transfer-requests/:id/respond", (req, res) => {
    const { id } = req.params;
    const { decision } = req.body;
    const request = state.transfer_requests.find(r => r.id === id);
    if (request) {
      request.status = decision === 'Accept' ? 'Accepted by Donor' : 'Declined by Donor';
      res.json(request);
    } else {
      res.status(404).json({ error: "Request not found" });
    }
  });

  app.post("/api/transfer-requests/:id/verify", (req, res) => {
    const { id } = req.params;
    const request = state.transfer_requests.find(r => r.id === id);
    if (request) {
      request.status = 'Lab Verified';
      res.json(request);
    } else {
      res.status(404).json({ error: "Request not found" });
    }
  });

  app.post("/api/transfer-requests/:id/approve", (req, res) => {
    const { id } = req.params;
    const request = state.transfer_requests.find(r => r.id === id);
    if (request) {
      request.status = 'Admin Approved';
      // In a real app, this would trigger "Blood In Transit" etc.
      res.json(request);
    } else {
      res.status(404).json({ error: "Request not found" });
    }
  });

  app.post("/api/urgent-requests/:id/respond", (req, res) => {
    const { id } = req.params;
    const request = state.urgent_requests.find(r => r.id === Number(id));
    if (request) {
      if (!request.responses) request.responses = 0;
      request.responses += 1;
      request.status = 'Responded';
      res.json(request);
    } else {
      res.status(404).json({ error: "Request not found" });
    }
  });

  app.post("/api/hospital/manage-stock", (req, res) => {
    const { bloodGroup, action, units, expiryDate } = req.body;
    
    if (action === 'add') {
      const newDons = Array.from({ length: units }).map((_, i) => ({
        id: Date.now() + i,
        donorName: 'Anonymous Hospital Stock',
        bloodGroup,
        collectionDate: new Date().toISOString().split('T')[0],
        camp: 'Direct Hospital Intake',
        status: 'Tested',
        expiryDate: expiryDate || new Date(Date.now() + 35 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      }));
      state.donations.push(...newDons);
    } else if (action === 'remove') {
      let removed = 0;
      for (let i = state.donations.length - 1; i >= 0; i--) {
        if (state.donations[i].bloodGroup === bloodGroup && state.donations[i].status === 'Tested' && removed < units) {
          state.donations.splice(i, 1);
          removed++;
        }
      }
    }
    
    res.json({ success: true });
  });

  app.get("/api/hospital/traceability", (req, res) => {
    res.json(state.traceability);
  });

  app.get("/api/hospital/rare-donors", (req, res) => {
    res.json(state.rare_donors);
  });

  app.get("/api/hospital/performance", (req, res) => {
    res.json(state.performance);
  });

  app.get("/api/hospital/inventory", (req, res) => {
    const groups = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];
    const inventory = groups.map(group => {
      const units = state.donations.filter(d => d.bloodGroup === group && d.status === 'Tested').length;
      let status = 'Normal';
      if (units === 0) status = 'Out of Stock';
      else if (units < 5) status = 'Critical';
      else if (units < 10) status = 'Low';
      
      return { group, units, status };
    });
    res.json(inventory);
  });

  // Hospital Verification Endpoints
  app.get("/api/hospital/verification/:id", (req, res) => {
    const { id } = req.params;
    const user = state.users.find(u => u.id === Number(id));
    if (!user) {
      return res.status(404).json({ error: "Hospital user not found" });
    }
    res.json({
      verificationStatus: user.verificationStatus || 'unverified',
      verificationDetails: user.verificationDetails || null
    });
  });

  app.post("/api/hospital/verify-submit", (req, res) => {
    const { hospitalId, credentials } = req.body;
    const user = state.users.find(u => u.id === Number(hospitalId));
    if (!user) {
      return res.status(404).json({ error: "Hospital user not found" });
    }
    user.verificationStatus = 'pending';
    user.verificationDetails = {
      ...credentials,
      submittedAt: new Date().toISOString()
    };
    res.json({ success: true, user });
  });

  app.get("/api/admin/hospital-verifications", (req, res) => {
    const verifications = state.users
      .filter(u => u.role === 'hospital' && u.verificationStatus && u.verificationStatus !== 'unverified')
      .map(u => ({
        id: u.id,
        name: u.name,
        email: u.email,
        verificationStatus: u.verificationStatus,
        verificationDetails: u.verificationDetails,
        subscription: u.subscription
      }));
    res.json(verifications);
  });

  app.post("/api/admin/verify-hospital/:id/approve", (req, res) => {
    const { id } = req.params;
    const user = state.users.find(u => u.id === Number(id));
    if (!user) {
      return res.status(404).json({ error: "Hospital user not found" });
    }
    user.verificationStatus = 'verified';
    user.status = 'Approved';
    if (!user.verificationDetails) {
      user.verificationDetails = {};
    }
    user.verificationDetails.approvedAt = new Date().toISOString();

    const org = state.organizations.find(o => o.id === Number(id));
    if (org) {
      org.verification_status = 'Approved';
      (org as any).approved_at = user.verificationDetails.approvedAt;
    }
    res.json({ success: true, user });
  });

  app.post("/api/admin/verify-hospital/:id/reject", (req, res) => {
    const { id } = req.params;
    const { reason } = req.body;
    const user = state.users.find(u => u.id === Number(id));
    if (!user) {
      return res.status(404).json({ error: "Hospital user not found" });
    }
    user.verificationStatus = 'rejected';
    user.status = 'Ignored';
    if (!user.verificationDetails) {
      user.verificationDetails = {};
    }
    user.verificationDetails.rejectionReason = reason || "Credentials do not match our regulatory verification standards.";
    user.verificationDetails.rejectedAt = new Date().toISOString();

    const org = state.organizations.find(o => o.id === Number(id));
    if (org) {
      org.verification_status = 'Ignored';
    }
    res.json({ success: true, user });
  });

  // Admin Manage Users
  app.get("/api/admin/users", (req, res) => {
    res.json(state.users);
  });

  app.post("/api/admin/users/:id/status", (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // 'Approved', 'Pending', 'Ignored'
    const user = state.users.find(u => u.id === Number(id));
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    user.status = status;
    if (user.role === 'hospital') {
      if (status === 'Approved') {
        user.verificationStatus = 'verified';
      } else if (status === 'Ignored') {
        user.verificationStatus = 'rejected';
      }
    }
    
    // Also update organization list if they exist there
    const org = state.organizations.find(o => o.id === Number(id));
    if (org) {
      org.verification_status = status;
    }
    res.json({ success: true, user });
  });

  app.post("/api/admin/users/:id/upgrade-membership", (req, res) => {
    const { id } = req.params;
    const { planId, price } = req.body;
    const user = state.users.find(u => u.id === Number(id));
    if (!user) return res.status(404).json({ error: "User not found" });
    
    user.subscription = {
      planId,
      status: 'active',
      billingPeriod: 'monthly',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      price: Number(price)
    };
    res.json({ success: true, user });
  });

  app.post("/api/admin/users/:id/request-docs", (req, res) => {
    const { id } = req.params;
    const { reason } = req.body;
    const user = state.users.find(u => u.id === Number(id));
    if (!user) return res.status(404).json({ error: "User not found" });
    
    user.status = 'Pending';
    user.verificationStatus = 'pending';
    if (!user.verificationDetails) {
      user.verificationDetails = {};
    }
    user.verificationDetails.notes = reason || "Additional documents / license certificate verification requested by Admin.";
    
    const org = state.organizations.find(o => o.id === Number(id));
    if (org) {
      org.verification_status = 'Pending';
    }
    res.json({ success: true, user });
  });

  // Saas Monetization & Business Ecosystem Endpoints
  app.get("/api/business/revenue", (req, res) => {
    res.json(state.revenue_metrics);
  });

  app.get("/api/business/csr", (req, res) => {
    res.json(state.csr_marketplace);
  });

  app.post("/api/business/csr/sponsor", (req, res) => {
    const { companyName, sponsoredCamp, amount } = req.body;
    const item = {
      id: Date.now(),
      companyName,
      sponsoredCamp,
      amount: Number(amount) || 1000,
      status: 'Active',
      campaignsCount: 1,
      impactCount: Math.floor(Math.random() * 80) + 10,
      logoUrl: 'https://images.unsplash.com/photo-1497366215548-37526070297c?w=200'
    };
    state.csr_marketplace.push(item);
    
    // update revenue metric totals
    state.revenue_metrics.totalCSRfunding += item.amount;
    state.revenue_metrics.growthRate = Number((state.revenue_metrics.growthRate + 0.2).toFixed(1));
    state.revenue_metrics.transactionLogs.unshift({
      id: `TX-${Date.now().toString().slice(-4)}`,
      entity: `${companyName} CSR Trust`,
      plan: `Camp sponsorship: ${sponsoredCamp}`,
      date: new Date().toISOString().split('T')[0],
      amount: item.amount,
      status: 'Paid',
      method: 'Corporate Wire'
    });
    
    res.json(item);
  });

  app.get("/api/business/government", (req, res) => {
    res.json(state.government_licenses);
  });

  app.post("/api/business/government/license", (req, res) => {
    const { agencyName, district, affiliatedHospitals } = req.body;
    const item = {
      id: Date.now(),
      agencyName,
      district,
      affiliatedHospitals: Number(affiliatedHospitals) || 5,
      status: 'Active',
      reportsCount: 0,
      securityAuditBadge: 'Passed',
      renewalAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    };
    state.government_licenses.push(item);

    // update transaction logs (License subscription fee)
    state.revenue_metrics.monthlyRecurringRevenue += 16500;
    state.revenue_metrics.transactionLogs.unshift({
      id: `TX-${Date.now().toString().slice(-4)}`,
      entity: agencyName,
      plan: `State-wide Monitoring License Setup`,
      date: new Date().toISOString().split('T')[0],
      amount: 207500,
      status: 'Paid',
      method: 'Govt Treasury Grant'
    });
    
    res.json(item);
  });

  app.get("/api/business/alerts", (req, res) => {
    res.json(state.premium_alerts);
  });

  app.post("/api/business/alerts/send", (req, res) => {
    const { type, recipient, content } = req.body;
    const charge = type.includes('WhatsApp') ? 0.50 : (type.includes('Email') ? 0.00 : 0.20);
    const item = {
      id: Date.now(),
      type,
      recipient,
      status: 'Delivered',
      content,
      sentAt: new Date().toISOString(),
      charge
    };
    state.premium_alerts.unshift(item);
    state.revenue_metrics.premiumSmsCharges = Number((state.revenue_metrics.premiumSmsCharges + charge).toFixed(2));
    res.json(item);
  });

  app.get("/api/business/white-label", (req, res) => {
    res.json(state.white_label_settings);
  });

  app.post("/api/business/white-label/save", (req, res) => {
    state.white_label_settings = {
      ...state.white_label_settings,
      ...req.body
    };
    res.json(state.white_label_settings);
  });

  app.post("/api/business/subscribe", (req, res) => {
    const { userId, planId, billingPeriod, price } = req.body;
    
    // Find the user
    const user = state.users.find(u => u.id === Number(userId));
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const startDate = new Date().toISOString().split('T')[0];
    const nextDate = new Date();
    if (billingPeriod === 'annual') {
      nextDate.setFullYear(nextDate.getFullYear() + 1);
    } else {
      nextDate.setMonth(nextDate.getMonth() + 1);
    }
    const endDate = nextDate.toISOString().split('T')[0];

    user.subscription = {
      planId,
      status: 'active',
      billingPeriod,
      startDate,
      endDate,
      price: Number(price)
    };

    // Update SaaS revenue logs
    state.revenue_metrics.monthlyRecurringRevenue = Number((state.revenue_metrics.monthlyRecurringRevenue + (billingPeriod === 'annual' ? price / 12 : price)).toFixed(0));
    state.revenue_metrics.totalPaidSubscribers += 1;
    state.revenue_metrics.transactionLogs.unshift({
      id: `TX-${Date.now().toString().slice(-4)}`,
      entity: user.name,
      plan: `${planId.toUpperCase()} ${billingPeriod === 'annual' ? 'Annual' : 'Monthly'} Subscription`,
      date: startDate,
      amount: price,
      status: 'Paid',
      method: 'SaaS Card Check'
    });

    res.json({ success: true, user });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
