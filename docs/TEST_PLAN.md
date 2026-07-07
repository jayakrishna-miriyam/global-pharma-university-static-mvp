# MVP Test Plan

## Browser Testing

Test in:

- Chrome
- Edge
- Safari
- Mobile browser

## Functional Tests

### Navigation

- Home opens
- Courses opens
- Certifications opens
- Guides opens
- Book opens
- Demos opens
- Posts opens
- Games opens
- Build Phases opens

### Auth

- Admin login works with seeded credentials
- Student signup works
- Student login works after signup
- Logout works

### Course Flow

- Course filters work
- Course detail opens
- Enroll button saves course for logged-in student
- Dashboard displays enrollment

### Quiz / Certificate Flow

- Quiz can be submitted
- Failing score shows retry message
- Passing score creates certificate
- Certificate appears in dashboard
- Print / Save PDF button opens print dialog

### Guides

- Guide modal opens
- Copy button copies template
- Download All creates text file

### Demos

- Audit trail classifier returns risk result
- Temperature mapping planner returns plan
- RCA assistant returns structured investigation
- Certificate verification finds saved certificate ID

### Games

- Risk Radar gives score
- Memory game flips cards and matches pairs

## Security/Compliance Gap Tests for Production Planning

- localStorage is not secure
- no server-side user identity
- no validated training record database
- no audit log
- no certificate verification API
- no payment controls
- no content approval workflow
