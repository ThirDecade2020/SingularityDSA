<div align="center">

<a href="https://dsa.singularitymachines.si">
<img src="public/social-preview.png" width="100%" alt="Singularity DSA">
</a>

# Singularity DSA

### Learn to code. Prove your skills. Unlock opportunity.

[![License](https://img.shields.io/badge/License-MIT-60ff9c?style=for-the-badge)](LICENSE)
![Challenges](https://img.shields.io/badge/Challenges-25-b784ff?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-Level%2001-3776AB?style=for-the-badge)
![Free](https://img.shields.io/badge/Free-For%20Everyone-60ff9c?style=for-the-badge)

[**🚀 Start Learning Free**](https://dsa.singularitymachines.si) ·
[**🌐 Singularity Machines**](https://singularitymachines.si) ·
[**🤝 Contribute**](https://github.com/ThirDecade2020/SingularityDSA/issues)

</div>

---

## A better way to discover engineering talent

We believe everyone deserves the opportunity to learn programming
and demonstrate what they can build.

Singularity DSA is a free, open-source learning platform built
around a simple vision.

**Learn on the same platform companies can use to assess your skills.**

No paywall to begin learning. No proprietary curriculum lock-in.
An open invitation to learners, educators, engineers, and employers.

## One platform. Three communities.

| 🎓 Learners | 🏢 Companies | 🛠️ Contributors |
|---|---|---|
| Learn for free | Explore practical assessments | Build new challenges |
| Practice Python | Evaluate reasoning | Improve the evaluator |
| Receive AI guidance | Design relevant exercises | Expand the curriculum |
| Develop confidence | Discover emerging talent | Shape the platform |

## 🧠 Learn from first principles

Every challenge begins with a fundamental concept and encourages
learners to explain their reasoning, experiment with code, and
understand their results.

| Category | Curriculum | Challenges |
|---|---|---:|
| 01 | Foundations | 5 |
| 02 | Data & Expressions | 5 |
| 03 | Control Flow | 5 |
| 04 | Data Structures | 5 |
| 05 | Problem Solving | 5 |
| | **Total** | **25** |

### Available today

- ✅ 25 progressive programming challenges
- ✅ Ten-step Deep Knowledge Method
- ✅ Interactive Python subset evaluator
- ✅ AI-powered tutoring
- ✅ Timed and untimed practice
- ✅ Challenge integrity validation
- ✅ Desktop and mobile interfaces
- ✅ Free access and MIT licensing

[**Start your first challenge →**](https://dsa.singularitymachines.si)

---

## 🏢 For companies

### Hire for demonstrated ability.

Imagine candidates practicing in the same environment where
they demonstrate their engineering skills during an interview.

We invite companies to explore the platform, experiment with
the curriculum, and help us develop better technical assessments.

### Assessment roadmap

- [ ] Company-defined coding challenges
- [ ] Dedicated assessment sessions
- [ ] Configurable AI assistance
- [ ] Candidate reasoning and solution review
- [ ] Transparent scoring criteria
- [ ] Interview simulation
- [ ] Employer assessment dashboards

These capabilities are planned. The current release provides
the interactive learning and practice environment.

---

## 🌍 Open by design

Free to learn. Free to inspect. Free to build upon.

Under the MIT License, individuals and organizations may use,
modify, distribute, and commercialize this software subject
to the license conditions.

We welcome contributions from around the world.

- **Students** — Tell us what makes learning difficult.
- **Educators** — Help design meaningful exercises.
- **Engineers** — Improve the software and evaluator.
- **Companies** — Help define practical assessment requirements.

[Open an issue](https://github.com/ThirDecade2020/SingularityDSA/issues/new) ·
[View the license](LICENSE) ·
[Explore the source](public/app.js)

⭐ **Star this repository to support accessible programming education.**

---

## ⚙️ Engineering documentation

<details>
<summary><strong>Architecture, implementation, security, SET and release history</strong></summary>

## Production Architecture

| Component | Implementation |
|---|---|
| Interface | Native HTML, CSS, JavaScript |
| Backend | Cloudflare Worker |
| Hosting | Cloudflare Workers static assets |
| AI Tutor | Cloudflare Workers AI, Qwen 3.8 27B |
| API | POST /api/tutor |
| Rate limiting | 10 requests per 60 seconds per visitor key |
| Source of truth | GitHub main |
| Deployment | GitHub main with Cloudflare automatic builds |

The application avoids unnecessary frameworks, databases, and infrastructure.

## MVP 001 — Progress

- [x] 25 atomic Python programming challenges across five categories
- [x] Ten-step DSA Deep Knowledge methodology
- [x] Interactive code editor and basic feedback
- [x] Timed and untimed learning controls
- [x] Challenge navigation
- [x] Singularity Machines visual interface
- [x] AI Tutor integration
- [x] Production deployment
- [x] Live production AI inference verification
- [x] Production security-header verification
- [ ] Complete browser acceptance testing
- [x] Expanded challenge library
- [ ] Persistent learner progress

Implemented features are not necessarily comprehensively validated.

## Curriculum

| Category | Challenges |
|---|---:|
| Foundations | 5 |
| Data & Expressions | 5 |
| Control Flow | 5 |
| Data Structures | 5 |
| Problem Solving | 5 |
| **Total** | **25** |

The learning evaluator supports a bounded Python subset covering
variables, arithmetic, comparisons, conditions, loops, collections,
functions, accumulation, and linear search.

Execution tracing supports challenge-specific validation.
Statement and iteration limits constrain execution.
This evaluator does not provide a complete Python runtime.

The interface includes collapsible categories, completion counters,
and mobile navigation between Challenges, Learn, and Code.

## Production Security

- Content Security Policy restricting external scripts and connections
- 8,192-byte maximum API request body
- Explanation input validation
- Rate limiting before AI inference
- Same-origin API communication
- Safe text rendering of AI responses

Request-size rejection and rate limiting were tested locally.
The production website, security headers, and AI inference were verified live.

## SET — Singularity Engineering Template

SET is a reusable engineering system developed through real software
construction, testing, deployment, and documentation.

SET transforms practical engineering experience into repeatable workflows
that can be applied across Singularity Machines projects.

Each SET agent represents an engineering discipline with a defined scope,
procedure, checklist, and verification criteria.

An agent is not necessarily an autonomous AI process. Automation is
introduced only when it provides demonstrated value.

### Principles

1. Maximum Control. Minimum Abstraction.
2. Implement only what is demonstrably necessary.
3. Prefer native capabilities and inspectable source.
4. Make small, controlled changes.
5. Verify actual behavior before claiming completion.
6. Keep infrastructure and deployment explicit.
7. Document verified results for reuse.

## SET Engineering Agent Registry

| Issue | Agent |
|---|---|
| [#2](https://github.com/ThirDecade2020/SingularityDSA/issues/2) | Singularity Code Construction |
| [#3](https://github.com/ThirDecade2020/SingularityDSA/issues/3) | Singularity Issue Architect |
| [#4](https://github.com/ThirDecade2020/SingularityDSA/issues/4) | Singularity Audit |
| [#5](https://github.com/ThirDecade2020/SingularityDSA/issues/5) | Singularity Distribution |
| [#6](https://github.com/ThirDecade2020/SingularityDSA/issues/6) | Singularity Domain Registration |
| [#7](https://github.com/ThirDecade2020/SingularityDSA/issues/7) | Singularity Intelligence Integration |
| [#8](https://github.com/ThirDecade2020/SingularityDSA/issues/8) | Singularity Learning Architect |
| [#9](https://github.com/ThirDecade2020/SingularityDSA/issues/9) | Singularity Interview Simulator |
| [#10](https://github.com/ThirDecade2020/SingularityDSA/issues/10) | Singularity Verification |
| [#11](https://github.com/ThirDecade2020/SingularityDSA/issues/11) | Singularity Interface Construction |
| [#12](https://github.com/ThirDecade2020/SingularityDSA/issues/12) | Singularity IP Registry |
| [#13](https://github.com/ThirDecade2020/SingularityDSA/issues/13) | Singularity Tutor |

| [#15](https://github.com/ThirDecade2020/SingularityDSA/issues/15) | Singularity Documentation Implementation |
| [#16](https://github.com/ThirDecade2020/SingularityDSA/issues/16) | Singularity Secret Security Audit |
| [#17](https://github.com/ThirDecade2020/SingularityDSA/issues/17) | Singularity Terminal Engineering |

**Central registry:** [SET Engineering Toolkit #14](https://github.com/ThirDecade2020/SingularityDSA/issues/14)

Registration does not imply that every agent is fully implemented or automated.

## SET in Practice

Singularity DSA is where SET is actively applied, tested, and refined.

**Requirement → Inspection → Minimal Change → Local Verification →
Production Deployment → Production Verification → Documentation**

Our AI Tutor implementation demonstrates this process:

- **Code Construction (#2):** Built the application and Worker backend.
- **Intelligence Integration (#7):** Integrated Qwen 3.8 27B through Workers AI.
- **Verification (#10):** Tested syntax, inference, input limits, and rate limiting.
- **Distribution (#5):** Deployed and verified the production application.
- **Interface Construction (#11):** Built the interactive learning environment.

This is an operational engineering workflow, not merely a proposed framework.

## Development and Deployment

Development uses Bash, direct source inspection, GitHub web/API, and
Cloudflare Wrangler. Local Git commands are not required.

Local development:

    npx wrangler dev --port 8787

Worker syntax validation:

    node --check src/worker.js

Deployment inspection:

    npx wrangler deploy --dry-run

Automated regression tests:

    node --test tests/*.test.cjs

Production deployment:

Publish verified changes to GitHub main through the GitHub web
interface or API. Cloudflare automatically builds and deploys
the connected production branch.

Production verification:

    curl -sSI https://dsa.singularitymachines.si

Verify deployed assets, security headers, and AI Tutor responses.
Keep local source, GitHub, and production synchronized.

## SET Agent Maturity and Selection

**Canonical registry:** [SET Issue #14](https://github.com/ThirDecade2020/SingularityDSA/issues/14)

SET currently registers 15 engineering agents.

- **Concept:** Responsibilities and workflow defined.
- **Implemented:** Workflow applied to a real engineering task.
- **Verified:** Implementation independently validated with evidence.

Each project selects only the agents it requires and references their
canonical definitions rather than duplicating them.

## SET Release Documentation Contract

**Responsible agent:** [Singularity Documentation Implementation — SET (#15)](https://github.com/ThirDecade2020/SingularityDSA/issues/15)

A release is complete only after:

1. Source changes are implemented and verified.
2. Verified source is published to GitHub.
3. Production deployment and functionality are confirmed.
4. Relevant engineering issues and milestones are updated.
5. The README reflects the verified release.
6. Source, production, issues, and README are reconciled.
7. Commit SHAs, deployment evidence, and completion status are recorded.

Preserve recoverable backups, use guarded modifications, verify GitHub
SHAs, and document rollback considerations.

A successful deployment alone does not constitute a completed release.

## Engineering Governance

GitHub Issues document objectives, procedures, acceptance criteria,
limitations, and verified engineering outcomes.

**Singularity DSA provides the implementation.
SET captures the reusable engineering knowledge.**

- [Foundation #1](https://github.com/ThirDecade2020/SingularityDSA/issues/1)
- [SET Registry #14](https://github.com/ThirDecade2020/SingularityDSA/issues/14)
- [Singularity Machines](https://singularitymachines.si)

**Maximum Control. Minimum Abstraction.**

## Production Release — Visual Refinement 006 (2026-10-27)

**Production:** https://dsa.singularitymachines.si

### Implemented Changes
- Refined Singularity Machines branding and visual hierarchy.
- Positioned company identity in the upper-left hero area.
- Centered the Singularity DSA product title.
- Refined responsive spacing, typography, and workspace presentation.
- Corrected Python editor initialization to preserve starter code.

### Release Evidence
- **Final source commit:** `8553f15dbe678d5eeea2386dc81e37819432ab7f`
- **Cloudflare Worker version:** `940c636b-acf1-438d-8a7f-ba1dc12a4d47`
- **Source parity:** `public/index.html` and `public/style.css` matched GitHub content SHAs.
- **Production interface:** Visually inspected following deployment.
- **AI Tutor:** Previously verified with a successful HTTP 200 response; not retested as part of Visual Refinement 006.

### Participating SET Agents
- **#2 — Code Construction:** JavaScript editor initialization correction.
- **#5 — Distribution:** Production deployment.
- **#10 — Verification:** Source integrity and deployment checks.
- **#11 — Interface Construction:** Branding and layout refinements.
- **#3 — Issue Architect:** Release issue reconciliation pending.
- **#15 — Documentation Implementation:** README and engineering-record synchronization in progress.

### Outstanding Verification
- Complete mobile and accessibility acceptance testing.
- Reconcile the relevant GitHub Issues and SET Registry.
- Verify the final README publication and release documentation.
- Establish a verified rollback reference.

**Release status:** Deployed; documentation reconciliation in progress.

## Production Release — Curriculum Expansion (2026-12-23)

### Implemented Changes

- Expanded the curriculum from 5 to 25 challenges.
- Organized challenges into five progressive categories.
- Extended the bounded Python learning evaluator.
- Added execution tracing and challenge integrity validation.
- Added six automated regression test files.
- Added responsive category navigation and progress counters.
- Added sticky mobile navigation and reduced-motion support.
- Added favicon assets and social preview imagery.
- Updated the production image security policy.
- Restored AI Tutor inference using Qwen 3.8 27B.

### Release Evidence

- Curriculum commit `e5104ccc1d827e6256d539101fc1848c4a818624`
- Tutor repair commit `7ebddd627690508f4b9302b59eb126a28f76b5b0`
- Curriculum Worker version `489ee2cb-2d02-4176-af4b-911c429cbb67`
- All 25 starter solutions passed local evaluation.
- All five curriculum categories were verified locally.
- Eight deployed static assets matched local release content.
- Production security headers were verified.
- Production Tutor API returned HTTP 200 after the model repair.
- Chrome confirmed contextual tutoring on Challenge 25.
- Desktop and simulated mobile layouts were inspected.

### Recovery Considerations

The previous curriculum baseline is commit
`1caf9cd65536478dfc9e0c8c0cdde4992c09b55b`.

Earlier revisions reference a retired AI model.
Preserve a supported model when recovering earlier application code.
Cloudflare response header rules require separate reconciliation.

### Outstanding Verification

- [ ] Complete browser and accessibility acceptance testing.
- [ ] Implement persistent learner progress.
- [ ] Record the final Tutor repair deployment version.
- [ ] Reconcile relevant SET issues and milestones.
- [ ] Verify README publication.
- [ ] Verify rollback procedures.

**Release status** — Production functionality verified.
Documentation reconciliation remains in progress.

</details>

---

<div align="center">

### Built by [Singularity Machines](https://singularitymachines.si)

**Maximum Opportunity. Minimum Barriers.**

</div>
