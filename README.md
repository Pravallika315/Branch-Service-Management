# 🏦 Branch Service Management

A Salesforce-based application designed to manage customer service requests across banking branches. The system centralizes request creation, department assignment, tracking, processing and monitoring using Salesforce automation, Apex, Lightning Web Components and reports.

## 📌 Project Overview

Bank branches receive different types of customer service requests related to accounts, debit/credit cards, loans and other banking services. Managing these requests manually can make it difficult to track their status, identify responsible departments and monitor employee workloads.

**Branch Service Management** provides a centralized Salesforce application that simplifies the complete service request management process and improves operational visibility.

## 🎯 Objectives

- Centralize customer service requests in Salesforce.
- Maintain customer, branch and service department information.
- Automatically initialize request dates and default statuses.
- Route requests to appropriate service departments based on request categories.
- Allow authorized employees to create and update requests.
- Enable managers to monitor requests through reports and dashboards.
- Implement role-based access and record-level security.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Salesforce Developer Edition | CRM platform |
| Apex | Backend business logic |
| SOQL | Data retrieval |
| Lightning Web Components (LWC) | User interface |
| Salesforce Flows | Automation and department assignment |
| Salesforce Reports & Dashboards | Analytics and monitoring |
| HTML, CSS, JavaScript | Frontend development |
| Git & GitHub | Version control |

## 🗂️ Data Model

The application consists of five main objects:

| Object | Type | Purpose |
|---|---|---|
| Branch | Custom | Stores banking branch information |
| Branch Service Request | Custom | Stores customer service requests |
| Contact | Standard | Maintains customer information |
| Service Department | Custom | Stores service department details |
| Request Update | Custom | Maintains request progress history |

### Main Relationships

- One Branch can have multiple Service Requests.
- One Contact can be associated with multiple Service Requests.
- One Service Department can handle multiple Service Requests.
- One Service Request can have multiple Request Updates.

## ⚙️ Key Features

### 1. Request Management
- Create new customer service requests.
- Generate unique request numbers.
- Capture customer, account, branch, category and priority details.
- Update request status and resolution details.

### 2. Automated Processing
- Automatically populate request dates.
- Set the default status to New.
- Assign the appropriate service department based on request category.

### 3. Search and Filtering
- Search requests by request number or customer name.
- Filter requests by status.
- Filter requests by priority.
- View individual request records.
- Refresh the request list.

### 4. Role-Based Access Control

The application supports three main user roles:

- **System Administrator:** Manages Salesforce configuration, users, permissions and automation.
- **Branch Manager:** Monitors service requests, employee activities and operational reports.
- **Bank Employee:** Creates, searches and updates customer service requests according to permissions.

Security is implemented using profiles, permission sets, role hierarchy, organization-wide defaults (OWD) and sharing rules.

## 💻 Apex Implementation

| Apex Component | Description |
|---|---|
| BranchServiceRequestController | Retrieves recent service requests using SOQL for Lightning Web Components. |
| BranchServiceRequestTrigger | Automatically populates request dates and default status values. |
| BranchServiceRequestTest | Tests Apex controller and trigger functionality. |

## ⚡ Lightning Web Components

The application contains four custom Lightning Web Components:

| Component | Functionality |
|---|---|
| branchServiceDashboard | Displays request summaries and recent requests. |
| branchServiceRequestList | Provides request search, filtering, viewing and refreshing. |
| createBranchServiceRequest | Provides a form to create new service requests. |
| updateBranchServiceRequest | Allows authorized users to update status, priority and resolution details. |

## 📊 Reports and Analytics

The project includes Salesforce reports and charts for operational monitoring:

- Service Requests by Status
- Service Requests by Priority
- Branch-wise Service Requests

These reports help managers monitor request volumes, priorities and branch-level workload.

## 🧪 Testing

The application was tested for:

- Service request creation.
- Automatic request date and status initialization.
- Department assignment based on request category.
- Request status and priority updates.
- Search and filtering functionality.
- Record visibility for different user roles.
- Apex test execution and code coverage.

## 📁 Repository Structure

```text
Salesforce project/
│
├── apex/
│   ├── BranchServiceRequestController.cls
│   ├── BranchServiceRequestTest.cls
│   ├── BranchServiceRequestTrigger.tgr
│   └── BranchServiceRequestDashboard.cls
│
├── lwc/
│   ├── branchServiceDashboard/
│   ├── branchServiceRequestList/
│   ├── createBranchServiceRequest/
│   └── updateBranchServiceRequest/
│
├── Technical implementation report.pdf
├── usecase.pdf
└── README.md
```

## 📄 Project Documentation

The following documents provide additional project details:

- Problem Statement and Use Case
- Technical Implementation Report

Both documents are available in this repository.

## 🚀 Future Enhancements

- Service Level Agreement (SLA) tracking.
- Automated overdue-request notifications.
- Email notifications for request status changes.
- Customer self-service portal.
- Advanced request performance analytics.
  
## 🎥 Project Demo Video

The complete project demonstration video, showcasing the Branch Service Management application, its features, user roles, request workflow and reports, is available here:

📹 **[Watch Project Demo – Google Drive](https://drive.google.com/drive/folders/1OSfPUQz3neE3hSxPXaRF1-Bdt9rIlAv-?usp=sharing)**

*The demonstration video will be uploaded to this folder.*

## 👩‍💻 Project Information

**Project Name:** Branch Service Management  
**Platform:** Salesforce Developer Edition  
**Domain:** Banking / Customer Relationship Management  
**Repository:** [GitHub – Branch Service Management](https://github.com/Pravallika315/Branch-Service-Management)

---

*Developed as a Salesforce project to demonstrate CRM customization, business process automation, Apex development, Lightning Web Components, security configuration and analytical reporting.*
