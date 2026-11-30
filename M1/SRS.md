# Software Requirements Specification for MakerLoan

**MakerLoan – Equipment Loans for a University Makerspace**

Version 1.0 approved

Prepared by Hania Baher, Masa Bassem, Gisele Mohamed, Tamim Hesham, Omar Taha

German International University

30 November 2026

Copyright © 1999 by Karl E. Wiegers. Permission is granted to use, modify, and distribute this document.

## Table of Contents

- [Revision History](#revision-history)
- [1. Introduction](#1-introduction)
  - [1.1 Purpose](#11-purpose)
  - [1.2 Document Conventions](#12-document-conventions)
  - [1.3 Intended Audience and Reading Suggestions](#13-intended-audience-and-reading-suggestions)
  - [1.4 Product Scope](#14-product-scope)
  - [1.5 References](#15-references)
- [2. Overall Description](#2-overall-description)
  - [2.1 Product Perspective](#21-product-perspective)
  - [2.2 Product Functions](#22-product-functions)
  - [2.3 User Classes and Characteristics](#23-user-classes-and-characteristics)
  - [2.4 Operating Environment](#24-operating-environment)
  - [2.5 Design and Implementation Constraints](#25-design-and-implementation-constraints)
  - [2.6 User Documentation](#26-user-documentation)
  - [2.7 Assumptions and Dependencies](#27-assumptions-and-dependencies)
- [3. External Interface Requirements](#3-external-interface-requirements)
  - [3.1 User Interfaces](#31-user-interfaces)
  - [3.2 Hardware Interfaces](#32-hardware-interfaces)
  - [3.3 Software Interfaces](#33-software-interfaces)
  - [3.4 Communications Interfaces](#34-communications-interfaces)
- [4. System Features](#4-system-features)
  - [4.1 Equipment Catalog and Availability (F1)](#41-equipment-catalog-and-availability-f1)
  - [4.2 Equipment Reservations (F2)](#42-equipment-reservations-f2)
  - [4.3 Check-out & Check-in (F3)](#43-check-out--check-in-f3)
  - [4.4 Safety & Overdue Management (F4)](#44-safety--overdue-management-f4)
  - [4.5 Manager & Monitoring Reports (F5)](#45-manager--monitoring-reports-f5)
- [5. Other Nonfunctional Requirements](#5-other-nonfunctional-requirements)
  - [5.1 Performance Requirements](#51-performance-requirements)
  - [5.2 Safety Requirements](#52-safety-requirements)
  - [5.3 Security Requirements](#53-security-requirements)
  - [5.4 Software Quality Attributes](#54-software-quality-attributes)
  - [5.5 Business Rules](#55-business-rules)
- [6. Other Requirements](#6-other-requirements)
- [Appendix A: Glossary](#appendix-a-glossary)
- [Appendix B: Analysis Models](#appendix-b-analysis-models)
  - [B.1 Use Case Model](#b1-use-case-model)
- [Appendix C: To Be Determined List](#appendix-c-to-be-determined-list)

## Revision History

| Name | Date | Reason For Changes | Version |
| --- | --- | --- | --- |

## 1. Introduction

### 1.1 Purpose

This document describes the software requirements for Makerloan which is a system designed for a mid-size university in Berlin makerspace to replace the current paper slip-based system with a centralized system that manages equipment, reservations, and loans.

### 1.2 Document Conventions

FR: Functional Requirement.

NFR: Non-functional Requirement.

C: Constraint.

F1–F5: Unique System feature identification numbers.

R01–R15: Unique requirement identification numbers.

BG1–BG4: Business goal identification numbers.

TBD: To Be Determined.

Shall: Means system requirement must be implemented

### 1.3 Intended Audience and Reading Suggestions

This document is for people involved in developing, managing, using, and evaluating the MakerLoan system.

The main audiences:

Project Manager:Understands project scope, goals, and expected system behavior.

Developers: Understands system requirements and uses them during implementation.

Testers: Identifies expected results and checks whether the system works correctly.

Makerspace Manager: Understands how the system will improve equipment tracking and reporting.

Loan Desk Assistants: Understands how equipment reservations, check-outs, and returns will be managed.

Safety Officer: Understands how safety briefings and user eligibility will be recorded.

Students and University Staff: Understand how they can use the system.

Readers should read Introduction and Overall Description to understand the system's purpose and scope. Developers and testers should focus on the External Interface Requirements and System Features, while makerspace staff and management should focus on the features and business rules related to their responsibilities.

### 1.4 Product Scope

MakerLoan provides a centralized equipment loan management system for a mid-sized university makerspace in Berlin.

Currently, equipment loans are recorded using paper slips and a shared spreadsheet. This makes it difficult for staff to know where equipment is, who is currently responsible for it, and when it should be returned.

MakerLoan solves these problems by providing an organized way to manage the equipment catalog, check availability, create reservations, and record equipment check-outs and returns.

### 1.5 References

Requirements Engineering Case Study – MakerLoan, GIU Requirements Engineering Project Features – MakerLoan Software Requirements Specification Template by Karl E. Wiegers. Requirements Engineering Lab 7 – SRS, GIU. Requirements Engineering - Lecture 8 - PDRE ,GIU.

MakerLoan Prototype: <https://makerloan-prototype.archedmesa4.chatgpt.site/>

## 2. Overall Description

### 2.1 Product Perspective

MakerLoan is a new system used to improve the way equipment loans are managed in the university makerspace.

The current process depends on paper records and a shared spreadsheet. This creates difficulties when staff need to check equipment availability, identify borrowers and follow up on overdue items.

MakerLoan will provide one centralized place where equipment information, reservations, and loan records can be stored and accessed by authorized users.

The system will have different access permissions depending on the user’s role. For example, borrowers will be able to browse equipment and make reservations, while loan desk assistants will be responsible for checking equipment in and out. The makerspace manager will have the same loan desk assistant access rights and reports in addition to that. The safety officer will be responsible for recording safety briefings.

The system will also work alongside the university’s existing finance asset register. Each equipment item in MakerLoan will have a unique asset ID that corresponds to the ID used in the university’s register. MakerLoan does not replace the finance department’s existing asset records.

### 2.2 Product Functions

Equipment Catalog: Allows borrowers to browse available equipment and view its name, category, image, condition, equipment ID, and current status.

Equipment Status Management: Allows authorized loan desk assistants to update the status and condition of equipment.

Equipment Availability: Displays the current availability of equipment so borrowers can check whether an item is available or not.

Equipment Reservations: Allows authenticated borrowers, including lecturers, to reserve equipment that is available for the selected period.

Reservation Conflict Prevention: Prevents two borrowers from reserving the same equipment for the same period.

Equipment Check-out: Allows loan desk assistants to record equipment being handed to a borrower, including the borrower information and due date.

Equipment Check-in: Allows assistants to record returned equipment and update its condition.

Overdue Management: Automatically identifies loans that have passed their due date and time without being returned.

Safety Briefing Management: Stores safety briefing records and checks whether borrowers are eligible to borrow power tools.

Loan Restrictions: Defines the maximum loan period and the maximum number of active loans per borrower.

Manager Reports: Allows the makerspace manager to view information about equipment, loans, overdue items, damaged items, and equipment usage.

Report Filtering: Allows reports to be filtered using equipment, borrower, category, loan status, and date range.

### 2.3 User Classes and Characteristics

Borrower : Browses equipment, checks availability, and reserves items eligible for take-home use.

Loan Desk Assistant : Records checkouts and returns, updates equipment condition, and reviews reservations and overdue loans.

Safety Officer : Records power-tool safety briefings and reviews their validity.

Makerspace Manager : Checks lendings, reviews and filters reports on loan activity, overdue loans, and damaged equipment.

Finance Department : Maintains the university’s asset register and provides existing equipment identifiers.

University IT : Manages university accounts, identity services and hosting.

Student Representative : Represents student borrowers and gives feedback on their needs and experience with MakerLoan.

Lecturer: A university staff member who reserves and borrows equipment for academic courses and project activities.

### 2.4 Operating Environment

Hardware Platform : MakerLoan is accessed from desktop and laptop computers. Loan desk staff use a standard PC with a keyboard, display, and network connection.

Operating Systems : Users access MakerLoan through a supported web browser on Windows, macOS, or Linux.

Browser and Version : MakerLoan targets current stable versions of Chrome, Edge, Firefox, and Safari.

Server Runtime and Database: The local server runs on Node.js 24 or later and uses SQLite. The hosted application runs on Cloudflare Workers and uses Cloudflare D1.

Coexisting Systems : MakerLoan operates alongside the university’s existing identity service and Finance’s asset register. The identity integration is pending confirmation by University IT. The asset register remains a separate system, with synchronization outside the scope of this release.

### 2.5 Design and Implementation Constraints

Budget Constraints: The budget is small and fixed for this financial year.

Technology Constraints: The local application uses Node.js 24 or later and SQLite, while the hosted application uses Cloudflare Workers and Cloudflare D1.

Access Restrictions: Borrowers are students and staff of the university and already have university accounts.. Access to system functionalities is restricted according to the user's role and responsibilities.

Asset Register Constraints: Each equipment item must have a unique asset ID corresponding to the university's existing finance asset register. MakerLoan will not replace the existing register.

Reservation Constraints: Only equipment marked as take-home eligible can leave the makerspace and be reserved through MakerLoan while in-space equipment must be only used on site.

Loan and Safety Constraints: The maximum loan period is seven days, and each borrower can have a maximum of three active loans. Power-tool safety briefings are valid for one year.

Performance Constraints: The system must display the current availability of equipment within three seconds of the borrower's request.

### 2.6 User Documentation

The following documentation will be provided to help users understand, operate, and demonstrate

MakerLoan:

Borrower Guide: Explains how to browse the equipment catalog, check availability, and make reservations.

Loan Desk Assistant Guide: Explains how to record equipment check-outs, check-ins, and condition updates.

Safety Officer Guide: Explains how to record safety briefings and ensure their validity.

Manager Guide: Explains how to generate and filter reports and monitor use of equipment.

Prototype Demo Guide: Gives instructions for accessing and demonstrating the five system features and their corresponding requirements (R01–R15).

README.md: Gives project information and instructions for running the prototype.

Documentation will be provided in digital format, including Markdown files in the GitHub repository and guidance within the prototype.

### 2.7 Assumptions and Dependencies

Assumptions:

- Borrowers have access to a computer and a supported web browser.
- University account information is accurate and up to date.
- Equipment information and asset IDs provided by the finance department are accurate.
- Loan desk assistants correctly record equipment check-outs, returns, and conditions.
- The safety officer accurately records completed safety briefings.
- Makerspace staff and borrowers follow the agreed reservation, loan, and safety rules.

Dependencies:

- University Identity Service: MakerLoan depends on the university's existing account and identity services for borrower verification.
- Finance Asset Register: MakerLoan depends on existing asset identifiers to maintain consistency with the university's equipment records.
- Node.js and SQLite: The local application depends on these technologies for execution and data storage.
- Cloudflare Workers and Cloudflare D1: The hosted application depends on these services for execution and data storage.
- Network Connection: Access to the hosted application depends on a functioning internet connection.

## 3. External Interface Requirements

### 3.1 User Interfaces

MakerLoan provides a web-based graphical user interface that allows users to access different functionalities according to their roles and responsibilities.

Equipment Catalog Interface: Displays equipment names, images, categories, asset IDs, conditions, and current availability. Borrowers can browse and search for equipment.

Reservation Interface: Allows borrowers to select equipment, enter reservation dates, and submit reservation requests.

Loan Desk Interface: Allows authorized loan desk assistants to record equipment check-outs, check-ins, and equipment conditions.

Safety and Overdue Interface: Displays overdue loans and safety briefing records, including their completion dates, expiry dates, and validity status.

Manager Reports Interface: Allows the makerspace manager to view equipment information, monitor loans, and filter reports.

### 3.2 Hardware Interfaces

User Devices: MakerLoan can be accessed using standard desktop and laptop computers with a supported web browser.

Input Devices: Users interact with the system using a keyboard, mouse, or touchpad to enter information, select equipment, and perform system operations.

Output Devices: Equipment information, reservation confirmations, loan records, safety records, and management reports are displayed on the user's screen.

Network Hardware: A functioning network connection is needed to access the hosted application.

### 3.3 Software Interfaces

Web Browsers: MakerLoan interacts with supported web browsers, including Chrome, Edge, Firefox, and Safari, to display information and receive user input.

Node.js: The local application uses Node.js 24 or later to execute server-side operations and process user requests.

SQLite: The local application uses SQLite to store and retrieve equipment information, borrower records, reservations, loans, and safety briefing records.

Cloudflare Workers: The hosted application uses Cloudflare Workers to process application requests and execute server-side operations.

Cloudflare D1: The hosted application uses Cloudflare D1 to store and retrieve application data.

University Identity Service: MakerLoan is intended to work alongside the university's existing identity service to verify borrower eligibility. The integration mechanism remains subject to confirmation by University IT.

Finance Asset Register: MakerLoan uses unique equipment asset IDs corresponding to the university's existing finance asset register. Automatic synchronization between the two systems is outside the scope of this release.

### 3.4 Communications Interfaces

Web Communication: MakerLoan uses web-based communication between the user's browser and the application. The hosted application is accessed through HTTPS.

Data Exchange: The system exchanges equipment information, borrower details, reservation dates, loan records, safety briefing records, and report information between the user interface and the application.

Electronic Forms: Users submit information through electronic forms for reservations, equipment check-outs, check-ins, and safety briefing records.

Communication Security: HTTPS provides encrypted communication between the user's browser and the hosted application.

External Communication: Email and SMS notification channels have not been specified for this release.

## 4. System Features

MakerLoan is organized into five main system features that address the needs of the university makerspace. Each feature contains a description, priority, stimulus/response sequences, and associated requirements. The requirements are classified as Functional Requirements (FR), Non-functional Requirements (NFR), or Constraints (C).

### 4.1 Equipment Catalog and Availability (F1)

#### 4.1.1 Description and Priority

This feature allows borrowers to browse the equipment catalog and view equipment information, including its name, category, condition, and current availability. It also allows authorized loan desk assistants to update equipment status and condition when equipment is borrowed, returned, or reported damaged.

Priority: High

Related Business Goals: BG1 and BG2.

#### 4.1.2 Stimulus/Response Sequences

| Stimulus | Response |
| --- | --- |
| The borrower opens the equipment catalog. | The system displays the equipment and its information. |
| The borrower searches for an equipment item. | The system displays its current availability within three seconds. |
| The loan desk assistant checks out an item. | The system updates the equipment status to Borrowed. |
| The loan desk assistant records returned equipment. | The system updates the equipment status and condition. |
| The loan desk assistant reports damaged equipment. | The system updates the equipment condition to Damaged. |
| The loan desk assistant marks item as damaged | The system shows that item is currently unavailable |

#### 4.1.3 Functional Requirements

##### R01 – Equipment Catalog (FR)

The system allows borrowers to view the equipment catalog, including the equipment name, category, condition, and current availability.

- Case Traceability: BG1, BG2 – Equipment catalog and availability.
- Prototype Traceability: Equipment Catalog page.

##### R02 – Equipment Status (FR)

The system allows authorized loan desk assistants to update the equipment status and condition when equipment is checked out, returned, or reported damaged.

- Case Traceability: BG1 – Equipment tracking and responsibility.
- Prototype Traceability: Equipment status and condition updates.

##### R03 – Availability Performance (NFR)

The system displays the current availability of an equipment item within 3 seconds of the borrower's request.

- Case Traceability: BG2 – Checking equipment availability without visiting the loan desk.
- Prototype Traceability: Equipment search and availability display.

### 4.2 Equipment Reservations (F2)

#### 4.2.1 Description and Priority

Allows authenticated borrowers to reserve equipment without visiting the loan desk. The system prevents conflicting reservations and restricts reservations to equipment that is permitted to leave the makerspace.

Priority: High

Related Business Goal: BG2.

#### 4.2.2 Stimulus/Response Sequences

| Stimulus | Response |
| --- | --- |
| The borrower selects an available equipment item. | The system displays the reservation options. |
| The borrower selects a reservation period and submits the request. | The system checks equipment availability for the selected period. |
| The selected equipment is available and eligible for reservation. | The system creates the reservation and displays a confirmation message. |
| The borrower selects an overlapping reservation period. | The system rejects the reservation and displays an error message. |
| The borrower attempts to reserve equipment restricted to on-site use. | The system prevents the reservation. |

#### 4.2.3 Functional Requirements

##### R04 – Create Reservation (FR)

The system allows authenticated borrowers to reserve equipment that is available at the time of their request.

- Case Traceability: BG2 – Allowing borrowers to reserve equipment without visiting the desk.
- Prototype Traceability: Equipment selection and reservation form.

##### R05 – Reservation Conflict (FR)

The system prevents a borrower from reserving equipment that is already reserved or unavailable for the selected period.

- Case Traceability: BG2 – Equipment availability and reservation management.
- Prototype Traceability: Reservation conflict validation and error messages.

##### R06 – Reservation Eligibility (C)

Only equipment allowed to leave the makerspace shall be available for reservation through MakerLoan.

- Case Traceability: Case Study Context – Equipment borrowing and on-site usage restrictions.
- Prototype Traceability: Reservation eligibility validation.

### 4.3 Check-out & Check-in (F3)

#### 4.3.1 Description and Priority

Allows authorized loan desk assistants to manage equipment loans and returns. It records the responsible borrower, equipment information, check-out date, due date, return date, and equipment condition. This helps the makerspace keep track of borrowed equipment and identify who is responsible for each item.

Priority: High

Related Business Goals: BG1 and BG3.

#### 4.3.2 Stimulus/Response Sequences

| Stimulus | Response |
| --- | --- |
| The loan desk assistant selects the check-out option. | The system displays the check-out form. |
| The assistant enters the borrower, equipment, check-out date, and due date. | The system ensures the information is correct and records the loan if all borrowing conditions are met. |
| The assistant selects an active loan for return. | The system displays the equipment and loan information. |
| The assistant enters the return date and equipment condition. | The system records the return and updates the equipment status. |
| The assistant records the returned equipment as damaged. | The system records the damaged condition and flags the equipment for manager review. |
| A person without a valid university account attempts to register as a borrower. | The system prevents borrower registration. |

#### 4.3.3 Functional Requirements

##### R07 – Check-out (FR)

The system allows authorized loan desk assistants to check out equipment by recording the borrower, equipment, checkout date, and due date.

- Case Traceability: BG1 – Tracking borrowed equipment and responsible borrowers.
- Prototype Traceability: Loan Desk, New Checkout form.

##### R08 – Check-in (FR)

The system allows authorized loan desk assistants to check in returned equipment and record its return date and condition.

- Case Traceability: BG1, BG3 – Tracking equipment returns and condition.
- Prototype Traceability: Loan Desk, Return Equipment functionality.

##### R09 – Borrower Eligibility (C)

Only authorized users with valid university accounts shall be registered as borrowers.

- Case Traceability: Case Study Known Constraints – Borrowers must have existing university accounts.
- Prototype Traceability: Borrower eligibility validation.

### 4.4 Safety & Overdue Management (F4)

#### 4.4.1 Description and Priority

Allows MakerLoan to automatically identify overdue loans and apply borrowing and safety restrictions. It makes sure that borrowers have valid safety briefings before borrowing power tools and that equipment loans comply with the agreed loan duration and active loan limits.

Priority: High

Related Business Goals: BG3 and BG4.

#### 4.4.2 Stimulus/Response Sequences

| Stimulus | Response |
| --- | --- |
| A loan passes its due date and time without being returned. | The system automatically changes the loan status to Overdue. |
| A borrower requests a power tool. | The system checks whether the borrower has a valid safety briefing. |
| The borrower has a valid power-tool safety briefing. | The system allows the check-out if all other borrowing conditions are satisfied. |
| The borrower has a missing or expired safety briefing. | The system prevents the power-tool check-out and displays an error message. |
| A borrower requests a loan period exceeding seven days. | The system rejects the requested loan duration. |
| A borrower with three active loans attempts another check-out. | The system prevents the additional loan. |
| The safety officer records a completed safety briefing. | The system stores the borrower, equipment category, completion date, expiry date, and status. |
| A safety briefing exceeds its one-year validity period. | The system considers the safety briefing expired. |
| A borrower with overdue equipment attempts to create another loan or reservation. | The system prevents the operation until the overdue equipment is returned. |

#### 4.4.3 Functional Requirements

##### R10 – Overdue Detection (FR)

The system automatically marks a loan as overdue when the equipment has not been returned by its recorded due date and time.

- Case Traceability: BG3 – Reducing overdue and lost equipment.
- Prototype Traceability: Automatic overdue detection and Safety & Overdue page.

##### R11 – Safety Control (FR)

The system prevents a borrower from checking out a power tool unless the borrower has a valid recorded safety briefing for power tools.

- Case Traceability: BG4 – Ensuring safety-relevant equipment is only used by authorized borrowers.
- Prototype Traceability: Safety briefing records and check-out safety validation.

##### R12 – Loan & Safety Rules (C)

The system enforces a maximum loan period of 7 days, a maximum of 3 active loans per borrower, and a one-year validity period for completed power-tool safety briefings.

- Case Traceability: BG3, BG4 – Project-specific loan restrictions and safety briefing rules.
- Prototype Traceability: Loan duration validation, active loan limit validation, and safety briefing expiry validation.

### 4.5 Manager & Monitoring Reports (F5)

#### 4.5.1 Description and Priority

Allows the makerspace manager to monitor equipment availability, current loans, responsible borrowers, overdue equipment, equipment usage, and damaged equipment. The manager can filter reports to view specific information. Each equipment item is identified using a unique asset ID corresponding to the university's existing finance asset register.

Priority: Medium

Related Business Goals: BG1 and BG3.

#### 4.5.2 Stimulus/Response Sequences

| Stimulus | Response |
| --- | --- |
| The makerspace manager opens the Manager Reports page. | The system displays equipment and loan statistics. |
| The manager generates a report. | The system displays current loans, responsible borrowers, overdue equipment, equipment usage, and damaged equipment. |
| The manager selects an equipment item or category. | The system displays report information matching the selected equipment or category. |
| The manager selects a borrower or loan status. | The system filters the report according to the selected criteria. |
| The manager selects a date range. | The system displays report information within the selected period. |
| Equipment information is displayed in the system. | The equipment item is identified using its unique asset ID corresponding to the finance asset register. |

#### 4.5.3 Functional Requirements

##### R13 – Manager Reports (FR)

The system allows the makerspace manager to generate reports showing current loans, responsible borrowers, overdue equipment, equipment usage, and damaged equipment.

- Case Traceability: BG1, BG3 – Equipment monitoring and management reporting.
- Prototype Traceability: Manager Dashboard and equipment statistics.

##### R14 – Report Filtering (FR)

The system allows the manager to filter reports by equipment, borrower, category, loan status, and date range.

- Case Traceability: Case Study Scope Hints – Reports for the manager.
- Prototype Traceability: Manager Reports filtering options.

##### R15 – Asset Register (C)

Each equipment item in MakerLoan shall have a unique asset ID corresponding to the university's existing finance asset register.

- Case Traceability: Case Study Known Constraints – Existing university finance asset register.
- Prototype Traceability: Unique equipment asset ID field.

## 5. Other Nonfunctional Requirements

### 5.1 Performance Requirements

Equipment Availability Response Time: As specified in R03, the system shall display the current availability of an equipment item within three seconds of the borrower's request.

### 5.2 Safety Requirements

Power Tool Safety: As specified in R11, borrowers must have a valid recorded safety briefing before they can check out power tools. The system prevents check-out if the required safety briefing is missing or expired.

Safety Briefing Validity: As specified in R12, completed power-tool safety briefings remain valid for one year. The safety officer is responsible for recording completed briefings and checking their validity.

Equipment Condition: As specified in R02 and R08, loan desk assistants record and update equipment conditions during check-outs, returns, or when damage is reported. Damaged equipment is flagged for manager review to reduce the risk of unsafe equipment use.

### 5.3 Security Requirements

User Authentication: Only authenticated borrowers can reserve equipment through MakerLoan, as specified in R04.

Borrower Eligibility: As specified in R09, only university students and staff with valid university accounts can be registered as borrowers.

Role-Based Access: Access to system functionalities depends on the user's role. Borrowers can browse and reserve equipment, authorized loan desk assistants can manage equipment status and loans, the safety officer records safety briefings, and the makerspace manager accesses management reports.

Communication Security: The hosted application uses HTTPS to protect information exchanged between the user's browser and the application.

The final authentication mechanism and any additional security or privacy policies remain subject to confirmation by University IT.

### 5.4 Software Quality Attributes

| Quality Attribute | Description | Related Requirements |
| --- | --- | --- |
| Usability | Users can browse equipment, check availability, and create reservations through the web-based interface. | R01, R04 |
| Performance | Equipment availability is displayed within three seconds of the borrower's request. | R03 |
| Reliability | The system prevents conflicting reservations and automatically identifies overdue loans. | R05, R10 |
| Correctness | Equipment status, borrower information, loan dates, and equipment conditions are recorded and updated correctly. | R02, R07, R08 |
| Security | System functionalities are restricted according to user eligibility and role. | R04, R09 |
| Safety | Power-tool check-outs are prevented when the borrower does not have a valid safety briefing. | R11, R12 |
| Interoperability | Equipment asset identifiers correspond to the university's existing finance asset register. | R15 |
| Data Integrity | Each equipment item is identified using a unique asset ID. | R15 |

### 5.5 Business Rules

The following business rules define the operating policies and restrictions of MakerLoan.

| ID | Business Rule |
| --- | --- |
| BR01 | Only university students and staff with valid university accounts can be registered as borrowers. |
| BR02 | Only authenticated borrowers, including lecturers, can reserve equipment. |
| BR03 | Only equipment permitted to leave the makerspace can be reserved. |
| BR04 | Equipment cannot be reserved for overlapping or unavailable periods. |
| BR05 | Only authorized loan desk assistants can manage equipment check-outs, check-ins, and condition updates. |
| BR06 | The maximum loan period is seven days. |
| BR07 | Each borrower can have a maximum of three active loans. |
| BR08 | A loan becomes overdue immediately after its recorded due date and time if the equipment has not been returned. |
| BR09 | Borrowers with overdue equipment cannot create another loan or reservation until the overdue equipment is returned. |
| BR10 | Borrowers must have a valid power-tool safety briefing before checking out power tools. |
| BR11 | Safety briefings are recorded by the safety officer. |
| BR12 | Power-tool safety briefings remain valid for one year. |
| BR13 | Management reports and report filtering functionalities are intended for the makerspace manager. |
| BR14 | Each equipment item must have a unique asset ID corresponding to the university's existing finance asset register. |

## 6. Other Requirements

Data Storage: MakerLoan stores equipment information, borrower records, reservations, loan records, and safety briefing records. The local application uses SQLite, while the hosted application uses Cloudflare D1.

Asset Identification: As specified in R15, each equipment item is identified using a unique asset ID corresponding to the university's existing finance asset register.

External System Integration: MakerLoan is intended to operate alongside the university's existing identity service and finance asset register. Identity service integration remains subject to confirmation by University IT, while automatic synchronization with the finance asset register is outside the scope of this release.

## Appendix A: Glossary

| Term | Definition |
| --- | --- |
| MakerLoan | An equipment loan management system for a university makerspace. |
| Makerspace | A university workshop that provides equipment and tools for students and staff. |
| SRS | Software Requirements Specification. |
| PDRE | Principle-Driven Requirements Engineering. |
| FR | Functional Requirement. A requirement describing a function the system performs. |
| NFR | Non-functional Requirement. A requirement describing a system quality or performance characteristic. |
| C | Constraint. A restriction or limitation placed on the system. |
| F | System feature identifier. |
| R | System requirement identifier. |
| BG | Business Goal. |
| BR | Business Rule. |
| TBD | To Be Determined. |
| Borrower | A university student or staff member who is eligible to borrow equipment. |
| Lecturer | A university teaching staff member who borrows or reserves equipment for academic activities. |
| Loan Desk Assistant | An authorized user responsible for managing equipment loans and returns. |
| Safety Officer | The person responsible for recording completed safety briefings. |
| Makerspace Manager | The person responsible for overseeing makerspace operations and reviewing management reports. |
| Equipment Catalog | A collection of equipment records containing equipment information, condition, and availability. |
| Reservation | An arrangement to borrow equipment during a selected period. |
| Check-out | The process of recording equipment handed to a borrower. |
| Check-in | The process of recording returned equipment and its condition. |
| Active Loan | A current loan that has not been returned and has not passed its due date and time. |
| Overdue Loan | A loan that has passed its recorded due date and time without being returned. |
| Due Date | The date and time by which borrowed equipment must be returned. |
| Safety Briefing | Safety instructions completed by a borrower before becoming eligible to borrow power tools. |
| Asset ID | A unique identifier corresponding to an equipment item in the university's finance asset register. |
| SQLite | The database technology used by the local MakerLoan application. |
| Node.js | The runtime environment used to execute the local application's server-side operations. |
| Cloudflare Workers | The platform used to execute the hosted application's server-side operations. |
| Cloudflare D1 | The database service used by the hosted MakerLoan application. |
| HTTPS | Hypertext Transfer Protocol Secure, used for encrypted web communication. |

## Appendix B: Analysis Models

### B.1 Use Case Model

The use case model shows the interactions between the main user roles and the MakerLoan system.

![MakerLoan use case model](assets/makerloan-use-case.png)

The borrower interacts with the equipment catalog and reservation functionalities. Loan desk assistants manage equipment check-outs, check-ins, and condition updates. The safety officer records safety briefings, while the makerspace manager generates and filters management reports.

## Appendix C: To Be Determined List

The following items require further clarification or confirmation before the production implementation of MakerLoan.

| ID | Description |
| --- | --- |
| TBD-01 | The final integration mechanism with the university's existing identity service. |
| TBD-02 | The minimum supported versions of Chrome, Edge, Firefox, and Safari. |
| TBD-03 | The final notification channels for reservation confirmations and overdue loans. |
| TBD-04 | The expected number of users, equipment records, and simultaneous system requests. |
| TBD-05 | Any additional course-specific borrowing or reservation policies for lecturers. |
| TBD-06 | Reservation cancellation and expiration policies. |
| TBD-07 | Additional production security and privacy policies required by University IT. |
| TBD-08 | Any external safety standards or certifications required by the university. |
