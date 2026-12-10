**MakerLoan – Equipment Loans for a University Makerspace**

**Version 2.0 approved**

**Prepared by Hania Baher, Masa Bassem, Gisele Mohamed, Tamim Hesham,
Omar Taha**

**German International University**

> **30 November 2026**

**Table of Contents**

**Table of Contents ii**

**Revision History iii**

**1. Introduction 1**

> 1.1 Purpose 1
>
> 1.2 Document Conventions 1
>
> 1.3 Intended Audience and Reading Suggestions 1-2
>
> 1.4 Product Scope 2
>
> 1.5 References 2

**2. Overall Description 2**

> 2.1 Product Perspective 2-3
>
> 2.2 Product Functions 3-4
>
> 2.3 User Classes and Characteristics 4
>
> 2.4 Operating Environment 4-5
>
> 2.5 Design and Implementation Constraints 5-6
>
> 2.6 User Documentation 6
>
> 2.7 Assumptions and Dependencies 6

**3. External Interface Requirements 7**

> 3.1 User Interfaces 7
>
> 3.2 Hardware Interfaces 7
>
> 3.3 Software Interfaces 7-8
>
> 3.4 Communications Interfaces 8

**4. System Features 9**

> 4.1 System Feature 1 9-10
>
> 4.2 System Feature 2 10-11
>
> 4.3 System Feature 3 11-12
>
> 4.4 System Feature 4 13-14
>
> 4.5 System Feature 5 14-15
>
> 4.6 System Feature 6 15-17

**5. Other Nonfunctional Requirements 17**

> 5.1 Performance Requirements 17
>
> 5.2 Safety Requirements 17
>
> 5.3 Security Requirements 18
>
> 5.4 Software Quality Attributes 18-19
>
> 5.5 Business Rules 19-20

**6. Other Requirements 21**

**Appendix A: Glossary 21-23**

**Appendix B: Analysis Models 23-24**

**Appendix C: To Be Determined List 24-25**

**Revision History**

| **Name** | **Date** | **Reason For Changes** | **Version** |
|----------|----------|------------------------|-------------|
|          |          |                        |             |
|          |          |                        |             |

# **Introduction**

## **Purpose** 

*This document describes the software requirements for Makerloan which
is a system designed for a mid-size university in Berlin makerspace to
replace the current paper slip-based system with a centralized system
that manages equipment, reservations, and loans.*

## \[modified\] **Document Conventions**

*FR: Functional Requirement.*

*NFR: Non-functional Requirement.*

*C: Constraint.*

*\[modified\] F1–F6: Unique System feature identification numbers.*

*\[modified\] R01–R20: Unique requirement identification numbers.*

*BG1–BG4: Business goal identification numbers.*

*\[modified\] TBD1-TBD8: To Be Determined.*

*Shall: Means system requirement must be implemented.*

## **Intended Audience and Reading Suggestions**

*This document is for people involved in developing, managing, using,
and evaluating the MakerLoan system.*

*The main audiences:*

***Project Manager:**Understands project scope, goals, and expected
system behavior.*

***Developers**: Understands system requirements and uses them during
implementation.*

***Testers**: Identifies expected results and checks whether the system
works correctly.*

***Makerspace Manager:** Understands how the system will improve
equipment tracking and \[deleted\] reporting.*

***Loan Desk Assistants:** Understands how equipment reservations,
check-outs, and returns will be managed.*

***Safety Officer**: Understands how safety briefings and user
eligibility will be recorded.*

***Students and University Staff**: Understand how they can use the
system.*

*Readers should read Introduction and Overall Description to understand
the system's purpose and scope. Developers and testers should focus on
the External Interface Requirements and System Features, while
makerspace staff and management should focus on the features and
business rules related to their responsibilities.*

## \[modified\] **Product Scope**

*MakerLoan provides a centralized equipment loan management system for a
mid-sized university makerspace in Berlin.*

*Currently, equipment loans are recorded using paper slips and a shared
spreadsheet. This makes it difficult for staff to know where equipment
is, who is currently responsible for it, and when it should be
returned.*

*MakerLoan solves these problems by providing an organized way to manage
the equipment catalog, check availability, create reservations, and
record equipment check-outs and returns.*

*\[new\] Borrower can manage their own reservations and active loans
through My Borrowings Dashboard*

## **References**

*Requirements Engineering Case Study – MakerLoan, GIU*

*Requirements Engineering Project Features – MakerLoan*

*Software Requirements Specification Template by Karl E. Wiegers.*

*Requirements Engineering Lab 7 – SRS, GIU.*

*Requirements Engineering - Lecture 8 - PDRE ,GIU.*

*MakerLoan Prototype:
https://makerloan-prototype.archedmesa4.chatgpt.site/*

# **Overall Description**

## \[modified\] **Product Perspective**

*MakerLoan is a new system used to improve the way equipment loans are
managed in the university makerspace.*

*The current process depends on paper records and a shared spreadsheet.
This creates difficulties when staff need to check equipment
availability, identify borrowers and follow up on overdue items.*

*MakerLoan will provide one centralized place where equipment
information, reservations, and loan records can be stored and accessed
by authorized users.*

*\[modified\] The system will have different access permissions
depending on the user’s role. For example, borrowers will be able to
browse equipment, make and manage reservations like extending due dates,
cancelling bookings and rebooking equipment and manage their active
loans, while loan desk assistants will be responsible for checking
equipment in and out. The makerspace manager will have the same loan
desk assistant access rights and \[deleted\] reports in addition to
that. The safety officer will be responsible for recording safety
briefings.*

*The system will also work alongside the university’s existing finance
asset register. Each equipment item in MakerLoan will have a unique
asset ID that corresponds to the ID used in the university’s register.
MakerLoan does not replace the finance department’s existing asset
records.*

## \[modified\] **Product Functions**

***Equipment Catalog**: Allows borrowers to browse available equipment
and view its name, category, image, condition, equipment ID, and current
status.*

***Equipment Status Management**: Allows authorized loan desk assistants
to update the status and condition of equipment.*

***Equipment Availability**: Displays the current availability of
equipment so borrowers can check whether an item is available or not.*

***Equipment Reservations:** Allows authenticated borrowers, including
lecturers, to reserve equipment that is available for the selected
period.*

***Reservation Conflict Prevention:** Prevents two borrowers from
reserving the same equipment for the same period.*

***Equipment Check-out**: Allows loan desk assistants to record
equipment being handed to a borrower, including the borrower information
and due date.*

***Equipment Check-in**: Allows assistants to record returned equipment
and update its condition.*

***Overdue Management:** Automatically identifies loans that have passed
their due date and time without being returned.*

***Safety Briefing Management:** Stores safety briefing records and
checks whether borrowers are eligible to borrow power tools.*

***Loan Restrictions**: Defines the maximum loan period and the maximum
number of active loans per borrower.*

***\[deleted\] Manager Reports:** Allows the makerspace manager to view
information about equipment, loans, overdue items, damaged items, and
equipment usage.*

***Report Filtering:** Allows reports to be filtered using equipment,
borrower, category, loan status, and date range.*

***\[new\] View and manage Borrowings:** Allows Borrowers to manage and
view their previous, active and upcoming reservations. Borrowers are
also allowed to request deadline extensions, cancel bookings and rebook
equipment.*

## \[modified\] **User Classes and Characteristics**

***\[modified\] Borrower** : Browses equipment, checks availability, and
reserves items eligible for take-home use. Views previous, active and
upcoming reservations , requests deadline extensions, cancels bookings
and rebooks equipment.*

***Loan Desk Assistant** : Records checkouts and returns, updates
equipment condition, and reviews reservations and overdue loans.*

***Safety Officer** : Records power-tool safety briefings and reviews
their validity.*

***\[deleted\] Makerspace Manager** : Checks lendings, reviews and
filters reports on loan activity, overdue loans, and damaged equipment.*

***Finance Department** : Maintains the university’s asset register and
provides existing equipment identifiers.*

***University IT** : Manages university accounts, identity services and
hosting.*

***Student Representative** : Represents student borrowers and gives
feedback on their needs and experience with MakerLoan.*

***\[modified\] Lecturer**: A university staff member who reserves and
borrows equipment for academic courses and project activities.Views
previous, active and upcoming reservations , requests deadline
extensions, cancels bookings and rebooks equipment.*

## **Operating Environment**

***Hardware Platform** : MakerLoan is accessed from desktop and laptop
computers. Loan desk staff use a standard PC with a keyboard, display,
and network connection.*

***Operating Systems** : Users access MakerLoan through a supported web
browser on Windows, macOS, or Linux.*

***Browser and Version** : MakerLoan targets current stable versions of
Chrome, Edge, Firefox, and Safari.*

***Server Runtime and Database**: The local server runs on Node.js 24 or
later and uses SQLite. The hosted application runs on Cloudflare Workers
and uses Cloudflare D1.*

***Coexisting Systems** : MakerLoan operates alongside the university’s
existing identity service and Finance’s asset register. The identity
integration is pending confirmation by University IT. The asset register
remains a separate system, with synchronization outside the scope of
this release.*

## \[modified\] **Design and Implementation Constraints**

***Budget Constraints:** The budget is small and fixed for this
financial year.*

***Technology Constraints:** The local application uses Node.js 24 or
later and SQLite, while the hosted application uses Cloudflare Workers
and Cloudflare D1.*

***Access Restrictions:** Borrowers are students and staff of the
university and already have university accounts.. Access to system
functionalities is restricted according to the user's role and
responsibilities.*

***Asset Register Constraints:** Each equipment item must have a unique
asset ID corresponding to the university's existing finance asset
register. MakerLoan will not replace the existing register.*

***Reservation Constraints:** Only equipment marked as take-home
eligible can leave the makerspace and be reserved through MakerLoan
while in-space equipment must be only used on site.*

***Loan and Safety Constraints:** The maximum loan period is seven days,
and each borrower can have a maximum of three active loans. Power-tool
safety briefings are valid for one year.*

***Performance Constraints:** The system must display the current
availability of equipment within three seconds of the borrower's
request.*

***\[new\] Borrower Self-Service Constraints:** Borrowers can only
access and manage their own reservations, active loans, extension
requests, and borrowing history.*

***\[new\] Reservation Cancellation Constraints:** Only upcoming
reservations that have not been checked out may be cancelled.*

***\[new\] Loan Extension Constraints:** Extensions can only be
requested for active, non-overdue loans. The requested return date must
be later than the current due date, must not conflict with existing
reservations, and must comply with the maximum loan period of seven
days.*

***\[new\] Rebooking Constraints:** Rebooking previously borrowed
equipment is subject to the existing reservation eligibility and
equipment availability constraints.*

***\[new\] Borrowing History Constraints:** Previous loan records must
remain unchanged when equipment is rebooked. The original due date must
be preserved when a loan extension is approved.*

## \[modified\] **User Documentation**

*The following documentation will be provided to help users understand,
operate, and demonstrate MakerLoan:*

> ***\[modified\] Borrower Guide:** Explains how to browse the equipment
> catalog, check availability, and make, view and manage reservations.*
>
> ***Loan Desk Assistant Guide:** Explains how to record equipment
> check-outs, check-ins, and condition updates.*
>
> ***Safety Officer Guide:** Explains how to record safety briefings and
> ensure their validity.*
>
> ***\[deleted\] Manager Guide:** Explains how to generate and filter
> reports and monitor use of equipment.*
>
> ***Prototype Demo Guide:** Gives instructions for accessing and
> demonstrating the five system features and their corresponding
> requirements \[modified\] (R01–R12 and R16–R20 ).*
>
> ***README.md:** Gives project information and instructions for running
> the prototype.*

*Documentation will be provided in digital format, including Markdown
files in the GitHub repository and guidance within the prototype.*

## **Assumptions and Dependencies**

> **Assumptions:**

- *Borrowers have access to a computer and a supported web browser.*

- *University account information is accurate and up to date.*

- *Equipment information and asset IDs provided by the finance
  department are accurate.*

- *Loan desk assistants correctly record equipment check-outs, returns,
  and conditions.*

- *The safety officer accurately records completed safety briefings.*

- *Makerspace staff and borrowers follow the agreed reservation, loan,
  and safety rules.*

> **Dependencies:**

- ***University Identity Service:** MakerLoan depends on the
  university's existing account and identity services for borrower
  verification.*

- ***Finance Asset Register:** MakerLoan depends on existing asset
  identifiers to maintain consistency with the university's equipment
  records.*

- ***Node.js and SQLite:** The local application depends on these
  technologies for execution and data storage.*

- ***Cloudflare Workers and Cloudflare D1:** The hosted application
  depends on these services for execution and data storage.*

- ***Network Connection:** Access to the hosted application depends on a
  functioning internet connection.*

# **External Interface Requirements**

## \[modified\] **User Interfaces**

*MakerLoan provides a web-based graphical user interface that allows
users to access different functionalities according to their roles and
responsibilities.*

***Equipment Catalog Interface:** Displays equipment names, images,
categories, asset IDs, conditions, and current availability. Borrowers
can browse and search for equipment.*

***Reservation Interface:** Allows borrowers to select equipment, enter
reservation dates, and submit reservation requests.*

***Loan Desk Interface:** Allows authorized loan desk assistants to
record equipment check-outs, check-ins, and equipment conditions.*

***Safety and Overdue Interface:** Displays overdue loans and safety
briefing records, including their completion dates, expiry dates, and
validity status.*

***Manager Reports Interface:** Allows the makerspace manager to view
equipment information, monitor loans, \[deleted\] and filter reports.*

***\[new\] My Borrowings Interface:** Views previous, active and
upcoming reservations , requests deadline extensions, cancels bookings
and rebooks equipment.*

## \[modified\] **Hardware Interfaces**

***User Devices:** MakerLoan can be accessed using standard desktop and
laptop computers with a supported web browser.*

***Input Devices:** Users interact with the system using a keyboard,
mouse, or touchpad to enter information, select equipment, and perform
system operations.*

***\[modified\] Output Devices:** Equipment information, reservation,
cancellation, deadline extension and rebooking confirmations, loan
records, safety records, and \[deleted\] management reports are
displayed on the user's screen.*

***Network Hardware:** A functioning network connection is needed to
access the hosted application.*

## \[modified\] **Software Interfaces**

***Web Browsers:** MakerLoan interacts with supported web browsers,
including Chrome, Edge, Firefox, and Safari, to display information and
receive user input.*

***Node.js:** The local application uses Node.js 24 or later to execute
server-side operations and process user requests.*

***\[modified\] SQLite:** The local application uses SQLite to store and
retrieve equipment information, borrower records, reservations, loans,
requests and safety briefing records.*

***Cloudflare Workers:** The hosted application uses Cloudflare Workers
to process application requests and execute server-side operations.*

***Cloudflare D1:** The hosted application uses Cloudflare D1 to store
and retrieve application data.*

***University Identity Service:** MakerLoan is intended to work
alongside the university's existing identity service to verify borrower
eligibility. The integration mechanism remains subject to confirmation
by University IT.*

***Finance Asset Register:** MakerLoan uses unique equipment asset IDs
corresponding to the university's existing finance asset register.
Automatic synchronization between the two systems is outside the scope
of this release.*

## \[modified\] **Communications Interfaces**

***Web Communication:** MakerLoan uses web-based communication between
the user's browser and the application. The hosted application is
accessed through HTTPS.*

***\[modified\] Data Exchange:** The system exchanges equipment
information, borrower details, reservation dates, loan records, safety
briefing records, request status and \[deleted\] report information
between the user interface and the application.*

***Electronic Forms:** Users submit information through electronic forms
for reservations, equipment check-outs, check-ins, and safety briefing
records.*

***Communication Security:** HTTPS provides encrypted communication
between the user's browser and the hosted application.*

***External Communication:** Email and SMS notification channels have
not been specified for this release.*

# **System Features**

*MakerLoan is organized into five main system features that address the
needs of the university makerspace. Each feature contains a description,
priority, stimulus/response sequences, and associated requirements. The
requirements are classified as Functional Requirements (FR),
Non-functional Requirements (NFR), or Constraints (C).*

## **Equipment Catalog and Availability (F1)**

> 4.1.1 Description and Priority
>
> *This feature allows borrowers to browse the equipment catalog and
> view equipment information, including its name, category, condition,
> and current availability. It also allows authorized loan desk
> assistants to update equipment status and condition when equipment is
> borrowed, returned, or reported damaged.*
>
> ***Priority:** High*
>
> ***Related Business Goals:** BG1 and BG2.*
>
> 4.1.2 Stimulus/Response Sequences

<table>
<colgroup>
<col style="width: 46%" />
<col style="width: 53%" />
</colgroup>
<thead>
<tr class="header">
<th><blockquote>
<p><em><strong>Stimulus</strong></em></p>
</blockquote></th>
<th><blockquote>
<p><em><strong>Response</strong></em></p>
</blockquote></th>
</tr>
<tr class="odd">
<th><blockquote>
<p><em>The borrower opens the equipment catalog.</em></p>
</blockquote></th>
<th><blockquote>
<p><em>The system displays the equipment and its information.</em></p>
</blockquote></th>
</tr>
<tr class="header">
<th><blockquote>
<p><em>The borrower searches for an equipment item.</em></p>
</blockquote></th>
<th><blockquote>
<p><em>The system displays its current availability within three
seconds.</em></p>
</blockquote></th>
</tr>
<tr class="odd">
<th><blockquote>
<p><em>The loan desk assistant checks out an item.</em></p>
</blockquote></th>
<th><blockquote>
<p><em>The system updates the equipment status to Borrowed.</em></p>
</blockquote></th>
</tr>
<tr class="header">
<th><blockquote>
<p><em>The loan desk assistant records returned equipment.</em></p>
</blockquote></th>
<th><blockquote>
<p><em>The system updates the equipment status and condition.</em></p>
</blockquote></th>
</tr>
<tr class="odd">
<th><blockquote>
<p><em>The loan desk assistant reports damaged equipment.</em></p>
</blockquote></th>
<th><blockquote>
<p><em>The system updates the equipment condition to Damaged.</em></p>
</blockquote></th>
</tr>
<tr class="header">
<th><blockquote>
<p><em>The loan desk assistant marks item as damaged</em></p>
</blockquote></th>
<th><blockquote>
<p><em>The system shows that item is currently unavailable</em></p>
</blockquote></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

> 4.1.3 Functional Requirements
>
> ***R01 – Equipment Catalog (FR)***
>
> *The system allows borrowers to view the equipment catalog, including
> the equipment name, category, condition, and current availability.*

- *Case Traceability: BG1, BG2 – Equipment catalog and availability.*

- *Prototype Traceability: Equipment Catalog page.*

> ***R02 – Equipment Status (FR)***
>
> *The system allows authorized loan desk assistants to update the
> equipment status and condition when equipment is checked out,
> returned, or reported damaged.*

- *Case Traceability: BG1 – Equipment tracking and responsibility.*

- *Prototype Traceability: Equipment status and condition updates.*

> ***R03 – Availability Performance (NFR)***
>
> *The system displays the current availability of an equipment item
> within 3 seconds of the borrower's request.*

- *Case Traceability: BG2 – Checking equipment availability without
  visiting the loan desk.*

- *Prototype Traceability: Equipment search and availability display*.

## **Equipment Reservations (F2)**

4.2.1 Description and Priority

*Allows authenticated borrowers to reserve equipment without visiting
the loan desk. The system prevents conflicting reservations and
restricts reservations to equipment that is permitted to leave the
makerspace.*

***Priority:** High*

***Related Business Goal:** BG2.*

4.2.2 Stimulus/Response Sequences

| ***Stimulus***                                                          | ***Response***                                                            |
|-------------------------------------------------------------------------|---------------------------------------------------------------------------|
| *The borrower selects an available equipment item.*                     | *The system displays the reservation options.*                            |
| *The borrower selects a reservation period and submits the request.*    | *The system checks equipment availability for the selected period.*       |
| *The selected equipment is available and eligible for reservation.*     | *The system creates the reservation and displays a confirmation message.* |
| *The borrower selects an overlapping reservation period.*               | *The system rejects the reservation and displays an error message.*       |
| *The borrower attempts to reserve equipment restricted to on-site use.* | *The system prevents the reservation.*                                    |

4.2.3 Functional Requirements

***R04 – Create Reservation (FR)***

*The system allows authenticated borrowers to reserve equipment that is
available at the time of their request.*

- *Case Traceability: BG2 – Allowing borrowers to reserve equipment
  without visiting the desk.*

- *Prototype Traceability: Equipment selection and reservation form.*

***R05 – Reservation Conflict (FR)***

*The system prevents a borrower from reserving equipment that is already
reserved or unavailable for the selected period.*

- *Case Traceability: BG2 – Equipment availability and reservation
  management.*

- *Prototype Traceability: Reservation conflict validation and error
  messages.*

***R06 – Reservation Eligibility (C)***

*Only equipment allowed to leave the makerspace shall be available for
reservation through MakerLoan.*

- *Case Traceability: Case Study Context – Equipment borrowing and
  on-site usage restrictions.*

- *Prototype Traceability: Reservation eligibility validation.*

## \[modified\] **Check-out & Check-in (F3)**

4.3.1 Description and Priority

*Allows authorized loan desk assistants to manage equipment loans and
returns. It records the responsible borrower, equipment information,
check-out date, due date, return date, and equipment condition. This
helps the makerspace keep track of borrowed equipment and identify who
is responsible for each item.*

***Priority:** High*

***Related Business Goals:** BG1 and BG3.*

4.3.2 Stimulus/Response Sequences

| ***Stimulus***                                                                    | ***Response***                                                                                            |
|-----------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------|
| *The loan desk assistant selects the check-out option.*                           | *The system displays the check-out form.*                                                                 |
| *The assistant enters the borrower, equipment, check-out date, and due date.*     | *The system ensures the information is correct and records the loan if all borrowing conditions are met.* |
| *The assistant selects an active loan for return.*                                | *The system displays the equipment and loan information.*                                                 |
| *The assistant enters the return date and equipment condition.*                   | *The system records the return and updates the equipment status.*                                         |
| *The assistant records the returned equipment as damaged.*                        | *The system records the damaged condition \[deleted\] and the equipment for manager review.*              |
| *A person without a valid university account attempts to register as a borrower.* | *The system prevents borrower registration.*                                                              |

**4.3.3 Functional Requirements**

***R07 – Check-out (FR)***

*The system allows authorized loan desk assistants to check out
equipment by recording the borrower, equipment, checkout date, and due
date.*

- *Case Traceability: BG1 – Tracking borrowed equipment and responsible
  borrowers.*

- *Prototype Traceability: Loan Desk, New Checkout form.*

***R08 – Check-in (FR)***

*The system allows authorized loan desk assistants to check in returned
equipment and record its return date and condition.*

- *Case Traceability: BG1, BG3 – Tracking equipment returns and
  condition.*

- *Prototype Traceability: Loan Desk, Return Equipment functionality.*

***R09 – Borrower Eligibility (C)***

*Only authorized users with valid university accounts shall be
registered as borrowers.*

- *Case Traceability: Case Study Known Constraints – Borrowers must have
  existing university accounts.*

- *Prototype Traceability: Borrower eligibility validation.*

##  **Safety & Overdue Management (F4)**

4.4.1 Description and Priority

*Allows MakerLoan to automatically identify overdue loans and apply
borrowing and safety restrictions. It makes sure that borrowers have
valid safety briefings before borrowing power tools and that equipment
loans comply with the agreed loan duration and active loan limits.*

***Priority:** High*

***Related Business Goals:** BG3 and BG4.*

4.4.2 Stimulus/Response Sequences

| **Stimulus**                                                                        | **Response**                                                                                    |
|-------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------|
| *A loan passes its due date and time without being returned.*                       | *The system automatically changes the loan status to Overdue.*                                  |
| *A borrower requests a power tool.*                                                 | *The system checks whether the borrower has a valid safety briefing.*                           |
| *The borrower has a valid power-tool safety briefing.*                              | *The system allows the check-out if all other borrowing conditions are satisfied.*              |
| *The borrower has a missing or expired safety briefing.*                            | *The system prevents the power-tool check-out and displays an error message.*                   |
| *A borrower requests a loan period exceeding seven days.*                           | *The system rejects the requested loan duration.*                                               |
| *A borrower with three active loans attempts another check-out.*                    | *The system prevents the additional loan.*                                                      |
| *The safety officer records a completed safety briefing.*                           | *The system stores the borrower, equipment category, completion date, expiry date, and status.* |
| *A safety briefing exceeds its one-year validity period.*                           | *The system considers the safety briefing expired.*                                             |
| *A borrower with overdue equipment attempts to create another loan or reservation.* | *The system prevents the operation until the overdue equipment is returned.*                    |

4.4.3 Functional Requirements

***R10 – Overdue Detection (FR)***

*The system automatically marks a loan as overdue when the equipment has
not been returned by its recorded due date and time.*

- *Case Traceability: BG3 – Reducing overdue and lost equipment.*

- *Prototype Traceability: Automatic overdue detection and Safety &
  Overdue page.*

***R11 – Safety Control (FR)***

*The system prevents a borrower from checking out a power tool unless
the borrower has a valid recorded safety briefing for power tools.*

- *Case Traceability: BG4 – Ensuring safety-relevant equipment is only
  used by authorized borrowers.*

- *Prototype Traceability: Safety briefing records and check-out safety
  validation.*

***R12 – Loan & Safety Rules (C)***

*The system enforces a maximum loan period of 7 days, a maximum of 3
active loans per borrower, and a one-year validity period for completed
power-tool safety briefings.*

- *Case Traceability: BG3, BG4 – Project-specific loan restrictions and
  safety briefing rules.*

- *Prototype Traceability: Loan duration validation, active loan limit
  validation, and safety briefing expiry validation.*

## \[deleted\] **Manager & Monitoring Reports (F5)**

4.5.1 Description and Priority

*Allows the makerspace manager to monitor equipment availability,
current loans, responsible borrowers, overdue equipment, equipment
usage, and damaged equipment. The manager can filter reports to view
specific information. Each equipment item is identified using a unique
asset ID corresponding to the university's existing finance asset
register.*

***Priority:** Medium*

***Related Business Goals:** BG1 and BG3.*

4.5.2 Stimulus/Response Sequences

| **Stimulus**                                             | **Response**                                                                                                           |
|----------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------|
| *The makerspace manager opens the Manager Reports page.* | *The system displays equipment and loan statistics.*                                                                   |
| *The manager generates a report.*                        | *The system displays current loans, responsible borrowers, overdue equipment, equipment usage, and damaged equipment.* |
| *The manager selects an equipment item or category.*     | *The system displays report information matching the selected equipment or category.*                                  |
| *The manager selects a borrower or loan status.*         | *The system filters the report according to the selected criteria.*                                                    |
| *The manager selects a date range.*                      | *The system displays report information within the selected period.*                                                   |
| *Equipment information is displayed in the system.*      | *The equipment item is identified using its unique asset ID corresponding to the finance asset register.*              |

4.5.3 Functional Requirements

***\[deleted\] R13 – Manager Reports (FR)***

*The system allows the makerspace manager to generate reports showing
current loans, responsible borrowers, overdue equipment, equipment
usage, and damaged equipment.*

- *Case Traceability: BG1, BG3 – Equipment monitoring and management
  reporting.*

- *Prototype Traceability: Manager Dashboard and equipment statistics.*

***\[deleted\] R14 – Report Filtering (FR)***

*The system allows the manager to filter reports by equipment, borrower,
category, loan status, and date range.*

- *Case Traceability: Case Study Scope Hints – Reports for the manager.*

- *Prototype Traceability: Manager Reports filtering options.*

***\[deleted\] R15 – Asset Register (C)***

*Each equipment item in MakerLoan shall have a unique asset ID
corresponding to the university's existing finance asset register.*

- *Case Traceability: Case Study Known Constraints – Existing university
  finance asset register.*

- *Prototype Traceability: Unique equipment asset ID field.*

## \[new\] Borrower Self-Service Management(F6)

4.6.1 Description and Priority

*Allows Borrowers to manage reserved equipment and loans through a
dashboard. Borrowers can view previous and upcoming reservations and
active loans, cancel upcoming reservations, rebook previously borrowed
equipment and request loan extensions*

***Priority:** High*

***Related Business Goals:** BG1,BG2 and BG3.*

4.6.2 Stimulus/Response Sequences

| **Stimulus**                                                               | **Response**                                                                              |
|----------------------------------------------------------------------------|-------------------------------------------------------------------------------------------|
| *Borrower opens the dashboard*                                             | *The system displays previous and upcoming reservations and active loans.*                |
| *Borrower tries to cancel an upcoming reservation.*                        | *System proceeds with cancellation and updates reservation status .*                      |
| *Borrower requests an extension for an active loan*                        | *System checks loan clashes, if eligible extension is approved and loan date is modified* |
| *Borrower opens borrowing history*                                         | *System displays previous reservations and their details*                                 |
| *Borrower clicks “Reserve Again” button for previously reserved equipment* | *System displays reservation form for the chosen equipment*                               |
| *Selected reservation period is available for rebooking*                   | *System creates a new reservation and displays success message*                           |
| *Selected reservation period is not available for rebooking*               | *System rejects reservation and displays error message*                                   |

4.6.3 Functional Requirements

***\[new\] R16 – Borrower Dashboard(FR)***

*The system shall allow borrowers to view their reservations and active
loans including details like item name, date of reservation, due date
and current status(previous, upcoming or active)*

- *Case Traceability: BG2 – Equipment monitoring without visiting the
  desk*

- *Prototype Traceability: My borrowings-reservations and active loans
  view*

***\[new\] R17 – Reservation Cancellation (FR)***

*The system shall allow borrowers to cancel their reservations before
checkout of equipment. After successful cancellation , the system shall
update the reservation status and release the reserved time slot. The
system shall reject cancellation attempts for items that have been
already checked out.*

- *Case Traceability: BG2 - Online reservation management and equipment
  availability, TBD-06 - Reservation cancellation policies*

- *Prototype Traceability: My Borrowings- Cancel Reservation
  functionality, Reservation Status Update and availability update*

***\[new\] R18 – Loan Extension Request (FR)***

*System shall allow borrowers to request an extension for an active
loan. System shall reject extension request if item is overdue,
requested date is invalid or extension conflicts with another existing
reservation and due date should remain unchanged otherwise, system shall
accept request and update new due date considering the maximum loan
duration. Borrower should be able to view request status*

- *Case Traceability: BG2, BG3 - Equipment availability and reducing
  overdue equipment*

- *Prototype Traceability: My Borrowings- Extension form, Loan
  Eligibility Validation,Status request view and Reservation Conflict
  Validation.*

***\[new\] R19 – Rebook Equipment(FR)***

*System shall allow borrowers to create a new reservation for a
previously borrowed equipment directly from their borrowing history,
depending on equipment availability(non clashing dates)*

*Case Traceability: BG2- Reserving equipment without visiting the loan
desk*

*Prototype Traceability: My Borrowings- “Reserve again” button and
reservation availability validation .*

***\[new\] R20 – Borrowing History(FR)***

*The system shall allow borrowers to view their previous loans,
including details like item name, checkout date, original due date, and
actual return date. Borrowers should only be permitted to access their
own borrowing history.*

*Case Traceability: BG1- Equipment traceability and borrower
accountability through time stamped records*

*Prototype Traceability: My Borrowings- Borrowing history section*

# \[modified\] **Other Nonfunctional Requirements**

## **Performance Requirements**

***Equipment Availability Response Time:** As specified in R03, the
system shall display the current availability of an equipment item
within three seconds of the borrower's request.*

## **Safety Requirements**

***Power Tool Safety:** As specified in R11, borrowers must have a valid
recorded safety briefing before they can check out power tools. The
system prevents check-out if the required safety briefing is missing or
expired.*

***Safety Briefing Validity:** As specified in R12, completed power-tool
safety briefings remain valid for one year. The safety officer is
responsible for recording completed briefings and checking their
validity.*

***Equipment Condition:** As specified in R02 and R08, loan desk
assistants record and update equipment conditions during check-outs,
returns, or when damage is reported. \[deleted\] Damaged equipment is
flagged for manager review to reduce the risk of unsafe equipment use.*

## \[modified\] **Security Requirements**

***User Authentication:** Only authenticated borrowers can reserve
equipment through MakerLoan, as specified in R04.*

***Borrower Eligibility:** As specified in R09, only university students
and staff with valid university accounts can be registered as borrowers.
In addition to that, in reference to BR-15, users can only view, manage
their own reservations, loans, extension requests and borrowing
history.*

***\[modified\] Role-Based Access:** Access to system functionalities
depends on the user's role. Borrowers can browse , view, manage and
reserve equipment, authorized loan desk assistants can manage equipment
status and loans, the safety officer records safety briefings,
\[deleted\] and the makerspace manager accesses management reports.*

***Communication Security:** The hosted application uses HTTPS to
protect information exchanged between the user's browser and the
application.*

*The final authentication mechanism and any additional security or
privacy policies remain subject to confirmation by University IT.*

## \[modified\] **Software Quality Attributes**

<table>
<colgroup>
<col style="width: 17%" />
<col style="width: 62%" />
<col style="width: 20%" />
</colgroup>
<thead>
<tr class="header">
<th><em><strong>Quality Attribute</strong></em></th>
<th><em><strong>Description</strong></em></th>
<th><em><strong>Related Requirements</strong></em></th>
</tr>
<tr class="odd">
<th><em>Usability</em></th>
<th><em>Users can browse, view and manage equipment, check availability,
view previous, active and upcoming reservations, cancel bookings and
rebook previously booked equipment and create reservations through the
web-based interface.</em></th>
<th><p><em>R01, R04,</em></p>
<p><em>[new] R16,</em></p>
<p><em>[new] R17,</em></p>
<p><em>[new] R18,</em></p>
<p><em>[new] R19,</em></p>
<p><em>[new] R20</em></p></th>
</tr>
<tr class="header">
<th><em>Performance</em></th>
<th><em>Equipment availability is displayed within three seconds of the
borrower's request.</em></th>
<th><em>R03</em></th>
</tr>
<tr class="odd">
<th><em>Reliability</em></th>
<th><em>The system prevents conflicting reservations and automatically
identifies overdue loans.</em></th>
<th><p><em>R05, R10,</em></p>
<p><em>[new] R18,</em></p>
<p><em>[new] R19</em></p></th>
</tr>
<tr class="header">
<th><em>Correctness</em></th>
<th><em>Equipment status, borrower information, loan dates, and
equipment conditions are recorded and updated correctly.</em></th>
<th><p><em>R02, R07, R08, [new] R17,</em></p>
<p><em>[new] R18</em></p></th>
</tr>
<tr class="odd">
<th><em>Security</em></th>
<th><em>System functionalities are restricted according to user
eligibility and role.</em></th>
<th><p><em>R04, R09,</em></p>
<p><em>[new] R16,</em></p>
<p><em>[new] R17,</em></p>
<p><em>[new] R18,</em></p>
<p><em>[new] R19,</em></p>
<p><em>[new] R20</em></p></th>
</tr>
<tr class="header">
<th><em>Safety</em></th>
<th><em>Power-tool check-outs are prevented when the borrower does not
have a valid safety briefing.</em></th>
<th><em>R11, R12</em></th>
</tr>
<tr class="odd">
<th><em>Interoperability</em></th>
<th><em>Equipment asset identifiers correspond to the university's
existing finance asset register.</em></th>
<th><em>[deleted] R15</em></th>
</tr>
<tr class="header">
<th><em>Data Integrity</em></th>
<th><em>Each equipment item is identified using a unique asset
ID.</em></th>
<th><p><em>[deleted] R15,</em></p>
<p><em>[new] R18,</em></p>
<p><em>[new] R19,</em></p>
<p><em>[new] R20</em></p></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

## \[modified\] **Business Rules**

*The following business rules define the operating policies and
restrictions of MakerLoan.*

| **ID**             | **Business Rule**                                                                                                                                                                                              |
|--------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| *BR01*             | *Only university students and staff with valid university accounts can be registered as borrowers.*                                                                                                            |
| *BR02*             | *Only authenticated borrowers, including lecturers, can reserve equipment.*                                                                                                                                    |
| *BR03*             | *Only equipment permitted to leave the makerspace can be reserved.*                                                                                                                                            |
| *BR04*             | *Equipment cannot be reserved for overlapping or unavailable periods.*                                                                                                                                         |
| *BR05*             | *Only authorized loan desk assistants can manage equipment check-outs, check-ins, and condition updates.*                                                                                                      |
| *BR06*             | *The maximum loan period is seven days.*                                                                                                                                                                       |
| *BR07*             | *Each borrower can have a maximum of three active loans.*                                                                                                                                                      |
| *BR08*             | *A loan becomes overdue immediately after its recorded due date and time if the equipment has not been returned.*                                                                                              |
| *BR09*             | *Borrowers with overdue equipment cannot create another loan or reservation until the overdue equipment is returned.*                                                                                          |
| *BR10*             | *Borrowers must have a valid power-tool safety briefing before checking out power tools.*                                                                                                                      |
| *BR11*             | *Safety briefings are recorded by the safety officer.*                                                                                                                                                         |
| *BR12*             | *Power-tool safety briefings remain valid for one year.*                                                                                                                                                       |
| *\[deleted\] BR13* | *Management reports and report filtering functionalities are intended for the makerspace manager.*                                                                                                             |
| *BR14*             | *Each equipment item must have a unique asset ID corresponding to the university's existing finance asset register.*                                                                                           |
| *\[new\] BR15*     | *Borrowers may only access and manage their own reservations, loans, extension requests, and borrowing history.*                                                                                               |
| *\[new\] BR16*     | *Cancel only upcoming reservations that have not been checked out.*                                                                                                                                            |
| *\[new\] BR17*     | *Successful reservation cancellations must release the reserved time slot.*                                                                                                                                    |
| *\[new\] BR18*     | *Loan extensions may only be requested for active, non-overdue loans.*                                                                                                                                         |
| *\[new\] BR19*     | *The requested return date must be later than the current due date and comply with the maximum loan period of seven days.*                                                                                     |
| *\[new\] BR20*     | *Extension requests must be automatically rejected if the requested return date is invalid or the equipment is reserved during the requested extension period.*                                                |
| *\[new\] BR21*     | *Eligible extension requests must be automatically approved, and the loan due date must be updated. Rejected requests must leave the existing due date unchanged and the request status changed to “rejected”* |
| *\[new\] BR22*     | *Rebooking previously borrowed equipment must comply with existing reservation eligibility and equipment availability rules.*                                                                                  |

# \[modified\] **Other Requirements**

***\[modified\] Data Storage:** MakerLoan stores equipment information,
borrower records, reservations, loan records,extension and cancellation
requests along with their statuses and safety briefing records. The
local application uses SQLite, while the hosted application uses
Cloudflare D1.*

***\[modified\] Asset Identification:** As specified in project known
constraints, each equipment item is identified using a unique asset ID
corresponding to the university's existing finance asset register.*

***External System Integration:** MakerLoan is intended to operate
alongside the university's existing identity service and finance asset
register. Identity service integration remains subject to confirmation
by University IT, while automatic synchronization with the finance asset
register is outside the scope of this release.*

**\[modified\]** **Appendix A: Glossary**

<table>
<colgroup>
<col style="width: 23%" />
<col style="width: 76%" />
</colgroup>
<thead>
<tr class="header">
<th><em><strong>Term</strong></em></th>
<th><em><strong>Definition</strong></em></th>
</tr>
<tr class="odd">
<th><em>MakerLoan</em></th>
<th><em>An equipment loan management system for a university
makerspace.</em></th>
</tr>
<tr class="header">
<th><em>Makerspace</em></th>
<th><em>A university workshop that provides equipment and tools for
students and staff.</em></th>
</tr>
<tr class="odd">
<th><em>SRS</em></th>
<th><em>Software Requirements Specification.</em></th>
</tr>
<tr class="header">
<th><em>PDRE</em></th>
<th><em>Principle-Driven Requirements Engineering.</em></th>
</tr>
<tr class="odd">
<th><em>FR</em></th>
<th><em>Functional Requirement. A requirement describing a function the
system performs.</em></th>
</tr>
<tr class="header">
<th><em>NFR</em></th>
<th><em>Non-functional Requirement. A requirement describing a system
quality or performance characteristic.</em></th>
</tr>
<tr class="odd">
<th><em>C</em></th>
<th><em>Constraint. A restriction or limitation placed on the
system.</em></th>
</tr>
<tr class="header">
<th><em>F</em></th>
<th><em>System feature identifier.</em></th>
</tr>
<tr class="odd">
<th><em>R</em></th>
<th><em>System requirement identifier.</em></th>
</tr>
<tr class="header">
<th><em>BG</em></th>
<th><em>Business Goal.</em></th>
</tr>
<tr class="odd">
<th><em>BR</em></th>
<th><em>Business Rule.</em></th>
</tr>
<tr class="header">
<th><em>TBD</em></th>
<th><em>To Be Determined.</em></th>
</tr>
<tr class="odd">
<th><em>[modified] Borrower</em></th>
<th><em>A university student or staff member who is eligible to borrow,
view and manage equipment.</em></th>
</tr>
<tr class="header">
<th><p><em>[modified]</em></p>
<p><em>Lecturer</em></p></th>
<th><em>A university teaching staff member who borrows, views and
manages equipment for academic activities.</em></th>
</tr>
<tr class="odd">
<th><em>Loan Desk Assistant</em></th>
<th><em>An authorized user responsible for managing equipment loans and
returns.</em></th>
</tr>
<tr class="header">
<th><em>Safety Officer</em></th>
<th><em>The person responsible for recording completed safety
briefings.</em></th>
</tr>
<tr class="odd">
<th><em>[deleted] Makerspace Manager</em></th>
<th><em>The person responsible for overseeing makerspace operations and
reviewing management reports.</em></th>
</tr>
<tr class="header">
<th><em>Equipment Catalog</em></th>
<th><em>A collection of equipment records containing equipment
information, condition, and availability.</em></th>
</tr>
<tr class="odd">
<th><em>Reservation</em></th>
<th><em>An arrangement to borrow equipment during a selected
period.</em></th>
</tr>
<tr class="header">
<th><em>Check-out</em></th>
<th><em>The process of recording equipment handed to a
borrower.</em></th>
</tr>
<tr class="odd">
<th><em>Check-in</em></th>
<th><em>The process of recording returned equipment and its
condition.</em></th>
</tr>
<tr class="header">
<th><em>Active Loan</em></th>
<th><em>A current loan that has not been returned and has not passed its
due date and time.</em></th>
</tr>
<tr class="odd">
<th><em>Overdue Loan</em></th>
<th><em>A loan that has passed its recorded due date and time without
being returned.</em></th>
</tr>
<tr class="header">
<th><em>Due Date</em></th>
<th><em>The date and time by which borrowed equipment must be
returned.</em></th>
</tr>
<tr class="odd">
<th><em>Safety Briefing</em></th>
<th><em>Safety instructions completed by a borrower before becoming
eligible to borrow power tools.</em></th>
</tr>
<tr class="header">
<th><em>Asset ID</em></th>
<th><em>A unique identifier corresponding to an equipment item in the
university's finance asset register.</em></th>
</tr>
<tr class="odd">
<th><em>SQLite</em></th>
<th><em>The database technology used by the local MakerLoan
application.</em></th>
</tr>
<tr class="header">
<th><em>Node.js</em></th>
<th><em>The runtime environment used to execute the local application's
server-side operations.</em></th>
</tr>
<tr class="odd">
<th><em>Cloudflare Workers</em></th>
<th><em>The platform used to execute the hosted application's
server-side operations.</em></th>
</tr>
<tr class="header">
<th><em>Cloudflare D1</em></th>
<th><em>The database service used by the hosted MakerLoan
application.</em></th>
</tr>
<tr class="odd">
<th><em>HTTPS</em></th>
<th><em>Hypertext Transfer Protocol Secure, used for encrypted web
communication.</em></th>
</tr>
<tr class="header">
<th><em>[new]My Borrowings</em></th>
<th><em>A personal dashboard where borrowers can view and manage their
reservations, active loans, and borrowing history.</em></th>
</tr>
<tr class="odd">
<th><em>[new] Reservation Cancellation</em></th>
<th><em>The process of cancelling an upcoming reservation and releasing
its reserved time slot.</em></th>
</tr>
<tr class="header">
<th><em>[new] Loan Extension</em></th>
<th><em>The process of extending the return date of an active loan,
subject to date validity, equipment availability, and loan duration
constraints.</em></th>
</tr>
<tr class="odd">
<th><em>[new]Extension Request Status</em></th>
<th><em>The outcome of a loan extension request, indicating whether it
has been approved or rejected</em></th>
</tr>
<tr class="header">
<th><em>[new] Borrowing History</em></th>
<th><em>A record of a borrower's previous loans, including equipment
details, check-out dates, original due dates, and actual return
dates.</em></th>
</tr>
<tr class="odd">
<th><em>[new] Rebooking</em></th>
<th><em>The process of creating a new reservation for previously
borrowed equipment directly from the borrowing history.</em></th>
</tr>
<tr class="header">
<th><em>[new] Original Due Date</em></th>
<th><em>The return date initially assigned to a loan before any approved
extensions.</em></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

**\[modified\]** **Appendix B: Analysis Models**

***\[modified\] B.1 Use Case Model***

*The use case model shows the interactions between the main user roles
and the MakerLoan system.*

<img src="./media/image1.jpg" style="width:6.7in;height:4.47222in" />

*The use case model shows the interactions between borrowers, loan desk
assistants, safety officers, and the MakerLoan system. Borrowers can
browse equipment, create reservations, and manage their reservations and
loans through the My Borrowings interface, including cancelling
reservations, requesting loan extensions, viewing borrowing history, and
rebooking equipment.*

*Loan desk assistants manage equipment check-outs, check-ins, equipment
conditions, and overdue loans, while safety officers record safety
briefings and review their validity.*

*The «include» relationships represent mandatory validation processes,
while the «extend» relationships represent optional or conditional
actions. Loan extensions are automatically approved or rejected based on
date validity, loan eligibility, and reservation conflicts.*

**\[modified\]** **Appendix C: To Be Determined List**

*The following items require further clarification or confirmation
before the production implementation of MakerLoan.*

| ***ID***             | ***Description***                                                                    |
|----------------------|--------------------------------------------------------------------------------------|
| *TBD-01*             | *The final integration mechanism with the university's existing identity service.*   |
| *TBD-02*             | *The minimum supported versions of Chrome, Edge, Firefox, and Safari.*               |
| *TBD-03*             | *The final notification channels for reservation confirmations and overdue loans.*   |
| *TBD-04*             | *The expected number of users, equipment records, and simultaneous system requests.* |
| *TBD-05*             | *Any additional course-specific borrowing or reservation policies for lecturers.*    |
| *\[modified\]TBD-06* | *Reservation expiration policies.*                                                   |
| *TBD-07*             | *Additional production security and privacy policies required by University IT.*     |
| *TBD-08*             | *Any external safety standards or certifications required by the university.*        |
