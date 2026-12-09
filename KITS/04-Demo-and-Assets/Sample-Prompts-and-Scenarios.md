# Sample AI Prompts & Demo Scenarios

Paste any of these prompts directly into the **AI** tab (`Ctrl+I` / `Cmd+I`) in **motionforgeUml** to demonstrate real-time diagram generation, editing, and animation.

---

## 1. E-Commerce Microservices (AWS)
> Draw an AWS e-commerce architecture with CloudFront, API Gateway, Auth Lambda, Orders ECS service, Product Catalog DynamoDB, Orders RDS PostgreSQL, and SQS queue inside a VPC. Animate the request flow.

## 2. Healthcare Patient Portal (Flowchart)
> Create a patient appointment booking flowchart: Patient Login -> Verify Insurance -> Select Doctor & Slot -> Confirm Booking -> Send SMS Reminder, with an error branch for invalid insurance. Build it step by step.

## 3. University Campus Portal (ER Diagram)
> Design an entity-relationship diagram for a Campus Portal with tables: Students, Courses, Enrollments, Instructors, and Departments, showing primary keys and one-to-many relationships.

## 4. Real-Time Analytics Pipeline (GCP)
> Draw a Google Cloud streaming analytics pipeline: IoT Devices -> Cloud Pub/Sub -> Dataflow -> BigQuery -> Looker Studio inside a GCP Project container. Show events moving along the connectors as dots.

## 5. Banking Authentication Sequence (UML Sequence)
> Create a UML sequence diagram for MFA login: User -> Web App -> Auth Service -> TOTP Verifier -> Session Store, including an alternative fragment for invalid OTP.

## 6. CI/CD Deployment Pipeline (Kubernetes)
> Draw a GitOps CI/CD pipeline: GitHub Repo -> GitHub Actions -> Container Registry -> ArgoCD -> Kubernetes Cluster (Ingress, API Pods, Worker Pods, Redis).

## 7. Iterative Edit Prompt (Run on an Existing Diagram)
> Add a Redis cache layer in front of the primary database, label every connector with its protocol, and make the database node pulse.

## 8. Mermaid Import Scenario (File -> Import)
Copy and import via **File -> Import** or paste directly:
```mermaid
flowchart LR
  Client[Web / Desktop Client] --> Gateway[API Gateway]
  Gateway --> Auth[Auth Service]
  Gateway --> Core[Diagram Engine]
  Core --> Storage[(IndexedDB / Disk)]
```
