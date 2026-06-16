# Prototype Plan – Inventory Management System
## Alwaha Group Co (Event Organization & Equipment)

---

## 1. Project Summary

This plan translates the **Software Requirements Specification (SRS)** into a practical execution plan for a digital **Inventory Management System** tailored for Alwaha Group Co, an event organization and equipment company.

The system is a closed **Web Admin Dashboard** used exclusively by authorized staff. It connects three primary roles:

- **Admin / Super Admin**
- **Decorator (مهندس الديكور)**
- **Storekeeper (أمين المخزن)**

There is no public-facing site, no mobile application, and no customer portal within the project scope.

> **Prototype approach:** The first deliverable will be a **UI-rich, client-side prototype** of the dashboard. It will demonstrate all dashboard features and workflows in **Arabic** (the system's user-facing language) using mocked client-side data. This prototype will be delivered alongside the PDF proposal to help stakeholders visualize the final product before backend integration begins.

---

## 2. Primary Objectives

1. **Automate custody and inventory movements** for event furniture, lighting, and décor items.
2. **Improve traceability** of items from request to return.
3. **Unify logistics operations** across events, decorators, and storekeepers.
4. **Reduce loss and damage** by documenting lost/damaged items and auto-updating balances.
5. **Enable report and table generation** in PDF / Excel for printing and archiving.
6. **Build an extensible foundation** for future logistics and reporting services.

---

## 3. Target Users and Roles

| Role | Core Responsibilities |
|------|-----------------------|
| **Admin / Super Admin** | Manage accounts, roles, and permissions; create and assign events; review reports and stocktaking; approve stocktaking reports. |
| **Decorator (مهندس الديكور)** | View assigned events; create rental requests from available stock; track request status. |
| **Storekeeper (أمين المخزن)** | Manage categories, items, and stock; process rental requests; record returns, damaged, and lost items; run stocktaking and generate reports. |

---

## 4. Scope of Work

### 4.1 In Scope

- Secure employee-only login portal (no public self-registration).
- Single centralized web-based dashboard.
- Event management and assignment to decorators.
- Full rental request lifecycle: create → review → prepare → exit → return.
- Category and item management with images and barcode/code.
- Recording damaged and lost items with automatic balance update.
- Periodic stocktaking (full or by category) with automatic variance calculation.
- Reporting and analytics dashboard with PDF / Excel export.
- System activity logs (input/delete operations).

### 4.2 Out of Scope

- External login providers (Google / Apple).
- Public interfaces or customer/supplier/delivery portals.
- Sales, purchase, or direct financial invoicing.
- AI-based alternative suggestions for lost/damaged items.
- Electronic wallet, discounts, or promotional offers.
- Food and beverage sales for events.
- Detailed HR/payroll/attendance system.
- Manual backup UI (backups are managed automatically at the server level).

---

## 5. Core Functional Modules

### 5.1 Authentication and General Operations
- Login and logout.
- Profile management.
- Password change and recovery.

### 5.2 Account and Role Management (Dynamic RBAC)
- Admin creates employee accounts (no self-registration).
- Edit account data, assign role, activate/deactivate account.
- Default roles: Admin, Decorator, Storekeeper.
- Create custom roles with fine-grained permissions.

### 5.3 Event Management
- Create new event: name, date, location, client.
- Assign event to a specific decorator.
- Edit event details or archive after completion.
- View timeline of all events.

### 5.4 Rental Requests
- **For Decorators:**
  - View assigned events.
  - Create rental request linked to a specific event.
  - Browse available items and add them to the request cart.
  - Submit request to storekeeper.
  - Track request status: Under Review / Preparing / Prepared & Exited / Returned.
- **For Storekeepers:**
  - View incoming requests.
  - Update request status to "Preparing" then "Prepared & Exited".
  - Print warehouse exit permit with borrowed items.

### 5.5 Inventory Management
- Manage item categories: furniture, lighting, backdrops, carpets, etc.
- Add new item: name, code/barcode, category, total quantity, illustrative image.
- Edit or delete item (only if not linked to previous requests).
- View current balances and available quantities.

### 5.6 Returns, Damaged, and Lost Items
- Receive items after event completion and verify returned quantities.
- Record lost items with quantities and responsibility.
- Record damaged items with damage type (total / partial requiring maintenance).
- Auto-update actual stock balance by deducting lost and totally damaged items.

### 5.7 Stocktaking
- Create stocktaking session (full or by category).
- Enter physically counted quantities in warehouses.
- Automatic comparison between book and physical quantities and variance detection.
- Export stocktaking report for admin approval.

### 5.8 Reports and Analytics
- Inventory movement reports: most borrowed items, current stock balances.
- Damage and loss reports: loss volume, most damaged items.
- Event reports: item consumption per event and post-return status.
- Stocktaking reports: archive of previous stocktaking reports and adjustments.
- Export tables and reports to PDF / Excel (CSV).

### 5.9 Notifications and Logs
- Internal dashboard notifications for request tracking.
- System activity log for input/delete operations.

---

## 6. Proposed Technical Architecture

### 6.1 Architectural Approach

The system will use a **decoupled frontend/backend architecture**:

- **Frontend:** Next.js dashboard consuming RESTful APIs.
- **Backend:** Laravel exposing secure RESTful APIs.
- **Database:** PostgreSQL or MySQL.

This approach provides:
- Clear separation between business logic and user interface.
- Future scalability and ability to add new interfaces.
- Easier maintenance and independent testing.

### 6.2 Prototype Stack (Client-Side First)

For the first prototype, the focus is on the **Next.js frontend** with rich UI and client-side mock data:

| Layer | Technology |
|-------|------------|
| Frontend framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI components | shadcn/ui or equivalent |
| State management | React hooks / local state (client-side mock) |
| Icons | Lucide React |
| User interface language | Arabic (RTL) |

The backend (Laravel + PostgreSQL/MySQL) will be integrated in subsequent phases after the prototype is approved.

### 6.3 Full Production Stack

| Layer | Technology |
|-------|------------|
| Programming languages | PHP (backend), JavaScript/TypeScript (frontend) |
| Frontend | Next.js |
| Backend | Laravel RESTful APIs |
| Database | PostgreSQL or MySQL |

> **Note:** The current repository (`alwaha-group-system`) already contains a ready Next.js 16 environment for frontend development.

---

## 7. Implementation Timeline

| Phase | Description | Duration | Notes |
|-------|-------------|----------|-------|
| **1. Analysis and Planning** | Gather detailed requirements, review technical proposal, prepare work plan and schedule. | 1 week | Client approval of work plan is required to proceed. |
| **2. Detailed Platform Design** | Design user interfaces for each role, design database and relationship models, design use cases. | 1 week | Includes approval of UI designs and diagrams. |
| **3. Implementation** | Develop frontend interfaces and backend operations (Laravel & Next.js), build permission system, request lifecycle, stocktaking, and reports. | 3 weeks | Includes frontend and backend development. |
| **4. System Testing (QA & UAT)** | Full functional testing per role, inventory movement and damage testing, realistic use-case testing, alerts review. | 1 week | Includes bug reports and client feedback. |
| **5. User Training** | Train client team (admin, decorators, storekeepers) on the dashboard and use cases. | 1 week | Includes client feedback and new feature handling. |
| **6. Official Launch and Initial Monitoring** | Deploy to live server, monitor performance and inventory functions, handle urgent fixes or changes. | 1 week | Includes system stability review and final acceptance. |

**Total duration:** 8 weeks

---

## 8. Financial Proposal

### Phase 1: System Foundations and Account/Permission Management

| Item | Value |
|------|-------|
| Secure login portal, profile management, password change/recovery | 800 |
| Employee dashboard: create account + role/permission system + custom roles | 1,500 |
| Internal notifications and alerts system | 700 |
| **Phase 1 Total** | **3,000** |

### Phase 2: Inventory, Events, and Rental Request Workflow

| Item | Value |
|------|-------|
| Internal notifications system for request tracking | 1,800 |
| Event creation, event details, and assignment to decorators | 1,000 |
| Decorator operations (view events, build rental request) | 1,000 |
| Storekeeper operations (receive requests, prepare, confirm exit/receipt) | 1,700 |
| **Phase 2 Total** | **5,500** |

### Phase 3: Monitoring, Damage, Stocktaking, and Reports

| Item | Value |
|------|-------|
| Process and record damaged and lost items with automatic balance update | 1,200 |
| Periodic stocktaking sessions, physical vs. book comparison, variance calculation | 1,200 |
| Logistics report engine and export of tables/stocktaking reports to PDF / Excel | 1,100 |
| General system activity logs | 1,000 |
| **Phase 3 Total** | **4,500** |

### Total Project Cost

| Item | Value |
|------|-------|
| **Grand Total** | **13,000** |

---

## 9. Commercial Terms and Conditions

### Payment Terms
- **30%** advance payment upon contract signing.
- **45%** upon reaching 70% project completion.
- **25%** after final delivery and completion of training, per final delivery memo.

### General Terms
- An invoice for the total service value will be issued at project start.
- The final contract will be sent for signature by both parties.
- The offer is valid from the date of signature by both parties.
- The executing team reserves the right to adjust the offer and pricing if requirements are changed, split, or if the basis for cost calculation changes.
- The offer value includes **3 months of free technical support** from initial delivery date.
- The offer value does **not** include hosting, connectivity, devices, or supporting services.
- After final installation, a **7-day modification acceptance period** is allowed. During this period, the client must fully test the system and formally communicate any required changes.
- Training on system management in Tripoli is included after final delivery; trainees should have good computer literacy.

### Server Requirements

| Specification | Minimum Required |
|---------------|------------------|
| Processor | v10 processors |
| RAM | 16 GB |
| Storage | 1 TB SSD |
| Bandwidth | 10 MB |

### Warranty
- The system comes with a bug-free operation warranty after testing and before final delivery.
- In case of programming errors caused by the system, the team will bear the cost of fixing them within the agreed period.

---

## 10. Success Criteria

- Provide a secure login portal and centralized dashboard for all roles.
- Complete a full rental request lifecycle from creation to return without errors.
- Automatically update stock balance when recording lost/damaged items.
- Generate accurate reports exportable to PDF / Excel.
- Complete a full stocktaking session and successfully match variances.
- Receive final acceptance from the client after training and monitoring.

---

## 11. Next Steps

1. Review this plan by Alwaha Group Co.
2. Collect any required modifications or notes.
3. Approve the work plan and timeline.
4. Sign the contract and receive the advance payment (30%).
5. Begin Phase 1: Analysis and Detailed Planning.

---

> **Note:** This plan is based on the Software Requirements Specification (SRS) dated 2026/6/11 and serves as an initial technical reference subject to approval and modification by both parties before execution begins.
