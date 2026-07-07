# Compliance Design Notes

This website is an educational MVP, not a validated production LMS. The design intentionally includes topics and behaviors important to regulated training platforms.

## Educational content pillars

- 21 CFR Part 11 and electronic records/signatures
- Data integrity and ALCOA+
- CSV lifecycle documentation
- GMP foundations
- Aseptic processing and media fill readiness
- Cleaning validation
- Temperature mapping and cold chain
- Deviation, RCA, and CAPA

## Design choices

### Certificates

The MVP generates certificates in the browser after passing a quiz. In production, certificates must be stored server-side and verified using a unique certificate ID and/or QR code.

### Auditability

The MVP demonstrates the concept, but production must add audit logs for:

- User creation and login events
- Enrollment assignment
- Course completion
- Quiz attempts
- Certificate generation
- Admin content changes
- Role/permission changes

### Training records

Production training records should include:

- Learner identity
- Course/version
- Training assignment reason
- Completion date/time
- Assessment score
- Certificate ID
- Approver/reviewer where required
- Retention period

### Content governance

All course and guide content should be managed under a documented content lifecycle:

1. Draft
2. SME review
3. QA/regulatory review where applicable
4. Approval
5. Release
6. Periodic review
7. Retirement/supersession

## MVP limitation

Browser localStorage can be cleared by users and is not secure, validated, or audit-ready. Use it only for prototype testing.
