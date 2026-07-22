# RentEase — Product Requirements Document (PRD)

## 1. Executive Summary

RentEase is a web-based equipment/tool rental booking and availability management system designed for small rental businesses (construction tools, party equipment, cameras, vehicles, etc.). It replaces manual, error-prone processes (phone calls, WhatsApp, spreadsheets) with a centralized platform that prevents double bookings, tracks inventory and maintenance, and provides visibility into business operations.

## 2. Vision

To give small rental shop owners a simple, reliable tool that eliminates double bookings and gives them a clear picture of what equipment is available, rented, or under maintenance — at any moment — while also letting their customers self-serve simple bookings online.

## 3. Problem Statement

Small rental businesses currently manage bookings using phone calls, WhatsApp messages, paper notebooks, and Excel sheets. This leads to:

- **Double bookings** — the same item rented to two customers at once
- **Equipment conflicts** — no clear view of what's available on a given date
- **Poor inventory visibility** — owners don't know what they own, where it is, or its condition
- **No maintenance tracking** — equipment breaks down without warning, or is rented out while broken
- **Manual customer management** — no history of who rented what, when
- **Poor reporting** — no insight into revenue, utilization, or popular items
- **No self-service option** — customers must call or message the shop for every booking, even simple ones, creating friction and extra workload for staff

RentEase solves these by digitizing the booking and inventory workflow into a single, reliable source of truth, and by giving customers a direct channel to book equipment themselves.

## 4. Goals

### Business Goals

- Eliminate double bookings through automated conflict detection
- Provide real-time equipment availability
- Give owners visibility into revenue and equipment utilization
- Reduce time spent on manual booking coordination
- Let customers self-book equipment online, reducing phone/WhatsApp load on staff

### Technical / Learning Goals

- Demonstrate Clean Architecture and SOLID principles in a NestJS backend
- Apply the Repository Pattern correctly
- Design a small, sensible microservices system (3–4 services)
- Use RabbitMQ for real asynchronous, event-driven communication
- Use BullMQ + Redis for background job processing
- Implement JWT authentication with Role-Based Access Control (RBAC)
- Produce a fully documented REST API (Swagger)
- Apply structured logging, validation, and centralized exception handling
- Containerize the whole system with Docker & Docker Compose

## 5. User Personas

### Persona 1 — Rental Shop Owner (Primary)

- **Name:** Ravi, 38, owns a construction equipment rental shop
- **Goals:** Avoid double bookings, know what's available, track revenue, manage staff
- **Pain points:** Currently uses a notebook and WhatsApp; loses track of returns and maintenance
- **Technical comfort:** Low-to-medium; needs a simple, clear dashboard

### Persona 2 — Shop Employee (Secondary)

- **Name:** Meena, 24, front-desk staff
- **Goals:** Quickly create bookings, check availability, mark equipment as returned
- **Pain points:** Needs a fast, no-friction interface during walk-in customer interactions
- **Technical comfort:** Medium; comfortable with basic web apps

### Persona 3 — Customer

- **Name:** Arjun, 29, freelance videographer who rents camera gear occasionally
- **Goals:** Quickly check what's available for his shoot dates and book it himself, without calling the shop
- **Pain points:** Hates waiting for a callback just to confirm if a lens is free next weekend
- **Technical comfort:** High; expects a simple e-commerce-style browsing and booking flow
- **Notes:** Customers self-register, browse equipment, check availability, and create their own bookings. They do **not** manage inventory, categories, maintenance, or see the Owner/Employee dashboard.

## 6. Functional Requirements

| ID    | Requirement                                                                                                                                         |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-1  | Users can register and log in using email/password (JWT-based)                                                                                      |
| FR-2  | System supports three roles in V1: Owner (Admin), Employee, and Customer                                                                            |
| FR-3  | Owners can manage employee accounts                                                                                                                 |
| FR-4  | Users can create, update, delete, and view equipment categories (Owner/Employee only)                                                               |
| FR-5  | Users can create, update, delete, and view equipment items (Owner/Employee only)                                                                    |
| FR-6  | Each equipment item has quantity, condition, and status (available/rented/maintenance/retired)                                                      |
| FR-7  | Users can create a booking for one or more equipment items over a date range                                                                        |
| FR-8  | System must prevent booking conflicts (double booking) for the same equipment, regardless of whether the booking was created by staff or a customer |
| FR-9  | System must check and display real-time availability for a given date range                                                                         |
| FR-10 | Users can view bookings in a calendar view (Owner/Employee see all bookings; Customers see only their own)                                          |
| FR-11 | Users can mark a booking as picked up / returned (Owner/Employee only)                                                                              |
| FR-12 | Users can schedule and track maintenance events for equipment (Owner/Employee only)                                                                 |
| FR-13 | Equipment under maintenance is automatically excluded from availability                                                                             |
| FR-14 | System sends email notifications for booking confirmation and reminders                                                                             |
| FR-15 | System logs key actions (create/update/delete on bookings, equipment) as audit logs                                                                 |
| FR-16 | Dashboard shows key metrics: active bookings, upcoming returns, equipment utilization, revenue (Owner/Employee only)                                |
| FR-17 | Owners can generate basic reports (revenue by period, most-rented items)                                                                            |
| FR-18 | All list endpoints support pagination, filtering, and sorting                                                                                       |
| FR-19 | All API endpoints are documented via Swagger                                                                                                        |
| FR-20 | Customers can self-register and log in via a dedicated customer-facing account (JWT-based, `Customer` role)                                         |
| FR-21 | Customers can browse a public/catalog view of equipment, filterable by category and availability date range                                         |
| FR-22 | Customers can create their own booking directly (subject to the same conflict-detection rules as staff-created bookings)                            |
| FR-23 | Customers can view and cancel their own upcoming bookings (cannot modify bookings created by staff, and cannot cancel once picked up)               |
| FR-24 | Owners/Employees can view which bookings were self-created by customers vs. created by staff, for context                                           |
| FR-25 | System enforces booking limits/guardrails for customer self-bookings (e.g., max date range, no negative/past dates) to prevent abuse                |

## 7. Non-Functional Requirements

| Category            | Requirement                                                                                                                                                                   |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Security**        | JWT-based auth, password hashing (bcrypt/argon2), RBAC on all protected routes across Owner/Employee/Customer roles                                                           |
| **Reliability**     | Booking conflict checks must be atomic (DB-level constraints, not just app logic) — this now matters even more with concurrent customer + staff bookings                      |
| **Performance**     | Availability check should respond in under 300ms for typical data volumes                                                                                                     |
| **Maintainability** | Codebase follows Clean Architecture and Repository Pattern for testability                                                                                                    |
| **Observability**   | Structured JSON logging (Pino) across all services                                                                                                                            |
| **Scalability**     | Services are stateless and independently deployable via Docker                                                                                                                |
| **Usability**       | Dashboard and booking calendar must be usable by non-technical staff; customer booking flow must be simple enough for a first-time, non-technical customer with no onboarding |
| **Documentation**   | All APIs documented with Swagger/OpenAPI                                                                                                                                      |
| **Portability**     | Entire system runs via `docker-compose up` with minimal setup                                                                                                                 |
| **Error Handling**  | Centralized exception filters return consistent, structured error responses                                                                                                   |
| **Access Control**  | Customer-role tokens must be scoped so customers can never reach inventory, maintenance, employee-management, or reporting endpoints, even by direct API call                 |

## 8. User Stories (25–33)

### Authentication & Users

1. As an Owner, I want to register my shop account so that I can start using RentEase.
2. As a User, I want to log in with email/password so that I can access the system securely.
3. As an Owner, I want to create employee accounts so that my staff can use the system with limited permissions.
4. As an Owner, I want to deactivate an employee account so that former staff lose access.
5. As a logged-in user, I want my session to expire after inactivity so that the account stays secure.
6. As a Customer, I want to self-register an account so that I can book equipment without staff assistance.

### Equipment & Category Management

7. As an Owner, I want to create equipment categories so that items are organized logically.
8. As an Owner, I want to add new equipment with details (name, category, quantity, condition) so I can track my inventory.
9. As an Owner or Employee, I want to update equipment details so that the inventory stays accurate.
10. As an Owner, I want to retire/delete equipment that is no longer usable so that it doesn't appear as available.
11. As a User, I want to view a paginated, filterable list of all equipment so that I can find items quickly.
12. As a Customer, I want to browse a catalog of available equipment so that I can see what I could rent.

### Booking & Availability

13. As an Employee, I want to check equipment availability for a date range before booking so that I avoid conflicts.
14. As an Employee, I want to create a booking for a customer so that the equipment is reserved.
15. As a Customer, I want to check availability for a date range myself so that I know what I can book before committing.
16. As a Customer, I want to create my own booking online so that I don't have to call or message the shop.
17. As the system, I want to prevent two overlapping bookings for the same equipment — regardless of whether staff or a customer created them — so that double bookings never happen.
18. As an Employee, I want to view all bookings in a calendar so that I can see the schedule at a glance.
19. As an Employee, I want to mark a booking as "picked up" so that the system reflects real-world status.
20. As an Employee, I want to mark a booking as "returned" so that the equipment becomes available again.
21. As an Employee, I want to cancel a booking so that the reserved equipment is released.
22. As a Customer, I want to view and cancel my own upcoming bookings so that I can manage my plans without calling the shop.
23. As an Owner, I want to see upcoming returns so that I can plan for equipment turnover.
24. As an Owner or Employee, I want to see whether a booking was created by staff or self-booked by a customer so that I have context when reviewing the schedule.

### Maintenance

25. As an Owner, I want to schedule maintenance for an equipment item so that it's excluded from availability during that period.
26. As an Owner, I want to mark maintenance as complete so that the equipment becomes available again.
27. As an Owner, I want to view maintenance history for an item so that I can track its condition over time.

### Notifications

28. As a Customer, I want to receive a booking confirmation email (whether I booked myself or staff booked for me) so that I have proof of my reservation.
29. As a Customer, I want to receive a reminder before my return date so that I don't forget to return equipment.
30. As an Owner, I want to receive a notification when equipment maintenance is due so that I don't forget.

### Dashboard & Reporting

31. As an Owner, I want to see a dashboard with active bookings, utilization rate, and revenue so that I understand my business at a glance.
32. As an Owner, I want to generate a revenue report for a date range so that I can review performance.
33. As an Owner, I want to see which equipment items are rented most often so that I can plan future purchases.

### Audit & Admin

34. As an Owner, I want to view an audit log of key actions so that I can track who changed what.
35. As a User, I want clear, consistent error messages when something goes wrong so that I understand what happened.
36. As a Developer, I want all APIs documented in Swagger so that the frontend team can integrate easily.

## 9. Future Enhancements (Out of Scope for V1)

- Online payments (Stripe/Razorpay integration)
- Add Support ticket and chat
- SMS notifications (Twilio)
- Damage deposit and late-fee automation
- Rate limiting
- Advanced analytics and forecasting
- Customer loyalty/discount system
