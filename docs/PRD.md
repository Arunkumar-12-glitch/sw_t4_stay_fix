StayFix – Hostel Complaint Tracking System with Reliable DevOps Deployment
1. Document Information
Field
Details
Project Name
StayFix – Hostel Complaint Tracking System
Project Type
Full-Stack Development and DevOps
Team Team 04
Team Members
Arun Kumar, Vantakula Durga Sai Mukesh, Syed Mohammed
Project Duration 2 Weeks
Start Date 21 December 2026
End Date 3 January 2027
Faculty Reviewer / Mentor Anubhav Dixit
Project Status In Progress
Frontend
React.js with Vite
Backend
Node.js with Express.js
Database
PostgreSQL
DevOps Tools
Docker, Docker Compose, Nginx, GitHub Actions, Shell Scripting, Git and GitHub

Team Responsibilities
Team Member
Responsibilities
Vantakula Durga Sai Mukesh
Frontend development, Docker, Docker Compose and Nginx configuration
Arun Kumar
Backend development, GitHub Actions, CI workflow, testing and shell scripting
Syed Mohammed
Backend API development, PostgreSQL integration, health checks, documentation and deployment runbook


2. Overview and Background
2.1 Project Overview
StayFix is a hostel complaint tracking system designed to make it easier for hostel residents to report maintenance issues and track their progress.
In many hostels, residents report problems through informal communication channels such as WhatsApp messages or direct conversations with hostel staff. These complaints can be overlooked, forgotten or difficult to track.
StayFix provides a centralized platform where residents can submit complaints and view their current status. Hostel operators can view complaints and update their status from Open to In Progress and Resolved.
The project also focuses on implementing a reliable DevOps workflow. The complete application will run through Docker Compose, use Nginx as a reverse proxy, store complaint records in PostgreSQL and use GitHub Actions for automated testing.
2.2 Problem Statement
The current informal complaint-reporting process creates several problems:
Residents may not know whether their complaints have been acknowledged.
Maintenance issues can remain unresolved for several days.
Residents may need to repeat the same complaint.
There is no centralized record of complaint status.
Developers need a reliable and repeatable way to deploy and maintain the application.
An initial informal survey of 15 hostel residents indicated the following:
Observation
Result
Residents who reported complaints remaining unanswered for more than 3 days
10 out of 15
Residents who had to repeat a complaint
7 out of 15
Reported average repair time
4 days

These figures must be retained only if they accurately represent the survey responses collected by the team.
2.3 Proposed Solution
StayFix will provide:
A complaint submission form.
A centralized complaint list.
Complaint status tracking.
Status updates by the hostel operator.
Persistent complaint storage using PostgreSQL.
Containerized application services using Docker Compose.
Automated CI testing through GitHub Actions.
Application health checks, logs and a documented recovery process.
3. Target Users
The StayFix application is designed for hostel residents, hostel operators, the development team and the project reviewer. Each user group currently faces different challenges that StayFix aims to address.
User
Current Behaviour
Problems / Challenges
Requirement from StayFix
Hostel Resident
Reports maintenance issues through WhatsApp messages or direct conversations with hostel staff.
Complaints may be overlooked or forgotten. Residents may not receive confirmation or know the current status of their complaints. They may need to repeat the same complaint.
Submit complaints through a simple form and view submitted complaints with their current status.
Hostel Operator
Receives complaints through WhatsApp messages or verbal communication and tracks them manually.
Difficult to organise complaints, identify pending issues and remember which complaints have been resolved.
View complaints in one place and update their status to Open, In Progress or Resolved.
Development Team
Develops the frontend and backend separately, configures services and manually checks application functionality.
Integration issues, inconsistent development environments, deployment failures and difficulty identifying service or database problems.
Use Docker Compose, Nginx, GitHub Actions and health checks to build, run, test and maintain the application reliably.
Project Reviewer
Reviews project functionality, architecture, deployment process and implementation evidence.
Difficult to verify whether the application works as a complete system without clear testing results and deployment documentation.
Review the complaint workflow, application architecture, CI results, health checks and previous-version restoration evidence.

3.1 Primary Users
Hostel Residents: Submit maintenance complaints and check their progress.
Hostel Operators: View submitted complaints and update their status.
3.2 Supporting Users
Development Team: Responsible for application development, integration, testing, deployment and maintenance.
Project Reviewer: Evaluates the project implementation, functionality and DevOps workflow.

4. Goals and Success Measures
The project will be considered successful only when the following measurable acceptance targets are achieved.
Goal
Measurement Method
Pass Criteria
Complaint submission
Submit 10 valid test complaints through the application
All 10 complaints must be stored successfully and return a successful API response
Complaint validation
Submit 5 invalid complaints, including missing required fields
All 5 invalid requests must be rejected with an appropriate error response
Complaint viewing
Test 10 complaint records through the complaint-list interface/API
All 10 records must be retrieved and displayed correctly
Complaint status updates
Perform 10 status-update test cases
All 10 valid updates must save the correct status
Status filtering
Test filtering for Open, In Progress and Resolved
All 3 filters must return only complaints matching the selected status
Application startup
Start the complete application using Docker Compose
All required services must become healthy within 2 minutes
Backend health
Access /api/health through Nginx
HTTP 200 must be returned within 3 seconds when the application is healthy
Frontend availability
Access the application through the Nginx entry point
The frontend must load successfully and return HTTP 200
Database persistence
Create 10 test complaints, restart application containers and retrieve them again
All 10 records must remain available
CI pipeline
Run the GitHub Actions workflow
All required build, startup and integration tests must pass before a pull request is accepted
Version restoration
Restore the previous working application version
The previous release must become accessible and existing database records must remain intact
Recovery documentation
Ask another team member to follow the recovery instructions
The application must be restored within 5 minutes, excluding image download time
Real-world exposure
Test with at least 5 hostel residents
Feedback must be collected and documented from at least 5 residents

Overall Completion Criteria
The project will be considered complete when:
All Must-priority features are implemented.
All mandatory functional test cases pass.
All four Docker Compose services start and pass their health checks.
The application is accessible through Nginx.
The GitHub Actions workflow successfully tests the complete stack.
PostgreSQL data persists after container restarts.
The previous working application version can be restored and verified.
At least five hostel residents have tested the application or provided documented feedback.

5. Features and Prioritisation
The project has a two-week implementation period. Therefore, the scope is limited to the essential complaint-tracking workflow and the required DevOps implementation.
Priority definitions:
Must: Essential features that must be implemented and tested.
Should: Useful improvements that can be completed if time permits.
Could: Optional features outside the primary implementation scope.
ID
Feature
Description
Priority
F1
Complaint Submission
Residents can submit complaints with their name, room number, category and description.
Must
F2
Complaint Viewing
Residents and operators can view submitted complaints and their details.
Must
F3
Complaint Status Update
Operators can update complaint status to Open, In Progress or Resolved.
Must
F4
Input Validation
Required fields and invalid inputs are checked before complaints are stored.
Must
F5
PostgreSQL Integration
Complaint records are stored persistently in PostgreSQL.
Must
F6
Docker Compose Setup
Frontend, backend and database services run through Docker Compose, with Nginx providing the application entry point.
Must
F7
Nginx Reverse Proxy
Routes frontend and backend API requests through a single entry point.
Must
F8
GitHub Actions CI
Builds the application, starts the complete stack and runs mandatory integration tests.
Must
F9
Health Checks and Previous-Version Restoration
Checks service health and provides a tested procedure to restore the previous working application version without deleting database records.
Must

Priority Explanation
The nine Must-priority features represent the complete minimum scope of StayFix.
The core application must support complaint submission, viewing, status updates, validation and persistent database storage.
The DevOps implementation must support containerised deployment, Nginx routing, automated CI testing, service health monitoring and previous-version restoration.
Features such as complaint analytics, automatic notifications and advanced filtering are excluded from the current project scope to avoid unnecessary implementation complexity during the two-week period.
The team will focus on completing and testing all nine features before considering any additional functionality.


6. User Stories and Acceptance Criteria
F1 – Complaint Submission
User Story:
As a hostel resident, I want to submit a complaint so that the hostel operator can identify and address my problem.
Acceptance Criteria:
The form must collect resident name, room number, category and description.
All required fields must be validated.
A valid complaint must be stored in PostgreSQL.
A successful submission must display a confirmation message.
The submission test must successfully store all 10 valid test complaints.
All 5 invalid test submissions must be rejected.
F2 – Complaint Viewing
User Story:
As a hostel resident or operator, I want to view submitted complaints so that I can check reported issues.
Acceptance Criteria:
The application must retrieve complaint records from the backend.
Each complaint must display its ID, resident name, room number, category, description, status and creation date.
All 10 test complaints must be retrieved and displayed correctly.
An appropriate message must appear when no complaints are available.
F3 – Complaint Status Update
User Story:
As a hostel operator, I want to update complaint statuses so that residents can understand the progress of their complaints.
Acceptance Criteria:
The operator must be able to select Open, In Progress or Resolved.
The selected status must be saved in PostgreSQL.
The updated status must appear when the complaint is viewed again.
All 10 valid status-update test cases must pass.
Invalid status values must be rejected.
F4 – Input Validation
User Story:
As a user, I want the application to validate complaint details so that incomplete or invalid complaints are not stored.
Acceptance Criteria:
Resident name, room number, category and description must be required.
Empty required fields must be rejected.
Invalid status values must be rejected.
Appropriate validation messages must be displayed.
F5 – PostgreSQL Integration
User Story:
As a development team member, I want complaint records to be stored in PostgreSQL so that data remains available after application containers restart.
Acceptance Criteria:
The backend must connect to PostgreSQL.
Complaint records must be stored in the complaints table.
The database must use a persistent Docker volume.
All 10 test records must remain available after restarting the application containers.
F6 – Docker Compose Setup
User Story:
As a developer, I want the application to run through Docker Compose so that all services can be started using one command.
Acceptance Criteria:
The application must contain four separate services.
All required services must start using docker compose up -d.
Service dependencies and health checks must be configured.
All four services must become healthy within 2 minutes.
F7 – Nginx Reverse Proxy
User Story:
As a user, I want to access the frontend and backend through one entry point so that the application is easy to access.
Acceptance Criteria:
Nginx must serve as the application's entry point.
Requests to / must reach the frontend.
Requests to /api/ must reach the backend.
The frontend and backend health endpoints must be accessible through Nginx.
The frontend must return HTTP 200.
The backend health endpoint must return HTTP 200.
F8 – GitHub Actions CI
User Story:
As a developer, I want automated testing whenever changes are submitted so that integration problems are identified before merging.
Acceptance Criteria:
The workflow must run on pull requests and relevant pushes.
The frontend and backend must be built.
The complete Docker Compose stack must be started.
The workflow must wait for required services to become healthy.
The frontend must be tested through Nginx.
The backend health endpoint must be tested through Nginx.
Complaint submission, viewing and status-update integration tests must run.
The workflow must fail if any mandatory test fails.
F9 – Health Checks and Logs
User Story:
As a developer, I want service health checks and logs so that I can identify application failures.
Acceptance Criteria:
All four services must have health checks.
Docker Compose must report service health.
Application logs must be accessible through Docker Compose.
A failed health check must be visible to the development team.
F10 – Previous-Version Restoration
User Story:
As a developer, I want to restore the previous working application version so that a faulty release can be replaced with a known-good version.
Acceptance Criteria:
A known-good application image version must be available.
The deployment documentation must explain how to restore that version.
The restored application must pass frontend and backend health checks.
Existing database records must remain available after restoration.
The restoration process must be tested and documented.
F11 – Complaint Filtering
User Story:
As a user, I want to filter complaints by status so that I can find relevant complaints quickly.
Acceptance Criteria:
The user must be able to select Open, In Progress or Resolved.
Only matching complaints must be displayed.
The filter must work with records retrieved from the backend.
F12 – Analytics and Notifications
User Story:
As a hostel operator, I want to view complaint statistics or receive notifications so that I can monitor hostel maintenance activity.
Acceptance Criteria:
This feature is optional.
It will be attempted only after all Must-priority features and required deployment tests pass.

7. Non-Functional Requirements
Category
Requirement
Measurable Acceptance Criteria
Reliability
Application services must start reliably
All four services must become healthy within 2 minutes
Performance
Complaint retrieval must be responsive
Complaint-list API must respond within 2 seconds under the agreed test load
Availability
Application must be accessible through Nginx
Frontend and backend health endpoint must return HTTP 200 when healthy
Portability
Application must run consistently across development systems
A fresh clone must be deployable using the documented Compose process
Maintainability
Application must use separate services
Frontend, backend, database and Nginx must be independently identifiable and manageable
Data Persistence
Complaint records must survive container restarts
All 10 seeded test records must remain available after application container restarts
Security
Sensitive configuration must not be committed
Database credentials and environment-specific secrets must be supplied through environment variables
Privacy
Resident information must be handled responsibly
Synthetic data must be used during development; real resident details must not be published without permission
Keyboard Accessibility
All interactive controls must be keyboard accessible
100% of interactive controls must be reachable and operable using the keyboard
Keyboard Navigation
Users must be able to navigate the application without a mouse
All form fields, buttons, status controls and filters must follow a logical Tab order
Focus Visibility
Keyboard users must be able to identify the active control
Every interactive element must show a visible focus indicator
Keyboard Operation
Forms and controls must work without mouse interaction
Complaint submission, status selection and filtering must be completed using the keyboard
Error Accessibility
Validation errors must be understandable
Invalid form submissions must show clear error messages associated with the relevant fields

Keyboard Accessibility Testing
The team will perform the following manual checks:
Navigate from the first interactive element to the last using the Tab key.
Use Shift + Tab to navigate backwards.
Use Enter or Space to activate buttons and applicable controls.
Confirm that all form fields can be filled without a mouse.
Confirm that the status selector and complaint filters can be operated using the keyboard.
Confirm that focus is always visible.
Confirm that keyboard navigation does not become trapped in any section.
Pass criteria: Every interactive control must be reachable and usable using the keyboard, with visible focus indicators and no keyboard traps.

8. Scope
8.1 In Scope
Resident complaint submission.
Complaint listing and viewing.
Complaint status management.
Input validation.
PostgreSQL database integration.
Dockerfiles for the application services.
Docker Compose orchestration.
Nginx reverse proxy.
PostgreSQL persistent volume.
Health checks for all Compose services.
Application logs and troubleshooting.
GitHub Actions CI workflow.
Full-stack integration testing through Nginx.
Versioned application images.
Previous-version restoration and database verification.
Deployment and recovery documentation.
Real-world feedback from at least five hostel residents.
8.2 Out of Scope
Online payments.
Hostel fee management.
Room allocation.
Advanced analytics dashboards.
Automatic maintenance scheduling.
SMS or WhatsApp notification integration.
Complex authentication and role-based access control.
Multiple hostel management.
Production-scale cloud infrastructure.

9. User Flow and Design
9.1 Main Screens
1. Home Page
Displays the StayFix application name.
Provides access to complaint submission and complaint viewing.
2. Complaint Submission Page
Resident name.
Room number.
Complaint category.
Complaint description.
Submit button.
Validation and confirmation messages.
3. Complaint List Page
Displays all submitted complaints.
Shows complaint details and current status.
Provides status filtering if F11 is implemented.
4. Complaint Management Section
Allows the operator to select a complaint.
Allows status changes between Open, In Progress and Resolved.
Displays confirmation after a successful update.
9.2 Resident Flow
Resident opens StayFix.
Resident navigates to the complaint submission page.
Resident enters the required details.
The application validates the submitted information.
The backend stores the complaint in PostgreSQL.
The application displays a submission confirmation.
The resident can view the complaint and its current status.
9.3 Operator Flow
Operator opens the complaint list.
Operator views submitted complaints.
Operator selects a complaint.
Operator updates its status.
The backend saves the updated status.
The updated status appears in the complaint list.
9.4 Keyboard Navigation Flow
User opens the application.
User presses Tab to navigate through interactive controls.
User enters complaint details using the keyboard.
User submits the form using Enter or the appropriate keyboard control.
User navigates the complaint list and available controls without using a mouse.

10. Technology Stack and Technical Architecture
10.1 Technology Stack
Layer
Technology
Purpose
Frontend
React.js and Vite
User interface
Backend
Node.js and Express.js
API and business logic
Database
PostgreSQL
Persistent complaint storage
Containerisation
Docker
Package application services
Orchestration
Docker Compose
Manage the complete application stack
Reverse Proxy
Nginx
Single entry point and request routing
CI
GitHub Actions
Automated build and integration testing
Scripting
Shell Scripting
Deployment, verification and recovery tasks
Version Control
Git and GitHub
Source control and collaboration

10.2 Application Architecture
The application will contain four Docker Compose services:
frontend: Builds the React application and serves the production frontend files.
backend: Runs the Node.js and Express API.
db: Runs PostgreSQL and stores complaint records.
nginx: Acts as the reverse proxy and provides the public application entry point.
10.3 Docker Compose Service Configuration
Service
Container Port
Host Port
Dependency
Health Check
frontend
80
Not exposed directly
None
Check that the frontend web server responds
backend
3000
Not exposed directly
db
Request /api/health and expect HTTP 200
db
5432
Not exposed by default
None
Use PostgreSQL pg_isready
nginx
80
8080
frontend and backend healthy
Request the Nginx root endpoint and expect HTTP 200

Application entry point: http://localhost:8080
Internal service communication:
Nginx communicates with the frontend using the Compose service name frontend on port 80.
Nginx forwards /api/ requests to the backend service on port 3000.
The backend connects to PostgreSQL using the Compose service name db on port 5432.
The frontend and backend do not need to expose their application ports directly to the host.
10.4 Service Dependencies and Startup Order
The required startup order is:
PostgreSQL starts and passes its database health check.
Backend starts after PostgreSQL becomes healthy.
Frontend starts and serves the built application.
Nginx starts after the frontend and backend become healthy.
Docker Compose health-based dependencies must be used wherever applicable so that dependent services do not start before their required services are ready.
10.5 Persistent Database Storage
PostgreSQL must use a named Docker volume:
Volume name: postgres_data
Container mount path: /var/lib/postgresql/data
Purpose: Preserve complaint records independently of the database container lifecycle.
The team must verify that:
Complaint records remain after application container restarts.
Recreating application containers does not remove the database volume.
Normal deployment and restoration procedures do not delete the persistent volume.
Database records can be queried after the previous application version is restored.
The team must not use docker compose down -v during normal deployment, testing or restoration because it removes named volumes.
10.6 Environment Configuration
The following configuration must be supplied through environment variables:
PostgreSQL database name.
PostgreSQL username.
PostgreSQL password.
Database host and port.
Backend port.
Frontend and Nginx configuration values where required.
Sensitive values must not be committed to the GitHub repository.
10.7 Application Health Checks
Service
Health Check
Expected Result
PostgreSQL
pg_isready
Database accepts connections
Backend
Request /api/health
HTTP 200
Frontend
Request /
HTTP 200
Nginx
Request /
HTTP 200

The backend health endpoint must verify that the backend is running and, where implemented, that its database connection is available.
10.8 Deployment and Verification Commands
The following commands will be documented and used during deployment.
Start the complete application:
docker compose up -d
Check service status and health:
docker compose ps
View logs:
docker compose logs -f
docker compose logs -f backend
docker compose logs -f db
docker compose logs -f nginx
Stop application services without deleting persistent data:
docker compose down
Rebuild and start after application changes:
git pull origin main
docker compose build
docker compose up -d
Restart a specific service when required:
docker compose restart <service-name>
Verify the application:
Open http://localhost:8080.
Check http://localhost:8080/api/health.
Submit a test complaint.
Confirm that the complaint appears in the complaint list.
Update its status and verify the updated value.
10.9 GitHub Actions CI Workflow
The GitHub Actions workflow must test the complete application stack rather than only checking whether individual source files build.
Workflow sequence:
Trigger the workflow on relevant pushes and pull requests.
Check out the repository.
Set up the required Docker environment.
Build the frontend and backend images.
Start the complete Docker Compose stack.
Wait until PostgreSQL, backend, frontend and Nginx become healthy.
Test frontend access through Nginx using the application root endpoint.
Test backend access through Nginx using /api/health.
Submit test complaints through the Nginx API route.
Retrieve the submitted complaints and verify their contents.
Update complaint statuses and verify the changes.
Fail the workflow if any mandatory test fails.
Collect relevant service logs when a failure occurs.
Stop the test stack after the workflow completes.
CI pass criteria:
Frontend build succeeds.
Backend build succeeds.
All four services become healthy.
Nginx returns HTTP 200 for the frontend.
Nginx returns HTTP 200 for the backend health endpoint.
Complaint submission, viewing and status-update integration tests pass.
No mandatory integration test fails.
The workflow must use the same service architecture and routing arrangement as the local Compose deployment.
10.10 Application Versioning and Restoration
The team will use versioned Docker image tags so that a known-good application version can be identified and restored.
Versioning plan:
v1.0.0 – First verified working application release.
v1.1.0 – Subsequent application update, if completed during the project.
The first verified release, v1.0.0, will serve as the previous working version for restoration testing.
Restoration procedure:
Complete and verify the first working release.
Build and tag its frontend and backend images as v1.0.0.
Record the exact image tags and release details in the deployment documentation.
Build and deploy a newer version using a different version tag.
If the newer version fails verification, update the deployment image references to the recorded v1.0.0 tags.
Recreate the affected application services using the previous image versions.
Check Docker Compose service health.
Open the application through Nginx.
Test the frontend and backend health endpoints.
Verify complaint submission, viewing and status updates.
Verify that existing database records are still available.
Database verification after restoration:
Record the number of test complaints before restoration.
Record the IDs of the test complaints before restoration.
Restore the previous application version without deleting the PostgreSQL volume.
Query the database after restoration.
Compare the record count and IDs with the values recorded before restoration.
Confirm that existing records and their statuses remain unchanged.
Restoration pass criteria:
The application must run using the previous v1.0.0 image tags.
Frontend and backend health checks must pass.
The application must be accessible through Nginx.
All previously recorded test complaint IDs must still exist.
The total number of test records must match the pre-restoration count.
The restoration procedure is an application-version restoration process. It does not depend on deleting or recreating the PostgreSQL persistent volume.
10.11 Operational Documentation
The README and deployment runbook must include:
Prerequisites.
Repository setup instructions.
Environment variable configuration.
Docker Compose startup steps.
Service and health-check verification.
Nginx access details.
Log inspection commands.
Common service troubleshooting steps.
Application update steps.
Previous-version restoration steps.
Database record verification steps.

11. Real-World Exposure Plan
11.1 Objective
The team will collect feedback from at least five hostel residents to understand whether StayFix makes complaint reporting and tracking easier than informal communication.
11.2 Outreach Route and Responsibility
Primary outreach route: The hostel WhatsApp group.
Additional route: Direct communication with hostel residents if the WhatsApp group does not provide enough responses.
Responsible team member: Arun Kumar will coordinate resident outreach, contact the participants and maintain the feedback record.
Other team members will support application demonstrations and testing.
The team will use the existing hostel WhatsApp group rather than creating a new group. The exact group name will be recorded internally when the outreach message is sent.
11.3 Planned Activities
Date
Activity
Responsibility
Expected Output
26 December 2026
Prepare the feedback questions and demonstration flow
Arun Kumar
Feedback questions ready
27 December 2026
Contact residents through the hostel WhatsApp group and direct communication
Arun Kumar
At least 5 residents contacted
28 December 2026
Demonstrate the complaint submission and tracking workflow
All team members
Initial feedback collected
29–31 December 2026
Ask at least 5 residents to test the application
Arun Kumar coordinates; all members support
At least 5 resident testing responses
1 January 2027
Review feedback and identify usability issues
All team members
Feedback summary
2 January 2027
Make feasible improvements and retest affected features
Development team
Updated application
3 January 2027
Finalise exposure report and project documentation
Syed Mohammed
Final feedback documentation

11.4 Feedback Questions
Is submitting a complaint through StayFix easier than reporting it through WhatsApp or direct communication?
Can you understand the complaint submission form without assistance?
Is the complaint status easy to identify?
Would viewing complaint progress reduce the need to repeat complaints?
What changes would improve the application?
11.5 Feedback Documentation
The team will record:
Number of residents contacted.
Number of residents who tested the application.
Whether users successfully submitted a complaint.
Whether users could understand the complaint status.
Problems encountered during testing.
Suggestions for improvement.
Personal resident details must not be published in the project report or screenshots without permission.

12. Milestones and Weekly Plan
The project must be completed within the fixed period of 21 December 2026 to 3 January 2027.
Date
Milestone
Tasks
Expected Deliverable
21 December
Project Planning
Finalise project requirements, architecture, team responsibilities and repository setup
Approved project plan
22 December
Frontend Foundation
Create React application and basic complaint submission/list screens
Initial frontend
23 December
Backend Foundation
Create Express application and required API routes
Initial backend
24 December
Database Integration
Create PostgreSQL database and complaints table; connect backend
Working database integration
25 December
Core Feature Integration
Complete complaint submission, viewing, validation and status updates
Working complaint workflow
26 December
Containerisation
Create Dockerfiles and configure frontend, backend and database services in Compose
Initial containerised application
27 December
Nginx Integration and Outreach
Configure Nginx routing, verify application access and contact at least five residents
Working Nginx entry point and outreach record
28 December
Health Checks and Resident Demonstration
Configure health checks for all four services and demonstrate the application
Healthy Compose stack and initial feedback
29 December
CI Implementation
Configure GitHub Actions to build and start the complete Compose stack
Initial automated CI workflow
30 December
Full-Stack CI Testing
Test frontend and backend access through Nginx and run complaint integration tests
Passing integration tests
31 December
Versioning and Restoration Implementation
Create and record the known-good v1.0.0 release; document previous-version restoration steps
Versioned images and restoration procedure
1 January
Restoration and Database Verification
Deploy a newer application version, restore v1.0.0, and verify health checks and database records
Successful restoration test report
2 January
Final Testing and Improvements
Complete keyboard accessibility checks, resident feedback improvements, service recovery checks and regression testing
Final tested application
3 January
Final Documentation and Review
Verify the complete DevOps workflow, update README and runbook, prepare demonstration and final report
Final project submission

Final Milestone Checklist
Complaint submission, viewing and status updates work.
All mandatory functional test targets pass.
All four Compose services start and become healthy.
Nginx routes frontend and backend requests correctly.
PostgreSQL persistent volume is verified.
GitHub Actions starts and tests the complete stack.
Frontend and backend are tested through Nginx in CI.
At least five residents are contacted and testing feedback is documented.
Keyboard accessibility checks pass.
Known-good v1.0.0 release is recorded.
Previous-version restoration is implemented and tested.
Database records are verified after restoration.
README and deployment runbook are complete.

13. Risks, Assumptions and Open Questions
13.1 Risks
Risk
Impact
Mitigation
Frontend and backend integration issues
Delays core functionality
Integrate and test APIs early
Docker Compose service failures
Application may not start
Configure health checks and inspect service logs
Database connection problems
Complaints may not be stored
Verify database readiness and backend connectivity
Nginx routing errors
Frontend or backend may become inaccessible
Test both routes independently through Nginx
CI workflow failures
Pull requests may not be verified
Test the workflow locally and inspect GitHub Actions logs
Persistent volume deletion
Complaint records may be lost
Avoid volume deletion during normal deployment and restoration
New application version contains defects
Application may become unavailable
Maintain a known-good version and test restoration
Resident participation is low
Insufficient real-world feedback
Use both the hostel WhatsApp group and direct communication
Limited development time
Optional features may remain incomplete
Protect Must-priority features and defer Could-priority features
Keyboard accessibility issues
Some users may not operate the application effectively
Perform keyboard-only testing before final submission

13.2 Assumptions
The team has access to Docker and Docker Compose.
All team members can access the shared GitHub repository.
Hostel residents are willing to provide feedback voluntarily.
The project can be demonstrated on a local machine.
PostgreSQL will be used as the primary persistent database.
Nginx will be the single entry point for application access.
The first verified application release can be tagged as v1.0.0 before restoration testing.
Real resident information will not be used in public development screenshots or documentation without permission.
13.3 Open Questions
Will the application be demonstrated only locally or also deployed on a remote server?
Will complaint status updates be performed by a designated hostel operator during the demonstration?
Can the team obtain sufficient resident participation through the hostel WhatsApp group?
Will optional complaint filtering be completed after the Must-priority requirements?
Are any additional deployment requirements expected from the project reviewer?

14. Change Log
Version
Date
Changes
1.0
21 December 2026
Initial StayFix PRD created with project overview, features, architecture, DevOps requirements and timeline
1.1
22 December 2026
Added measurable pass/fail success criteria, revised feature priorities, keyboard accessibility requirements, detailed four-service Docker Compose architecture, health checks, persistent volume, full-stack CI workflow, version restoration procedure, resident outreach ownership and restoration testing milestone

Document Status: Updated according to the requested review improvements.
Final Project Deadline: 3 January 2027.
