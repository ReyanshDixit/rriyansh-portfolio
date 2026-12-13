# Schema graph documentation

## Stable nodes

- `/#person` identifies Reyansh Dixit and contains only public identity, location, skills, and verified profile URLs.
- `/#website` identifies iamreyansh.online and names the person as publisher.
- `/#professional-service` describes the visible AI and full-stack services and the stated service areas.
- `PAGE_URL#page` identifies the current page and references the website and person.
- `PAGE_URL#breadcrumb` mirrors visible non-home navigation.
- `/tools/rag-chunk-estimator#app` describes the free calculator.

## Maintenance rules

Visible content and graph data must agree. Do not add Review, AggregateRating, Offer, address, telephone, alumni, award, or measured-result properties without owner-supplied evidence. Add FAQPage only when the same questions and complete answers are visible on that route. JSON validity and cross-route consistency are checked during `npm run verify`. Google feature eligibility must still be checked after deployment with Rich Results Test.
