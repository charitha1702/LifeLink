## 🔐 Demo Login Credentials

Use the following demo accounts to explore the LifeLink prototype.

> **These are prototype/demo credentials only.**

### 🩸 Donor 1 — Existing Donor

**Email:** `a@gmail.com`
**Password:** `a`

This account represents a donor who has **already completed the donation process**.

Explore:

* Donor dashboard
* Donation history
* Existing donor records
* Blood donation status

---

### 🩸 Donor 2 — First-Time Donor

**Email:** `b@gmail.com`
**Password:** `b`

This account represents a **first-time donor**.

The expected workflow is:

```text
Login
↓
First-Time Donor
↓
Book Laboratory Appointment
↓
Appointment Sent to Laboratory
↓
Lab Confirms Appointment
↓
Sample Collection
↓
Blood Testing
↓
Medical Report Generated
↓
Donor Eligibility Verified
↓
Eligible for Donation
```

The appointment and sample-collection workflow should be visible in the laboratory dashboard.

---

### 🔬 Laboratory

**Email:** `lab@lifelink.com`
**Password:** `lab`

The laboratory account receives and manages the first-time donor's screening workflow.

For example:

```text
b@gmail.com
     ↓
Books Appointment
     ↓
lab@lifelink.com
     ↓
Lab Receives Request
     ↓
Confirms Appointment
     ↓
Sample Collection
     ↓
Testing & Report
```

Explore:

* Screening appointments
* Donor sample collection
* Testing workflow
* Medical reports
* Donor eligibility status
* Laboratory records

---

### 🛡️ LifeLink Operations / Admin

**Email:** `charithapadamati@gmail.com`
**Password:** `1234`

The admin account provides access to the central LifeLink Operations dashboard.

Explore:

* Hospital approvals
* Laboratory activity
* Donor records
* Blood inventory
* Emergency blood requests
* Smart blood allocation
* Emergency donor response
* Dispatch management
* Platform analytics

---

## 🔄 Recommended Demo Flow

For the best demonstration, use the accounts in this order:

**1. Login as `b@gmail.com`**

Show that b is a first-time donor and needs to **book a laboratory appointment before donating**.

**2. Login as `lab@lifelink.com`**

Show that the appointment created by b appears in the laboratory dashboard.

The lab confirms the appointment and processes the sample collection and testing workflow.

**3. Return to `b@gmail.com`**

Show that the donor can see the updated appointment/report/status in their own records.

**4. Login as `charithapadamati@gmail.com`**

Show how the entire workflow is visible to the LifeLink Operations Center.

**5. Use `a@gmail.com`**

Show the experience of an **already verified/previously donated donor**, demonstrating the difference between an existing donor and a first-time donor.
